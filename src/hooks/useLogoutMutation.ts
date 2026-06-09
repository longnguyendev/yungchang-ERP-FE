import {
  type UseMutationOptions,
  useMutation,
} from '@tanstack/react-query';
import { GraphQLError } from 'graphql';

import {
  type SignOutMutation,
  type SignOutMutationVariables,
  useSignOutMutation,
} from '@/generated';

export function useLogoutMutation(
  options?: UseMutationOptions<
    SignOutMutation,
    GraphQLError,
    SignOutMutationVariables
  >,
) {
  return useMutation<SignOutMutation, GraphQLError, SignOutMutationVariables>({
    mutationKey: ['SignOut'],
    mutationFn: (variables: SignOutMutationVariables) =>
      useSignOutMutation.fetcher(variables, {
        withCredentials: true,
      })(),
    ...options,
  });
}
