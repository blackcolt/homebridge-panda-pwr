/** @type {import('ts-jest').JestConfigWithTsJest} **/
export default {
  testEnvironment: 'node',
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],   // the compiled copy of the tests is not a test
  transform: {
    '^.+.tsx?$': ['ts-jest',{}],
  },
};