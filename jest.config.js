/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  // Playwright-тесты лежат в /tests и запускаются отдельно
  roots: ['<rootDir>/src'],
  // только *.test.*, иначе Jest примет вспомогательные файлы в __tests__ за наборы тестов
  testMatch: ['**/*.test.[jt]s?(x)'],
  transform: {
    '^.+\\.(t|j)sx?$': 'babel-jest'
  },
  moduleNameMapper: {
    '^@pages$': '<rootDir>/src/pages',
    '^@components$': '<rootDir>/src/components',
    '^@ui$': '<rootDir>/src/components/ui',
    '^@ui-pages$': '<rootDir>/src/components/ui/pages',
    '^@utils-types$': '<rootDir>/src/utils/types',
    '^@api$': '<rootDir>/src/utils/burger-api',
    '^@slices$': '<rootDir>/src/services/slices',
    '^@selectors$': '<rootDir>/src/services/selectors',
    '\\.(css|scss)$': 'jest-css-modules-transform'
  }
};
