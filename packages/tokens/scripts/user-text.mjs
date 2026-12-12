// 토큰 설명($description)에는 값을 정한 근거(참고한 서비스, 조사 문서)가 함께 적혀 있다.
// 근거는 옷본을 고치는 사람에게만 필요하므로, 쓰는 사람에게 보이는 곳(DESIGN.md, 문서 사이트)에서는 뺀다.
const BASIS = /Montage|몽타주|쏘카|토스|TDS|원티드|Seed|당근|오늘의집|무신사|29CM|컬리|인프런|뱅크샐러드|카카오|국내 주요 앱|국내 서비스|component-metrics|docs\/research|실측|갤러리 사이트|원티드랩|레퍼런스 노트/;

/** 근거를 뺀 설명 */
export function userText(description = '') {
  const withoutParens = description.replace(/\(([^()]*)\)/g, (m, inner) => (BASIS.test(inner) ? '' : m));
  return withoutParens
    .split(/(?<=\.)\s+/)
    .filter((sentence) => !BASIS.test(sentence))
    .join(' ')
    .replace(/\s+([.,])/g, '$1')
    .trim();
}
