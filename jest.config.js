/** @type {import('ts-jest').JestConfigWithTsJest} **/
export default {
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",
  // Only the sources. The build compiles into dist/, which must not be run twice.
  roots: ["<rootDir>/src"],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  // v8, not babel-istanbul: istanbul's test-exclude breaks under the minimatch override.
  coverageProvider: "v8",
  collectCoverageFrom: ["src/**/*.ts", "!src/**/*.test.ts", "!src/checks/types.ts"],
  coverageReporters: ["text", "json-summary"],
  coverageThreshold: { global: { lines: 75 } },
  extensionsToTreatAsEsm: [".ts"],
  // hono 5 is ESM-only; let ts-jest compile it to CJS like our own sources.
  transformIgnorePatterns: ["/node_modules/(?!(?:\\.pnpm/)?hono[@/])"],
  transform: {
    "^.+\\.[tj]sx?$": [
      "ts-jest",
      {
        useESM: true,
        tsconfig: {
          module: "ESNext",
          moduleResolution: "node",
          allowJs: true,
        },
      },
    ],
  },
};
