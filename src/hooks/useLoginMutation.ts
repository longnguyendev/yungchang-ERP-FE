import { type UseMutationOptions, useMutation } from "@tanstack/react-query";

import {
  type SignInMutation,
  type SignInMutationVariables,
  useSignInMutation,
} from "@/generated";
import { GraphqlErrorCustomParams } from "@/types";

export function useLoginMutation(
  options?: UseMutationOptions<
    SignInMutation,
    GraphqlErrorCustomParams,
    SignInMutationVariables
  >,
) {
  return useMutation<
    SignInMutation,
    GraphqlErrorCustomParams,
    SignInMutationVariables
  >({
    mutationKey: ["SignIn"],
    mutationFn: (variables: SignInMutationVariables) =>
      useSignInMutation.fetcher(variables, {
        withCredentials: true,
      })(),
    ...options,
  });
}
