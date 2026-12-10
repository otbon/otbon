import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../theme.dart';

class OtbonStepperStep {
  const OtbonStepperStep({required this.label, this.description});
  final String label;

  /// 세로일 때 아래 설명
  final String? description;
}

enum OtbonStepperOrientation { horizontal, vertical }

/// 여러 단계 중 어디쯤인지 보이는 표시(가입, 주문, 신청). 누를 수 없다. docs/specs/stepper.md
class OtbonStepper extends StatelessWidget {
  const OtbonStepper({
    super.key,
    required this.steps,
    required this.currentIndex,
    this.orientation = OtbonStepperOrientation.horizontal,
    this.label = '진행 단계',
  });

  final List<OtbonStepperStep> steps;

  /// 지금 단계(0부터). steps.length면 모두 완료
  final int currentIndex;
  final OtbonStepperOrientation orientation;

  /// 스크린리더 이름
  final String label;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final st = t.stepper;
    final c = st.color;
    final ind = st.indicator;
    final vertical = orientation == OtbonStepperOrientation.vertical;

    Widget indicator(int i, bool done, bool todo) => Container(
      width: ind,
      height: ind,
      alignment: Alignment.center,
      decoration: BoxDecoration(shape: BoxShape.circle, color: todo ? c.indicator : c.indicatorActive),
      child: done
          ? OtbonPathIcon(OtbonIcons.check, size: st.check, color: c.indicatorActiveFg)
          : Text(
              '${i + 1}',
              style: st.indicatorType.copyWith(
                color: todo ? c.indicatorFg : c.indicatorActiveFg,
                fontWeight: FontWeight.w600,
                height: 1,
                fontFeatures: const [FontFeature.tabularFigures()],
              ),
            ),
    );

    final children = <Widget>[];
    for (var i = 0; i < steps.length; i++) {
      final step = steps[i];
      final done = i < currentIndex;
      final current = i == currentIndex;
      final todo = i > currentIndex;
      final last = i == steps.length - 1;
      final connectorColor = done ? c.connectorDone : c.connector;
      final name =
          '${i + 1}단계 ${step.label}${done ? ', 완료' : current ? ', 현재 단계' : ''}${vertical && step.description != null ? ', ${step.description}' : ''}';

      if (vertical) {
        final titleLh = st.titleType.fontSize! * (st.titleType.height ?? 1);
        children.add(
          Semantics(
            container: true,
            label: name,
            child: ExcludeSemantics(
              child: IntrinsicHeight(
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  spacing: t.space.md,
                  children: [
                    Column(
                      children: [
                        indicator(i, done, todo),
                        if (!last)
                          Expanded(
                            child: Padding(
                              padding: EdgeInsets.symmetric(vertical: t.space.xs),
                              child: Container(width: st.connector, color: connectorColor),
                            ),
                          ),
                      ],
                    ),
                    Expanded(
                      child: Padding(
                        padding: EdgeInsets.only(top: ((ind - titleLh) / 2).clamp(0, double.infinity), bottom: last ? 0 : t.space.lg),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          spacing: t.space.v2xs,
                          children: [
                            Text(step.label, style: st.titleType.copyWith(color: todo ? c.label : c.labelActive, fontWeight: FontWeight.w600)),
                            if (step.description != null) Text(step.description!, style: st.descriptionType.copyWith(color: c.description)),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        );
        continue;
      }

      children.add(
        Expanded(
          child: Semantics(
            container: true,
            label: name,
            child: ExcludeSemantics(
              child: Column(
                spacing: st.gap,
                children: [
                  LayoutBuilder(
                    builder: (context, box) => SizedBox(
                      width: box.maxWidth,
                      height: ind,
                      child: Stack(
                        clipBehavior: Clip.none,
                        alignment: Alignment.center,
                        children: [
                          // 다음 표시까지 잇는 선: 이 칸 가운데 + 표시 반지름 + 4 에서, 다음 칸 가운데 - 표시 반지름 - 4 까지
                          if (!last)
                            Positioned(
                              left: box.maxWidth / 2 + ind / 2 + t.space.xs,
                              width: (box.maxWidth - ind - t.space.xs * 2).clamp(0, double.infinity),
                              top: (ind - st.connector) / 2,
                              height: st.connector,
                              child: ColoredBox(color: connectorColor),
                            ),
                          indicator(i, done, todo),
                        ],
                      ),
                    ),
                  ),
                  Padding(
                    padding: EdgeInsets.symmetric(horizontal: t.space.v2xs),
                    child: Text(
                      step.label,
                      textAlign: TextAlign.center,
                      style: st.labelType.copyWith(
                        color: current ? c.labelActive : c.label,
                        fontWeight: current ? FontWeight.w600 : FontWeight.w500,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      );
    }

    return Semantics(
      container: true,
      label: label,
      explicitChildNodes: true,
      child: vertical
          ? Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: children)
          : Row(crossAxisAlignment: CrossAxisAlignment.start, children: children),
    );
  }
}
