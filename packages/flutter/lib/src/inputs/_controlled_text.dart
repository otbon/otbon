import 'package:flutter/widgets.dart';

/// 입력칸이 controller·focusNode를 받지 않았을 때 스스로 만들고 정리한다
mixin OtbonOwnedTextState<W extends StatefulWidget> on State<W> {
  TextEditingController? get externalController;
  FocusNode? get externalFocusNode;
  String? get defaultValue;

  /// 제어 값. 있으면 바뀔 때마다 입력칸 글자를 맞춘다
  String? get value;

  TextEditingController? _ownController;
  FocusNode? _ownFocus;
  bool focused = false;

  TextEditingController get controller => externalController ?? (_ownController ??= TextEditingController(text: value ?? defaultValue));
  FocusNode get focusNode => externalFocusNode ?? (_ownFocus ??= FocusNode());

  void _focusChanged() {
    if (focused != focusNode.hasFocus) setState(() => focused = focusNode.hasFocus);
  }

  void _textChanged() => setState(() {});

  @override
  void initState() {
    super.initState();
    focusNode.addListener(_focusChanged);
    controller.addListener(_textChanged);
  }

  /// didUpdateWidget에서 부른다
  void swapOwned(TextEditingController? oldController, FocusNode? oldFocus) {
    final v = value;
    if (v != null && v != controller.text) {
      controller.value = TextEditingValue(
        text: v,
        selection: TextSelection.collapsed(offset: v.length),
      );
    }
    final prevC = oldController ?? _ownController;
    final prevF = oldFocus ?? _ownFocus;
    if (prevC != controller) {
      prevC?.removeListener(_textChanged);
      controller.addListener(_textChanged);
    }
    if (prevF != focusNode) {
      prevF?.removeListener(_focusChanged);
      focusNode.addListener(_focusChanged);
    }
  }

  @override
  void dispose() {
    focusNode.removeListener(_focusChanged);
    controller.removeListener(_textChanged);
    _ownController?.dispose();
    _ownFocus?.dispose();
    super.dispose();
  }
}
