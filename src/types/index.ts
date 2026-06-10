import { GraphQLError } from "graphql";

export interface GraphqlOriginalError {
  i18nKey: string;
  statusCode: number;
  params?: Record<string, unknown>;
}

export type GraphqlAppError = GraphQLError & {
  extensions: GraphQLError["extensions"] & {
    originalError?: GraphqlOriginalError;
  };
};
