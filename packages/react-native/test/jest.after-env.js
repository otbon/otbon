// 테스트마다 그린 화면을 지운다(Modal이 다음 테스트를 가리지 않게)
const { cleanup } = require('@testing-library/react-native');
afterEach(async () => {
  await cleanup();
});
