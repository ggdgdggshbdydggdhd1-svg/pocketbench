'use strict';
const el = id => document.getElementById(id);
function route() {
  const id = ['cost','split','links'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'cost';
  document.querySelectorAll('section').forEach(s => { s.hidden = s.id !== id; });
  document.querySelectorAll('nav a').forEach(a => {
    if (a.hash === '#' + id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);
route();

function update() {
  const [n,x,y,a,b,c,d] = Array.from(document.querySelectorAll('#cost input'), i => i.valueAsNumber);
  const usd = v => '$' + v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:6});
  try {
    const A = estimate(n,x,y,a,b)*30, B = estimate(n,x,y,c,d)*30;
    if (!Number.isFinite(A+B)) throw new Error('数值过大。');
    const diff = Math.abs(A-B);
    el('totals').textContent = 'A 每月 ' + usd(A) + '　  B 每月 ' + usd(B) + '\n' +
      (diff < 0.0000005 ? '两者成本相同（保留六位小数）' : (A < B ? 'A' : 'B') + ' 每月可省 ' + usd(diff));
  } catch (e) { el('totals').textContent = e.message; }
}
el('cost').oninput = update;
update();

async function copy(field,button) {
  const label = button.textContent;
  button.disabled = true;
  try {
    await navigator.clipboard.writeText(field.value);
    button.textContent = '已复制';
  } catch {
    field.select();
    button.textContent = '已选中，请手动复制';
  }
  setTimeout(() => {button.textContent = label; button.disabled = false;},1800);
}
function clearParts() {
  el('pieces').replaceChildren();
  el('count').textContent = '';
}
el('story').oninput = el('limit').oninput = clearParts;
el('divide').onclick = () => {
  clearParts();
  try {
    const chunks = splitText(el('story').value,el('limit').valueAsNumber);
    el('count').textContent = chunks.length ? '共 ' + chunks.length + ' 段' : '请先输入原文';
    let offset = 0;
    const more = document.createElement('button');
    more.textContent = '显示更多';
    more.onclick = () => {
      more.remove();
      for (const chunk of chunks.slice(offset,offset+20)) {
        const field = document.createElement('textarea'), button = document.createElement('button');
        field.readOnly = true;
        field.value = chunk;
        const name = '第 ' + (++offset) + ' 段';
        field.setAttribute('aria-label', name);
        button.textContent = '复制' + name;
        button.onclick = () => copy(field,button);
        el('pieces').append(field,button);
      }
      if (offset < chunks.length) el('pieces').append(more);
    };
    more.click();
  } catch (e) { el('count').textContent = e.message; }
};
el('source').oninput = () => {
  const lines = el('source').value.split('\n');
  const cleaned = lines.map(cleanLink);
  el('result').value = cleaned.join('\n');
  el('changed').textContent = '已清理 ' + cleaned.filter((x,i) => x !== lines[i]).length + ' 行';
};
el('source').oninput();
el('copy').onclick = () => copy(el('result'),el('copy'));
