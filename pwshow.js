// Ajoute un bouton « Afficher / Masquer » à chaque champ mot de passe (y compris dans les fenêtres ouvertes après coup).
(function () {
  function add(input) {
    if (input.dataset.pwshow) return;
    input.dataset.pwshow = '1';
    var p = input.parentElement;
    if (p && p.querySelector('.pwt')) return; // le champ a déjà son bouton
    var wrap = document.createElement('span');
    wrap.style.cssText = 'position:relative;display:block';
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    input.style.paddingRight = '92px';
    input.style.width = input.style.width || '100%';
    input.style.boxSizing = 'border-box';
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'Afficher';
    b.setAttribute('aria-label', 'Afficher le mot de passe');
    b.setAttribute('aria-pressed', 'false');
    b.style.cssText = 'position:absolute;right:4px;top:50%;transform:translateY(-50%);background:none;border:0;font:inherit;font-size:14px;color:inherit;opacity:.75;padding:8px 10px;cursor:pointer;min-height:40px';
    b.addEventListener('click', function () {
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      b.textContent = show ? 'Masquer' : 'Afficher';
      b.setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
      b.setAttribute('aria-pressed', show ? 'true' : 'false');
      input.focus();
    });
    wrap.appendChild(b);
  }
  function scan(root) {
    if (!root.querySelectorAll) return;
    if (root.matches && root.matches('input[type="password"]')) add(root);
    root.querySelectorAll('input[type="password"]').forEach(add);
  }
  function start() {
    scan(document);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(scan); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
