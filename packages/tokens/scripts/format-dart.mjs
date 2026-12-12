// Flutter용 Dart 출력(ADR-0014).
// - otbon_tokens.g.dart: 토큰 트리 모양의 클래스(모든 브랜드가 같은 모양). otbon_flutter 패키지에 들어간다.
// - otbon_theme.dart: 그 클래스로 만든 값(라이트·다크). 패키지에는 기본 테마, 고객 프로젝트에는 브랜드 테마.
import { appModes, appTokens } from './app-tokens.mjs';
import { argb, camel, ms, nativeFamily, px } from './values.mjs';

const HEADER = '// 옷본 토큰. 자동 생성 파일이므로 직접 고치지 않는다.\n';

/** Dart 예약어와 겹치는 이름만 바꾼다 */
const RENAME = { default: 'base', switch: 'toggle' };
const field = (key) => {
  const k = RENAME[key] ?? camel(key);
  return /^\d/.test(k) ? `v${k}` : k;
};
const pascal = (key) => {
  const f = field(key);
  return f.charAt(0).toUpperCase() + f.slice(1);
};
const num = (n) => (Number.isInteger(n) ? `${n}.0` : String(n));
const WEIGHT = (w) => `FontWeight.w${Math.min(900, Math.max(100, Math.round(Number(w) / 100) * 100))}`;

const DART_TYPE = {
  color: 'Color',
  dimension: 'double',
  number: 'double',
  duration: 'Duration',
  cubicBezier: 'Cubic',
  fontWeight: 'FontWeight',
  fontFamily: 'String',
  shadow: 'List<BoxShadow>',
  typography: 'TextStyle',
};

/** 해석된 토큰(경로 → {type, value}) → 중첩 트리. 잎은 {type, value} */
function tree(resolved) {
  const root = {};
  for (const [path, token] of Object.entries(resolved)) {
    if (!DART_TYPE[token.type]) continue;
    const keys = path.split('.');
    let node = root;
    for (const k of keys.slice(0, -1)) node = node[k] ??= {};
    node[keys.at(-1)] = { __leaf: true, ...token };
  }
  return root;
}

const isLeaf = (n) => n && n.__leaf;
const signature = (n) => (isLeaf(n) ? n.type : '{' + Object.keys(n).sort().map((k) => `${k}:${signature(n[k])}`).join(',') + '}');

/**
 * 자식 클래스 이름. 모양이 같은 형제(button.size의 sm·md·lg·xl, 색 단계 등)는 클래스 하나를 같이 써서
 * 크기·변형을 값으로 고를 수 있게 한다(switch로 같은 타입을 돌려준다).
 */
function childClassNames(node, prefix) {
  // 돌려주는 것은 클래스 이름의 앞부분(base). 실제 이름은 base + 'Tokens'(위젯 이름 OtbonButton 등과 겹치지 않게)
  const objs = Object.entries(node).filter(([, v]) => !isLeaf(v));
  const groups = {};
  for (const [k, v] of objs) (groups[signature(v)] ??= []).push(k);
  const names = {};
  for (const keys of Object.values(groups)) {
    if (keys.length < 2) {
      names[keys[0]] = prefix + pascal(keys[0]);
      continue;
    }
    const leafKeys = Object.keys(node[keys[0]]);
    const shared =
      keys.length === objs.length ? 'Value' : leafKeys.every((k) => /^\d+$/.test(k)) ? 'Ramp' : leafKeys.map(pascal).join('');
    for (const k of keys) names[k] = prefix + shared;
  }
  return names;
}

/** 패키지 안 Pretendard는 package: 'otbon_flutter'로 찾는다. 브랜드 글꼴이면 한글은 Pretendard로 이어진다 */
function fontArgs(list) {
  const family = nativeFamily(list);
  if (family === 'Pretendard') return `fontFamily: 'Pretendard', package: 'otbon_flutter'`;
  return `fontFamily: '${family}', fontFamilyFallback: ['packages/otbon_flutter/Pretendard']`;
}

function value(token) {
  const v = token.value;
  switch (token.type) {
    case 'color':
      return `Color(${argb(v)})`;
    case 'dimension':
      return num(px(v));
    case 'number':
      return num(Number(v));
    case 'duration':
      return `Duration(milliseconds: ${Math.round(ms(v))})`;
    case 'cubicBezier':
      return `Cubic(${v.map((n) => num(n)).join(', ')})`;
    case 'fontWeight':
      return WEIGHT(v);
    case 'fontFamily':
      return `'${nativeFamily(v)}'`;
    case 'shadow': {
      const list = Array.isArray(v) ? v : [v];
      return `[${list.map((s) => `BoxShadow(color: Color(${argb(s.color)}), offset: Offset(${num(px(s.offsetX))}, ${num(px(s.offsetY))}), blurRadius: ${num(px(s.blur))}, spreadRadius: ${num(px(s.spread))})`).join(', ')}]`;
    }
    case 'typography':
      return `TextStyle(${fontArgs(v.fontFamily)}, fontSize: ${num(px(v.fontSize))}, fontWeight: ${WEIGHT(v.fontWeight)}, height: ${num(Number(v.lineHeight))}, letterSpacing: ${num(px(v.letterSpacing ?? 0))}, leadingDistribution: TextLeadingDistribution.even)`;
    default:
      throw new Error(`Dart로 바꿀 수 없는 토큰 형식: ${token.type}`);
  }
}

/** 클래스 정의 (트리 모양) */
export function formatDartTypes(resolved) {
  resolved = appTokens(resolved);
  const classes = [];
  const done = new Set();
  const walk = (node, base, doc) => {
    const name = `${base}Tokens`;
    const entries = Object.entries(node);
    const names = childClassNames(node, base);
    const fields = entries.map(([k, child]) => {
      const type = isLeaf(child) ? DART_TYPE[child.type] : walk(child, names[k], k);
      const desc = isLeaf(child) && child.description ? `  /// ${child.description.replace(/\n/g, ' ')}\n` : '';
      return { name: field(k), type, desc };
    });
    if (done.has(name)) return name;
    done.add(name);
    classes.push(`/// ${doc}
@immutable
class ${name} {
  const ${name}({
${fields.map((f) => `    required this.${f.name},`).join('\n')}
  });

${fields.map((f) => `${f.desc}  final ${f.type} ${f.name};`).join('\n')}
}`);
    return name;
  };
  walk(tree(resolved), 'Otbon', '옷본 토큰 전체. `OtbonTheme.of(context)`로 받는다.');
  return `${HEADER}// ignore_for_file: lines_longer_than_80_chars
import 'package:flutter/widgets.dart';

${classes.reverse().join('\n\n')}
`;
}

/** 값 (라이트·다크) */
function instance(node, base, indent) {
  const name = `${base}Tokens`;
  const pad = '  '.repeat(indent + 1);
  const names = childClassNames(node, base);
  const args = Object.entries(node).map(([k, child]) =>
    isLeaf(child) ? `${pad}${field(k)}: ${value(child)},` : `${pad}${field(k)}: ${instance(child, names[k], indent + 1)},`,
  );
  return `${name}(\n${args.join('\n')}\n${'  '.repeat(indent)})`;
}

/**
 * @param {{light: object, dark: object}} resolved
 * @param {{ name?: string, brand?: string, library?: 'package' | 'internal' }} opts
 *   library 'package': 고객 프로젝트용(package:otbon_flutter를 가져온다), 'internal': 패키지 안 기본 테마용
 */
export function formatDartTheme(resolved, { name = 'otbonThemes', brand = 'default', library = 'package' } = {}) {
  resolved = appModes(resolved);
  const imports =
    library === 'package'
      ? `import 'package:flutter/widgets.dart';\nimport 'package:otbon_flutter/otbon_flutter.dart';`
      : `import 'package:flutter/widgets.dart';\n\nimport '../theme.dart';\nimport 'otbon_tokens.g.dart';`;
  return `${HEADER}// 브랜드: ${brand}
// ignore_for_file: lines_longer_than_80_chars
${imports}

/// ${brand} 테마. 앱 최상단의 \`OtbonTheme(themes: ${name})\`에 넘긴다.
const ${name} = OtbonThemes(
  light: ${instance(tree(resolved.light), 'Otbon', 1)},
  dark: ${instance(tree(resolved.dark), 'Otbon', 1)},
);
`;
}
