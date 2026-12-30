(() => {
let controller;
function initialize() {
  controller?.abort();
  controller = new AbortController();
  const signal = controller.signal;
  // Start expanded beside the content and collapsed on narrow screens.
  // Once initialized, the reader can toggle the native details control freely.
  const contents = document.querySelector(".page-toc details");
  if (contents) {
    const desktop = window.matchMedia(
      document.querySelector(".docs-layout") ? "(min-width: 1200px)" : "(min-width: 1100px)",
    );
    const syncContents = () => { contents.open = desktop.matches; };
    syncContents();
    desktop.addEventListener("change", syncContents, {signal});

    const sections = Array.from(contents.querySelectorAll('a[href^="#"]'))
      .map((link) => ({
        link,
        heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
      }))
      .filter(({ heading }) => heading);

    const branchLevel = sections.some(({heading}) => heading.tagName === 'H2') ? 2 :
      Math.min(...sections.map(({heading}) => Number(heading.tagName.slice(1))));
    const branches = [];
    let parentSection = null;
    for (const section of sections) {
      const level = Number(section.heading.tagName.slice(1));
      if (level <= branchLevel) parentSection = level === branchLevel ? section : null;
      section.parentSection = parentSection;
      if (section !== parentSection) continue;
      const item = section.link.parentElement;
      let group = item.querySelector(':scope > .toc-subsections');
      const list = item.querySelector(':scope > ul');
      if (!group && list) {
        group = document.createElement('div');group.className = 'toc-subsections';
        list.before(group);group.append(list);
      }
      if (group) branches.push({section, group});
    }
    contents.classList.add('toc-enhanced');

    let requestedSection = null;
    let settleTimer;
    let pointerWithin = false;
    contents.addEventListener('pointerenter', () => {pointerWithin = true;}, {signal});
    contents.addEventListener('pointerleave', () => {pointerWithin = false;scheduleUpdate();}, {signal});

    const selectSection = (selected, expand = false) => {
      const parent = sections.find(({link}) => link === selected)?.parentSection;
      for (const { link } of sections) {
        if (link === selected) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
        link.toggleAttribute('data-section-active', link === parent?.link);
      }
      // Do not move links beneath a pointer while scroll tracking updates.
      if (pointerWithin && !expand) return;
      for (const {section, group} of branches) {
        const expanded = section === parent;
        group.classList.toggle('is-expanded', expanded);
        group.inert = !expanded;
      }
    };
    let positionsDirty = true;
    let positions = [];
    const refreshPositions = () => {positionsDirty = true;scheduleUpdate();};
    const updateSection = () => {
      if (positionsDirty) {
        positions = sections.map(({heading}) => heading.getBoundingClientRect().top + window.scrollY);
        positionsDirty = false;
      }
      if (requestedSection) { selectSection(requestedSection); return; }
      let selected = null;
      for (let i = 0; i < sections.length; i++) {
        if (positions[i] > window.scrollY + 48) break;
        selected = sections[i].link;
      }
      // The final section may be too short to reach the top of the viewport.
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        selected = sections.at(-1)?.link ?? null;
      }
      selectSection(selected);
    };
    let scheduled = false;
    const scheduleUpdate = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        if (!signal.aborted) updateSection();
      });
    };
    const releaseSection = () => {
      window.clearTimeout(settleTimer);
      requestedSection = null;
      scheduleUpdate();
    };
    for (const { link } of sections) {
      link.addEventListener("click", event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        requestedSection = link;
        selectSection(link, true);
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(releaseSection, 1500);
      }, {signal});
    }
    window.addEventListener("scroll", () => {
      if (requestedSection) {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(releaseSection, 160);
      }
      scheduleUpdate();
    }, { passive: true, signal });
    window.addEventListener("scrollend", event => {
      if (event.target === document) releaseSection();
    }, {signal});
    window.addEventListener("wheel", releaseSection, { passive: true, signal });
    window.addEventListener("touchstart", releaseSection, { passive: true, signal });
    window.addEventListener("keydown", event => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) releaseSection();
    }, {signal});
    window.addEventListener("resize", refreshPositions, {signal});
    window.addEventListener("hashchange", scheduleUpdate, {signal});
    window.addEventListener("load", refreshPositions, {signal});
    document.addEventListener("page:ready", refreshPositions, {signal});
    signal.addEventListener("abort", () => window.clearTimeout(settleTimer));
    // Typesetting and image decoding can move headings after the initial load.
    if (window.ResizeObserver) {
      const article = document.querySelector(".reading-content");
      if (article) {
        const observer = new ResizeObserver(refreshPositions);observer.observe(article);
        signal.addEventListener("abort", () => observer.disconnect());
      }
    }
    scheduleUpdate();
  }
}
initialize();
document.addEventListener("page:changed", initialize);
})();
