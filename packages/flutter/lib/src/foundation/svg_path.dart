import 'dart:ui';

/// SVG 경로 문자열(d)을 [Path]로 바꾼다. 컴포넌트 안 아이콘(Phosphor 경로)에만 쓰는 작은 해석기다(ADR-0014).
/// 지원: M L H V C S Q T A Z (절대·상대)
Path parseSvgPath(String d) {
  final path = Path();
  final tokens = RegExp(r'[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?').allMatches(d).map((m) => m.group(0)!).toList();
  var i = 0;
  var cmd = '';
  var cx = 0.0, cy = 0.0, sx = 0.0, sy = 0.0;
  double? lastCtrlX, lastCtrlY;
  var lastCmd = '';
  bool isCmd(String s) => RegExp(r'^[A-Za-z]$').hasMatch(s);
  double n() => double.parse(tokens[i++]);

  while (i < tokens.length) {
    if (isCmd(tokens[i])) cmd = tokens[i++];
    final rel = cmd == cmd.toLowerCase();
    final ox = rel ? cx : 0.0, oy = rel ? cy : 0.0;
    switch (cmd.toUpperCase()) {
      case 'M':
        cx = ox + n();
        cy = oy + n();
        path.moveTo(cx, cy);
        sx = cx;
        sy = cy;
        cmd = rel ? 'l' : 'L'; // 뒤따르는 좌표는 선
      case 'L':
        cx = ox + n();
        cy = oy + n();
        path.lineTo(cx, cy);
      case 'H':
        cx = ox + n();
        path.lineTo(cx, cy);
      case 'V':
        cy = oy + n();
        path.lineTo(cx, cy);
      case 'C':
        final x1 = ox + n(), y1 = oy + n(), x2 = ox + n(), y2 = oy + n();
        cx = ox + n();
        cy = oy + n();
        path.cubicTo(x1, y1, x2, y2, cx, cy);
        lastCtrlX = x2;
        lastCtrlY = y2;
      case 'S':
        final reflect = 'CcSs'.contains(lastCmd);
        final x1 = reflect ? 2 * cx - lastCtrlX! : cx, y1 = reflect ? 2 * cy - lastCtrlY! : cy;
        final x2 = ox + n(), y2 = oy + n();
        cx = ox + n();
        cy = oy + n();
        path.cubicTo(x1, y1, x2, y2, cx, cy);
        lastCtrlX = x2;
        lastCtrlY = y2;
      case 'Q':
        final x1 = ox + n(), y1 = oy + n();
        cx = ox + n();
        cy = oy + n();
        path.quadraticBezierTo(x1, y1, cx, cy);
        lastCtrlX = x1;
        lastCtrlY = y1;
      case 'T':
        final reflect = 'QqTt'.contains(lastCmd);
        final x1 = reflect ? 2 * cx - lastCtrlX! : cx, y1 = reflect ? 2 * cy - lastCtrlY! : cy;
        cx = ox + n();
        cy = oy + n();
        path.quadraticBezierTo(x1, y1, cx, cy);
        lastCtrlX = x1;
        lastCtrlY = y1;
      case 'A':
        final rx = n(), ry = n(), rotation = n(), large = n() != 0, sweep = n() != 0;
        cx = ox + n();
        cy = oy + n();
        path.arcToPoint(Offset(cx, cy), radius: Radius.elliptical(rx, ry), rotation: rotation, largeArc: large, clockwise: sweep);
      case 'Z':
        path.close();
        cx = sx;
        cy = sy;
    }
    lastCmd = cmd;
  }
  return path;
}
