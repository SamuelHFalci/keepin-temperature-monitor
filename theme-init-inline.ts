/**
 * Script inline para aplicar tema (dark/light) antes do first paint.
 * Usado em nuxt.config app.head.script para evitar flash.
 */
export const themeInitInlineScript = `
(function(){
  var m=document.cookie.match(/(?:^|;\\s*)temperature-monitor-theme=([^;]*)/);
  var t=(m&&m[1])?m[1]:'dark';
  var d=t==='dark'||(t==='system'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark',d);
})();
`.trim()
