import axios from "axios";
import { GraphQLError } from "graphql";

import { API_URL, LOCAL_STORAGE_FIELDS } from "@/constants";
import { RefreshTokenDocument } from "@/generated";
import { addLocalStorage, removeLocalStorage } from "@/helpers";
import { GraphqlErrorCustomParams } from "@/types";

let refreshTokenRequest: null | Promise<string> = null;

async function refreshToken(): Promise<string> {
  const res = await axios.post(
    `${API_URL}/graphql`,
    {
      query: RefreshTokenDocument,
    },
    {
      withCredentials: true,
    },
  );

  const json = res.data;

  if (json.errors) {
    const error = json.errors?.[0];
    if (error.extensions.originalError.statusCode === 401) {
      removeLocalStorage(LOCAL_STORAGE_FIELDS.ACCESS_TOKEN);
    }
    throw new GraphQLError(error.message, error);
  }
  const newAccessToken = json.data.refreshToken.accessToken;
  addLocalStorage(LOCAL_STORAGE_FIELDS.ACCESS_TOKEN, newAccessToken);
  return newAccessToken;
}

const handleRequest = async () => {
  refreshTokenRequest = refreshTokenRequest
    ? refreshTokenRequest
    : refreshToken();
  const newAccessToken = await refreshTokenRequest;
  refreshTokenRequest = null;
  return newAccessToken;
};

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(LOCAL_STORAGE_FIELDS.ACCESS_TOKEN) ?? "";
  config.headers.Authorization = token ? `Bearer ${JSON.parse(token)}` : null;
  return config;
});
api.interceptors.response.use(
  async (response) => {
    const config = response.config;
    const error: GraphqlErrorCustomParams = response.data?.errors?.[0];
    if (error && error.extensions.originalError.statusCode === 403) {
      removeLocalStorage(LOCAL_STORAGE_FIELDS.ACCESS_TOKEN);
    }
    if (error && error.extensions.originalError.statusCode === 401) {
      const token = await handleRequest();
      config.headers.Authorization = `Bearer ${token}`;
      return api(config);
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
