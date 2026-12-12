# 글자 롤링

`data-recipe="text-roll"`

링크나 버튼에 마우스를 올리면 글자가 위로 밀려 올라가고, 같은 글자가 아래에서 올라와요. 포트폴리오 메뉴, 랜딩의 버튼처럼 몇 개 안 되는 링크에 써요.

## 쓰기

```tsx
<a href="/work">
  <span data-recipe="text-roll"><span>작업 보기</span></span>
</a>

<Button>
  <span data-recipe="text-roll"><span>연락하기</span></span>
</Button>
```

- 바깥 `span`은 글자가 보이는 창, 안쪽 `span`이 움직이는 글자예요. 둘 다 있어야 해요.
- 링크(`a`), 버튼(`button`, `role="button"`)에 마우스를 올리면 움직여요. 다른 요소에서 움직이게 하려면 그 요소에 `data-recipe-trigger`를 붙여요.
- 한 줄 글자에만 써요. 줄이 바뀌는 문장에는 어울리지 않아요.
- 메뉴 전체나 목록의 모든 링크에 쓰면 시끄러워요. 눈에 띄어야 하는 몇 개에만 써요.

## 움직임과 접근성

- 마우스를 올리거나 키보드로 닿으면 0.4초 동안 한 줄 높이만큼 올라가요. 빠르게 출발해 길게 멈추는 곡선이에요.
- 아래에서 올라오는 글자는 글자 그림자로 그려서, 화면 읽기 프로그램에는 한 번만 읽혀요.
- 마우스가 없는 기기(터치)에서는 움직이지 않아요. 키보드로 닿을 때는 움직여요.
- 동작 줄이기를 켜면 움직이지 않아요. 링크 밑줄 같은 기본 hover 표시는 그대로예요.

## 토큰

| 토큰 | 기본 | |
| --- | --- | --- |
| `recipe.text-roll.duration` | `duration.400` (0.4초) | 국내 서비스 메뉴 전환 0.18~0.35초 |
| `recipe.text-roll.easing` | cubic-bezier(0.16, 1, 0.3, 1) | 갤러리 사이트의 expo-out |

근거: [component-metrics 34절](../research/component-metrics.md)
