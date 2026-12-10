import 'package:flutter/widgets.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

// 이 프로젝트의 브랜드 토큰. otbon.config.json 을 고치고 npm run otbon:build 로 다시 만든다.
import 'otbon_theme.dart';

void main() => runApp(const App());

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    return WidgetsApp(
      title: 'my-app',
      color: otbonThemes.light.color.bg.accent,
      debugShowCheckedModeBanner: false,
      pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(settings: settings, pageBuilder: (context, _, _) => builder(context)),
      // 라이트·다크는 기기 설정을 따른다. 고정하려면 mode: OtbonThemeMode.light
      builder: (context, navigator) => OtbonTheme(themes: otbonThemes, child: OtbonToastHost(child: navigator!)),
      home: const Home(),
    );
  }
}

class _Todo {
  _Todo(this.id, this.title, {this.done = false});
  final int id;
  final String title;
  bool done;
}

/// 첫 화면 예시. 지우고 시작해도 된다.
class Home extends StatefulWidget {
  const Home({super.key});

  @override
  State<Home> createState() => _HomeState();
}

class _HomeState extends State<Home> {
  final _todos = [_Todo(1, 'otbon.config.json 에서 브랜드 색 바꾸기'), _Todo(2, 'DESIGN.md 읽어 보기', done: true)];
  final _draft = TextEditingController();

  @override
  void dispose() {
    _draft.dispose();
    super.dispose();
  }

  void _add() {
    final title = _draft.text.trim();
    if (title.isEmpty) return;
    setState(() => _todos.add(_Todo(DateTime.now().millisecondsSinceEpoch, title)));
    _draft.clear();
    otbonToast.show(const OtbonToastData(message: '할 일을 추가했어요', icon: OtbonToastIcon.success));
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    return ColoredBox(
      color: t.color.bg.surface,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const OtbonTopBar(title: '할 일', variant: OtbonTopBarVariant.large),
          Expanded(
            child: ListView(
              padding: EdgeInsets.only(bottom: t.space.v3xl + MediaQuery.paddingOf(context).bottom),
              children: [
                Padding(
                  padding: EdgeInsets.symmetric(horizontal: t.layout.margin.mobile, vertical: t.space.lg),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    spacing: t.space.sm,
                    children: [
                      Expanded(
                        child: OtbonTextField(
                          label: '새 할 일',
                          isLabelHidden: true,
                          placeholder: '할 일을 입력하세요',
                          controller: _draft,
                          onChanged: (_) => setState(() {}),
                          onSubmitted: (_) => _add(),
                        ),
                      ),
                      OtbonButton(label: '추가', size: OtbonButtonSize.lg, onPressed: _draft.text.trim().isEmpty ? null : _add),
                    ],
                  ),
                ),
                if (_todos.isEmpty)
                  const OtbonEmptyState(title: '할 일이 없어요', description: '위 입력란에 첫 할 일을 적어 보세요.')
                else
                  for (final item in _todos)
                    OtbonListItem(
                      title: item.title,
                      onPressed: () => setState(() => item.done = !item.done),
                      end: item.done ? const OtbonBadge('완료', tone: OtbonBadgeTone.success) : const OtbonBadge('진행 중'),
                    ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
