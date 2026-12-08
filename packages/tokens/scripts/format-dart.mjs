import { camel, argb, px, ms, nativeFamily } from './values.mjs';

const isColorRole = (path) => /^(color\.(bg|fg|border)|button|input)\./.test(path);
const dartName = (path) => camel(path.replace(/^color\./, '').replace(/\./g, '-')).replace(/^(\d)/, 'v$1');
const num = (n) => (Number.isInteger(n) ? `${n}.0` : String(n));

function colorClass(resolved) {
  const paths = Object.keys(resolved.light).filter((p) => resolved.light[p].type === 'color' && isColorRole(p));
  const fields = paths.map((p) => `  final Color ${dartName(p)};`).join('\n');
  const ctor = paths.map((p) => `    required this.${dartName(p)},`).join('\n');
  const inst = (mode) => paths.map((p) => `    ${dartName(p)}: Color(${argb(resolved[mode][p].value)}),`).join('\n');
  return `/// 의미·컴포넌트 색. 라이트·다크 두 벌.
class OtbonColors {
  const OtbonColors({
${ctor}
  });

${fields}

  static const light = OtbonColors(
${inst('light')}
  );

  static const dark = OtbonColors(
${inst('dark')}
  );
}`;
}

function constClass(name, doc, resolved, prefix, render, dartType) {
  const entries = Object.entries(resolved.light).filter(([p]) => p.startsWith(prefix + '.'));
  const body = entries
    .map(([p, t]) => `  static const ${dartType ? dartType + ' ' : ''}${camel(p.slice(prefix.length + 1).replace(/\./g, '-')).replace(/^(\d)/, 'v$1')} = ${render(t)};`)
    .join('\n');
  return `/// ${doc}\nclass ${name} {\n  ${name}._();\n\n${body}\n}`;
}

const WEIGHT = (w) => `FontWeight.w${Math.round(w / 100) * 100}`;
const textStyle = ({ value }) =>
  `TextStyle(fontFamily: '${nativeFamily(value.fontFamily)}', fontSize: ${num(px(value.fontSize))}, fontWeight: ${WEIGHT(value.fontWeight)}, height: ${value.lineHeight}, letterSpacing: ${num(px(value.letterSpacing ?? 0))})`;

function shadows(mode, resolved) {
  return Object.entries(resolved[mode])
    .filter(([p]) => p.startsWith('elevation.'))
    .map(([p, t]) => {
      const l = Array.isArray(t.value) ? t.value : [t.value];
      const list = l
        .map((s) => `BoxShadow(color: Color(${argb(s.color)}), offset: Offset(${num(px(s.offsetX))}, ${num(px(s.offsetY))}), blurRadius: ${num(px(s.blur))}, spreadRadius: ${num(px(s.spread))})`)
        .join(', ');
      return `    ${p.split('.')[1]}: [${list}],`;
    })
    .join('\n');
}

export function formatDart(resolved) {
  return `// 옷본 토큰. 자동 생성 파일이므로 직접 고치지 않는다.
// ignore_for_file: constant_identifier_names
import 'package:flutter/widgets.dart';

${colorClass(resolved)}

${constClass('OtbonSpace', '여백', resolved, 'space', (t) => num(px(t.value)), 'double')}

${constClass('OtbonSize', '크기 (컨트롤 높이, 아이콘, 최소 터치 영역)', resolved, 'size', (t) => num(px(t.value)), 'double')}

${constClass('OtbonRadius', '모서리', resolved, 'radius', (t) => num(px(t.value)), 'double')}

${constClass('OtbonType', '글자 스타일', resolved, 'type', textStyle, 'TextStyle')}

${constClass('OtbonDuration', '모션 시간', resolved, 'motion.duration', (t) => `Duration(milliseconds: ${ms(t.value)})`, 'Duration')}

${constClass('OtbonEasing', '모션 곡선', resolved, 'motion.easing', (t) => `Cubic(${t.value.map(num).join(', ')})`, 'Cubic')}

/// 그림자. 키는 elevation 단계(0~3).
class OtbonElevation {
  OtbonElevation._();

  static const light = <int, List<BoxShadow>>{
${shadows('light', resolved)}
  };

  static const dark = <int, List<BoxShadow>>{
${shadows('dark', resolved)}
  };
}
`;
}
