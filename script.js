'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
const share = document.getElementById('share');
const status = document.getElementById('status');
share.addEventListener('click', async () => {
  try {
    if (navigator.share) { await navigator.share({title:'Drec Coins',url:location.href}); }
    else if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(location.href); status.textContent='Page link copied!'; }
    else { status.textContent='Share this page using the address in your browser.'; }
  } catch (error) { if (error.name !== 'AbortError') status.textContent='You can share the address from your browser.'; }
});
