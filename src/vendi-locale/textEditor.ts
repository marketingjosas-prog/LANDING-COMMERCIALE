/**
 * Modalità modifica testi (solo in sviluppo, con ?edit=1 nell'indirizzo).
 * Clicca un testo, scrivi, premi Invio o clicca fuori: viene salvato nel codice.
 */
const SKIP = new Set(['SCRIPT', 'STYLE', 'SVG', 'PATH', 'INPUT', 'TEXTAREA', 'SELECT', 'OPTION', 'NOSCRIPT']);

function textNodes(el: Element): Text[] {
  return Array.from(el.childNodes).filter(
    (n): n is Text => n.nodeType === 3 && !!(n.nodeValue || '').trim(),
  );
}

export function startTextEditor() {
  let editing = true;
  let snapshot: { el: Element; texts: string[] } | null = null;

  const style = document.createElement('style');
  style.textContent = `
    [data-live-edit]{cursor:text}
    [data-live-edit]:hover{outline:2px dashed #C4A574;outline-offset:2px}
    [data-live-edit]:focus{outline:2px solid #A8834C;outline-offset:2px;background:rgba(196,165,116,.18)}
    [data-live-error]{outline:2px solid #d33 !important}
    #live-edit-bar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:12px;
      background:#031c42;color:#fff;font:600 13px Montserrat,sans-serif;padding:10px 14px;border-radius:999px;box-shadow:0 8px 30px rgba(0,0,0,.35);max-width:calc(100vw - 24px)}
    #live-edit-bar button{background:#C4A574;color:#031c42;border:0;border-radius:999px;padding:6px 12px;font:700 12px Montserrat,sans-serif;cursor:pointer;white-space:nowrap}
    #live-edit-msg{font-weight:500;opacity:.9}
  `;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.id = 'live-edit-bar';
  bar.innerHTML = '<span id="live-edit-msg"></span><button type="button" id="live-edit-toggle"></button>';
  document.body.appendChild(bar);
  const msg = bar.querySelector('#live-edit-msg') as HTMLElement;
  const toggle = bar.querySelector('#live-edit-toggle') as HTMLButtonElement;

  const say = (t: string) => {
    msg.textContent = t;
  };

  const mark = () => {
    document.querySelectorAll('body *').forEach((el) => {
      if (bar.contains(el) || SKIP.has(el.tagName.toUpperCase()) || el.closest('svg')) return;
      if (editing && textNodes(el).length) {
        if (!el.hasAttribute('data-live-edit')) {
          el.setAttribute('data-live-edit', '');
          el.setAttribute('contenteditable', 'plaintext-only');
        }
      } else if (!editing && el.hasAttribute('data-live-edit')) {
        el.removeAttribute('data-live-edit');
        el.removeAttribute('contenteditable');
      }
    });
    if (editing) document.querySelectorAll('details').forEach((d) => ((d as HTMLDetailsElement).open = true));
  };

  const refresh = () => {
    toggle.textContent = editing ? 'Passa a navigazione' : 'Passa a modifica';
    say(editing ? 'Modifica testi: clicca un testo e scrivi, Invio per salvare' : 'Navigazione: pulsanti e popup funzionano');
    mark();
  };
  toggle.addEventListener('click', () => {
    editing = !editing;
    refresh();
  });

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      mark();
    });
  }).observe(document.body, { childList: true, subtree: true });

  // In modalità modifica i click non devono aprire popup, link o accordion.
  document.addEventListener(
    'click',
    (e) => {
      const t = e.target as Element | null;
      if (!editing || !t || bar.contains(t)) return;
      if (t.closest('a, button, summary, label')) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );

  document.addEventListener('focusin', (e) => {
    const el = e.target as Element;
    if (!editing || !el.hasAttribute || !el.hasAttribute('data-live-edit')) return;
    el.removeAttribute('data-live-error');
    snapshot = { el, texts: textNodes(el).map((n) => n.nodeValue || '') };
  });

  document.addEventListener('keydown', (e) => {
    const el = e.target as HTMLElement;
    if (!editing || !el.hasAttribute || !el.hasAttribute('data-live-edit')) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      el.blur();
    }
    if (e.key === ' ' && el.closest('button')) {
      e.preventDefault();
      document.execCommand('insertText', false, ' ');
    }
  });

  document.addEventListener('focusout', async (e) => {
    const el = e.target as Element;
    if (!snapshot || snapshot.el !== el) return;
    const before = snapshot.texts;
    snapshot = null;
    const after = textNodes(el).map((n) => n.nodeValue || '');
    if (before.length !== after.length) {
      el.setAttribute('data-live-error', '');
      say('Non salvato: hai cancellato troppo testo. Ricarica la pagina e riprova');
      return;
    }
    for (let i = 0; i < before.length; i++) {
      if (before[i].trim() === after[i].trim()) continue;
      try {
        const r = await fetch('/__edit-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ old: before[i], new: after[i] }),
        });
        const j = await r.json();
        if (j.status === 'ok') say(j.count > 1 ? `Salvato (in ${j.count} punti del codice)` : 'Salvato');
        else {
          el.setAttribute('data-live-error', '');
          say(
            j.status === 'notfound'
              ? 'Non salvato: questo testo è composto da più pezzi nel codice'
              : j.status === 'chars'
                ? 'Non salvato: caratteri non ammessi (< > { } \\)'
                : 'Non salvato: testo vuoto o errore',
          );
        }
      } catch {
        el.setAttribute('data-live-error', '');
        say('Non salvato: server locale non raggiungibile');
      }
    }
  });

  refresh();
}
