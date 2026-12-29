(() => {
  const guide = document.querySelector('[data-travel-phrases]');
  const status = document.getElementById('phrase-copy-status');
  if (!guide || !status || !navigator.clipboard?.writeText) return;

  let clearStatus;
  guide.querySelectorAll('[data-phrase-copy]').forEach((button) => {
    button.hidden = false;
  });

  guide.addEventListener('click', async (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('[data-phrase-copy]');
    if (!button || !guide.contains(button) || button.disabled) return;

    const phrase = button.closest('.phrase-entry')
      ?.querySelector('[data-phrase-text]')?.textContent.trim();
    if (!phrase) return;

    window.clearTimeout(clearStatus);
    status.textContent = '';
    button.disabled = true;
    try {
      await navigator.clipboard.writeText(phrase);
      status.textContent = phrase.includes('[')
        ? '英文をコピーしました。かっこ書きは使う前に置き換えてください。'
        : '英文をコピーしました。';
    } catch {
      status.textContent = 'コピーできませんでした。英文を選択してコピーしてください。';
    } finally {
      button.disabled = false;
      clearStatus = window.setTimeout(() => {
        status.textContent = '';
      }, 5000);
    }
  });
})();
