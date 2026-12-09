import { definePreview } from '@storybook/react-vite';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@otbon/tokens/css';
import '@otbon/react/styles.css';
import './themes.css';
import './preview.css';
import themes from './themes.json';

const LABELS: Record<string, string> = { default: '기본', 'example-finance': '금융', 'example-commerce': '커머스', 'example-lifestyle': '라이프스타일' };

export default definePreview({
  addons: [],
  globalTypes: {
    theme: {
      description: '브랜드 테마',
      toolbar: { title: '테마', icon: 'paintbrush', items: themes.map((t) => ({ value: t.name, title: LABELS[t.name] ?? t.name })), dynamicTitle: true },
    },
    mode: {
      description: '라이트·다크',
      toolbar: { title: '모드', icon: 'mirror', items: [{ value: 'light', title: '라이트' }, { value: 'dark', title: '다크' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'default', mode: 'light' },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story, { globals }) => (
      <div className="sb-stage" data-theme={globals.theme} data-mode={globals.mode}>
        <Story />
      </div>
    ),
  ],
});
