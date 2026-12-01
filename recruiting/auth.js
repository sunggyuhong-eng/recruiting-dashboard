'use strict';
(() => {
  let authenticated = false;
  try { authenticated = sessionStorage.getItem('kong-recruiting-authenticated') === 'true'; } catch {}
  window.RECRUITING_AUTHENTICATED = authenticated;
  if (!authenticated) {
    document.documentElement.style.visibility = 'hidden';
    window.location.replace(new URL('../', window.location.href).href);
  }
})();
