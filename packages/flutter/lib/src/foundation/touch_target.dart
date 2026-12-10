import 'dart:math' as math;

import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';

/// 보이는 크기는 그대로 두고, 누르는 영역만 [minSize] 이상으로 넓힌다(스펙 '크기와 터치', RN의 hitSlop).
/// 넓힌 영역은 부모 영역 안에서만 받는다.
class OtbonTouchTarget extends SingleChildRenderObjectWidget {
  const OtbonTouchTarget({super.key, required this.minSize, super.child});

  final Size minSize;

  @override
  RenderObject createRenderObject(BuildContext context) => RenderOtbonTouchTarget(minSize);

  @override
  void updateRenderObject(BuildContext context, RenderOtbonTouchTarget renderObject) => renderObject.minSize = minSize;
}

/// [OtbonTouchTarget]의 렌더 객체
class RenderOtbonTouchTarget extends RenderProxyBox {
  RenderOtbonTouchTarget(this.minSize);

  /// 누르는 영역의 최소 크기
  Size minSize;

  @override
  bool hitTest(BoxHitTestResult result, {required Offset position}) {
    final dx = math.max(0.0, (minSize.width - size.width) / 2);
    final dy = math.max(0.0, (minSize.height - size.height) / 2);
    if (!Rect.fromLTRB(-dx, -dy, size.width + dx, size.height + dy).contains(position)) return false;
    final inside = Offset(position.dx.clamp(0.0, size.width), position.dy.clamp(0.0, size.height));
    if (hitTestChildren(result, position: inside)) {
      result.add(BoxHitTestEntry(this, inside));
      return true;
    }
    return false;
  }
}
