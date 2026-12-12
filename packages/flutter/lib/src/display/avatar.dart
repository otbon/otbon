import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../theme.dart';

enum OtbonAvatarSize { xs, sm, md, lg, xl }

enum OtbonAvatarShape { circle, square }

const _user =
    'M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z';

/// 사람·가게 얼굴. 이미지 → 첫 글자 → 사람 아이콘 순으로 보인다. docs/specs/avatar.md
class OtbonAvatar extends StatelessWidget {
  const OtbonAvatar({
    super.key,
    this.image,
    this.name,
    this.size = OtbonAvatarSize.md,
    this.shape = OtbonAvatarShape.circle,
    this.isDecorative = false,
  });

  /// 사진. 불러오지 못하면 첫 글자로 바뀐다
  final ImageProvider? image;

  /// 첫 글자와 대체 글("김옷본 프로필 사진")에 쓴다
  final String? name;
  final OtbonAvatarSize size;
  final OtbonAvatarShape shape;

  /// 바로 옆에 이름이 글자로 있으면 장식으로 숨긴다
  final bool isDecorative;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final a = t.avatar;
    final px = switch (size) {
      OtbonAvatarSize.xs => a.size.xs,
      OtbonAvatarSize.sm => a.size.sm,
      OtbonAvatarSize.md => a.size.md,
      OtbonAvatarSize.lg => a.size.lg,
      OtbonAvatarSize.xl => a.size.xl,
    };
    final type = switch (size) {
      OtbonAvatarSize.xs || OtbonAvatarSize.sm => t.type.labelSm,
      OtbonAvatarSize.md => t.type.labelMd,
      OtbonAvatarSize.lg => t.type.titleSm,
      OtbonAvatarSize.xl => t.type.titleLg,
    };
    final initial = name?.trim().characters.firstOrNull;
    final fallback = initial != null
        ? Text(
            initial,
            style: type.copyWith(fontWeight: t.fontWeight.semibold, color: a.color.fg),
          )
        : OtbonPathIcon(_user, size: px * 0.6, color: a.color.fg);
    final box = Container(
      width: px,
      height: px,
      alignment: Alignment.center,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: a.color.bg,
        borderRadius: BorderRadius.circular(shape == OtbonAvatarShape.circle ? px / 2 : t.radius.thumbnail),
      ),
      foregroundDecoration: BoxDecoration(
        borderRadius: BorderRadius.circular(shape == OtbonAvatarShape.circle ? px / 2 : t.radius.thumbnail),
        border: Border.all(width: t.borderWidth.v1, color: a.color.border),
      ),
      child: image == null ? fallback : Image(image: image!, width: px, height: px, fit: BoxFit.cover, errorBuilder: (_, _, _) => fallback),
    );
    if (isDecorative) return ExcludeSemantics(child: box);
    return Semantics(image: true, label: name != null ? '$name 프로필 사진' : '프로필 사진', excludeSemantics: true, child: box);
  }
}

/// 겹친 Avatar 묶음. 넘치면 "+n". 각 Avatar는 장식이고 묶음 이름만 읽는다
class OtbonAvatarGroup extends StatelessWidget {
  const OtbonAvatarGroup({super.key, required this.avatars, required this.accessibilityLabel, this.max = 4, this.size = OtbonAvatarSize.sm});

  final List<OtbonAvatar> avatars;

  /// 묶음 전체 이름("참여자 8명")
  final String accessibilityLabel;
  final int max;
  final OtbonAvatarSize size;

  @override
  Widget build(BuildContext context) {
    assert(size != OtbonAvatarSize.xl, '[otbon] AvatarGroup은 xl을 쓰지 않습니다.');
    final t = OtbonTheme.of(context);
    final a = t.avatar;
    final px = switch (size) {
      OtbonAvatarSize.xs => a.size.xs,
      OtbonAvatarSize.sm => a.size.sm,
      OtbonAvatarSize.md => a.size.md,
      _ => a.size.lg,
    };
    final ringW = t.borderWidth.v2;
    final shown = avatars.take(max).toList();
    final rest = avatars.length - shown.length;
    Widget ringed(Widget child) => Container(
      padding: EdgeInsets.all(ringW),
      decoration: BoxDecoration(color: a.color.ring, shape: BoxShape.circle),
      child: child,
    );
    final step = px * 3 / 4 + ringW * 2;
    final items = [
      for (final av in shown) ringed(OtbonAvatar(image: av.image, name: av.name, size: size, isDecorative: true)),
      if (rest > 0)
        ringed(
          Container(
            width: px,
            height: px,
            alignment: Alignment.center,
            decoration: BoxDecoration(color: a.color.bg, shape: BoxShape.circle),
            child: Text('+$rest', style: t.type.labelSm.copyWith(color: a.color.fg)),
          ),
        ),
    ];
    return Semantics(
      image: true,
      label: accessibilityLabel,
      excludeSemantics: true,
      child: SizedBox(
        width: step * (items.length - 1) + px + ringW * 2,
        height: px + ringW * 2,
        child: Stack(
          children: [for (var i = 0; i < items.length; i++) Positioned(left: step * i, child: items[i])],
        ),
      ),
    );
  }
}
