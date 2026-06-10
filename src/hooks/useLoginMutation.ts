import { type UseMutationOptions, useMutation } from "@tanstack/react-query";

import {
  type SignInMutation,
  type SignInMutationVariables,
  useSignInMutation,
} from "@/generated";
import { GraphqlAppError } from "@/types";

export function useLoginMutation(
  options?: UseMutationOptions<
    SignInMutation,
    GraphqlAppError,
    SignInMutationVariables
  >,
) {
  return useMutation<SignInMutation, GraphqlAppError, SignInMutationVariables>({
    mutationKey: ["SignIn"],
    mutationFn: (variables: SignInMutationVariables) =>
      useSignInMutation.fetcher(variables, {
        withCredentials: true,
      })(),
    ...options,
  });
}
