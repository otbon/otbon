# FileUpload

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`file-upload.*`)

사진이나 파일을 붙이는 칸(후기 사진, 문의 첨부, 서류 제출). 서버에 올리는 일은 쓰는 쪽이 하고, 항목마다 상태(`uploading`·`done`·`error`)를 넘긴다.

## 구조

```
사진
┌──────┐ ┌──────┐ ┌──────┐
│  +   │ │ 사진 ⓧ│ │ 사진 ⓧ│      ← image: 80 정사각, 반지름 control-lg, 사이 8
│ 2/10 │ │      │ │ ▬▬▭  │         지우기 24 검정 60% 원, 올리는 중이면 아래 막대
└──────┘ └──────┘ └──────┘

서류
┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐
  ⇪  파일을 끌어 놓거나 [파일 고르기]    ← file(웹): 끌어 놓는 칸 96
└ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
┌──────────────────────────────┐
│ ▢ 사업자등록증.pdf          ✕ │  ← 파일 줄 56, 미리보기 40, 이름 label-md, 크기 caption
│   200KB                      │     실패하면 테두리·글자 위험 색
└──────────────────────────────┘
```

- 웹은 `onSelect(files)`로 고른 파일을 넘긴다(파일 고르기, 끌어 놓기 모두). `accept`·`maxCount`를 넘으면 걸러서 넘긴다.
- 앱은 사진·파일 고르는 창이 앱마다 달라서(image_picker, expo-document-picker 등) `onAdd`만 부른다. file 변형은 끌어 놓는 칸 대신 점선 '파일 추가' 줄.
- `maxCount`에 닿으면 추가 칸을 막는다.

## 크기

| 사진 칸 | 지우기 | 파일 줄 | 미리보기 | 끌어 놓는 칸 |
| --- | --- | --- | --- | --- |
| 80 | 24 | 56 | 40 | 96 |

Seed attachment(추가 칸 80·r12·1px, 아이콘 24, 개수 t2, 사진 80, 지우기 24, 끌어 놓는 칸 120)를 따르고, 끌어 놓는 칸은 96으로 낮췄다.

## 접근성

- 추가 칸: "사진 추가, 10장 중 3장". 지우기 버튼: "거실.jpg 지우기".
- 올리는 중이면 ProgressBar(이름: "침실.jpg 올리는 중"), 실패하면 이유를 글자로.
- 웹 끌어 놓는 칸은 React Aria `DropZone`(키보드로는 '파일 고르기').

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 칸 | `file-upload.tile`, `.radius`, `.gap`, `.icon`, `.count-type`, `.remove` |
| 줄 | `file-upload.row-height`, `.row-padding-x`, `.thumb`, `.thumb-radius`, `.name-type`, `.meta-type` |
| 끌어 놓기 | `file-upload.dropzone-height`, `.dropzone-type`, `.color.border-dragging`, `.color.bg-dragging` |
| 색 | `file-upload.color.border`, `.icon`, `.count`, `.name`, `.meta`, `.thumb-bg`, `.remove-bg`, `.remove-fg`, `.error` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | | 모두 |
| `variant` | `'image' \| 'file'` | `image` | | 모두 |
| `items` | `{ id, name, size?, previewUrl?, status?, progress?, errorMessage? }[]` | | Flutter는 `OtbonFileUploadItem`(`preview`: ImageProvider) | 모두 |
| `onSelect` | `(files: File[]) => void` | | | 웹 |
| `onAdd` | `() => void` | | 앱이 고르는 창을 연다 | 앱 |
| `onRemove` | `(id) => void` | | 없으면 지우기 버튼도 없다 | 모두 |
| `accept` | string[] | | `'image/*'`, `'.pdf'` | 웹 |
| `maxCount` | number | | | 모두 |
| `description` / `isDisabled` | | | | 모두 |

`formatBytes`(웹·RN), `otbonFormatBytes`(Flutter): 1258291 → "1.2MB".

## 해야 할 것 / 하지 말 것

- 해야 할 것: 받을 수 있는 형식과 크기를 `description`에 미리 쓴다("PDF나 사진, 10MB까지").
- 하지 말 것: 실패한 항목을 말없이 지우지 않는다. 이유를 보이고 사용자가 지우게 한다.
