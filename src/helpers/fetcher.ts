import { GraphQLError } from 'graphql';

import { LOCAL_STORAGE_FIELDS } from '@/constants';

import api from './api';

export interface FetchOptions {
  withCredentials?: boolean;
}

// NOTE: Named "RequestInit" to match what the generated codegen types reference.
// This MUST shadow the global DOM RequestInit to provide the correct type for options.
export interface RequestInit {
  headers: FetchOptions;
}

/**
 * Fetcher for GraphQL codegen.
 * Accepts both plain strings and TypedDocumentString from codegen output.
 */
export function fetcher<TData, TVariables>(
  query: string | { toString(): string },
  variables?: TVariables,
  options?: RequestInit['headers'],
): () => Promise<TData> {
  return async (): Promise<TData> => {
    const { withCredentials, ...restOptions } = (options || {}) as Record<
      string,
      unknown
    >;

    return api
      .post<{ data: TData; errors: GraphQLError[] }>(
        `/graphql`,
        {
          query: String(query),
          variables,
        },
        {
          withCredentials: Boolean(withCredentials),
          headers: {
            ...(restOptions as Record<string, string>),
          },
        },
      )
      .then(({ data }) => {
        if (data.errors) {
          const error = data.errors[0];
          if (
            error.extensions &&
            typeof error.extensions === 'object' &&
            'originalError' in error.extensions &&
            typeof error.extensions.originalError === 'object' &&
            error.extensions.originalError &&
            'statusCode' in error.extensions.originalError &&
            (error.extensions.originalError as Record<string, unknown>)
              .statusCode === 401
          ) {
            localStorage.removeItem(LOCAL_STORAGE_FIELDS.ACCESS_TOKEN);
          }
          throw error;
        }
        return data.data;
      });
  };
}
