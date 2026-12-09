// 미리보기용 동작. 실제 컴포넌트 동작은 Phase 4(React Aria)에서 만든다.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage');

// 테마·모드
const setTheme = (name) => {
  stage.dataset.theme = name;
  $$('[data-theme-button]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeButton === name)));
};
const setMode = (mode) => {
  stage.dataset.mode = mode;
  $$('[data-mode-button]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeButton === mode)));
  $('#dark-switch').setAttribute('aria-checked', String(mode === 'dark'));
};
$$('[data-theme-button]').forEach((b) => b.addEventListener('click', () => setTheme(b.dataset.themeButton)));
$$('[data-view-button]').forEach((b) => b.addEventListener('click', () => {
  stage.dataset.view = b.dataset.viewButton;
  $$('[data-view-button]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
}));

// 데스크톱 Menu: 버튼 아래 팝오버. 바깥을 누르거나 Esc로 닫는다
const closeMenus = (except) => $$('[data-menu-trigger]').forEach((t) => {
  if (t === except) return;
  t.setAttribute('aria-expanded', 'false');
  t.nextElementSibling.hidden = true;
});
$$('[data-menu-trigger]').forEach((t) => {
  const menu = t.nextElementSibling;
  t.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menu.hidden;
    closeMenus(t);
    menu.hidden = !open;
    t.setAttribute('aria-expanded', String(open));
    if (open) $('[role^=menuitem]', menu)?.focus();
  });
  menu.addEventListener('click', (e) => {
    const item = e.target.closest('[role^=menuitem]');
    if (!item) return;
    if (item.getAttribute('role') === 'menuitemradio') {
      $$('[role=menuitemradio]', menu).forEach((i) => i.setAttribute('aria-checked', String(i === item)));
      const v = $('[data-menu-value]', t);
      if (v) v.textContent = item.textContent.trim();
    }
    menu.hidden = true; t.setAttribute('aria-expanded', 'false'); t.focus();
  });
  menu.addEventListener('keydown', (e) => {
    const items = $$('[role^=menuitem]', menu), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    if (e.key === 'Escape') { menu.hidden = true; t.setAttribute('aria-expanded', 'false'); t.focus(); }
  });
});
document.addEventListener('click', () => closeMenus());
$$('[data-mode-button]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.modeButton)));

// Toast: 화면마다 하나, 4초 뒤 사라진다
const toast = (phone, message, onUndo) => {
  const t = $('.ob-toast', phone);
  $('.ob-toast-message', t).textContent = message;
  const undo = $('[data-undo]', t);
  if (undo) { undo.hidden = !onUndo; undo.onclick = () => { onUndo?.(); t.hidden = true; }; }
  t.hidden = false;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.hidden = true; }, onUndo ? 6000 : 4000);
};

// 1. 로그인: 비운 채 제출하면 오류, 채우면 처리 중 → Toast
const field = (id) => ({ input: $('#' + id), box: $('#' + id).closest('.ob-input'), desc: $('#' + id + '-desc') });
const setError = (f, message, help = '') => {
  if (message) { f.box.dataset.invalid = ''; f.input.setAttribute('aria-invalid', 'true'); f.desc.dataset.error = ''; f.desc.innerHTML = `<i class="ph ph-warning-circle"></i>${message}`; }
  else { delete f.box.dataset.invalid; f.input.removeAttribute('aria-invalid'); delete f.desc.dataset.error; f.desc.textContent = help; }
};
$('#login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = field('email'), pw = field('password');
  const emailOk = /.+@.+\..+/.test(email.input.value);
  setError(email, emailOk ? '' : (email.input.value ? '이메일 형식이 아니에요. @를 포함해 입력해 주세요' : '이메일을 입력해 주세요'));
  setError(pw, pw.input.value ? '' : '비밀번호를 입력해 주세요', '영문, 숫자를 섞어 8자 이상');
  if (!emailOk) return email.input.focus();
  if (!pw.input.value) return pw.input.focus();
  const btn = $('#login-submit');
  btn.dataset.pending = ''; btn.setAttribute('aria-busy', 'true'); $('.ob-spinner', btn).hidden = false;
  setTimeout(() => { delete btn.dataset.pending; btn.removeAttribute('aria-busy'); $('.ob-spinner', btn).hidden = true; toast(btn.closest('.phone'), '로그인했어요'); }, 1200);
});
$('#toggle-password').addEventListener('click', (e) => {
  const input = $('#password'), show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  e.currentTarget.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기');
  $('i', e.currentTarget).className = `ob-icon ph ph-${show ? 'eye-slash' : 'eye'}`;
});

// 2. 목록: 필터, 찜, 하단 탭
const grid = $('#grid'), empty = $('#empty');
$$('.d-grid').forEach((g) => g.addEventListener('click', (e) => {
  const like = e.target.closest('[data-like]');
  if (!like) return;
  const on = like.getAttribute('aria-pressed') !== 'true';
  like.setAttribute('aria-pressed', String(on));
  $('i', like).className = `ob-icon ${on ? 'ph-fill' : 'ph'} ph-heart`;
}));
const applyFilter = (key) => {
  $$('#filters .ob-tag').forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.filter === key)));
  const cards = $$('.ob-card', grid);
  cards.forEach((c) => { c.hidden = key !== 'all' && c.dataset.kind !== key; });
  const none = cards.every((c) => c.hidden);
  empty.hidden = !none; grid.hidden = none;
};
$$('#filters .ob-tag').forEach((t) => t.addEventListener('click', () => applyFilter(t.dataset.filter)));
$('#reset-filter').addEventListener('click', () => applyFilter('all'));
grid.addEventListener('click', (e) => {
  const like = e.target.closest('[data-like]');
  if (!like) return;
  e.stopPropagation();
  const on = like.getAttribute('aria-pressed') !== 'true';
  const set = (v) => { like.setAttribute('aria-pressed', String(v)); $('i', like).className = `ob-icon ${v ? 'ph-fill' : 'ph'} ph-heart`; };
  set(on);
  if (on) toast(like.closest('.phone'), '찜했어요', () => set(false));
});
$$('.ob-tab-bar-item').forEach((tab) => tab.addEventListener('click', () => {
  $$('.ob-tab-bar-item', tab.parentElement).forEach((t) => {
    const sel = t === tab;
    t.setAttribute('aria-selected', String(sel));
    $('i', t).className = `ob-icon ${sel ? 'ph-fill' : 'ph'} ph-${t.dataset.icon}`;
  });
}));
// 스크롤하면 TopBar 아래 선
$$('.phone-scroll').forEach((s) => s.addEventListener('scroll', () => {
  const bar = $('.ob-top-bar', s.closest('.phone'));
  if (!bar) return;
  if (s.scrollTop > 0) bar.dataset.scrolled = ''; else delete bar.dataset.scrolled;
}));

// 3. 설정: 스위치(줄 전체), 언어 BottomSheet, 탈퇴 Dialog
$$('[data-switch-row]').forEach((row) => row.addEventListener('click', () => {
  const sw = $('.ob-switch', row);
  const on = sw.getAttribute('aria-checked') !== 'true';
  if (sw.id === 'dark-switch') return setMode(on ? 'dark' : 'light');
  sw.setAttribute('aria-checked', String(on));
}));
const open = (overlay, opener) => {
  overlay.hidden = false; overlay._opener = opener;
  ($('[aria-checked="true"]', overlay) || $('[data-close]', overlay) || $('button', overlay))?.focus();
};
const close = (overlay) => { overlay.hidden = true; overlay._opener?.focus(); };
$('#open-language').addEventListener('click', (e) => open($('#language-sheet'), e.currentTarget));
$('#open-withdraw').addEventListener('click', (e) => open($('#withdraw-dialog'), e.currentTarget));
$('#d-open-withdraw').addEventListener('click', (e) => open($('#d-withdraw-dialog'), e.currentTarget));
$$('.ob-overlay').forEach((o) => {
  o.addEventListener('click', (e) => { if (e.target === o && o.dataset.kind === 'sheet') close(o); });
  o.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(o); });
  $$('[data-close]', o).forEach((b) => b.addEventListener('click', () => close(o)));
});
$$('#language-options [role="option"]').forEach((opt) => opt.addEventListener('click', () => {
  $$('#language-options [role="option"]').forEach((o) => {
    const sel = o === opt;
    o.setAttribute('aria-checked', String(sel));
    $('.ob-list-item-end', o).innerHTML = sel ? '<i class="ph-bold ph-check"></i>' : '';
  });
  $('#language-value').textContent = $('.ob-list-item-title', opt).textContent;
  close($('#language-sheet'));
}));
