import { useQueryClient } from "@tanstack/react-query";
import { useEffect, type ReactNode } from "react";
import { useLocalStorage } from "usehooks-ts";

import { LOCAL_STORAGE_FIELDS } from "@/constants";
import { useMeQuery } from "@/generated";
import { AuthContext, User } from "@/contexts";

interface AuthProviderProps {
  children: ReactNode;
}

function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const [token, setToken, removeToken] = useLocalStorage<string>(
    LOCAL_STORAGE_FIELDS.ACCESS_TOKEN,
    "",
  );

  const [user, setUser] = useLocalStorage<User | undefined>(
    LOCAL_STORAGE_FIELDS.USER,
    undefined,
  );
  const { data: me } = useMeQuery(undefined, {
    select: (data) => data.me as User,
    enabled: Boolean(token),
    retry: 1,
  });

  const signOut = (): void => {
    removeToken();
    queryClient.clear();
  };

  const signIn = (accessToken: string): void => {
    setToken(accessToken);
  };

  useEffect(() => {
    if (me && token) {
      setUser(me);
    }
  }, [me, setUser, token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        setUser,
        signIn,
        signOut,
        isAuth: Boolean(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
