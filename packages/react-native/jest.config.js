module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./test/jest.setup.js'],
  setupFilesAfterEnv: ['./test/jest.after-env.js'],
  transformIgnorePatterns: ['node_modules/(?!(\\.pnpm|@react-native|react-native|@otbon|react-native-svg|react-native-safe-area-context)/)'],
};
