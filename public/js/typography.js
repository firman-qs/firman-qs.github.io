(() => {
  const root = document.documentElement;
  const valid = value => value === 'iwona' ? 'iwona' : 'current';
  const saved = () => {try {return valid(localStorage.getItem('notebook-typography'));} catch (_) {return 'current';}};
  root.dataset.typography = saved();
  const outputs = new Map();
  let changing = false;
  function configure(config) {
    const iwona = root.dataset.typography === 'iwona';
    return {...config, ...(iwona ? {startup: {...config.startup, typeset: false}} : {}), output: {...config.output,
      font: 'mathjax-newcm', fontExtensions: [],
      mtextInheritFont: false, mtextFont: '',
    }};
  }
  async function switchMath(style, previous) {
    const mj = window.MathJax;
    if (!mj?.startup?.promise) return;
    await mj.startup.promise;
    const doc = mj.startup.document;
    const renderer = doc.outputJax.name;
    const jax = renderer.toLowerCase();
    outputs.set(`${previous}:${jax}`, doc.outputJax);
    const base = style === 'iwona' ? 'mathjax-modern' : 'mathjax-newcm';
    mj.config.output = {...mj.config.output, font: base,
      fontExtensions: style === 'iwona' ? ['mathjax-euler'] : [],
      mtextInheritFont: style === 'iwona', mtextFont: style === 'iwona' ? 'Iwona' : '',
    };
    mj.config[jax] = {...mj.config[jax], font: base, fontExtensions: [],
      mtextInheritFont: style === 'iwona', mtextFont: style === 'iwona' ? 'Iwona' : '',
    };
    let output = outputs.get(`${style}:${jax}`);
    if (!output) {
      // Font data and metrics must change together; CSS font replacement alone
      // would position fractions, accents, and large operators incorrectly.
      mj.config.loader.paths[base] = `https://cdn.jsdelivr.net/npm/@mathjax/${base}-font@4.1.3`;
      await mj.loader.load(`[${base}]/${jax}`);
      const fontData = Object.values(mj._.output.fonts[base][`${jax}_ts`])[0];
      const options = {...mj.config[jax], fontData, dynamicPrefix: `[${base}]/${jax}/dynamic`};
      if (jax === 'chtml') options.fontURL = `https://cdn.jsdelivr.net/npm/@mathjax/${base}-font@4.1.3/chtml/woff2`;
      const Constructor = doc.outputJax.constructor;
      if (style === 'iwona') {
        mj.config.loader.paths['mathjax-euler-extension'] = 'https://cdn.jsdelivr.net/npm/@mathjax/mathjax-euler-font-extension@4.1.3';
        // Install into the new font class before constructing its instance.
        // Applying it to an existing instance gives dynamic ranges the wrong
        // prefix in MathJax 4.1 (e.g. Euler Greek requested from the base font).
        const old = doc.outputJax;doc.outputJax = null;
        try {await mj.loader.load(`[mathjax-euler-extension]/${jax}`);}
        finally {doc.outputJax = old;}
      }
      output = new Constructor(options);
      output.setAdaptor(doc.adaptor);
      outputs.set(`${style}:${jax}`, output);
    }
    doc.outputJax = output;mj.startup.output = output;
    if (doc.menu?.jax) doc.menu.jax[renderer] = output;
    // A saved font can be selected before the first typeset pass. Rerendering
    // an uncompiled document skips compilation and leaves MathItem roots null.
    if (doc.math && [...doc.math].some(math => math.root)) {
      await doc.rerenderPromise(mj._.core.MathItem.STATE.METRICS);
    }
  }
  async function ensureMath() {
    const mj = window.MathJax;
    if (!mj?.startup?.promise) return;
    await mj.startup.promise;
    const doc = mj.startup.document;
    const isEuler = doc.outputJax.font.constructor.NAME.toLowerCase().includes('modern') &&
      doc.outputJax.font.constructor.dynamicExtensions.has('mathjax-euler');
    if ((root.dataset.typography === 'iwona') !== isEuler) {
      await switchMath(root.dataset.typography, isEuler ? 'iwona' : 'current');
    }
  }
  async function select(style) {
    style = valid(style);
    const previous = root.dataset.typography;
    if (changing) return;
    if (style === previous) {document.getElementById('font-picker')?.close();return;}
    changing = true;
    const buttons = [...document.querySelectorAll('[data-typography-value]')];
    buttons.forEach(button => {button.disabled = true;});
    const status = document.querySelector('.font-status');
    if (status) status.textContent = 'Applying typography…';
    try {
      if (style === 'iwona') await Promise.all([
        document.fonts.load('16px Iwona'),document.fonts.load('italic 16px Iwona'),
        document.fonts.load('bold 16px Iwona'),document.fonts.load('bold italic 16px Iwona'),
      ]);
      document.dispatchEvent(new Event('typography:changing'));
      root.dataset.typography = style;
      await switchMath(style, previous);
      try {localStorage.setItem('notebook-typography', style);} catch (_) {}
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.typographyValue === style)));
      document.dispatchEvent(new Event('typography:changed'));
      document.getElementById('font-picker')?.close();
      if (status) status.textContent = '';
    } catch (error) {
      console.error('Typography change failed:', error);
      root.dataset.typography = previous;
      // Keep the last working output available if a font download fails.
      const mj = window.MathJax;
      const doc = mj?.startup?.document;
      const old = doc && outputs.get(`${previous}:${doc.outputJax.name.toLowerCase()}`);
      if (old) {doc.outputJax = old;mj.startup.output = old;await doc.rerenderPromise(mj._.core.MathItem.STATE.METRICS).catch(() => {});}
      if (status) status.textContent = 'The font could not load. Please try again.';
    } finally {
      changing = false;buttons.forEach(button => {button.disabled = false;});
    }
  }
  window.NotebookTypography = {configure, select, ensureMath};
  document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.getElementById('font-picker');
    const opener = document.querySelector('[data-font-open]');
    if (!dialog || !opener) return;
    opener.hidden = false;
    opener.addEventListener('click', () => dialog.showModal());
    dialog.querySelector('.font-close').addEventListener('click', () => dialog.close());
    for (const button of dialog.querySelectorAll('[data-typography-value]')) {
      button.setAttribute('aria-pressed', String(button.dataset.typographyValue === root.dataset.typography));
      button.addEventListener('click', () => select(button.dataset.typographyValue));
    }
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });
  window.addEventListener('storage', event => {
    if (event.key === 'notebook-typography' || event.key === null) select(saved());
  });
})();
