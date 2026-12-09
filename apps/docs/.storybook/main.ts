import { defineMain } from '@storybook/react-vite/node';
import { forceStates } from './force-states';

export default defineMain({
  framework: '@storybook/react-vite',
  stories: ['../stories/**/*.stories.tsx'],
  core: { disableTelemetry: true },
  // Storybook의 props 자동 추출이 아직 TypeScript 7을 지원하지 않는다. 그때까지 argTypes를 직접 적는다
  typescript: { reactDocgen: false },
  async viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), forceStates()];
    return config;
  },
});
