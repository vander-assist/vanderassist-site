/* Vander site: native forms. No third-party scripts. */
(function () {
  'use strict';
  function val(f, n) { var e = f.elements[n]; return e ? String(e.value || '').trim() : ''; }
  function labelFor(f, e) { var l = f.querySelector('label[for="' + e.id + '"]'); return l ? l.textContent.replace(/\s*\*\s*$/, '').trim() : e.name; }
  function onSubmit(ev) {
    var f = ev.currentTarget;
    ev.preventDefault();
    if (f.checkValidity && !f.checkValidity()) { if (f.reportValidity) f.reportValidity(); return; }
    var lines = [];
    for (var i = 0; i < f.elements.length; i++) {
      var e = f.elements[i];
      if (!e.name || e.type === 'submit' || e.type === 'button') continue;
      var v = String(e.value || '').trim();
      if (v) lines.push(labelFor(f, e) + ': ' + v);
    }
    var who = val(f, 'organization') || val(f, 'full_name') || val(f, 'first_name');
    var subj = f.getAttribute('data-subject') + (who ? ' - ' + who : '');
    var to = f.getAttribute('data-mailto');
    var href = 'mailto:' + to + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n') + '\n');
    var st = f.querySelector('.mf-status');
    if (st) st.innerHTML = 'Your email app should open with your message ready. If it does not, email <a href="mailto:' + to + '">' + to + '</a> or call <a href="tel:+19183091694">(918) 309-1694</a>.';
    window.location.href = href;
  }
  function init() {
    var forms = document.querySelectorAll('form[data-mailto]');
    for (var i = 0; i < forms.length; i++) forms[i].addEventListener('submit', onSubmit);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
