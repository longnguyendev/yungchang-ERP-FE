import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "http://localhost:3000/graphql",
  documents: ["./src/graphql/**/*.graphql"],
  overwrite: true,
  ignoreNoDocuments: true,
  generates: {
    "./src/generated/index.ts": {
      plugins: [
        {
          add: {
            content: "import { RequestInit } from '@/helpers';",
          },
        },
        {
          add: {
            content: "import { GraphqlErrorCustomParams } from '@/types';",
          },
        },
        "typescript",
        "typescript-operations",
        "typescript-react-query",
      ],
      config: {
        fetcher: {
          func: "@/helpers#fetcher",
        },
        reactQueryVersion: 5,
        exposeQueryKeys: true,
        addInfiniteQuery: true,
        exposeFetcher: true,
        scalars: {
          DateTime: "string",
          Timestamp: "number",
        },
        errorType: "GraphqlErrorCustomParams",
        declarationKind: "interface",
      },
    },
  },
  hooks: {
    afterOneFileWrite: ["prettier --write"],
  },
};
export default config;
