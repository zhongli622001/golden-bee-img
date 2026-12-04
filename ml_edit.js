// ML 修改页辅助：改标题、描述，并把新图塞进 Fotos 上传框（排序和确认另做）
window.__sleep = ms => new Promise(r => setTimeout(r, ms));
window.__sec = name => { const bs = [...document.querySelectorAll('button')].filter(b => /sección/.test(b.getAttribute('aria-label') || '')); return bs.find(b => { let s = b; for (let k = 0; k < 5; k++) { s = s.parentElement; if (s.innerText.trim().length > 5) break; } return s.innerText.trim().startsWith(name); }); };
window.__secText = name => { const b = __sec(name); let s = b; for (let k = 0; k < 5; k++) { s = s.parentElement; if (s.innerText.trim().length > 5) break; } return s.innerText.trim(); };
window.__confirm = async () => { const bt = [...document.querySelectorAll('button')].filter(b => b.innerText.trim() === 'Confirmar' && !b.disabled); if (bt.length !== 1) return 'confirm?' + bt.length; bt[0].click(); await __sleep(4000); return 'ok'; };
window.__do = async (key, opt = {}) => {
  const C = window.__C || (window.__C = await fetch('https://raw.githubusercontent.com/zhongli622001/golden-bee-img/main/copy_newcat_v2.json?' + Date.now()).then(r => r.json()));
  const src = opt.tt ? C.tt : C.ml; const x = src[key]; const log = [key];
  for (let i = 0; i < 20 && !__sec('Título'); i++) await __sleep(500);
  // 标题
  const curT = __secText('Título').split('\n')[1] || '';
  if (opt.title !== false && curT.toLowerCase() !== x.t.toLowerCase()) {
    __sec('Título').click(); await __sleep(1500);
    const ti = [...document.querySelectorAll('input')].find(i => i.value === curT);
    if (!ti) log.push('T:noinput'); else {
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; ti.focus(); set.call(ti, x.t); ti.dispatchEvent(new Event('input', { bubbles: true })); await __sleep(700);
      log.push('T:' + await __confirm());
      const now = __secText('Título').split('\n')[1] || ''; log.push(now.toLowerCase() === x.t.toLowerCase() ? 'T=OK' : 'T!=' + now);
    }
  } else log.push('T:same');
  // 描述
  if (opt.desc !== false) {
    __sec('Descripción').click(); await __sleep(1500);
    const ta = document.querySelector('textarea');
    if (!ta) log.push('D:noinput'); else {
      const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set; ta.focus(); set.call(ta, x.d); ta.dispatchEvent(new Event('input', { bubbles: true })); await __sleep(700);
      log.push('D:' + await __confirm());
    }
  }
  // 图片：塞进上传框，排序 / 确认另做
  if (opt.photos) {
    const b = __sec('Fotos'); b.scrollIntoView({ block: 'start' }); b.click(); await __sleep(2500); window.scrollBy(0, -80);
    const inp = document.querySelector('input[type=file]'); const dt = new DataTransfer();
    for (const f of opt.photos) { const bl = await fetch('https://raw.githubusercontent.com/zhongli622001/golden-bee-img/main/' + f + '?' + Date.now()).then(r => r.blob()); dt.items.add(new File([bl], f, { type: 'image/jpeg' })); }
    inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); await __sleep(5000);
    log.push('P:' + document.querySelectorAll('img').length);
    b.scrollIntoView({ block: 'start' }); window.scrollBy(0, -80);
  }
  return log.join(' ');
};
'loaded';
