(function(){
  var m=document.cookie.match(/(?:^|;\s*)temperature-monitor-theme=([^;]*)/);
  var t=(m&&m[1])?m[1]:'system';
  var d=t==='dark'||(t==='system'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark',d);
})();
