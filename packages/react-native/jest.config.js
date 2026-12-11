module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./test/jest.setup.js'],
  setupFilesAfterEnv: ['./test/jest.after-env.js'],
  // 빈 환경(CI)에서는 첫 테스트가 코드 변환까지 해서 느리다. 다른 패키지 검사와 동시에 돌아도 넘치지 않게 넉넉히
  testTimeout: 30000,
  transformIgnorePatterns: ['node_modules/(?!(\\.pnpm|@react-native|react-native|@otbon|react-native-svg|react-native-safe-area-context)/)'],
};
