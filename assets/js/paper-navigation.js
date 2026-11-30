// A direct or new-tab visit uses the ordinary Publications link.
document.addEventListener('click', event => {
  const backToPapers = event.target.closest('a.back');
  if (!backToPapers) return;
  if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const previous = window.navigation?.entries().find(entry =>
    entry.index === window.navigation.currentEntry.index - 1);
  const from = previous?.url || document.referrer;
  if (!from || history.length < 2) return;
  const home = new URL(backToPapers.href);
  const source = new URL(from);
  if (source.origin === home.origin && source.pathname === home.pathname) {
    event.preventDefault();
    history.back();
  }
});
