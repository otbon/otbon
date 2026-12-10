import 'package:flutter/widgets.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

// RN 미리보기 앱(apps/native/src/sections.tsx)과 같은 내용

const _heart =
    'M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z';
const _heartFill =
    'M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z';

const heart = OtbonPathIcon(_heart);
const heartFill = OtbonPathIcon(_heartFill);
const sample = AssetImage('assets/sample.png');

class Demo {
  const Demo(this.title, this.build, {this.bleed = false});
  final String title;
  final WidgetBuilder build;
  final bool bleed;
}

Widget row(List<Widget> children) => Wrap(spacing: 8, runSpacing: 8, crossAxisAlignment: WrapCrossAlignment.center, children: children);

/// 주소의 open=으로 미리 열어 둘 창
void openDemo(BuildContext context, String what) {
  switch (what) {
    case 'sheet':
      _openSheet(context);
    case 'dialog':
      _openDialog(context);
    case 'menu':
      _openMenu(context);
    case 'toast':
      otbonToast.show(OtbonToastData(message: '글을 삭제했어요', actionLabel: '실행 취소', onAction: () {}, duration: const Duration(minutes: 5)));
  }
}

void _openSheet(BuildContext context) => showOtbonBottomSheet<void>(
  context: context,
  title: '필터',
  footer: [
    OtbonButton(
      label: '초기화',
      variant: OtbonButtonVariant.neutral,
      size: OtbonButtonSize.lg,
      isFullWidth: true,
      onPressed: () => Navigator.pop(context),
    ),
    OtbonButton(label: '적용', size: OtbonButtonSize.lg, isFullWidth: true, onPressed: () => Navigator.pop(context)),
  ],
  builder: (context) => const _SheetBody(),
);

void _openDialog(BuildContext context) => showOtbonDialog(
  context: context,
  variant: OtbonDialogVariant.danger,
  title: '글을 삭제할까요?',
  description: '삭제한 글은 되돌릴 수 없어요.',
  confirmLabel: '삭제',
);

void _openMenu(BuildContext context) => showOtbonMenu(
  context: context,
  label: '글 메뉴',
  items: const [
    OtbonMenuItem(id: 'edit', label: '수정'),
    OtbonMenuItem(id: 'share', label: '공유'),
    OtbonMenuSection(
      id: 'd',
      items: [OtbonMenuItem(id: 'del', label: '삭제', isDanger: true)],
    ),
  ],
);

class _SheetBody extends StatefulWidget {
  const _SheetBody();

  @override
  State<_SheetBody> createState() => _SheetBodyState();
}

class _SheetBodyState extends State<_SheetBody> {
  var _v = ['new'];

  @override
  Widget build(BuildContext context) => OtbonCheckboxGroup<String>(
    label: '상태',
    value: _v,
    onChanged: (v) => setState(() => _v = v),
    children: const [
      OtbonCheckbox(label: '새 상품', value: 'new'),
      OtbonCheckbox(label: '중고', value: 'used'),
    ],
  );
}

/// 값을 들고 있는 작은 데모
class Stateful<T> extends StatefulWidget {
  const Stateful({super.key, required this.initial, required this.builder});
  final T initial;
  final Widget Function(BuildContext context, T value, ValueChanged<T> set) builder;

  @override
  State<Stateful<T>> createState() => _StatefulState<T>();
}

class _StatefulState<T> extends State<Stateful<T>> {
  late T value = widget.initial;

  @override
  Widget build(BuildContext context) => widget.builder(context, value, (v) => setState(() => value = v));
}

final sections = <Demo>[
  Demo(
    'Button · 변형',
    (context) => row([for (final v in OtbonButtonVariant.values) OtbonButton(label: '저장하기', variant: v, onPressed: () {})]),
  ),
  Demo(
    'Button · 크기',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 8,
      children: [
        for (final s in OtbonButtonSize.values)
          row([
            OtbonButton(label: '저장', size: s, onPressed: () {}),
            OtbonButton(label: '다음', size: s, variant: OtbonButtonVariant.secondary, onPressed: () {}),
            OtbonButton(label: '결제', size: s, isPending: true, onPressed: () {}),
            OtbonButton(label: '비활성', size: s),
          ]),
        OtbonButton(label: '다음', size: OtbonButtonSize.xl, isFullWidth: true, onPressed: () {}),
      ],
    ),
  ),
  Demo(
    'IconButton · TextButton',
    (context) => row([
      Stateful<bool>(
        initial: false,
        builder: (context, on, set) =>
            OtbonIconButton(icon: heart, selectedIcon: heartFill, semanticLabel: '찜하기', isSelected: on, onPressed: () => set(!on)),
      ),
      OtbonIconButton(icon: heart, semanticLabel: '찜하기', variant: OtbonButtonVariant.outline, onPressed: () {}),
      OtbonIconButton(icon: heart, semanticLabel: '찜하기', variant: OtbonButtonVariant.secondary, size: OtbonButtonSize.lg, onPressed: () {}),
      OtbonTextButton(label: '비밀번호 찾기', onPressed: () {}),
      OtbonTextButton(label: '더보기', variant: OtbonTextButtonVariant.neutral, size: OtbonTextButtonSize.sm, onPressed: () {}),
      OtbonTextButton(label: '이용 약관', isLink: true, isExternal: true, onPressed: () {}),
    ]),
  ),
  Demo(
    '입력',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 20,
      children: [
        const OtbonTextField(label: '이메일', placeholder: 'example@mail.com', description: '로그인할 때 써요', isRequired: true),
        const OtbonTextField(label: '비밀번호', type: OtbonTextFieldType.password),
        const OtbonTextField(label: '닉네임', initialValue: '옷본', errorMessage: '이미 쓰는 닉네임이에요', maxLength: 10),
        const OtbonTextField(
          label: '검색',
          isLabelHidden: true,
          variant: OtbonTextFieldVariant.search,
          placeholder: '포토카드',
          isClearable: true,
          initialValue: '포토카드',
        ),
        const OtbonTextArea(label: '후기', placeholder: '굿즈는 어땠나요?', maxLength: 200),
        Stateful<String?>(
          initial: 'new',
          builder: (context, v, set) => OtbonSelect<String>(
            label: '정렬',
            value: v,
            onChanged: set,
            options: const [
              OtbonSelectOption(value: 'new', label: '최신순'),
              OtbonSelectOption(value: 'pop', label: '인기순'),
            ],
          ),
        ),
      ],
    ),
  ),
  Demo(
    '선택',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 12,
      children: [
        Stateful<List<String>>(
          initial: const ['new'],
          builder: (context, v, set) => OtbonCheckboxGroup<String>(
            label: '상태',
            axis: Axis.horizontal,
            value: v,
            onChanged: set,
            children: const [
              OtbonCheckbox(label: '새 상품', value: 'new'),
              OtbonCheckbox(label: '중고', value: 'used'),
            ],
          ),
        ),
        Stateful<String?>(
          initial: 'a',
          builder: (context, v, set) => OtbonRadioGroup<String>(
            label: '배송',
            axis: Axis.horizontal,
            value: v,
            onChanged: set,
            children: const [
              OtbonRadio(value: 'a', label: '일반'),
              OtbonRadio(value: 'b', label: '빠른 배송'),
            ],
          ),
        ),
        Column(
          children: [
            Stateful<bool>(
              initial: true,
              builder: (context, v, set) => OtbonSwitch(label: '야간 알림', description: '밤 9시~아침 8시', isSelected: v, onChanged: set),
            ),
            Stateful<bool>(
              initial: false,
              builder: (context, v, set) => OtbonSwitch(label: '마케팅 알림', isSelected: v, onChanged: set),
            ),
            OtbonSwitch(label: '위치 정보', isSelected: true, isPending: true, onChanged: (_) {}),
          ],
        ),
      ],
    ),
  ),
  Demo(
    'BottomSheet',
    (context) => row([OtbonButton(label: '시트 열기', variant: OtbonButtonVariant.secondary, onPressed: () => _openSheet(context))]),
  ),
  Demo(
    '표시',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 16,
      children: [
        row(const [
          OtbonBadge('품절'),
          OtbonBadge('할인', tone: OtbonBadgeTone.accent),
          OtbonBadge('배송 중', tone: OtbonBadgeTone.success),
          OtbonBadge('취소', tone: OtbonBadgeTone.danger),
          OtbonBadge.count(3),
          OtbonBadge.count(128),
          OtbonBadge.dot(),
        ]),
        row([
          const OtbonAvatar(name: '김옷본', size: OtbonAvatarSize.lg),
          const OtbonAvatar(),
          OtbonAvatarGroup(
            semanticLabel: '참여자 6명',
            max: 3,
            avatars: [for (final n in '가나다라마바'.split('')) OtbonAvatar(name: n)],
          ),
        ]),
        Stateful<Set<Object>>(
          initial: const {'all'},
          builder: (context, v, set) => OtbonTagGroup(
            label: '카테고리',
            selectionMode: OtbonTagSelectionMode.single,
            selectedKeys: v,
            onSelectionChange: set,
            children: [
              for (final (i, l) in ['전체', '포토카드', '앨범', '응원봉', '키링', '인형'].indexed) OtbonTag(id: i == 0 ? 'all' : l, label: l),
            ],
          ),
        ),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          spacing: 12,
          children: [
            Expanded(
              child: OtbonCard(
                semanticLabel: '응원봉 키링',
                onPressed: () {},
                children: const [
                  OtbonCardMedia(image: sample),
                  OtbonCardBody(children: [OtbonCardTitle('응원봉 키링 한정판'), OtbonCardMeta('12,000원')]),
                ],
              ),
            ),
            const Expanded(
              child: OtbonCard(
                variant: OtbonCardVariant.elevated,
                children: [
                  OtbonCardMedia(image: sample, aspectRatio: 4 / 3),
                  OtbonCardBody(children: [OtbonCardTitle('떠 있는 카드'), OtbonCardMeta('elevated')]),
                ],
              ),
            ),
          ],
        ),
      ],
    ),
  ),
  Demo(
    '목록',
    bleed: true,
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        OtbonListItem(title: '알림', description: '새 댓글과 좋아요', start: heart, hasChevron: true, onPressed: () {}),
        OtbonListItem(title: '주문 내역', start: heart, end: const OtbonBadge.count(2), onPressed: () {}),
        const OtbonDivider(inset: OtbonDividerInset.listIcon),
        const OtbonListItem(title: '버전', endText: '1.2.0'),
        const OtbonDivider(variant: OtbonDividerVariant.thick),
      ],
    ),
  ),
  Demo(
    '피드백',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 12,
      children: [
        row([
          OtbonButton(
            label: 'Toast',
            variant: OtbonButtonVariant.secondary,
            onPressed: () => otbonToast.show(const OtbonToastData(message: '찜 목록에 담았어요', icon: OtbonToastIcon.success)),
          ),
          OtbonButton(
            label: '행동 Toast',
            variant: OtbonButtonVariant.secondary,
            onPressed: () => otbonToast.show(OtbonToastData(message: '글을 삭제했어요', actionLabel: '실행 취소', onAction: () {})),
          ),
          OtbonButton(label: '확인 창', variant: OtbonButtonVariant.secondary, onPressed: () => _openDialog(context)),
        ]),
        const Row(
          spacing: 12,
          children: [
            OtbonSkeleton(variant: OtbonSkeletonVariant.circle, width: 40),
            Expanded(child: OtbonSkeleton(lines: 2)),
          ],
        ),
        OtbonEmptyState(
          icon: heart,
          title: '아직 찜한 굿즈가 없어요',
          description: '마음에 드는 굿즈에 ♡를 눌러 보세요',
          action: OtbonButton(label: '둘러보기', variant: OtbonButtonVariant.secondary, size: OtbonButtonSize.sm, onPressed: () {}),
        ),
      ],
    ),
  ),
  Demo(
    '겹침',
    (context) => row([
      OtbonTooltip(
        message: '찜하기',
        child: OtbonIconButton(icon: heart, semanticLabel: '찜하기', variant: OtbonButtonVariant.outline, onPressed: () {}),
      ),
      OtbonButton(label: '메뉴', variant: OtbonButtonVariant.secondary, onPressed: () => _openMenu(context)),
    ]),
  ),
  Demo(
    '탐색',
    bleed: true,
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 16,
      children: [
        OtbonTopBar(
          title: '주문 내역',
          start: OtbonTopBarStart.back,
          onBack: () {},
          withSafeArea: false,
          isScrolled: true,
          actions: [OtbonIconButton(icon: heart, semanticLabel: '찜하기', size: OtbonButtonSize.lg, onPressed: () {})],
        ),
        Stateful<String>(
          initial: 'a',
          builder: (context, v, set) => Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              OtbonTabs(
                selectedId: v,
                onChanged: set,
                items: const [
                  OtbonTabsItem(id: 'a', label: '정보'),
                  OtbonTabsItem(id: 'b', label: '리뷰', count: 128),
                  OtbonTabsItem(id: 'c', label: '문의'),
                ],
              ),
              for (final (id, l) in [('a', '정보'), ('b', '리뷰'), ('c', '문의')])
                OtbonTabPanel(
                  id: id,
                  selectedId: v,
                  child: Padding(padding: const EdgeInsets.all(16), child: Text('$l 탭 내용')),
                ),
            ],
          ),
        ),
        Stateful<String>(
          initial: '전체',
          builder: (context, v, set) => OtbonTabs(
            variant: OtbonTabsVariant.scrollable,
            size: OtbonTabsSize.sm,
            selectedId: v,
            onChanged: set,
            items: [
              for (final l in ['전체', '포토카드', '앨범', '응원봉', '키링', '인형', '포스터']) OtbonTabsItem(id: l, label: l),
            ],
          ),
        ),
        Stateful<String>(
          initial: 'home',
          builder: (context, v, set) => MediaQuery.removePadding(
            context: context,
            removeBottom: true,
            child: OtbonTabBar(
              selectedId: v,
              onChanged: set,
              items: const [
                OtbonTabBarItem(id: 'home', label: '홈', icon: heart),
                OtbonTabBarItem(id: 'map', label: '지도', icon: heart),
                OtbonTabBarItem(id: 'like', label: '찜', icon: heart, selectedIcon: heartFill, badge: 3),
                OtbonTabBarItem(id: 'my', label: '마이', icon: heart),
              ],
            ),
          ),
        ),
      ],
    ),
  ),
  Demo(
    'Spinner',
    (context) => row(const [OtbonSpinner(size: OtbonSpinnerSize.sm), OtbonSpinner(), OtbonSpinner(size: OtbonSpinnerSize.lg)]),
  ),
];
