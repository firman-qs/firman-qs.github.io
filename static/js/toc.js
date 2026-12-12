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

    let requestedSection = null;
    let settleTimer;

    const selectSection = (selected) => {
      for (const { link } of sections) {
        if (link === selected) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const updateSection = () => {
      if (requestedSection) { selectSection(requestedSection); return; }
      let selected = null;
      for (const { link, heading } of sections) {
        if (heading.getBoundingClientRect().top > 48) break;
        selected = link;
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
        selectSection(link);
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
    window.addEventListener("scrollend", releaseSection, {signal});
    window.addEventListener("wheel", releaseSection, { passive: true, signal });
    window.addEventListener("touchstart", releaseSection, { passive: true, signal });
    window.addEventListener("keydown", event => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) releaseSection();
    }, {signal});
    window.addEventListener("resize", scheduleUpdate, {signal});
    window.addEventListener("hashchange", scheduleUpdate, {signal});
    window.addEventListener("load", scheduleUpdate, {signal});
    document.addEventListener("page:ready", scheduleUpdate, {signal});
    signal.addEventListener("abort", () => window.clearTimeout(settleTimer));
    // Typesetting and image decoding can move headings after the initial load.
    if (window.ResizeObserver) {
      const article = document.querySelector(".reading-content");
      if (article) {
        const observer = new ResizeObserver(scheduleUpdate);observer.observe(article);
        signal.addEventListener("abort", () => observer.disconnect());
      }
    }
    scheduleUpdate();
  }
}
initialize();
document.addEventListener("page:changed", initialize);
})();
