/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
import { RequestInit } from "@/helpers";
import { GraphqlAppError } from "@/types";
import {
  useQuery,
  useInfiniteQuery,
  useMutation,
  UseQueryOptions,
  UseInfiniteQueryOptions,
  InfiniteData,
  UseMutationOptions,
} from "@tanstack/react-query";
import { fetcher } from "@/helpers";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export interface Scalars {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  DateTime: { input: string; output: string };
}

export interface Auth {
  __typename?: "Auth";
  accessToken: Scalars["String"]["output"];
}

export interface ChangePasswordInput {
  newPassword: Scalars["String"]["input"];
  oldPassword: Scalars["String"]["input"];
}

export interface CreateEmployeeGroupInput {
  code: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
}

export interface CreateEmployeeInput {
  employeeGroupId: Scalars["Int"]["input"];
  firstName: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  lastName: Scalars["String"]["input"];
}

export interface CreateUserAccountInput {
  email?: InputMaybe<Scalars["String"]["input"]>;
  employeeId: Scalars["String"]["input"];
  password: Scalars["String"]["input"];
  username: Scalars["String"]["input"];
}

export interface Employee {
  __typename?: "Employee";
  createdAt: Scalars["DateTime"]["output"];
  createdBy?: Maybe<Scalars["String"]["output"]>;
  employeeGroup?: Maybe<EmployeeGroup>;
  employeeGroupId: Scalars["Int"]["output"];
  firstName: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  lastName: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  userAccount?: Maybe<UserAccount>;
}

export interface EmployeeConnection {
  __typename?: "EmployeeConnection";
  edges: Array<EmployeeEdge>;
  hasNextPage: Scalars["Boolean"]["output"];
  nodes: Array<Employee>;
  totalCount: Scalars["Int"]["output"];
}

export interface EmployeeEdge {
  __typename?: "EmployeeEdge";
  cursor: Scalars["String"]["output"];
  node: Employee;
}

export interface EmployeeGroup {
  __typename?: "EmployeeGroup";
  code: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
}

export interface EmployeeGroupConnection {
  __typename?: "EmployeeGroupConnection";
  edges: Array<EmployeeGroupEdge>;
  hasNextPage: Scalars["Boolean"]["output"];
  nodes: Array<EmployeeGroup>;
  totalCount: Scalars["Int"]["output"];
}

export interface EmployeeGroupEdge {
  __typename?: "EmployeeGroupEdge";
  cursor: Scalars["String"]["output"];
  node: EmployeeGroup;
}

export interface MessageResult {
  __typename?: "MessageResult";
  message: Scalars["String"]["output"];
}

export interface Mutation {
  __typename?: "Mutation";
  changePassword: MessageResult;
  createEmployee: Employee;
  createEmployeeGroup: EmployeeGroup;
  createUserAccount: UserAccount;
  forgotPassword: MessageResult;
  regenerateVerifyCode: MessageResult;
  removeEmployee: Employee;
  removeEmployeeGroup: EmployeeGroup;
  removeUserAccount: UserAccount;
  resetPassword: MessageResult;
  signIn: Auth;
  signOut: UserToken;
  updateEmployee: Employee;
  updateEmployeeGroup: EmployeeGroup;
  updateUserAccount: UserAccount;
}

export interface MutationChangePasswordArgs {
  changePasswordInput: ChangePasswordInput;
}

export interface MutationCreateEmployeeArgs {
  createEmployeeInput: CreateEmployeeInput;
}

export interface MutationCreateEmployeeGroupArgs {
  createEmployeeGroupInput: CreateEmployeeGroupInput;
}

export interface MutationCreateUserAccountArgs {
  createUserAccountInput: CreateUserAccountInput;
}

export interface MutationForgotPasswordArgs {
  email: Scalars["String"]["input"];
}

export interface MutationRemoveEmployeeArgs {
  id: Scalars["String"]["input"];
}

export interface MutationRemoveEmployeeGroupArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationRemoveUserAccountArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationResetPasswordArgs {
  resetPasswordInput: ResetPasswordInput;
}

export interface MutationSignInArgs {
  signInInput: SignInInput;
}

export interface MutationUpdateEmployeeArgs {
  updateEmployeeInput: UpdateEmployeeInput;
}

export interface MutationUpdateEmployeeGroupArgs {
  updateEmployeeGroupInput: UpdateEmployeeGroupInput;
}

export interface MutationUpdateUserAccountArgs {
  employeeId: Scalars["String"]["input"];
  updateUserAccountInput: UpdateUserAccountInput;
}

export interface PaginationArgs {
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
}

export interface Query {
  __typename?: "Query";
  employee: Employee;
  employeeGroup: EmployeeGroup;
  employeeGroups: EmployeeGroupConnection;
  employees: EmployeeConnection;
  me: UserAccount;
  refreshToken: Auth;
  userAccount: UserAccount;
  userAccounts: UserAccountConnection;
}

export interface QueryEmployeeArgs {
  id: Scalars["String"]["input"];
}

export interface QueryEmployeeGroupArgs {
  id: Scalars["Int"]["input"];
}

export interface QueryEmployeeGroupsArgs {
  pagination?: InputMaybe<PaginationArgs>;
}

export interface QueryEmployeesArgs {
  pagination?: InputMaybe<PaginationArgs>;
}

export interface QueryUserAccountArgs {
  id: Scalars["String"]["input"];
}

export interface QueryUserAccountsArgs {
  pagination?: InputMaybe<PaginationArgs>;
}

export interface ResetPasswordInput {
  email: Scalars["String"]["input"];
  newPassword: Scalars["String"]["input"];
  token: Scalars["String"]["input"];
}

export interface SignInInput {
  password: Scalars["String"]["input"];
  username: Scalars["String"]["input"];
}

export interface UpdateEmployeeGroupInput {
  code?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["Int"]["input"];
  name?: InputMaybe<Scalars["String"]["input"]>;
}

export interface UpdateEmployeeInput {
  employeeGroupId?: InputMaybe<Scalars["Int"]["input"]>;
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["String"]["input"];
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
}

export interface UpdateUserAccountInput {
  email?: InputMaybe<Scalars["String"]["input"]>;
  employeeId?: InputMaybe<Scalars["String"]["input"]>;
  password?: InputMaybe<Scalars["String"]["input"]>;
  username?: InputMaybe<Scalars["String"]["input"]>;
}

export interface UserAccount {
  __typename?: "UserAccount";
  createdAt: Scalars["DateTime"]["output"];
  createdBy?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  employee: Employee;
  employeeId: Scalars["String"]["output"];
  id: Scalars["Int"]["output"];
  isActive: Scalars["Boolean"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  username: Scalars["String"]["output"];
}

export interface UserAccountConnection {
  __typename?: "UserAccountConnection";
  edges: Array<UserAccountEdge>;
  hasNextPage: Scalars["Boolean"]["output"];
  nodes: Array<UserAccount>;
  totalCount: Scalars["Int"]["output"];
}

export interface UserAccountEdge {
  __typename?: "UserAccountEdge";
  cursor: Scalars["String"]["output"];
  node: UserAccount;
}

export interface UserToken {
  __typename?: "UserToken";
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  id: Scalars["Int"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
}

export interface CreateEmployeeGroupInput {
  code: string;
  name: string;
}

export interface CreateEmployeeInput {
  employeeGroupId: number;
  firstName: string;
  id: string;
  isActive?: boolean | null | undefined;
  lastName: string;
}

export interface CreateUserAccountInput {
  email?: string | null | undefined;
  employeeId: string;
  password: string;
  username: string;
}

export interface PaginationArgs {
  skip?: number | null | undefined;
  take?: number | null | undefined;
}

export interface SignInInput {
  password: string;
  username: string;
}

export type MeQueryVariables = Exact<{ [key: string]: never }>;

export interface MeQuery {
  me: {
    employeeId: string;
    username: string;
    email: string | null;
    isActive: boolean;
    employee: {
      id: string;
      firstName: string;
      lastName: string;
      isActive: boolean;
    };
  };
}

export type RefreshTokenQueryVariables = Exact<{ [key: string]: never }>;

export interface RefreshTokenQuery {
  refreshToken: { accessToken: string };
}

export type SignInMutationVariables = Exact<{
  signInInput: SignInInput;
}>;

export interface SignInMutation {
  signIn: { accessToken: string };
}

export type SignOutMutationVariables = Exact<{ [key: string]: never }>;

export interface SignOutMutation {
  signOut: { id: number };
}

export type UserFragmentFragment = {
  employeeId: string;
  username: string;
  email: string | null;
  isActive: boolean;
  employee: {
    id: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
  };
};

export type CreateEmployeeGroupMutationVariables = Exact<{
  createEmployeeGroupInput: CreateEmployeeGroupInput;
}>;

export interface CreateEmployeeGroupMutation {
  createEmployeeGroup: {
    id: number;
    code: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
}

export type EmployeeGroupFragmentFragment = {
  id: number;
  code: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type EmployeeGroupsQueryVariables = Exact<{
  pagination?: PaginationArgs | null | undefined;
}>;

export interface EmployeeGroupsQuery {
  employeeGroups: {
    hasNextPage: boolean;
    totalCount: number;
    edges: Array<{
      cursor: string;
      node: {
        id: number;
        code: string;
        name: string;
        createdAt: string;
        updatedAt: string;
      };
    }>;
    nodes: Array<{
      id: number;
      code: string;
      name: string;
      createdAt: string;
      updatedAt: string;
    }>;
  };
}

export type CreateEmployeeMutationVariables = Exact<{
  createEmployeeInput: CreateEmployeeInput;
}>;

export interface CreateEmployeeMutation {
  createEmployee: {
    id: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    employeeGroupId: number;
    createdAt: string;
    updatedAt: string;
    employeeGroup: {
      id: number;
      code: string;
      name: string;
      createdAt: string;
      updatedAt: string;
    } | null;
  };
}

export type EmployeeFragmentFragment = {
  id: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  employeeGroupId: number;
  createdAt: string;
  updatedAt: string;
  employeeGroup: {
    id: number;
    code: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  } | null;
};

export type EmployeeQueryVariables = Exact<{
  id: string;
}>;

export interface EmployeeQuery {
  employee: {
    id: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    employeeGroupId: number;
    createdAt: string;
    updatedAt: string;
    employeeGroup: {
      id: number;
      code: string;
      name: string;
      createdAt: string;
      updatedAt: string;
    } | null;
  };
}

export type CreateUserAccountMutationVariables = Exact<{
  createUserAccountInput: CreateUserAccountInput;
}>;

export interface CreateUserAccountMutation {
  createUserAccount: {
    id: number;
    employeeId: string;
    username: string;
    email: string | null;
    isActive: boolean;
    employee: { id: string; firstName: string; lastName: string };
  };
}

export type UserAccountFragmentFragment = {
  id: number;
  employeeId: string;
  username: string;
  email: string | null;
  isActive: boolean;
  employee: { id: string; firstName: string; lastName: string };
};

export type UserAccountQueryVariables = Exact<{
  userAccountId: string;
}>;

export interface UserAccountQuery {
  userAccount: {
    id: number;
    employeeId: string;
    username: string;
    email: string | null;
    isActive: boolean;
    employee: { id: string; firstName: string; lastName: string };
  };
}

export const UserFragmentFragmentDoc = `
    fragment UserFragment on UserAccount {
  employeeId
  username
  email
  isActive
  employee {
    id
    firstName
    lastName
    isActive
  }
}
    `;
export const EmployeeGroupFragmentFragmentDoc = `
    fragment EmployeeGroupFragment on EmployeeGroup {
  id
  code
  name
  createdAt
  updatedAt
}
    `;
export const EmployeeFragmentFragmentDoc = `
    fragment EmployeeFragment on Employee {
  id
  firstName
  lastName
  isActive
  employeeGroupId
  employeeGroup {
    ...EmployeeGroupFragment
  }
  createdAt
  updatedAt
}
    ${EmployeeGroupFragmentFragmentDoc}`;
export const UserAccountFragmentFragmentDoc = `
    fragment UserAccountFragment on UserAccount {
  id
  employeeId
  username
  email
  isActive
  employee {
    id
    firstName
    lastName
  }
}
    `;
export const MeDocument = `
    query Me {
  me {
    ...UserFragment
  }
}
    ${UserFragmentFragmentDoc}`;

export const useMeQuery = <TData = MeQuery, TError = GraphqlAppError>(
  variables?: MeQueryVariables,
  options?: Omit<UseQueryOptions<MeQuery, TError, TData>, "queryKey"> & {
    queryKey?: UseQueryOptions<MeQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<MeQuery, TError, TData>({
    queryKey: variables === undefined ? ["Me"] : ["Me", variables],
    queryFn: fetcher<MeQuery, MeQueryVariables>(MeDocument, variables),
    ...options,
  });
};

useMeQuery.getKey = (variables?: MeQueryVariables) =>
  variables === undefined ? ["Me"] : ["Me", variables];

export const useInfiniteMeQuery = <
  TData = InfiniteData<MeQuery>,
  TError = GraphqlAppError,
>(
  variables: MeQueryVariables,
  options: Omit<UseInfiniteQueryOptions<MeQuery, TError, TData>, "queryKey"> & {
    queryKey?: UseInfiniteQueryOptions<MeQuery, TError, TData>["queryKey"];
  },
) => {
  return useInfiniteQuery<MeQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["Me.infinite"]
            : ["Me.infinite", variables],
        queryFn: (metaData) =>
          fetcher<MeQuery, MeQueryVariables>(MeDocument, {
            ...variables,
            ...(metaData.pageParam ?? {}),
          })(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteMeQuery.getKey = (variables?: MeQueryVariables) =>
  variables === undefined ? ["Me.infinite"] : ["Me.infinite", variables];

useMeQuery.fetcher = (
  variables?: MeQueryVariables,
  options?: RequestInit["headers"],
) => fetcher<MeQuery, MeQueryVariables>(MeDocument, variables, options);

export const RefreshTokenDocument = `
    query RefreshToken {
  refreshToken {
    accessToken
  }
}
    `;

export const useRefreshTokenQuery = <
  TData = RefreshTokenQuery,
  TError = GraphqlAppError,
>(
  variables?: RefreshTokenQueryVariables,
  options?: Omit<
    UseQueryOptions<RefreshTokenQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<RefreshTokenQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<RefreshTokenQuery, TError, TData>({
    queryKey:
      variables === undefined ? ["RefreshToken"] : ["RefreshToken", variables],
    queryFn: fetcher<RefreshTokenQuery, RefreshTokenQueryVariables>(
      RefreshTokenDocument,
      variables,
    ),
    ...options,
  });
};

useRefreshTokenQuery.getKey = (variables?: RefreshTokenQueryVariables) =>
  variables === undefined ? ["RefreshToken"] : ["RefreshToken", variables];

export const useInfiniteRefreshTokenQuery = <
  TData = InfiniteData<RefreshTokenQuery>,
  TError = GraphqlAppError,
>(
  variables: RefreshTokenQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<RefreshTokenQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      RefreshTokenQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<RefreshTokenQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["RefreshToken.infinite"]
            : ["RefreshToken.infinite", variables],
        queryFn: (metaData) =>
          fetcher<RefreshTokenQuery, RefreshTokenQueryVariables>(
            RefreshTokenDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteRefreshTokenQuery.getKey = (
  variables?: RefreshTokenQueryVariables,
) =>
  variables === undefined
    ? ["RefreshToken.infinite"]
    : ["RefreshToken.infinite", variables];

useRefreshTokenQuery.fetcher = (
  variables?: RefreshTokenQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<RefreshTokenQuery, RefreshTokenQueryVariables>(
    RefreshTokenDocument,
    variables,
    options,
  );

export const SignInDocument = `
    mutation SignIn($signInInput: SignInInput!) {
  signIn(signInInput: $signInInput) {
    accessToken
  }
}
    `;

export const useSignInMutation = <TError = GraphqlAppError, TContext = unknown>(
  options?: UseMutationOptions<
    SignInMutation,
    TError,
    SignInMutationVariables,
    TContext
  >,
) => {
  return useMutation<SignInMutation, TError, SignInMutationVariables, TContext>(
    {
      mutationKey: ["SignIn"],
      mutationFn: (variables?: SignInMutationVariables) =>
        fetcher<SignInMutation, SignInMutationVariables>(
          SignInDocument,
          variables,
        )(),
      ...options,
    },
  );
};

useSignInMutation.fetcher = (
  variables: SignInMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<SignInMutation, SignInMutationVariables>(
    SignInDocument,
    variables,
    options,
  );

export const SignOutDocument = `
    mutation SignOut {
  signOut {
    id
  }
}
    `;

export const useSignOutMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    SignOutMutation,
    TError,
    SignOutMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    SignOutMutation,
    TError,
    SignOutMutationVariables,
    TContext
  >({
    mutationKey: ["SignOut"],
    mutationFn: (variables?: SignOutMutationVariables) =>
      fetcher<SignOutMutation, SignOutMutationVariables>(
        SignOutDocument,
        variables,
      )(),
    ...options,
  });
};

useSignOutMutation.fetcher = (
  variables?: SignOutMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<SignOutMutation, SignOutMutationVariables>(
    SignOutDocument,
    variables,
    options,
  );

export const CreateEmployeeGroupDocument = `
    mutation CreateEmployeeGroup($createEmployeeGroupInput: CreateEmployeeGroupInput!) {
  createEmployeeGroup(createEmployeeGroupInput: $createEmployeeGroupInput) {
    ...EmployeeGroupFragment
  }
}
    ${EmployeeGroupFragmentFragmentDoc}`;

export const useCreateEmployeeGroupMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    CreateEmployeeGroupMutation,
    TError,
    CreateEmployeeGroupMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    CreateEmployeeGroupMutation,
    TError,
    CreateEmployeeGroupMutationVariables,
    TContext
  >({
    mutationKey: ["CreateEmployeeGroup"],
    mutationFn: (variables?: CreateEmployeeGroupMutationVariables) =>
      fetcher<
        CreateEmployeeGroupMutation,
        CreateEmployeeGroupMutationVariables
      >(CreateEmployeeGroupDocument, variables)(),
    ...options,
  });
};

useCreateEmployeeGroupMutation.fetcher = (
  variables: CreateEmployeeGroupMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<CreateEmployeeGroupMutation, CreateEmployeeGroupMutationVariables>(
    CreateEmployeeGroupDocument,
    variables,
    options,
  );

export const EmployeeGroupsDocument = `
    query EmployeeGroups($pagination: PaginationArgs) {
  employeeGroups(pagination: $pagination) {
    hasNextPage
    totalCount
    edges {
      cursor
      node {
        ...EmployeeGroupFragment
      }
    }
    nodes {
      ...EmployeeGroupFragment
    }
  }
}
    ${EmployeeGroupFragmentFragmentDoc}`;

export const useEmployeeGroupsQuery = <
  TData = EmployeeGroupsQuery,
  TError = GraphqlAppError,
>(
  variables?: EmployeeGroupsQueryVariables,
  options?: Omit<
    UseQueryOptions<EmployeeGroupsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<EmployeeGroupsQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<EmployeeGroupsQuery, TError, TData>({
    queryKey:
      variables === undefined
        ? ["EmployeeGroups"]
        : ["EmployeeGroups", variables],
    queryFn: fetcher<EmployeeGroupsQuery, EmployeeGroupsQueryVariables>(
      EmployeeGroupsDocument,
      variables,
    ),
    ...options,
  });
};

useEmployeeGroupsQuery.getKey = (variables?: EmployeeGroupsQueryVariables) =>
  variables === undefined ? ["EmployeeGroups"] : ["EmployeeGroups", variables];

export const useInfiniteEmployeeGroupsQuery = <
  TData = InfiniteData<EmployeeGroupsQuery>,
  TError = GraphqlAppError,
>(
  variables: EmployeeGroupsQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<EmployeeGroupsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      EmployeeGroupsQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<EmployeeGroupsQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["EmployeeGroups.infinite"]
            : ["EmployeeGroups.infinite", variables],
        queryFn: (metaData) =>
          fetcher<EmployeeGroupsQuery, EmployeeGroupsQueryVariables>(
            EmployeeGroupsDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteEmployeeGroupsQuery.getKey = (
  variables?: EmployeeGroupsQueryVariables,
) =>
  variables === undefined
    ? ["EmployeeGroups.infinite"]
    : ["EmployeeGroups.infinite", variables];

useEmployeeGroupsQuery.fetcher = (
  variables?: EmployeeGroupsQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<EmployeeGroupsQuery, EmployeeGroupsQueryVariables>(
    EmployeeGroupsDocument,
    variables,
    options,
  );

export const CreateEmployeeDocument = `
    mutation CreateEmployee($createEmployeeInput: CreateEmployeeInput!) {
  createEmployee(createEmployeeInput: $createEmployeeInput) {
    ...EmployeeFragment
  }
}
    ${EmployeeFragmentFragmentDoc}`;

export const useCreateEmployeeMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    CreateEmployeeMutation,
    TError,
    CreateEmployeeMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    CreateEmployeeMutation,
    TError,
    CreateEmployeeMutationVariables,
    TContext
  >({
    mutationKey: ["CreateEmployee"],
    mutationFn: (variables?: CreateEmployeeMutationVariables) =>
      fetcher<CreateEmployeeMutation, CreateEmployeeMutationVariables>(
        CreateEmployeeDocument,
        variables,
      )(),
    ...options,
  });
};

useCreateEmployeeMutation.fetcher = (
  variables: CreateEmployeeMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<CreateEmployeeMutation, CreateEmployeeMutationVariables>(
    CreateEmployeeDocument,
    variables,
    options,
  );

export const EmployeeDocument = `
    query Employee($id: String!) {
  employee(id: $id) {
    ...EmployeeFragment
  }
}
    ${EmployeeFragmentFragmentDoc}`;

export const useEmployeeQuery = <
  TData = EmployeeQuery,
  TError = GraphqlAppError,
>(
  variables: EmployeeQueryVariables,
  options?: Omit<UseQueryOptions<EmployeeQuery, TError, TData>, "queryKey"> & {
    queryKey?: UseQueryOptions<EmployeeQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<EmployeeQuery, TError, TData>({
    queryKey: ["Employee", variables],
    queryFn: fetcher<EmployeeQuery, EmployeeQueryVariables>(
      EmployeeDocument,
      variables,
    ),
    ...options,
  });
};

useEmployeeQuery.getKey = (variables: EmployeeQueryVariables) => [
  "Employee",
  variables,
];

export const useInfiniteEmployeeQuery = <
  TData = InfiniteData<EmployeeQuery>,
  TError = GraphqlAppError,
>(
  variables: EmployeeQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<EmployeeQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      EmployeeQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<EmployeeQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey: optionsQueryKey ?? ["Employee.infinite", variables],
        queryFn: (metaData) =>
          fetcher<EmployeeQuery, EmployeeQueryVariables>(EmployeeDocument, {
            ...variables,
            ...(metaData.pageParam ?? {}),
          })(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteEmployeeQuery.getKey = (variables: EmployeeQueryVariables) => [
  "Employee.infinite",
  variables,
];

useEmployeeQuery.fetcher = (
  variables: EmployeeQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<EmployeeQuery, EmployeeQueryVariables>(
    EmployeeDocument,
    variables,
    options,
  );

export const CreateUserAccountDocument = `
    mutation CreateUserAccount($createUserAccountInput: CreateUserAccountInput!) {
  createUserAccount(createUserAccountInput: $createUserAccountInput) {
    ...UserAccountFragment
  }
}
    ${UserAccountFragmentFragmentDoc}`;

export const useCreateUserAccountMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    CreateUserAccountMutation,
    TError,
    CreateUserAccountMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    CreateUserAccountMutation,
    TError,
    CreateUserAccountMutationVariables,
    TContext
  >({
    mutationKey: ["CreateUserAccount"],
    mutationFn: (variables?: CreateUserAccountMutationVariables) =>
      fetcher<CreateUserAccountMutation, CreateUserAccountMutationVariables>(
        CreateUserAccountDocument,
        variables,
      )(),
    ...options,
  });
};

useCreateUserAccountMutation.fetcher = (
  variables: CreateUserAccountMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<CreateUserAccountMutation, CreateUserAccountMutationVariables>(
    CreateUserAccountDocument,
    variables,
    options,
  );

export const UserAccountDocument = `
    query UserAccount($userAccountId: String!) {
  userAccount(id: $userAccountId) {
    ...UserAccountFragment
  }
}
    ${UserAccountFragmentFragmentDoc}`;

export const useUserAccountQuery = <
  TData = UserAccountQuery,
  TError = GraphqlAppError,
>(
  variables: UserAccountQueryVariables,
  options?: Omit<
    UseQueryOptions<UserAccountQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<UserAccountQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<UserAccountQuery, TError, TData>({
    queryKey: ["UserAccount", variables],
    queryFn: fetcher<UserAccountQuery, UserAccountQueryVariables>(
      UserAccountDocument,
      variables,
    ),
    ...options,
  });
};

useUserAccountQuery.getKey = (variables: UserAccountQueryVariables) => [
  "UserAccount",
  variables,
];

export const useInfiniteUserAccountQuery = <
  TData = InfiniteData<UserAccountQuery>,
  TError = GraphqlAppError,
>(
  variables: UserAccountQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<UserAccountQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      UserAccountQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<UserAccountQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey: optionsQueryKey ?? ["UserAccount.infinite", variables],
        queryFn: (metaData) =>
          fetcher<UserAccountQuery, UserAccountQueryVariables>(
            UserAccountDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteUserAccountQuery.getKey = (variables: UserAccountQueryVariables) => [
  "UserAccount.infinite",
  variables,
];

useUserAccountQuery.fetcher = (
  variables: UserAccountQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UserAccountQuery, UserAccountQueryVariables>(
    UserAccountDocument,
    variables,
    options,
  );
