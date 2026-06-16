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

export interface Brand {
  __typename?: "Brand";
  code: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
}

export interface BrandConnection {
  __typename?: "BrandConnection";
  edges: Array<BrandEdge>;
  hasNextPage: Scalars["Boolean"]["output"];
  nodes: Array<Brand>;
  totalCount: Scalars["Int"]["output"];
}

export interface BrandEdge {
  __typename?: "BrandEdge";
  cursor: Scalars["String"]["output"];
  node: Brand;
}

export interface ChangePasswordInput {
  newPassword: Scalars["String"]["input"];
  oldPassword: Scalars["String"]["input"];
}

export interface CreateBrandInput {
  code: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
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

export interface CreateProductSpecificationInput {
  area?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  description?: InputMaybe<Scalars["String"]["input"]>;
  height: Scalars["Float"]["input"];
  pik: Scalars["Float"]["input"];
  shape?: InputMaybe<Scalars["String"]["input"]>;
  width: Scalars["Float"]["input"];
}

export interface CreateProductTypeInput {
  code: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
}

export interface CreateProductVariantInput {
  code: Scalars["String"]["input"];
  description?: InputMaybe<Scalars["String"]["input"]>;
  productSpecificationId: Scalars["Int"]["input"];
}

export interface CreateUserAccountInput {
  email?: InputMaybe<Scalars["String"]["input"]>;
  employeeId: Scalars["String"]["input"];
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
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
  createdBy: Scalars["String"]["output"];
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
  createBrand: Brand;
  createEmployee: Employee;
  createEmployeeGroup: EmployeeGroup;
  createProductSpecification: ProductSpecification;
  createProductType: ProductType;
  createProductVariant: ProductVariant;
  createUserAccount: UserAccount;
  removeBrand: Brand;
  removeEmployee: Employee;
  removeEmployeeGroup: EmployeeGroup;
  removeProductSpecification: ProductSpecification;
  removeProductType: ProductType;
  removeProductVariant: ProductVariant;
  removeUserAccount: UserAccount;
  signIn: Auth;
  signOut: UserToken;
  updateBrand: Brand;
  updateEmployee: Employee;
  updateEmployeeGroup: EmployeeGroup;
  updateProductSpecification: ProductSpecification;
  updateProductType: ProductType;
  updateProductVariant: ProductVariant;
  updateUserAccount: UserAccount;
}

export interface MutationChangePasswordArgs {
  changePasswordInput: ChangePasswordInput;
}

export interface MutationCreateBrandArgs {
  createBrandInput: CreateBrandInput;
}

export interface MutationCreateEmployeeArgs {
  createEmployeeInput: CreateEmployeeInput;
}

export interface MutationCreateEmployeeGroupArgs {
  createEmployeeGroupInput: CreateEmployeeGroupInput;
}

export interface MutationCreateProductSpecificationArgs {
  createProductSpecificationInput: CreateProductSpecificationInput;
}

export interface MutationCreateProductTypeArgs {
  createProductTypeInput: CreateProductTypeInput;
}

export interface MutationCreateProductVariantArgs {
  createProductVariantInput: CreateProductVariantInput;
}

export interface MutationCreateUserAccountArgs {
  createUserAccountInput: CreateUserAccountInput;
}

export interface MutationRemoveBrandArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationRemoveEmployeeArgs {
  id: Scalars["String"]["input"];
}

export interface MutationRemoveEmployeeGroupArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationRemoveProductSpecificationArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationRemoveProductTypeArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationRemoveProductVariantArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationRemoveUserAccountArgs {
  id: Scalars["Int"]["input"];
}

export interface MutationSignInArgs {
  signInInput: SignInInput;
}

export interface MutationUpdateBrandArgs {
  updateBrandInput: UpdateBrandInput;
}

export interface MutationUpdateEmployeeArgs {
  updateEmployeeInput: UpdateEmployeeInput;
}

export interface MutationUpdateEmployeeGroupArgs {
  updateEmployeeGroupInput: UpdateEmployeeGroupInput;
}

export interface MutationUpdateProductSpecificationArgs {
  updateProductSpecificationInput: UpdateProductSpecificationInput;
}

export interface MutationUpdateProductTypeArgs {
  updateProductTypeInput: UpdateProductTypeInput;
}

export interface MutationUpdateProductVariantArgs {
  updateProductVariantInput: UpdateProductVariantInput;
}

export interface MutationUpdateUserAccountArgs {
  employeeId: Scalars["String"]["input"];
  updateUserAccountInput: UpdateUserAccountInput;
}

export interface PaginationArgs {
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
}

export interface ProductSpecification {
  __typename?: "ProductSpecification";
  area?: Maybe<Scalars["Float"]["output"]>;
  code: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  description?: Maybe<Scalars["String"]["output"]>;
  height: Scalars["Float"]["output"];
  id: Scalars["Int"]["output"];
  pik: Scalars["Float"]["output"];
  shape?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  variants?: Maybe<Array<ProductVariant>>;
  width: Scalars["Float"]["output"];
}

export interface ProductSpecificationConnection {
  __typename?: "ProductSpecificationConnection";
  edges: Array<ProductSpecificationEdge>;
  hasNextPage: Scalars["Boolean"]["output"];
  nodes: Array<ProductSpecification>;
  totalCount: Scalars["Int"]["output"];
}

export interface ProductSpecificationEdge {
  __typename?: "ProductSpecificationEdge";
  cursor: Scalars["String"]["output"];
  node: ProductSpecification;
}

export interface ProductType {
  __typename?: "ProductType";
  code: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
}

export interface ProductTypeConnection {
  __typename?: "ProductTypeConnection";
  edges: Array<ProductTypeEdge>;
  hasNextPage: Scalars["Boolean"]["output"];
  nodes: Array<ProductType>;
  totalCount: Scalars["Int"]["output"];
}

export interface ProductTypeEdge {
  __typename?: "ProductTypeEdge";
  cursor: Scalars["String"]["output"];
  node: ProductType;
}

export interface ProductVariant {
  __typename?: "ProductVariant";
  code: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  description?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["Int"]["output"];
  productSpecification?: Maybe<ProductSpecification>;
  productSpecificationId: Scalars["Int"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
}

export interface ProductVariantConnection {
  __typename?: "ProductVariantConnection";
  edges: Array<ProductVariantEdge>;
  hasNextPage: Scalars["Boolean"]["output"];
  nodes: Array<ProductVariant>;
  totalCount: Scalars["Int"]["output"];
}

export interface ProductVariantEdge {
  __typename?: "ProductVariantEdge";
  cursor: Scalars["String"]["output"];
  node: ProductVariant;
}

export interface Query {
  __typename?: "Query";
  brand: Brand;
  brands: BrandConnection;
  employee: Employee;
  employeeGroup: EmployeeGroup;
  employeeGroups: EmployeeGroupConnection;
  employees: EmployeeConnection;
  me: UserAccount;
  productSpecification: ProductSpecification;
  productSpecifications: ProductSpecificationConnection;
  productType: ProductType;
  productTypes: ProductTypeConnection;
  productVariant: ProductVariant;
  productVariants: ProductVariantConnection;
  refreshToken: Auth;
  userAccount: UserAccount;
  userAccounts: UserAccountConnection;
}

export interface QueryBrandArgs {
  id: Scalars["Int"]["input"];
}

export interface QueryBrandsArgs {
  pagination?: InputMaybe<PaginationArgs>;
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

export interface QueryProductSpecificationArgs {
  id: Scalars["Int"]["input"];
}

export interface QueryProductSpecificationsArgs {
  pagination?: InputMaybe<PaginationArgs>;
  search?: InputMaybe<Scalars["String"]["input"]>;
}

export interface QueryProductTypeArgs {
  id: Scalars["Int"]["input"];
}

export interface QueryProductTypesArgs {
  pagination?: InputMaybe<PaginationArgs>;
}

export interface QueryProductVariantArgs {
  id: Scalars["Int"]["input"];
}

export interface QueryProductVariantsArgs {
  pagination?: InputMaybe<PaginationArgs>;
  productSpecificationId?: InputMaybe<Scalars["Int"]["input"]>;
}

export interface QueryUserAccountArgs {
  id: Scalars["String"]["input"];
}

export interface QueryUserAccountsArgs {
  pagination?: InputMaybe<PaginationArgs>;
}

export interface SignInInput {
  password: Scalars["String"]["input"];
  username: Scalars["String"]["input"];
}

export interface UpdateBrandInput {
  code?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["Int"]["input"];
  name?: InputMaybe<Scalars["String"]["input"]>;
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

export interface UpdateProductSpecificationInput {
  area?: InputMaybe<Scalars["Float"]["input"]>;
  code?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  height?: InputMaybe<Scalars["Float"]["input"]>;
  id: Scalars["Int"]["input"];
  pik?: InputMaybe<Scalars["Float"]["input"]>;
  shape?: InputMaybe<Scalars["String"]["input"]>;
  width?: InputMaybe<Scalars["Float"]["input"]>;
}

export interface UpdateProductTypeInput {
  code?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["Int"]["input"];
  name?: InputMaybe<Scalars["String"]["input"]>;
}

export interface UpdateProductVariantInput {
  code?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["Int"]["input"];
  productSpecificationId?: InputMaybe<Scalars["Int"]["input"]>;
}

export interface UpdateUserAccountInput {
  email?: InputMaybe<Scalars["String"]["input"]>;
  employeeId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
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

export interface CreateBrandInput {
  code: string;
  name: string;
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

export interface CreateProductSpecificationInput {
  area?: number | null | undefined;
  code: string;
  description?: string | null | undefined;
  height: number;
  pik: number;
  shape?: string | null | undefined;
  width: number;
}

export interface CreateProductTypeInput {
  code: string;
  name: string;
}

export interface CreateProductVariantInput {
  code: string;
  description?: string | null | undefined;
  productSpecificationId: number;
}

export interface CreateUserAccountInput {
  email?: string | null | undefined;
  employeeId: string;
  isActive?: boolean | null | undefined;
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

export interface UpdateBrandInput {
  code?: string | null | undefined;
  id: number;
  name?: string | null | undefined;
}

export interface UpdateEmployeeGroupInput {
  code?: string | null | undefined;
  id: number;
  name?: string | null | undefined;
}

export interface UpdateEmployeeInput {
  employeeGroupId?: number | null | undefined;
  firstName?: string | null | undefined;
  id: string;
  isActive?: boolean | null | undefined;
  lastName?: string | null | undefined;
}

export interface UpdateProductSpecificationInput {
  area?: number | null | undefined;
  code?: string | null | undefined;
  description?: string | null | undefined;
  height?: number | null | undefined;
  id: number;
  pik?: number | null | undefined;
  shape?: string | null | undefined;
  width?: number | null | undefined;
}

export interface UpdateProductTypeInput {
  code?: string | null | undefined;
  id: number;
  name?: string | null | undefined;
}

export interface UpdateProductVariantInput {
  code?: string | null | undefined;
  description?: string | null | undefined;
  id: number;
  productSpecificationId?: number | null | undefined;
}

export interface UpdateUserAccountInput {
  email?: string | null | undefined;
  employeeId?: string | null | undefined;
  isActive?: boolean | null | undefined;
  password?: string | null | undefined;
  username?: string | null | undefined;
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

export type BrandFragmentFragment = {
  id: number;
  code: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type BrandsQueryVariables = Exact<{
  pagination?: PaginationArgs | null | undefined;
}>;

export interface BrandsQuery {
  brands: {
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

export type CreateBrandMutationVariables = Exact<{
  createBrandInput: CreateBrandInput;
}>;

export interface CreateBrandMutation {
  createBrand: {
    id: number;
    code: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
}

export type UpdateBrandMutationVariables = Exact<{
  updateBrandInput: UpdateBrandInput;
}>;

export interface UpdateBrandMutation {
  updateBrand: {
    id: number;
    code: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
}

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

export type UpdateEmployeeGroupMutationVariables = Exact<{
  updateEmployeeGroupInput: UpdateEmployeeGroupInput;
}>;

export interface UpdateEmployeeGroupMutation {
  updateEmployeeGroup: {
    id: number;
    code: string;
    name: string;
    createdAt: string;
    updatedAt: string;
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

export type EmployeesQueryVariables = Exact<{
  pagination?: PaginationArgs | null | undefined;
}>;

export interface EmployeesQuery {
  employees: {
    hasNextPage: boolean;
    totalCount: number;
    nodes: Array<{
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
    }>;
  };
}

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

export type UpdateEmployeeMutationVariables = Exact<{
  updateEmployeeInput: UpdateEmployeeInput;
}>;

export interface UpdateEmployeeMutation {
  updateEmployee: {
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

export type CreateProductSpecMutationVariables = Exact<{
  createProductSpecificationInput: CreateProductSpecificationInput;
}>;

export interface CreateProductSpecMutation {
  createProductSpecification: {
    id: number;
    code: string;
    area: number | null;
    width: number;
    height: number;
    shape: string | null;
    pik: number;
    description: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export type ProductSpecQueryVariables = Exact<{
  id: number;
}>;

export interface ProductSpecQuery {
  productSpecification: {
    id: number;
    code: string;
    width: number;
    height: number;
    area: number | null;
    pik: number;
    shape: string | null;
    description: string | null;
    createdAt: string;
    updatedAt: string;
    variants: Array<{
      id: number;
      code: string;
      description: string | null;
      productSpecificationId: number;
      createdAt: string;
      updatedAt: string;
      productSpecification: { id: number; code: string } | null;
    }> | null;
  };
}

export type ProductSpecFragmentFragment = {
  id: number;
  code: string;
  area: number | null;
  width: number;
  height: number;
  shape: string | null;
  pik: number;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ProductSpecsQueryVariables = Exact<{
  pagination?: PaginationArgs | null | undefined;
  search?: string | null | undefined;
}>;

export interface ProductSpecsQuery {
  productSpecifications: {
    hasNextPage: boolean;
    totalCount: number;
    nodes: Array<{
      id: number;
      code: string;
      area: number | null;
      width: number;
      height: number;
      shape: string | null;
      pik: number;
      description: string | null;
      createdAt: string;
      updatedAt: string;
    }>;
  };
}

export type UpdateProductSpecMutationVariables = Exact<{
  updateProductSpecificationInput: UpdateProductSpecificationInput;
}>;

export interface UpdateProductSpecMutation {
  updateProductSpecification: {
    id: number;
    code: string;
    area: number | null;
    width: number;
    height: number;
    shape: string | null;
    pik: number;
    description: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export type CreateProductTypeMutationVariables = Exact<{
  createProductTypeInput: CreateProductTypeInput;
}>;

export interface CreateProductTypeMutation {
  createProductType: {
    id: number;
    code: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
}

export type ProductTypeFragmentFragment = {
  id: number;
  code: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type ProductTypesQueryVariables = Exact<{
  pagination?: PaginationArgs | null | undefined;
}>;

export interface ProductTypesQuery {
  productTypes: {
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

export type UpdateProductTypeMutationVariables = Exact<{
  updateProductTypeInput: UpdateProductTypeInput;
}>;

export interface UpdateProductTypeMutation {
  updateProductType: {
    id: number;
    code: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
}

export type CreateProductVariantMutationVariables = Exact<{
  createProductVariantInput: CreateProductVariantInput;
}>;

export interface CreateProductVariantMutation {
  createProductVariant: {
    id: number;
    code: string;
    description: string | null;
    productSpecificationId: number;
    createdAt: string;
    updatedAt: string;
    productSpecification: { id: number; code: string } | null;
  };
}

export type ProductVariantFragmentFragment = {
  id: number;
  code: string;
  description: string | null;
  productSpecificationId: number;
  createdAt: string;
  updatedAt: string;
  productSpecification: { id: number; code: string } | null;
};

export type ProductVariantsQueryVariables = Exact<{
  pagination?: PaginationArgs | null | undefined;
  productSpecificationId?: number | null | undefined;
}>;

export interface ProductVariantsQuery {
  productVariants: {
    hasNextPage: boolean;
    totalCount: number;
    nodes: Array<{
      id: number;
      code: string;
      description: string | null;
      productSpecificationId: number;
      createdAt: string;
      updatedAt: string;
      productSpecification: { id: number; code: string } | null;
    }>;
  };
}

export type UpdateProductVariantMutationVariables = Exact<{
  updateProductVariantInput: UpdateProductVariantInput;
}>;

export interface UpdateProductVariantMutation {
  updateProductVariant: {
    id: number;
    code: string;
    description: string | null;
    productSpecificationId: number;
    createdAt: string;
    updatedAt: string;
    productSpecification: { id: number; code: string } | null;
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

export type UpdateUserAccountMutationVariables = Exact<{
  employeeId: string;
  updateUserAccountInput: UpdateUserAccountInput;
}>;

export interface UpdateUserAccountMutation {
  updateUserAccount: {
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

export type UserAccountsQueryVariables = Exact<{
  pagination?: PaginationArgs | null | undefined;
}>;

export interface UserAccountsQuery {
  userAccounts: {
    hasNextPage: boolean;
    totalCount: number;
    nodes: Array<{
      id: number;
      employeeId: string;
      username: string;
      email: string | null;
      isActive: boolean;
      employee: { id: string; firstName: string; lastName: string };
    }>;
  };
}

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
export const BrandFragmentFragmentDoc = `
    fragment BrandFragment on Brand {
  id
  code
  name
  createdAt
  updatedAt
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
export const ProductSpecFragmentFragmentDoc = `
    fragment ProductSpecFragment on ProductSpecification {
  id
  code
  area
  width
  height
  shape
  pik
  description
  createdAt
  updatedAt
}
    `;
export const ProductTypeFragmentFragmentDoc = `
    fragment ProductTypeFragment on ProductType {
  id
  code
  name
  createdAt
  updatedAt
}
    `;
export const ProductVariantFragmentFragmentDoc = `
    fragment ProductVariantFragment on ProductVariant {
  id
  code
  description
  productSpecificationId
  productSpecification {
    id
    code
  }
  createdAt
  updatedAt
}
    `;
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

export const BrandsDocument = `
    query Brands($pagination: PaginationArgs) {
  brands(pagination: $pagination) {
    hasNextPage
    totalCount
    edges {
      cursor
      node {
        ...BrandFragment
      }
    }
    nodes {
      ...BrandFragment
    }
  }
}
    ${BrandFragmentFragmentDoc}`;

export const useBrandsQuery = <TData = BrandsQuery, TError = GraphqlAppError>(
  variables?: BrandsQueryVariables,
  options?: Omit<UseQueryOptions<BrandsQuery, TError, TData>, "queryKey"> & {
    queryKey?: UseQueryOptions<BrandsQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<BrandsQuery, TError, TData>({
    queryKey: variables === undefined ? ["Brands"] : ["Brands", variables],
    queryFn: fetcher<BrandsQuery, BrandsQueryVariables>(
      BrandsDocument,
      variables,
    ),
    ...options,
  });
};

useBrandsQuery.getKey = (variables?: BrandsQueryVariables) =>
  variables === undefined ? ["Brands"] : ["Brands", variables];

export const useInfiniteBrandsQuery = <
  TData = InfiniteData<BrandsQuery>,
  TError = GraphqlAppError,
>(
  variables: BrandsQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<BrandsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<BrandsQuery, TError, TData>["queryKey"];
  },
) => {
  return useInfiniteQuery<BrandsQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["Brands.infinite"]
            : ["Brands.infinite", variables],
        queryFn: (metaData) =>
          fetcher<BrandsQuery, BrandsQueryVariables>(BrandsDocument, {
            ...variables,
            ...(metaData.pageParam ?? {}),
          })(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteBrandsQuery.getKey = (variables?: BrandsQueryVariables) =>
  variables === undefined
    ? ["Brands.infinite"]
    : ["Brands.infinite", variables];

useBrandsQuery.fetcher = (
  variables?: BrandsQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<BrandsQuery, BrandsQueryVariables>(
    BrandsDocument,
    variables,
    options,
  );

export const CreateBrandDocument = `
    mutation CreateBrand($createBrandInput: CreateBrandInput!) {
  createBrand(createBrandInput: $createBrandInput) {
    ...BrandFragment
  }
}
    ${BrandFragmentFragmentDoc}`;

export const useCreateBrandMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    CreateBrandMutation,
    TError,
    CreateBrandMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    CreateBrandMutation,
    TError,
    CreateBrandMutationVariables,
    TContext
  >({
    mutationKey: ["CreateBrand"],
    mutationFn: (variables?: CreateBrandMutationVariables) =>
      fetcher<CreateBrandMutation, CreateBrandMutationVariables>(
        CreateBrandDocument,
        variables,
      )(),
    ...options,
  });
};

useCreateBrandMutation.fetcher = (
  variables: CreateBrandMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<CreateBrandMutation, CreateBrandMutationVariables>(
    CreateBrandDocument,
    variables,
    options,
  );

export const UpdateBrandDocument = `
    mutation UpdateBrand($updateBrandInput: UpdateBrandInput!) {
  updateBrand(updateBrandInput: $updateBrandInput) {
    ...BrandFragment
  }
}
    ${BrandFragmentFragmentDoc}`;

export const useUpdateBrandMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    UpdateBrandMutation,
    TError,
    UpdateBrandMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    UpdateBrandMutation,
    TError,
    UpdateBrandMutationVariables,
    TContext
  >({
    mutationKey: ["UpdateBrand"],
    mutationFn: (variables?: UpdateBrandMutationVariables) =>
      fetcher<UpdateBrandMutation, UpdateBrandMutationVariables>(
        UpdateBrandDocument,
        variables,
      )(),
    ...options,
  });
};

useUpdateBrandMutation.fetcher = (
  variables: UpdateBrandMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UpdateBrandMutation, UpdateBrandMutationVariables>(
    UpdateBrandDocument,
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

export const UpdateEmployeeGroupDocument = `
    mutation UpdateEmployeeGroup($updateEmployeeGroupInput: UpdateEmployeeGroupInput!) {
  updateEmployeeGroup(updateEmployeeGroupInput: $updateEmployeeGroupInput) {
    ...EmployeeGroupFragment
  }
}
    ${EmployeeGroupFragmentFragmentDoc}`;

export const useUpdateEmployeeGroupMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    UpdateEmployeeGroupMutation,
    TError,
    UpdateEmployeeGroupMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    UpdateEmployeeGroupMutation,
    TError,
    UpdateEmployeeGroupMutationVariables,
    TContext
  >({
    mutationKey: ["UpdateEmployeeGroup"],
    mutationFn: (variables?: UpdateEmployeeGroupMutationVariables) =>
      fetcher<
        UpdateEmployeeGroupMutation,
        UpdateEmployeeGroupMutationVariables
      >(UpdateEmployeeGroupDocument, variables)(),
    ...options,
  });
};

useUpdateEmployeeGroupMutation.fetcher = (
  variables: UpdateEmployeeGroupMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UpdateEmployeeGroupMutation, UpdateEmployeeGroupMutationVariables>(
    UpdateEmployeeGroupDocument,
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

export const EmployeesDocument = `
    query Employees($pagination: PaginationArgs) {
  employees(pagination: $pagination) {
    hasNextPage
    totalCount
    nodes {
      ...EmployeeFragment
    }
  }
}
    ${EmployeeFragmentFragmentDoc}`;

export const useEmployeesQuery = <
  TData = EmployeesQuery,
  TError = GraphqlAppError,
>(
  variables?: EmployeesQueryVariables,
  options?: Omit<UseQueryOptions<EmployeesQuery, TError, TData>, "queryKey"> & {
    queryKey?: UseQueryOptions<EmployeesQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<EmployeesQuery, TError, TData>({
    queryKey:
      variables === undefined ? ["Employees"] : ["Employees", variables],
    queryFn: fetcher<EmployeesQuery, EmployeesQueryVariables>(
      EmployeesDocument,
      variables,
    ),
    ...options,
  });
};

useEmployeesQuery.getKey = (variables?: EmployeesQueryVariables) =>
  variables === undefined ? ["Employees"] : ["Employees", variables];

export const useInfiniteEmployeesQuery = <
  TData = InfiniteData<EmployeesQuery>,
  TError = GraphqlAppError,
>(
  variables: EmployeesQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<EmployeesQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      EmployeesQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<EmployeesQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["Employees.infinite"]
            : ["Employees.infinite", variables],
        queryFn: (metaData) =>
          fetcher<EmployeesQuery, EmployeesQueryVariables>(EmployeesDocument, {
            ...variables,
            ...(metaData.pageParam ?? {}),
          })(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteEmployeesQuery.getKey = (variables?: EmployeesQueryVariables) =>
  variables === undefined
    ? ["Employees.infinite"]
    : ["Employees.infinite", variables];

useEmployeesQuery.fetcher = (
  variables?: EmployeesQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<EmployeesQuery, EmployeesQueryVariables>(
    EmployeesDocument,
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

export const UpdateEmployeeDocument = `
    mutation UpdateEmployee($updateEmployeeInput: UpdateEmployeeInput!) {
  updateEmployee(updateEmployeeInput: $updateEmployeeInput) {
    ...EmployeeFragment
  }
}
    ${EmployeeFragmentFragmentDoc}`;

export const useUpdateEmployeeMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    UpdateEmployeeMutation,
    TError,
    UpdateEmployeeMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    UpdateEmployeeMutation,
    TError,
    UpdateEmployeeMutationVariables,
    TContext
  >({
    mutationKey: ["UpdateEmployee"],
    mutationFn: (variables?: UpdateEmployeeMutationVariables) =>
      fetcher<UpdateEmployeeMutation, UpdateEmployeeMutationVariables>(
        UpdateEmployeeDocument,
        variables,
      )(),
    ...options,
  });
};

useUpdateEmployeeMutation.fetcher = (
  variables: UpdateEmployeeMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UpdateEmployeeMutation, UpdateEmployeeMutationVariables>(
    UpdateEmployeeDocument,
    variables,
    options,
  );

export const CreateProductSpecDocument = `
    mutation CreateProductSpec($createProductSpecificationInput: CreateProductSpecificationInput!) {
  createProductSpecification(
    createProductSpecificationInput: $createProductSpecificationInput
  ) {
    ...ProductSpecFragment
  }
}
    ${ProductSpecFragmentFragmentDoc}`;

export const useCreateProductSpecMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    CreateProductSpecMutation,
    TError,
    CreateProductSpecMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    CreateProductSpecMutation,
    TError,
    CreateProductSpecMutationVariables,
    TContext
  >({
    mutationKey: ["CreateProductSpec"],
    mutationFn: (variables?: CreateProductSpecMutationVariables) =>
      fetcher<CreateProductSpecMutation, CreateProductSpecMutationVariables>(
        CreateProductSpecDocument,
        variables,
      )(),
    ...options,
  });
};

useCreateProductSpecMutation.fetcher = (
  variables: CreateProductSpecMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<CreateProductSpecMutation, CreateProductSpecMutationVariables>(
    CreateProductSpecDocument,
    variables,
    options,
  );

export const ProductSpecDocument = `
    query ProductSpec($id: Int!) {
  productSpecification(id: $id) {
    id
    code
    width
    height
    area
    pik
    shape
    description
    createdAt
    updatedAt
    variants {
      ...ProductVariantFragment
    }
  }
}
    ${ProductVariantFragmentFragmentDoc}`;

export const useProductSpecQuery = <
  TData = ProductSpecQuery,
  TError = GraphqlAppError,
>(
  variables: ProductSpecQueryVariables,
  options?: Omit<
    UseQueryOptions<ProductSpecQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<ProductSpecQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<ProductSpecQuery, TError, TData>({
    queryKey: ["ProductSpec", variables],
    queryFn: fetcher<ProductSpecQuery, ProductSpecQueryVariables>(
      ProductSpecDocument,
      variables,
    ),
    ...options,
  });
};

useProductSpecQuery.getKey = (variables: ProductSpecQueryVariables) => [
  "ProductSpec",
  variables,
];

export const useInfiniteProductSpecQuery = <
  TData = InfiniteData<ProductSpecQuery>,
  TError = GraphqlAppError,
>(
  variables: ProductSpecQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<ProductSpecQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      ProductSpecQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<ProductSpecQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey: optionsQueryKey ?? ["ProductSpec.infinite", variables],
        queryFn: (metaData) =>
          fetcher<ProductSpecQuery, ProductSpecQueryVariables>(
            ProductSpecDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteProductSpecQuery.getKey = (variables: ProductSpecQueryVariables) => [
  "ProductSpec.infinite",
  variables,
];

useProductSpecQuery.fetcher = (
  variables: ProductSpecQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<ProductSpecQuery, ProductSpecQueryVariables>(
    ProductSpecDocument,
    variables,
    options,
  );

export const ProductSpecsDocument = `
    query ProductSpecs($pagination: PaginationArgs, $search: String) {
  productSpecifications(pagination: $pagination, search: $search) {
    hasNextPage
    totalCount
    nodes {
      ...ProductSpecFragment
    }
  }
}
    ${ProductSpecFragmentFragmentDoc}`;

export const useProductSpecsQuery = <
  TData = ProductSpecsQuery,
  TError = GraphqlAppError,
>(
  variables?: ProductSpecsQueryVariables,
  options?: Omit<
    UseQueryOptions<ProductSpecsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<ProductSpecsQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<ProductSpecsQuery, TError, TData>({
    queryKey:
      variables === undefined ? ["ProductSpecs"] : ["ProductSpecs", variables],
    queryFn: fetcher<ProductSpecsQuery, ProductSpecsQueryVariables>(
      ProductSpecsDocument,
      variables,
    ),
    ...options,
  });
};

useProductSpecsQuery.getKey = (variables?: ProductSpecsQueryVariables) =>
  variables === undefined ? ["ProductSpecs"] : ["ProductSpecs", variables];

export const useInfiniteProductSpecsQuery = <
  TData = InfiniteData<ProductSpecsQuery>,
  TError = GraphqlAppError,
>(
  variables: ProductSpecsQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<ProductSpecsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      ProductSpecsQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<ProductSpecsQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["ProductSpecs.infinite"]
            : ["ProductSpecs.infinite", variables],
        queryFn: (metaData) =>
          fetcher<ProductSpecsQuery, ProductSpecsQueryVariables>(
            ProductSpecsDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteProductSpecsQuery.getKey = (
  variables?: ProductSpecsQueryVariables,
) =>
  variables === undefined
    ? ["ProductSpecs.infinite"]
    : ["ProductSpecs.infinite", variables];

useProductSpecsQuery.fetcher = (
  variables?: ProductSpecsQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<ProductSpecsQuery, ProductSpecsQueryVariables>(
    ProductSpecsDocument,
    variables,
    options,
  );

export const UpdateProductSpecDocument = `
    mutation UpdateProductSpec($updateProductSpecificationInput: UpdateProductSpecificationInput!) {
  updateProductSpecification(
    updateProductSpecificationInput: $updateProductSpecificationInput
  ) {
    ...ProductSpecFragment
  }
}
    ${ProductSpecFragmentFragmentDoc}`;

export const useUpdateProductSpecMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    UpdateProductSpecMutation,
    TError,
    UpdateProductSpecMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    UpdateProductSpecMutation,
    TError,
    UpdateProductSpecMutationVariables,
    TContext
  >({
    mutationKey: ["UpdateProductSpec"],
    mutationFn: (variables?: UpdateProductSpecMutationVariables) =>
      fetcher<UpdateProductSpecMutation, UpdateProductSpecMutationVariables>(
        UpdateProductSpecDocument,
        variables,
      )(),
    ...options,
  });
};

useUpdateProductSpecMutation.fetcher = (
  variables: UpdateProductSpecMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UpdateProductSpecMutation, UpdateProductSpecMutationVariables>(
    UpdateProductSpecDocument,
    variables,
    options,
  );

export const CreateProductTypeDocument = `
    mutation CreateProductType($createProductTypeInput: CreateProductTypeInput!) {
  createProductType(createProductTypeInput: $createProductTypeInput) {
    ...ProductTypeFragment
  }
}
    ${ProductTypeFragmentFragmentDoc}`;

export const useCreateProductTypeMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    CreateProductTypeMutation,
    TError,
    CreateProductTypeMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    CreateProductTypeMutation,
    TError,
    CreateProductTypeMutationVariables,
    TContext
  >({
    mutationKey: ["CreateProductType"],
    mutationFn: (variables?: CreateProductTypeMutationVariables) =>
      fetcher<CreateProductTypeMutation, CreateProductTypeMutationVariables>(
        CreateProductTypeDocument,
        variables,
      )(),
    ...options,
  });
};

useCreateProductTypeMutation.fetcher = (
  variables: CreateProductTypeMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<CreateProductTypeMutation, CreateProductTypeMutationVariables>(
    CreateProductTypeDocument,
    variables,
    options,
  );

export const ProductTypesDocument = `
    query ProductTypes($pagination: PaginationArgs) {
  productTypes(pagination: $pagination) {
    hasNextPage
    totalCount
    edges {
      cursor
      node {
        ...ProductTypeFragment
      }
    }
    nodes {
      ...ProductTypeFragment
    }
  }
}
    ${ProductTypeFragmentFragmentDoc}`;

export const useProductTypesQuery = <
  TData = ProductTypesQuery,
  TError = GraphqlAppError,
>(
  variables?: ProductTypesQueryVariables,
  options?: Omit<
    UseQueryOptions<ProductTypesQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<ProductTypesQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<ProductTypesQuery, TError, TData>({
    queryKey:
      variables === undefined ? ["ProductTypes"] : ["ProductTypes", variables],
    queryFn: fetcher<ProductTypesQuery, ProductTypesQueryVariables>(
      ProductTypesDocument,
      variables,
    ),
    ...options,
  });
};

useProductTypesQuery.getKey = (variables?: ProductTypesQueryVariables) =>
  variables === undefined ? ["ProductTypes"] : ["ProductTypes", variables];

export const useInfiniteProductTypesQuery = <
  TData = InfiniteData<ProductTypesQuery>,
  TError = GraphqlAppError,
>(
  variables: ProductTypesQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<ProductTypesQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      ProductTypesQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<ProductTypesQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["ProductTypes.infinite"]
            : ["ProductTypes.infinite", variables],
        queryFn: (metaData) =>
          fetcher<ProductTypesQuery, ProductTypesQueryVariables>(
            ProductTypesDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteProductTypesQuery.getKey = (
  variables?: ProductTypesQueryVariables,
) =>
  variables === undefined
    ? ["ProductTypes.infinite"]
    : ["ProductTypes.infinite", variables];

useProductTypesQuery.fetcher = (
  variables?: ProductTypesQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<ProductTypesQuery, ProductTypesQueryVariables>(
    ProductTypesDocument,
    variables,
    options,
  );

export const UpdateProductTypeDocument = `
    mutation UpdateProductType($updateProductTypeInput: UpdateProductTypeInput!) {
  updateProductType(updateProductTypeInput: $updateProductTypeInput) {
    ...ProductTypeFragment
  }
}
    ${ProductTypeFragmentFragmentDoc}`;

export const useUpdateProductTypeMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    UpdateProductTypeMutation,
    TError,
    UpdateProductTypeMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    UpdateProductTypeMutation,
    TError,
    UpdateProductTypeMutationVariables,
    TContext
  >({
    mutationKey: ["UpdateProductType"],
    mutationFn: (variables?: UpdateProductTypeMutationVariables) =>
      fetcher<UpdateProductTypeMutation, UpdateProductTypeMutationVariables>(
        UpdateProductTypeDocument,
        variables,
      )(),
    ...options,
  });
};

useUpdateProductTypeMutation.fetcher = (
  variables: UpdateProductTypeMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UpdateProductTypeMutation, UpdateProductTypeMutationVariables>(
    UpdateProductTypeDocument,
    variables,
    options,
  );

export const CreateProductVariantDocument = `
    mutation CreateProductVariant($createProductVariantInput: CreateProductVariantInput!) {
  createProductVariant(createProductVariantInput: $createProductVariantInput) {
    ...ProductVariantFragment
  }
}
    ${ProductVariantFragmentFragmentDoc}`;

export const useCreateProductVariantMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    CreateProductVariantMutation,
    TError,
    CreateProductVariantMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    CreateProductVariantMutation,
    TError,
    CreateProductVariantMutationVariables,
    TContext
  >({
    mutationKey: ["CreateProductVariant"],
    mutationFn: (variables?: CreateProductVariantMutationVariables) =>
      fetcher<
        CreateProductVariantMutation,
        CreateProductVariantMutationVariables
      >(CreateProductVariantDocument, variables)(),
    ...options,
  });
};

useCreateProductVariantMutation.fetcher = (
  variables: CreateProductVariantMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<CreateProductVariantMutation, CreateProductVariantMutationVariables>(
    CreateProductVariantDocument,
    variables,
    options,
  );

export const ProductVariantsDocument = `
    query ProductVariants($pagination: PaginationArgs, $productSpecificationId: Int) {
  productVariants(
    pagination: $pagination
    productSpecificationId: $productSpecificationId
  ) {
    hasNextPage
    totalCount
    nodes {
      ...ProductVariantFragment
    }
  }
}
    ${ProductVariantFragmentFragmentDoc}`;

export const useProductVariantsQuery = <
  TData = ProductVariantsQuery,
  TError = GraphqlAppError,
>(
  variables?: ProductVariantsQueryVariables,
  options?: Omit<
    UseQueryOptions<ProductVariantsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<ProductVariantsQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<ProductVariantsQuery, TError, TData>({
    queryKey:
      variables === undefined
        ? ["ProductVariants"]
        : ["ProductVariants", variables],
    queryFn: fetcher<ProductVariantsQuery, ProductVariantsQueryVariables>(
      ProductVariantsDocument,
      variables,
    ),
    ...options,
  });
};

useProductVariantsQuery.getKey = (variables?: ProductVariantsQueryVariables) =>
  variables === undefined
    ? ["ProductVariants"]
    : ["ProductVariants", variables];

export const useInfiniteProductVariantsQuery = <
  TData = InfiniteData<ProductVariantsQuery>,
  TError = GraphqlAppError,
>(
  variables: ProductVariantsQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<ProductVariantsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      ProductVariantsQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<ProductVariantsQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["ProductVariants.infinite"]
            : ["ProductVariants.infinite", variables],
        queryFn: (metaData) =>
          fetcher<ProductVariantsQuery, ProductVariantsQueryVariables>(
            ProductVariantsDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteProductVariantsQuery.getKey = (
  variables?: ProductVariantsQueryVariables,
) =>
  variables === undefined
    ? ["ProductVariants.infinite"]
    : ["ProductVariants.infinite", variables];

useProductVariantsQuery.fetcher = (
  variables?: ProductVariantsQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<ProductVariantsQuery, ProductVariantsQueryVariables>(
    ProductVariantsDocument,
    variables,
    options,
  );

export const UpdateProductVariantDocument = `
    mutation UpdateProductVariant($updateProductVariantInput: UpdateProductVariantInput!) {
  updateProductVariant(updateProductVariantInput: $updateProductVariantInput) {
    ...ProductVariantFragment
  }
}
    ${ProductVariantFragmentFragmentDoc}`;

export const useUpdateProductVariantMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    UpdateProductVariantMutation,
    TError,
    UpdateProductVariantMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    UpdateProductVariantMutation,
    TError,
    UpdateProductVariantMutationVariables,
    TContext
  >({
    mutationKey: ["UpdateProductVariant"],
    mutationFn: (variables?: UpdateProductVariantMutationVariables) =>
      fetcher<
        UpdateProductVariantMutation,
        UpdateProductVariantMutationVariables
      >(UpdateProductVariantDocument, variables)(),
    ...options,
  });
};

useUpdateProductVariantMutation.fetcher = (
  variables: UpdateProductVariantMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UpdateProductVariantMutation, UpdateProductVariantMutationVariables>(
    UpdateProductVariantDocument,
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

export const UpdateUserAccountDocument = `
    mutation UpdateUserAccount($employeeId: String!, $updateUserAccountInput: UpdateUserAccountInput!) {
  updateUserAccount(
    employeeId: $employeeId
    updateUserAccountInput: $updateUserAccountInput
  ) {
    ...UserAccountFragment
  }
}
    ${UserAccountFragmentFragmentDoc}`;

export const useUpdateUserAccountMutation = <
  TError = GraphqlAppError,
  TContext = unknown,
>(
  options?: UseMutationOptions<
    UpdateUserAccountMutation,
    TError,
    UpdateUserAccountMutationVariables,
    TContext
  >,
) => {
  return useMutation<
    UpdateUserAccountMutation,
    TError,
    UpdateUserAccountMutationVariables,
    TContext
  >({
    mutationKey: ["UpdateUserAccount"],
    mutationFn: (variables?: UpdateUserAccountMutationVariables) =>
      fetcher<UpdateUserAccountMutation, UpdateUserAccountMutationVariables>(
        UpdateUserAccountDocument,
        variables,
      )(),
    ...options,
  });
};

useUpdateUserAccountMutation.fetcher = (
  variables: UpdateUserAccountMutationVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UpdateUserAccountMutation, UpdateUserAccountMutationVariables>(
    UpdateUserAccountDocument,
    variables,
    options,
  );

export const UserAccountsDocument = `
    query UserAccounts($pagination: PaginationArgs) {
  userAccounts(pagination: $pagination) {
    hasNextPage
    totalCount
    nodes {
      ...UserAccountFragment
    }
  }
}
    ${UserAccountFragmentFragmentDoc}`;

export const useUserAccountsQuery = <
  TData = UserAccountsQuery,
  TError = GraphqlAppError,
>(
  variables?: UserAccountsQueryVariables,
  options?: Omit<
    UseQueryOptions<UserAccountsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseQueryOptions<UserAccountsQuery, TError, TData>["queryKey"];
  },
) => {
  return useQuery<UserAccountsQuery, TError, TData>({
    queryKey:
      variables === undefined ? ["UserAccounts"] : ["UserAccounts", variables],
    queryFn: fetcher<UserAccountsQuery, UserAccountsQueryVariables>(
      UserAccountsDocument,
      variables,
    ),
    ...options,
  });
};

useUserAccountsQuery.getKey = (variables?: UserAccountsQueryVariables) =>
  variables === undefined ? ["UserAccounts"] : ["UserAccounts", variables];

export const useInfiniteUserAccountsQuery = <
  TData = InfiniteData<UserAccountsQuery>,
  TError = GraphqlAppError,
>(
  variables: UserAccountsQueryVariables,
  options: Omit<
    UseInfiniteQueryOptions<UserAccountsQuery, TError, TData>,
    "queryKey"
  > & {
    queryKey?: UseInfiniteQueryOptions<
      UserAccountsQuery,
      TError,
      TData
    >["queryKey"];
  },
) => {
  return useInfiniteQuery<UserAccountsQuery, TError, TData>(
    (() => {
      const { queryKey: optionsQueryKey, ...restOptions } = options;
      return {
        queryKey:
          (optionsQueryKey ?? variables === undefined)
            ? ["UserAccounts.infinite"]
            : ["UserAccounts.infinite", variables],
        queryFn: (metaData) =>
          fetcher<UserAccountsQuery, UserAccountsQueryVariables>(
            UserAccountsDocument,
            { ...variables, ...(metaData.pageParam ?? {}) },
          )(),
        ...restOptions,
      };
    })(),
  );
};

useInfiniteUserAccountsQuery.getKey = (
  variables?: UserAccountsQueryVariables,
) =>
  variables === undefined
    ? ["UserAccounts.infinite"]
    : ["UserAccounts.infinite", variables];

useUserAccountsQuery.fetcher = (
  variables?: UserAccountsQueryVariables,
  options?: RequestInit["headers"],
) =>
  fetcher<UserAccountsQuery, UserAccountsQueryVariables>(
    UserAccountsDocument,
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
