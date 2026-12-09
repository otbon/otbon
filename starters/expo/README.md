# my-app

[옷본](https://github.com/otbon/otbon) 디자인 시스템이 연결된 Expo(React Native) 프로젝트.

```bash
npm install
npm start        # QR을 Expo Go 앱으로 찍으면 휴대폰에서 열린다
```

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `otbon.config.json` | 브랜드 값(브랜드 색, 회색 온도, 글꼴, 모서리, 밀도). 브랜드를 바꿀 때 고치는 곳 |
| `otbon/` | 위 값으로 만든 토큰. `npm run otbon:build`가 만든다 (`start` 전에도 자동으로 다시 만든다) |
| `DESIGN.md` | 이 브랜드의 디자인 설명서. 코딩 에이전트가 읽는다 |
| `AGENTS.md` | 코딩 에이전트에게 주는 짧은 규칙 |
| `App.tsx` | 글꼴(Pretendard)을 넣고 `OtbonProvider`에 브랜드 토큰을 넘긴다. 아래 `Home`은 첫 화면 예시라 지우고 시작해도 된다 |

## 브랜드 바꾸기

1. `otbon.config.json`의 값을 고친다.
2. `npm run otbon:build` (또는 `npm start`를 다시 켠다)

대비 기준(글자 4.5:1)에 못 미치는 조합이 생기면 `otbon:build`가 알려 준다.

## 라이트·다크

기기 설정을 따른다. 한쪽으로 고정하려면 `<OtbonProvider themes={themes} mode="light">`.

## 내 컴포넌트에서 토큰 쓰기

```tsx
const { t, text } = useOtbon();
<Text style={[text(t.type.bodyLg), { color: t.color.fg.default }]}>안녕하세요</Text>
<View style={{ padding: t.space.lg, borderRadius: t.radius.card, backgroundColor: t.color.bg.subtle }} />
```
