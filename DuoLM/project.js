// Books serving results from arXiv:2610.24481v2. All bars use the same scale.
const scoresPerSecond = {
  1: [8870.36, 390.98],
  8: [20740.56, 438.98],
  32: [25506.11, 435.67],
  64: [26403.98, 439.08],
};
const controls = document.getElementById('concurrency');
const format = new Intl.NumberFormat('en-US', {maximumFractionDigits: 0});
const maximum = scoresPerSecond[64][0];
controls.hidden = false;
controls.addEventListener('click', (event) => {
  const level = event.target.dataset.level;
  if (!level) return;
  const [duo, teacher] = scoresPerSecond[level];
  for (const button of controls.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.level === level));
  }
  document.getElementById('duo-value').textContent = format.format(duo);
  document.getElementById('teacher-value').textContent = format.format(teacher);
  document.getElementById('duo-bar').style.width = duo / maximum * 100 + '%';
  document.getElementById('teacher-bar').style.width = teacher / maximum * 100 + '%';
  document.getElementById('level').textContent = level === '1' ? 'one request at a time' : level + ' concurrent requests';
  document.getElementById('ratio').textContent = (duo / teacher).toFixed(1) + '×';
});

const copyButton = document.getElementById('copy');
if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('bibtex').textContent);
      copyButton.textContent = 'Copied';
    } catch {
      window.getSelection().selectAllChildren(document.getElementById('bibtex'));
      copyButton.textContent = 'Selected for copying';
    }
    window.setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 2200);
  });
}
