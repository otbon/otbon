// 안전 영역은 테스트에서 0으로
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
