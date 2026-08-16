// LazyDocs — client-side behavior.
// * Mobile drawers (menu / TOC) toggled by the header buttons
// * "Collapse all" for the document tree (native <details>)
// * Table-of-contents scrollspy
// * Copy buttons on highlighted code blocks
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ------------------------------------------------------------
   Mobile drawers
   ------------------------------------------------------------ */
const menuBtn = $('#menu-toggle');
const tocBtn = $('#toc-toggle');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}
if (tocBtn) {
  tocBtn.addEventListener('click', () => {
    const open = document.body.classList.toggle('toc-open');
    tocBtn.setAttribute('aria-expanded', String(open));
  });
}

/* ------------------------------------------------------------
   Menu: collapse / expand all branches
   ------------------------------------------------------------ */
const collapseAll = $('.menu-collapse-all');
const branches = () => $$('#doc-menu details.menu-branch');

if (collapseAll) {
  collapseAll.addEventListener('click', () => {
    const anyOpen = branches().some((d) => d.open);
    branches().forEach((d) => { d.open = !anyOpen; });
    collapseAll.querySelector('span').textContent = anyOpen ? '−' : '+';
  });
}

/* ------------------------------------------------------------
   TOC scrollspy — highlight the section currently in view.
   Uses only the ids present in the page (anchored headings).
   ------------------------------------------------------------ */
const tocAnchors = () => $$('#sidebar-right .toc a[href^="#"]');
const navHeadings = () =>
  tocAnchors()
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

if (tocAnchors().length) {
  const headings = navHeadings();
  const setActive = (id) => {
    tocAnchors().forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      // pick the entry nearest the top of the viewport that is intersecting
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    },
    { rootMargin: '-55px 0px -60% 0px', threshold: 0 }
  );
  headings.forEach((h) => observer.observe(h));
}

/* ------------------------------------------------------------
   Copy button on code blocks
   ------------------------------------------------------------ */
$$('.highlight pre').forEach((pre) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'code-copy';
  btn.textContent = 'Copy';
  btn.setAttribute('aria-label', 'Copy code');
  // Only show if there is something to copy and clipboard is available
  if (!navigator.clipboard || !pre.textContent.trim()) return;
  pre.parentElement.appendChild(btn);

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent.trimEnd());
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 1500);
    } catch {
      btn.textContent = 'Press Ctrl+C';
    }
  });
});

/* ------------------------------------------------------------
   Color chips — click to copy the hex value
   ------------------------------------------------------------ */
$$('.color-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const hex = chip.getAttribute('data-hex');
    if (!navigator.clipboard || !hex) return;
    navigator.clipboard.writeText(hex);
    const prev = chip.textContent;
    chip.textContent = 'Copied ' + hex;
    setTimeout(() => { chip.textContent = prev; }, 1200);
  });
});