import { codeToHtml } from 'shiki';

/** 빌드할 때 색을 입힌 코드. 라이트·다크 색을 함께 넣고 CSS로 고른다 */
export async function Code({ code, lang = 'tsx' }: { code: string; lang?: string }) {
  const html = await codeToHtml(code.trimEnd(), { lang, themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false });
  return <div className="code" dangerouslySetInnerHTML={{ __html: html }} />;
}
