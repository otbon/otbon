// 첫 화면을 그리기 전에 저장해 둔 테마·밝기를 <html>에 넣는다(깜빡임 방지).
const script = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('ob-theme')||'default';var m=localStorage.getItem('ob-mode')||'system';var r=m==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):m;d.dataset.theme=t;d.dataset.mode=r;d.dataset.modePref=m;}catch(e){d.dataset.theme='default';d.dataset.mode='light';}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
