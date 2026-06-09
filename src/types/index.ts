import { GraphQLError } from "graphql";

export type GraphqlErrorCustomParams = GraphQLError & {
  extensions: {
    originalError: {
      i18nKey: string;
      params: Record<string, unknown>;
      statusCode: number;
    };
  };
};
