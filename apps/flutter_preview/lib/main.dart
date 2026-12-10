import 'package:flutter/widgets.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'sections.dart';
import 'themes/commerce.g.dart';
import 'themes/default.g.dart';
import 'themes/finance.g.dart';
import 'themes/lifestyle.g.dart';

/// 옷본 Flutter 미리보기. 웹은 주소로 고른다: ?theme=finance&mode=dark&open=sheet
/// theme: default·finance·commerce·lifestyle, mode: light·dark, open: sheet·dialog·menu·toast(열어 둔 채로)
void main() => runApp(const PreviewApp());

const themes = {'default': defaultThemes, 'finance': financeThemes, 'commerce': commerceThemes, 'lifestyle': lifestyleThemes};
const themeNames = {'default': '기본', 'finance': '금융', 'commerce': '커머스', 'lifestyle': '라이프'};

class PreviewApp extends StatefulWidget {
  const PreviewApp({super.key});

  @override
  State<PreviewApp> createState() => _PreviewAppState();
}

class _PreviewAppState extends State<PreviewApp> {
  final q = Uri.base.queryParameters;
  late String theme = themes.containsKey(q['theme']) ? q['theme']! : 'default';
  late OtbonThemeMode mode = q['mode'] == 'dark' ? OtbonThemeMode.dark : OtbonThemeMode.light;

  @override
  Widget build(BuildContext context) {
    final t = themes[theme]!.of(mode == OtbonThemeMode.dark ? Brightness.dark : Brightness.light);
    return WidgetsApp(
      title: '옷본 Flutter 미리보기',
      color: t.color.bg.accent,
      debugShowCheckedModeBanner: false,
      pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(settings: settings, pageBuilder: (context, _, _) => builder(context)),
      builder: (context, navigator) => OtbonTheme(
        themes: themes[theme]!,
        mode: mode,
        child: OtbonToastHost(child: navigator!),
      ),
      home: PreviewScreen(
        theme: theme,
        mode: mode,
        open: q['open'],
        onTheme: (v) => setState(() => theme = v),
        onMode: (v) => setState(() => mode = v),
      ),
    );
  }
}

class PreviewScreen extends StatefulWidget {
  const PreviewScreen({super.key, required this.theme, required this.mode, required this.onTheme, required this.onMode, this.open});

  final String theme;
  final OtbonThemeMode mode;
  final ValueChanged<String> onTheme;
  final ValueChanged<OtbonThemeMode> onMode;
  final String? open;

  @override
  State<PreviewScreen> createState() => _PreviewScreenState();
}

class _PreviewScreenState extends State<PreviewScreen> {
  final _scroll = ScrollController();
  bool _scrolled = false;

  @override
  void initState() {
    super.initState();
    _scroll.addListener(() {
      final s = _scroll.offset > 0;
      if (s != _scrolled) setState(() => _scrolled = s);
    });
    if (widget.open != null) WidgetsBinding.instance.addPostFrameCallback((_) => openDemo(context, widget.open!));
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    return ColoredBox(
      color: t.color.bg.surface,
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 480),
          child: Column(
            children: [
              OtbonTopBar(
                title: '옷본 미리보기',
                isScrolled: _scrolled,
                actions: [
                  OtbonTextButton(
                    label: widget.mode == OtbonThemeMode.dark ? '라이트로' : '다크로',
                    onPressed: () => widget.onMode(widget.mode == OtbonThemeMode.dark ? OtbonThemeMode.light : OtbonThemeMode.dark),
                  ),
                ],
              ),
              OtbonTabs(
                variant: OtbonTabsVariant.fixed,
                size: OtbonTabsSize.sm,
                semanticLabel: '테마',
                selectedId: widget.theme,
                onChanged: widget.onTheme,
                items: [for (final e in themeNames.entries) OtbonTabsItem(id: e.key, label: e.value)],
              ),
              Expanded(
                child: SingleChildScrollView(
                  controller: _scroll,
                  padding: const EdgeInsets.only(bottom: 48),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [for (final s in sections) _Section(title: s.title, bleed: s.bleed, child: s.build(context))],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section({required this.title, required this.child, this.bleed = false});

  final String title;
  final Widget child;

  /// 화면 끝까지 닿는 것(목록·탐색)
  final bool bleed;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final m = t.layout.margin.mobile;
    return Padding(
      padding: EdgeInsets.only(top: 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 12,
        children: [
          Padding(
            padding: EdgeInsets.symmetric(horizontal: m),
            child: Text(title, style: t.type.labelMd.copyWith(color: t.color.fg.tertiary)),
          ),
          Padding(
            padding: EdgeInsets.symmetric(horizontal: bleed ? 0 : m),
            child: child,
          ),
        ],
      ),
    );
  }
}
