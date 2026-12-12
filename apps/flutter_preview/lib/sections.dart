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
      onPress: () => Navigator.pop(context),
    ),
    OtbonButton(label: '적용', size: OtbonButtonSize.lg, isFullWidth: true, onPress: () => Navigator.pop(context)),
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
    onChange: (v) => setState(() => _v = v),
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
    (context) => row([for (final v in OtbonButtonVariant.values) OtbonButton(label: '저장하기', variant: v, onPress: () {})]),
  ),
  Demo(
    'Button · 크기',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 8,
      children: [
        for (final s in OtbonButtonSize.values)
          row([
            OtbonButton(label: '저장', size: s, onPress: () {}),
            OtbonButton(label: '다음', size: s, variant: OtbonButtonVariant.secondary, onPress: () {}),
            OtbonButton(label: '결제', size: s, isPending: true, onPress: () {}),
            OtbonButton(label: '비활성', size: s, isDisabled: true),
          ]),
        OtbonButton(label: '다음', size: OtbonButtonSize.xl, isFullWidth: true, onPress: () {}),
      ],
    ),
  ),
  Demo(
    'IconButton · TextButton',
    (context) => row([
      Stateful<bool>(
        initial: false,
        builder: (context, on, set) =>
            OtbonIconButton(icon: heart, selectedIcon: heartFill, accessibilityLabel: '찜하기', isSelected: on, onPress: () => set(!on)),
      ),
      OtbonIconButton(icon: heart, accessibilityLabel: '찜하기', variant: OtbonButtonVariant.outline, onPress: () {}),
      OtbonIconButton(icon: heart, accessibilityLabel: '찜하기', variant: OtbonButtonVariant.secondary, size: OtbonButtonSize.lg, onPress: () {}),
      OtbonTextButton(label: '비밀번호 찾기', onPress: () {}),
      OtbonTextButton(label: '더보기', variant: OtbonTextButtonVariant.neutral, size: OtbonTextButtonSize.sm, onPress: () {}),
      OtbonTextButton(label: '이용 약관', isLink: true, isExternal: true, onPress: () {}),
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
        const OtbonTextField(label: '닉네임', defaultValue: '옷본', errorMessage: '이미 쓰는 닉네임이에요', maxLength: 10),
        const OtbonTextField(
          label: '검색',
          isLabelHidden: true,
          variant: OtbonTextFieldVariant.search,
          placeholder: '포토카드',
          isClearable: true,
          defaultValue: '포토카드',
        ),
        const OtbonTextArea(label: '후기', placeholder: '굿즈는 어땠나요?', maxLength: 200),
        Stateful<String?>(
          initial: 'new',
          builder: (context, v, set) => OtbonSelect<String>(
            label: '정렬',
            value: v,
            onChange: set,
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
            orientation: Axis.horizontal,
            value: v,
            onChange: set,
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
            orientation: Axis.horizontal,
            value: v,
            onChange: set,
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
              builder: (context, v, set) => OtbonSwitch(label: '야간 알림', description: '밤 9시~아침 8시', isSelected: v, onChange: set),
            ),
            Stateful<bool>(
              initial: false,
              builder: (context, v, set) => OtbonSwitch(label: '마케팅 알림', isSelected: v, onChange: set),
            ),
            OtbonSwitch(label: '위치 정보', isSelected: true, isPending: true, onChange: (_) {}),
          ],
        ),
      ],
    ),
  ),
  Demo(
    'BottomSheet',
    (context) => row([OtbonButton(label: '시트 열기', variant: OtbonButtonVariant.secondary, onPress: () => _openSheet(context))]),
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
            accessibilityLabel: '참여자 6명',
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
                accessibilityLabel: '응원봉 키링',
                onPress: () {},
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
        OtbonListItem(title: '알림', description: '새 댓글과 좋아요', start: heart, hasChevron: true, onPress: () {}),
        OtbonListItem(title: '주문 내역', start: heart, end: const OtbonBadge.count(2), onPress: () {}),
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
            onPress: () => otbonToast.show(const OtbonToastData(message: '찜 목록에 담았어요', icon: OtbonToastIcon.success)),
          ),
          OtbonButton(
            label: '행동 Toast',
            variant: OtbonButtonVariant.secondary,
            onPress: () => otbonToast.show(OtbonToastData(message: '글을 삭제했어요', actionLabel: '실행 취소', onAction: () {})),
          ),
          OtbonButton(label: '확인 창', variant: OtbonButtonVariant.secondary, onPress: () => _openDialog(context)),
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
          action: OtbonButton(label: '둘러보기', variant: OtbonButtonVariant.secondary, size: OtbonButtonSize.sm, onPress: () {}),
        ),
      ],
    ),
  ),
  Demo(
    '겹침',
    (context) => row([
      OtbonTooltip(
        content: '찜하기',
        child: OtbonIconButton(icon: heart, accessibilityLabel: '찜하기', variant: OtbonButtonVariant.outline, onPress: () {}),
      ),
      OtbonButton(label: '메뉴', variant: OtbonButtonVariant.secondary, onPress: () => _openMenu(context)),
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
          end: [OtbonIconButton(icon: heart, accessibilityLabel: '찜하기', size: OtbonButtonSize.lg, onPress: () {})],
        ),
        Stateful<String>(
          initial: 'a',
          builder: (context, v, set) => Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              OtbonTabs(
                selectedId: v,
                onChange: set,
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
            onChange: set,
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
              onChange: set,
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
  Demo(
    'SearchField',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 12,
      children: [
        OtbonSearchField(onCancel: () => FocusScope.of(context).unfocus()),
        const OtbonSearchField(defaultValue: '옷본', isDisabled: true),
      ],
    ),
  ),
  Demo(
    'SegmentedControl',
    (context) => const Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 12,
      children: [
        OtbonSegmentedControl(
          label: '기간',
          defaultValue: 'w',
          items: [
            OtbonSegmentedControlItem(id: 'd', label: '일'),
            OtbonSegmentedControlItem(id: 'w', label: '주'),
            OtbonSegmentedControlItem(id: 'm', label: '월'),
            OtbonSegmentedControlItem(id: 'y', label: '연'),
          ],
        ),
        OtbonSegmentedControl(
          label: '정렬',
          size: OtbonSegmentedControlSize.sm,
          isFitContent: true,
          defaultValue: 'new',
          items: [
            OtbonSegmentedControlItem(id: 'new', label: '최신순'),
            OtbonSegmentedControlItem(id: 'pop', label: '인기순'),
          ],
        ),
      ],
    ),
  ),
  Demo(
    'Banner',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 12,
      children: [
        OtbonBanner(title: '새 기능이 나왔어요', description: '설정에서 바로 써 볼 수 있어요', onClose: () {}),
        const OtbonBanner(tone: OtbonBannerTone.info, title: '점검 안내', description: '오늘 밤 2시부터 30분 동안 쓸 수 없어요'),
        const OtbonBanner(tone: OtbonBannerTone.success, title: '본인 인증을 마쳤어요'),
        OtbonBanner(
          tone: OtbonBannerTone.warning,
          title: '저장 공간이 거의 찼어요',
          action: OtbonTextButton(label: '정리하기', size: OtbonTextButtonSize.sm, onPress: () {}),
        ),
        const OtbonBanner(tone: OtbonBannerTone.danger, title: '결제에 실패했어요', description: '카드 정보를 확인해 주세요'),
      ],
    ),
  ),
  Demo(
    'ProgressBar',
    (context) => Stateful<double>(
      initial: 40,
      builder: (context, v, set) => Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 16,
        children: [
          OtbonProgressBar(label: '업로드', value: v),
          const OtbonProgressBar(label: '끝을 모르는 진행', isLabelHidden: true, size: OtbonProgressBarSize.sm),
          row([
            OtbonButton(
              label: '-20',
              size: OtbonButtonSize.sm,
              variant: OtbonButtonVariant.secondary,
              onPress: () => set((v - 20).clamp(0, 100)),
            ),
            OtbonButton(
              label: '+20',
              size: OtbonButtonSize.sm,
              variant: OtbonButtonVariant.secondary,
              onPress: () => set((v + 20).clamp(0, 100)),
            ),
          ]),
        ],
      ),
    ),
  ),
  Demo(
    'Slider',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 16,
      children: [
        const OtbonSlider(label: '음량', defaultValue: 40),
        OtbonSlider(
          label: '월 예산',
          minValue: 100,
          maxValue: 200,
          step: 10,
          defaultValue: 150,
          formatValue: (v) => '${v.toInt()}만원',
          marks: const [
            OtbonSliderMark(value: 100, label: '100만원'),
            OtbonSliderMark(value: 150, label: '150만원'),
            OtbonSliderMark(value: 200, label: '200만원'),
          ],
        ),
        OtbonRangeSlider(label: '가격', maxValue: 50, defaultValue: (10, 30), formatValue: (v) => '${v.toInt()}만원'),
        const OtbonSlider(label: '비활성', defaultValue: 60, isDisabled: true),
      ],
    ),
  ),
  Demo(
    'OtpField',
    (context) => const Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 16,
      children: [
        OtbonOtpField(label: '인증번호', description: '문자로 받은 6자리를 입력해 주세요'),
        OtbonOtpField(label: '인증번호', defaultValue: '4829', errorMessage: '번호가 맞지 않아요'),
      ],
    ),
  ),
  Demo(
    'Stepper',
    (context) => const Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 24,
      children: [
        OtbonStepper(
          currentIndex: 1,
          steps: [
            OtbonStepperStep(label: '약관 동의'),
            OtbonStepperStep(label: '본인 인증'),
            OtbonStepperStep(label: '정보 입력'),
            OtbonStepperStep(label: '가입 완료'),
          ],
        ),
        OtbonStepper(
          orientation: OtbonStepperOrientation.vertical,
          currentIndex: 1,
          steps: [
            OtbonStepperStep(label: '주문 접수', description: '12월 10일 오후 2:14'),
            OtbonStepperStep(label: '배송 준비', description: '판매자가 상품을 포장하고 있어요'),
            OtbonStepperStep(label: '배송 중'),
            OtbonStepperStep(label: '배송 완료'),
          ],
        ),
      ],
    ),
  ),
  Demo(
    'Rating',
    (context) => const Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 12,
      children: [
        OtbonRating(defaultValue: 3),
        OtbonRating(size: OtbonRatingSize.lg, defaultValue: 4),
        OtbonRating(isReadOnly: true, value: 4.5, isValueShown: true, count: 1280),
        OtbonRating(isReadOnly: true, size: OtbonRatingSize.md, value: 3.5, isValueShown: true),
      ],
    ),
  ),
  Demo(
    'Accordion',
    (context) => const OtbonAccordion(
      defaultExpandedKeys: ['a'],
      items: [
        OtbonAccordionItem(id: 'a', title: '배송은 얼마나 걸려요?', content: '주문 후 평일 기준 2~3일이 걸려요. 제주·도서 지역은 하루 이틀 더 걸릴 수 있어요.'),
        OtbonAccordionItem(id: 'b', title: '교환이나 반품을 할 수 있나요?', description: '받은 날부터 7일 이내', content: '상품을 받은 날부터 7일 안에 신청할 수 있어요.'),
        OtbonAccordionItem(id: 'c', title: '해외로도 보내 주나요?', content: '아직 준비 중이에요.', isDisabled: true),
      ],
    ),
  ),
  Demo(
    'Pagination',
    (context) => const Column(
      spacing: 12,
      children: [
        OtbonPagination(pageCount: 12, defaultValue: 3),
        OtbonPagination(pageCount: 20, defaultValue: 10, variant: OtbonPaginationVariant.pages),
      ],
    ),
  ),
  Demo(
    'Breadcrumb',
    (context) => OtbonBreadcrumb(
      items: [
        OtbonBreadcrumbItem(label: '가구', onPress: () {}),
        OtbonBreadcrumbItem(label: '침대', onPress: () {}),
        const OtbonBreadcrumbItem(label: '침대 프레임'),
      ],
    ),
  ),
  Demo(
    'Popover',
    (context) => Align(
      alignment: Alignment.centerLeft,
      child: OtbonPopover(
        title: '송금 수수료',
        description: '한 달에 10번까지 무료예요. 그 뒤로는 건당 500원이 붙어요.',
        hasCloseButton: true,
        actions: [OtbonTextButton(label: '자세히 보기', size: OtbonTextButtonSize.sm, onPress: () {})],
        builder: (context, open) =>
            OtbonButton(label: '수수료 안내', size: OtbonButtonSize.sm, variant: OtbonButtonVariant.secondary, onPress: open),
      ),
    ),
  ),
  Demo(
    'Carousel',
    (context) => Column(
      spacing: 16,
      children: [
        OtbonCarousel(
          label: '기획전',
          indicator: OtbonCarouselIndicator.counter,
          children: [
            for (final c in const [0xFF3B6FD8, 0xFFC2410C, 0xFF15803D]) ColoredBox(color: Color(c)),
          ],
        ),
        OtbonCarousel(
          label: '추천 상품',
          isPeek: true,
          children: [
            for (final c in const [0xFF475569, 0xFF6D28D9, 0xFF0F766E, 0xFF9F1239]) ColoredBox(color: Color(c)),
          ],
        ),
      ],
    ),
  ),
  Demo(
    'Timeline',
    (context) => const OtbonTimeline(
      label: '배송 조회',
      items: [
        OtbonTimelineItem(id: '3', title: '배송 출발', description: '서울 송파 배송 기사님이 출발했어요', time: '12월 11일 오전 9:02'),
        OtbonTimelineItem(id: '2', title: '집화 처리', time: '12월 10일 오후 6:40'),
        OtbonTimelineItem(id: '1', title: '주문 접수', time: '12월 10일 오후 2:14'),
      ],
    ),
  ),
  Demo(
    'Drawer · FAB · SplitButton',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 16,
      children: [
        OtbonButton(
          label: '전체 메뉴 열기',
          size: OtbonButtonSize.sm,
          variant: OtbonButtonVariant.secondary,
          onPress: () => showOtbonDrawer<void>(
            context: context,
            title: '전체 메뉴',
            builder: (_) => Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              child: OtbonTextButton(label: '주문 내역', onPress: () {}),
            ),
          ),
        ),
        row([
          OtbonFab(icon: heart, accessibilityLabel: '추가', placement: OtbonFabPlacement.none, onPress: () {}),
          OtbonFab(icon: heart, label: '글쓰기', placement: OtbonFabPlacement.none, onPress: () {}),
          OtbonFab(icon: heart, accessibilityLabel: '추가', variant: OtbonFabVariant.neutral, placement: OtbonFabPlacement.none, onPress: () {}),
        ]),
        OtbonSplitButton(
          label: '저장',
          items: const [
            OtbonMenuItem(id: 'as', label: '다른 이름으로 저장'),
            OtbonMenuItem(id: 'draft', label: '임시 저장'),
          ],
          onPress: () {},
        ),
      ],
    ),
  ),
  Demo(
    'Table',
    (context) => OtbonTable<(String, String, String)>(
      label: '주문 내역',
      rowId: (r) => r.$1,
      sort: const OtbonTableSort('price', OtbonSortDirection.descending),
      onSortChange: (_) {},
      columns: [
        OtbonTableColumn(key: 'name', label: '상품', cell: (r) => r.$1, width: 140),
        OtbonTableColumn(key: 'status', label: '상태', cell: (r) => r.$2, width: 96),
        OtbonTableColumn(key: 'price', label: '금액', cell: (r) => r.$3, width: 110, align: OtbonTableAlign.end, isSortable: true),
      ],
      rows: const [('구스 이불 세트', '배송 중', '129,000원'), ('메모리폼 베개', '배송 완료', '39,000원'), ('수납 바구니', '취소', '18,900원')],
    ),
  ),
  Demo(
    'DatePicker',
    (context) => OtbonDatePicker(
      label: '방문 날짜',
      defaultValue: '2026-12-10',
      description: '평일만 고를 수 있어요',
      isDateUnavailable: (d) => [6, 7].contains(DateTime.parse(d).weekday),
    ),
  ),
  Demo(
    'TimePicker',
    (context) => const OtbonTimePicker(label: '공개 시간', defaultValue: '15:30', minuteStep: 10, description: '10분 단위로 골라요'),
  ),
  Demo(
    'QuantityPicker',
    (context) => const OtbonQuantityPicker(label: '인원', defaultValue: 2, minValue: 1, maxValue: 4, description: '최대 4명까지 예약할 수 있어요'),
  ),
  Demo(
    'FileUpload',
    (context) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 16,
      children: [
        OtbonFileUpload(
          label: '사진',
          maxCount: 10,
          onAdd: () {},
          onRemove: (_) {},
          items: const [
            OtbonFileUploadItem(id: '1', name: '거실.jpg'),
            OtbonFileUploadItem(id: '2', name: '침실.jpg', status: OtbonFileUploadStatus.uploading, progress: 60),
            OtbonFileUploadItem(id: '3', name: '주방.jpg', status: OtbonFileUploadStatus.error, errorMessage: '10MB보다 커요'),
          ],
        ),
        OtbonFileUpload(
          label: '서류',
          variant: OtbonFileUploadVariant.file,
          onAdd: () {},
          onRemove: (_) {},
          items: const [
            OtbonFileUploadItem(id: '1', name: '사업자등록증.pdf', size: 204800),
            OtbonFileUploadItem(id: '2', name: '통장 사본.png', status: OtbonFileUploadStatus.uploading, progress: 40),
          ],
        ),
      ],
    ),
  ),
];
