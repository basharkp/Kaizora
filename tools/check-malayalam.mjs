// Supply to a fresh disposable loopback page via browser automation only.
export async function checkMalayalam(language) {
  if (location.hostname !== '127.0.0.1' || !['en', 'ml'].includes(language)) throw Error('Test context');
  const wait = async selector => {
    for (let n = 0; n < 150; n++) {
      if (document.querySelector(selector)) return;
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    throw Error(selector);
  };
  const change = (selector, value) => {
    const control = document.querySelector(selector);
    control.value = value;
    control.dispatchEvent(new Event('change'));
  };
  const exact = selector => {
    const label = document.querySelector(selector + ' span[lang="ml"]');
    if (!label?.getClientRects().length || label.innerText !== '\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02'
      || document.documentElement.lang !== language) throw Error('Incorrect visible text at ' + selector);
  };
  change('#language', language);
  if (language === 'en') change('#appearance', 'light');
  await wait('#settings-status[data-state="saved"]');
  const backup = await import('./js/data/backup.js');
  const data = JSON.parse(await (await backup.prepareBackup()).blob.text());
  Object.assign(data.records.preferences[0], { language: 'ml', appearance: 'dark', revision: 7 });
  const files = new DataTransfer();
  files.items.add(new File([JSON.stringify(data)], 'synthetic.backup.json', { type: 'application/json' }));
  const input = document.querySelector('#preview-file');
  input.files = files.files;
  input.dispatchEvent(new Event('change'));
  await wait('#preview-status[data-state="ready"]');
  exact('#preview-comparison');
  change('#restore-choice', 'replace');
  document.querySelector('#restore-ack').click();
  document.querySelector('#restore-review').click();
  await wait('#restore-status[data-state="review"]');
  exact('#restore-proposed');
  document.querySelector('#restore-confirm').click();
  await wait('#restore-status[data-state="success"]');
  const { record } = await (await import('./js/data/preferences.js')).readPreferences();
  if (record.language !== 'ml' || record.appearance !== 'dark') throw Error('Restore mismatch');
  return true;
}
