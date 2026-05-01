/* Colour token copy buttons */
document.querySelectorAll('.colour-token-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.copy;
    if (!value) return;

    navigator.clipboard.writeText(value).then(() => {
      const orig = btn.querySelector('.colour-value');
      const origText = orig ? orig.textContent : '';

      if (orig) orig.textContent = 'Copied!';
      btn.style.background = 'var(--primary-10)';
      btn.style.borderColor = 'var(--primary)';

      setTimeout(() => {
        if (orig) orig.textContent = origText;
        btn.style.background = '';
        btn.style.borderColor = '';
      }, 1500);
    });
  });
});

/* Generic copy button on the assets page (action patterns demo) */
const assetsCopyBtn = document.getElementById('assets-copy-btn');
if (assetsCopyBtn) {
  const iconCopy  = assetsCopyBtn.querySelector('.icon-copy');
  const iconCheck = assetsCopyBtn.querySelector('.icon-check');
  const copyLabel = assetsCopyBtn.querySelector('.copy-label');

  assetsCopyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('var(--primary)').then(() => {
      if (iconCopy)  iconCopy.style.display  = 'none';
      if (iconCheck) iconCheck.style.display = 'block';
      if (copyLabel) copyLabel.textContent   = 'Copied!';

      setTimeout(() => {
        if (iconCopy)  iconCopy.style.display  = 'block';
        if (iconCheck) iconCheck.style.display = 'none';
        if (copyLabel) copyLabel.textContent   = 'Copy token';
      }, 2000);
    });
  });
}
