(() => {
  if (window.parent === window) {
    const screen = window.location.pathname.split('/').pop().replace(/\.html$/, '');
    const route = screen.replace(/-(mobile|desktop)$/, '');
    const target = new URL(route === 'home' ? '../' : `../${route}`, window.location.href);
    window.location.replace(target);
    return;
  }

  const send = (message) => window.parent.postMessage(message, window.location.origin);
  const resize = () => send({ type: 'workbench:height', height: document.body.offsetHeight });
  const observer = new ResizeObserver(resize);
  observer.observe(document.body);
  addEventListener('pagehide', () => observer.disconnect());
  addEventListener('pageshow', () => {
    observer.observe(document.body);
    resize();
  });
  resize();

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (href.startsWith('#')) return;
    const url = new URL(link.href);
    if (url.origin !== window.location.origin || !url.pathname.endsWith('.html')) return;
    const directory = new URL('.', window.location.href).pathname;
    if (!url.pathname.startsWith(directory)) return;
    event.preventDefault();
    send({ type: 'workbench:navigate', screen: url.pathname.slice(directory.length, -5) });
  });
})();
