'use strict';

// Data sudah dalam rupiah dan orang. Pembulatan hanya untuk tampilan.
const DATA_URL = 'data/processed/investnusa_tw4_2025.json';
const $ = id => document.getElementById(id);
const province = $('province'), sector = $('sector'), capital = $('capital');
const blue = '#2563eb', green = '#008576', ink = '#102743';
const emptyMessage = 'Data tidak tersedia. Ubah filter atau pilih Atur ulang.';
const store = new Map();
let rows = [], limit = 5;
const fmt = (n, digits = 0) => n.toLocaleString('id-ID', {
  minimumFractionDigits: digits, maximumFractionDigits: digits
});
const short = name => ({
  'Daerah Khusus Ibukota Jakarta': 'DKI Jakarta',
  'Daerah Istimewa Yogyakarta': 'DI Yogyakarta'
})[name] || name;
const sum = (a, key = 'investasi_rp') => a.reduce((n, row) => n + row[key], 0);
const money = n => {
  for (const [divisor, suffix] of [[1e12, 'T'], [1e9, 'M'], [1e6, 'jt']]) {
    if (n >= divisor) return 'Rp' + fmt(n / divisor, 2) + ' ' + suffix;
  }
  return 'Rp' + fmt(n);
};
const trillions = n => n > 0 && n < 5e9 ? '<0,01' : fmt(n / 1e12, 2);
const percent = (n, total) => n && n / total < 0.00005 ? '<0,01%' : fmt(100 * n / total, 2) + '%';
const detail = d => short(d.name) + ' · Rp' + fmt(d.rp) + ' · ' + fmt(d.people) + ' orang';
const animation = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? false : { duration: 310 };
function element(tag, text, cls) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}

function group(list, key) {
  const map = new Map();
  for (const d of list) {
    const name = d[key];
    const item = map.get(name) || {name, rp: 0, people: 0};
    item.rp += d.investasi_rp;
    item.people += d.tki;
    map.set(name, item);
  }
  return [...map.values()];
}

function paint(id, type, data, options, plugins = []) {
  const old = store.get(id);
  const settings = {
    responsive: true, maintainAspectRatio: false, locale: 'id-ID', animation: animation(),
    plugins: {legend: {display:false}, tooltip: {enabled:false}}, ...options
  };
  if (!old) {
    store.set(id, new Chart($(id), {type, data, options: settings, plugins}));
    return;
  }
  old.stop();
  old.data.labels = data.labels;
  Object.assign(old.data.datasets[0], data.datasets[0]);
  old.options = settings;
  old.resize();
  old.update();
  old.draw();
}

function clearChart(id) {
  store.get(id)?.destroy();
  store.delete(id);
}

// Setiap grafik batang memakai canvas Chart.js dan tombol transparan untuk
// label, sentuhan, detail nilai, serta navigasi keyboard.
const track = {
  id:'track',
  beforeDatasetsDraw(chart) {
    const {ctx, chartArea: a} = chart;
    ctx.save();
    ctx.fillStyle = '#eef2f8';
    for (const bar of chart.getDatasetMeta(0).data) {
      ctx.fillRect(a.left, bar.y - 4, a.width, 8);
    }
    ctx.restore();
  }
};

function ranking(id, items, metric, control) {
  const canvas = $(id), frame = canvas.parentElement;
  const panel = frame.closest('section'), labels = panel.querySelector('.labels');
  const note = panel.querySelector('.note');
  const sorted = [...items].sort((a,b) => b[metric] - a[metric] || a.name.localeCompare(b.name, 'id'));
  const list = sorted.slice(0, limit);
  const pos = sorted.findIndex(d => d.name === control.value);
  if (pos >= limit) list.push(sorted[pos]);
  const activeButton = labels.contains(document.activeElement) ? document.activeElement.dataset.name : null;
  labels.replaceChildren();
  if (!list.length) {
    clearChart(id);
    frame.style.height = 'auto';
    labels.append(element('p', 'Tidak ada data pembanding.', 'blank'));
    note.textContent = 'Ubah pilihan filter.';
    return;
  }
  const hint = pos >= 0
    ? short(control.value) + ' · Peringkat ' + (pos+1) + ' dari ' + items.length
    : control.value ? 'Pilihan tidak tercatat dalam kelompok ini.' : 'Pilih batang untuk menyaring data.';
  note.textContent = hint;
  const color = metric === 'rp' ? blue : green;
  list.forEach(d => {
    const button = element('button');
    button.type = 'button';
    button.dataset.name = d.name;
    button.setAttribute('aria-pressed', String(control.value === d.name));
    const rank = sorted.indexOf(d) + 1;
    button.setAttribute('aria-label', 'Peringkat ' + rank + '. ' + detail(d));
    button.append(element('span',rank), element('span',short(d.name)),
      element('b',metric === 'rp' ? trillions(d.rp) : fmt(d.people)));
    button.onpointerenter = button.onfocus = () => note.textContent = detail(d);
    button.onpointerleave = button.onblur = () => note.textContent = hint;
    button.onclick = () => {
      control.value = control.value === d.name ? '' : d.name;
      render();
    };
    labels.append(button);
  });
  // Ruang untuk nama sektor panjang di layar kecil.
  const textHeight = Math.max(...[...labels.children].map(b => b.children[1].scrollHeight));
  const step = Math.max(48, Math.ceil(textHeight) + 28);
  frame.style.setProperty('--step', step + 'px');
  frame.style.height = (step * list.length + 8) + 'px';
  const offset = step/2 - 12;
  canvas.style.top = offset + 'px';
  const values = list.map(d=>d[metric]);
  paint(id, 'bar', {
    labels: list.map(d => d.name),
    datasets: [{data: values, barThickness:8, borderRadius:4, borderSkipped:false,
      backgroundColor:list.map(d => d.name === control.value ? ink : color)}]
  }, {
    indexAxis:'y', events:[], layout:{padding:{left:30,bottom:8}},
    scales:{x:{display:false,min:0,max:values[0] || 1}, y:{display:false,offset:true}}
  }, [track]);
  if (activeButton) {
    const next = [...labels.children].find(b => b.dataset.name === activeButton);
    if (next) next.focus({preventScroll:true});
    else control.focus({preventScroll:true});
  }
}

function composition(id, list, key, names, palette) {
  const wrapper = $(id).parentElement;
  const legend = wrapper.nextElementSibling;
  const total = sum(list);
  legend.replaceChildren();
  wrapper.hidden = !total;
  legend.style.gridColumn = total ? '' : '1/-1';
  if (!total) {
    clearChart(id);
    legend.append(element('div', list.length ? 'Investasi Rp0. Proporsi tidak dapat dihitung.' : emptyMessage, 'blank'));
    return;
  }
  const values = names.map(name => sum(list.filter(d => d[key] === name)));
  values.forEach((value,i) => {
    const item = element('div'), head = element('b'), tag = element('span'), keyIcon = element('i');
    keyIcon.style.backgroundColor = palette[i];
    tag.append(keyIcon, names[i]);
    head.append(tag,percent(value,total));
    item.append(head,element('small',money(value)));
    legend.append(item);
  });
  paint(id, id === 'origin' ? 'doughnut' : 'pie', {
    labels:names, datasets:[{data:values, backgroundColor:palette, borderColor:'#fff', borderWidth:2,hoverOffset:4}]
  }, {
    cutout:id === 'origin' ? '64%' : 0,
    plugins:{legend:{display:false},tooltip:{callbacks:{
      label:ctx => ctx.label + ' · ' + percent(ctx.raw,total), afterLabel:ctx => 'Rp' + fmt(ctx.raw)
    }}}
  });
}

function scatter(items) {
  const box = $('relation').parentElement;
  const selected = items.find(d => d.name === province.value);
  $('dots').textContent = 'Satu titik per provinsi · ' + items.length + ' provinsi';
  box.hidden = !items.length;
  $('pointInfo').textContent = !items.length ? emptyMessage :
    selected ? detail(selected) : 'Arahkan kursor atau sentuh titik untuk melihat rinciannya.';
  if (!items.length) { clearChart('relation'); return; }
  const points = items.map(d=>({...d,x:d.rp/1e12,y:d.people}))
    .sort((a,b)=>Number(b.name===province.value)-Number(a.name===province.value));
  const axis = (text, precision) => ({
    min:0,grace:'8%',border:{display:false},grid:{color:'#e5ebf4'},
    title:{display:true,text,color:'#52647b'},ticks:{precision,maxTicksLimit:5,font:{size:11}}
  });
  paint('relation','scatter',{
    datasets:[{data:points, pointRadius:points.map(d=>d.name===province.value ? 7:4.5),
      backgroundColor:points.map(d=>d.name===province.value ? green : '#2563ebba'),
      pointHitRadius:8,pointHoverRadius:7,borderWidth:0}]
  },{
    scales:{x:axis('Investasi (Rp triliun)',6),y:axis('Tenaga kerja (orang)',0)},
    onClick:(event,hits)=>{if(hits.length) $('pointInfo').textContent=detail(points[hits[0].index]);},
    plugins:{legend:{display:false},tooltip:{displayColors:false,callbacks:{
      title:items=>short(items[0].raw.name),
      label:ctx=>['Rp'+fmt(ctx.raw.rp),fmt(ctx.raw.people)+' orang']
    }}}
  });
}

function render() {
  const byCapital = rows.filter(r=>!capital.value || r.status_penanaman_modal === capital.value);
  // Bandingkan semua provinsi dalam sektor pilihan, dan sebaliknya.
  const bySector = byCapital.filter(r=>!sector.value || r.nama_sektor === sector.value);
  const byProvince = byCapital.filter(r=>!province.value || r.provinsi === province.value);
  const selected = bySector.filter(r=>!province.value || r.provinsi === province.value);
  const areas = group(bySector,'provinsi');
  const industries = group(byProvince,'nama_sektor');
  const total = sum(selected);
  const foreign = sum(selected.filter(d=>d.status_penanaman_modal==='PMA'));
  $('total').textContent = selected.length ? money(total) : '—';
  $('scope').textContent = !selected.length ? 'Data tidak tersedia' : province.value ? short(province.value) : areas.length + ' provinsi';
  $('pma').textContent = !selected.length || capital.value==='PMDN' ? '—' : money(foreign);
  $('pmdn').textContent = !selected.length || capital.value==='PMA' ? '—' : money(total-foreign);
  $('workers').textContent = selected.length ? fmt(sum(selected,'tki')) : '—';
  const active = [short(province.value),sector.value,capital.value].filter(Boolean).join(' · ');
  $('context').classList.toggle('empty', !selected.length);
  $('context').textContent = !selected.length ? emptyMessage :
    active ? active + ' — Peringkat dan titik tetap menampilkan pembanding.' :
    'T = triliun, M = miliar, jt = juta';
  $('top5').setAttribute('aria-pressed',String(limit===5));
  $('top10').setAttribute('aria-pressed',String(limit===10));
  ranking('investment', areas, 'rp', province);
  ranking('labour', areas, 'people', province);
  composition('origin',selected,'status_penanaman_modal',['PMA','PMDN'],[blue,green]);
  composition('region',selected,'jawa_luar_jawa',['Jawa','Luar Jawa'],['#6150af','#dd9136']);
  ranking('industries', industries, 'rp', sector);
  scatter(areas);
  $('table').replaceChildren();
  for(const row of areas.sort((a,b)=>b.rp-a.rp)){
    const tr = element('tr');
    tr.append(element('td',short(row.name)), element('td',fmt(row.rp)), element('td',fmt(row.people)));
    $('table').append(tr);
  }
  if(!areas.length) {
    const tr=element('tr'), cell=element('td', emptyMessage);
    cell.colSpan=3; tr.append(cell); $('table').append(tr);
  }
}

async function init() {
  if(location.protocol==='file:') throw Error('Jalankan python3 -m http.server 8000 --bind 127.0.0.1 dari folder proyek. Buka http://127.0.0.1:8000 di browser.');
  if(!window.Chart) throw Error('Periksa assets/investnusa/chart.umd.js.');
  const response=await fetch(DATA_URL);
  if(!response.ok) throw Error('Berkas tidak terbaca. Pastikan tersedia ' + DATA_URL);
  const source=await response.json();
  rows=source.data;
  if(source.periode!=='2025 - Triwulan 4' || source.satuan?.investasi_rp!=='rupiah' ||
    source.satuan?.tki!=='orang' || !Array.isArray(rows) || !rows.length ||
    !rows.every(d=>d.provinsi && d.nama_sektor && ['PMA','PMDN'].includes(d.status_penanaman_modal) &&
       ['Jawa','Luar Jawa'].includes(d.jawa_luar_jawa) && Number.isSafeInteger(d.investasi_rp) &&
       d.investasi_rp>=0 && Number.isSafeInteger(d.tki) && d.tki>=0) || !Number.isSafeInteger(sum(rows))){
    throw Error('Periksa periode, satuan, dan kolom JSON dari notebook 02.');
  }
  for(const [select,key] of [[province,'provinsi'],[sector,'nama_sektor']]){
    const names=[...new Set(rows.map(d=>d[key]))].sort((a,b)=>short(a).localeCompare(short(b),'id'));
    names.forEach(n=>select.add(new Option(short(n),n)));
  }
  Chart.defaults.font.family='Inter, system-ui, sans-serif';
  Chart.defaults.color='#52647b';
  await document.fonts.ready;
  $('dashboard').hidden=false;
  $('progress').hidden=true;
  render();
  [province,sector,capital].forEach(control=>control.addEventListener('change',render));
  $('top5').onclick=()=>{limit=5;render();};
  $('top10').onclick=()=>{limit=10;render();};
  $('reset').onclick=()=>{province.value=sector.value=capital.value='';limit=5;render();};
  let width=innerWidth,timer;
  window.addEventListener('resize',()=>{
    if(width===innerWidth)return;
    width=innerWidth;
    clearTimeout(timer);
    timer=setTimeout(() => {
      for (const id of Array.from(store.keys())) clearChart(id);
      render();
    },140);
  });
}
init().catch(error=>{
  $('dashboard').hidden=true;
  $('progress').hidden=false;
  $('progress').setAttribute('role','alert');
  $('progress').textContent='Dashboard belum dapat ditampilkan. '+error.message;
  console.error(error);
});
