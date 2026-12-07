// =========================================================
// 安成中醫診所 - 全站共用資料與 Google 試算表即時同步引擎 (js/data.js)
// （內建 XSS 資安防護、固定置頂院區資訊列＋正方形 LINE 預約方塊、全站門診表浮動視窗）
// =========================================================

// 1. Google 試算表 ID
const GOOGLE_SHEET_ID = "16C4w3UN7UQUVilz0F5wDN8DklHAlzxuA7iXsRQc5aJ0";

// 2. 雙院區基本資料（未來大昌院 LINE 確定後，直接貼進 dachang 的 lineUrl 單引號內即可全站生效）
const BRANCH_META = {
  nanzi: {
    name: '楠梓院',
    address: '高雄市楠梓區清豐二路320號',
    phone: '07-3551550',
    phoneHref: 'tel:073551550',
    lineUrl: 'https://line.me/R/ti/p/@yrn4525n',
    lineId: '@yrn4525n',
    mapUrl: 'https://maps.google.com/?q=高雄市楠梓區清豐二路320號',
    mapEmbed: 'https://maps.google.com/maps?q=高雄市楠梓區清豐二路320號&t=&z=16&ie=UTF8&iwloc=&output=embed'
  },
  dachang: {
    name: '大昌院',
    address: '高雄市三民區大昌二路101號',
    phone: '07-3955101',
    phoneHref: 'tel:073955101',
    lineUrl: '',
    lineId: '',
    mapUrl: 'https://maps.google.com/?q=高雄市三民區大昌二路101號',
    mapEmbed: 'https://maps.google.com/maps?q=高雄市三民區大昌二路101號&t=&z=16&ie=UTF8&iwloc=&output=embed'
  }
};

// 3. 預設資料（作為離線備援與初始展示）
let DOCTORS_DATA = {
  nanzi: [
    { name: '呂安成', title: '院長', specialty: '內科體質調理、自律神經失調、針傷科疼痛治療', edu: '安成中醫診所楠梓院院長', img: 'images/doc-nanzi-01.jpg' },
    { name: '陳爾庭', title: '醫師', specialty: '腸胃機能障礙、睡眠調理、筋骨痠痛針灸', edu: '安成中醫診所主治醫師', img: 'images/doc-nanzi-02.jpg' },
    { name: '陳映涵', title: '醫師', specialty: '婦科月經調理、產後調養、過敏體質改善', edu: '安成中醫診所主治醫師', img: 'images/doc-nanzi-03.jpg' },
    { name: '劉元員', title: '醫師', specialty: '小兒轉骨成長、美顏針灸、體重管理門診', edu: '安成中醫診所主治醫師', img: 'images/doc-nanzi-04.jpg' }
  ],
  dachang: [
    { name: '蔡沛均', title: '院長', specialty: '婦兒專科調理、更年期症候群、內科慢性病調養', edu: '安成中醫診所大昌院院長', img: 'images/doc-dachang-01.jpg' },
    { name: '陳韻涵', title: '醫師', specialty: '過敏性鼻炎、腸胃調理、肩頸腰背針灸復健', edu: '安成中醫診所主治醫師', img: 'images/doc-dachang-02.jpg' }
  ]
};

let SCHEDULE_DATA = {
  nanzi: [
    { period: '早診\n09:00-12:00', shortPeriod: '早診 (09:00-12:00)', mon: '呂安成院長', tue: '陳爾庭醫師', wed: '呂安成院長\n陳映涵醫師', thu: '劉元員醫師', fri: '呂安成院長', sat: '呂安成院長\n劉元員醫師' },
    { period: '午診\n14:30-17:30', shortPeriod: '午診 (14:30-17:30)', mon: '陳映涵醫師', tue: '呂安成院長', wed: '陳爾庭醫師', thu: '陳映涵醫師', fri: '劉元員醫師', sat: '陳爾庭醫師' },
    { period: '晚診\n18:30-21:30', shortPeriod: '晚診 (18:30-21:30)', mon: '呂安成院長\n陳爾庭醫師', tue: '陳映涵醫師\n劉元員醫師', wed: '呂安成院長', thu: '陳爾庭醫師', fri: '呂安成院長\n陳映涵醫師', sat: '休診' }
  ],
  dachang: [
    { period: '早診\n09:00-12:00', shortPeriod: '早診 (09:00-12:00)', mon: '蔡沛均院長', tue: '陳韻涵醫師', wed: '蔡沛均院長', thu: '陳韻涵醫師', fri: '蔡沛均院長', sat: '蔡沛均院長\n陳韻涵醫師' },
    { period: '午診\n14:30-17:30', shortPeriod: '午診 (14:30-17:30)', mon: '陳韻涵醫師', tue: '蔡沛均院長', wed: '陳韻涵醫師', thu: '蔡沛均院長', fri: '陳韻涵醫師', sat: '休診' },
    { period: '晚診\n18:30-21:30', shortPeriod: '晚診 (18:30-21:30)', mon: '蔡沛均院長', tue: '陳韻涵醫師', wed: '蔡沛均院長', thu: '陳韻涵醫師', fri: '蔡沛均院長', sat: '休診' }
  ]
};

let ARTICLES_DATA = [
  {
    date: '2026-12-01',
    category: '節氣養生',
    title: '冬令進補怎麼補？中醫師教你依「寒熱體質」選對溫補茶飲',
    summary: '天氣轉涼，許多民眾習慣吃薑母鴨或麻油雞進補，但若本身屬於燥熱或熬夜陰虛體質，反而容易口乾舌燥、長痘痘...',
    content: '天氣轉涼，許多民眾習慣吃薑母鴨或麻油雞進補，但若本身屬於燥熱或熬夜陰虛體質，反而容易出現口乾舌燥、失眠或便秘等「上火」症狀。\n\n安成中醫提醒您，進補前可先觀察自己的體質：\n1. 手腳冰冷、容易疲倦者：適合平補與溫補，可適量飲用黃耆紅棗茶。\n2. 經常熬夜、口乾口苦者：建議改以「涼潤平補」為主，例如山藥排骨湯或百合銀耳湯。\n\n若不確定自身體質，歡迎至楠梓院或大昌院由醫師為您把脈評估。',
    img: ''
  }
];

let IS_SHEETS_SYNCED = false;

// 4. 資安過濾工具（防止 XSS 跨站腳本注入與非法圖片協議）
function sanitizeText(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeImageUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^(https?:\/\/|images\/|[a-zA-Z0-9_\-./]+\.(jpg|jpeg|png|webp|gif))$/i.test(trimmed)) {
    return trimmed.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  return '';
}

// 5. 強化版 Google 試算表讀取與同步引擎
async function fetchSheetTab(sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:json&headers=1&sheet=${encodeURIComponent(sheetName)}&_t=${Date.now()}`;
  const res = await fetch(url);
  const text = await res.text();

  const startIdx = text.indexOf('{');
  const endIdx = text.lastIndexOf('}');
  const json = JSON.parse(text.substring(startIdx, endIdx + 1));

  const cols = json.table.cols.map(c => (c.label || '').trim());
  const rows = json.table.rows || [];

  return rows.map(row => {
    const obj = {};
    (row.c || []).forEach((cell, idx) => {
      const key = cols[idx] || `col_${idx}`;
      const rawVal = cell ? (cell.f || cell.v || '').toString().trim() : '';
      if (key === '圖片網址' || key === '照片網址') {
        obj[key] = rawVal;
      } else {
        obj[key] = sanitizeText(rawVal);
      }
    });
    return obj;
  });
}

async function syncAllFromGoogleSheets(onCompleteCallback) {
  if (!GOOGLE_SHEET_ID) {
    if (onCompleteCallback) onCompleteCallback();
    return;
  }

  try {
    const [artRows, docRows, schRows] = await Promise.all([
      fetchSheetTab('Articles').catch(() => []),
      fetchSheetTab('Doctors').catch(() => []),
      fetchSheetTab('Schedule').catch(() => [])
    ]);

    if (artRows.length > 0) {
      const validArts = artRows
        .filter(r => (r['標題'] || r['col_2']) && (r['標題'] || r['col_2']) !== '標題')
        .map(r => {
          const title = r['標題'] || r['col_2'] || '';
          const content = r['內文'] || r['col_4'] || '';
          const rawImg = r['圖片網址'] || r['col_5'] || '';
          return {
            date: r['日期'] || r['col_0'] || new Date().toISOString().slice(0, 10),
            category: r['分類'] || r['col_1'] || '節氣養生',
            title: title,
            summary: r['摘要'] || r['col_3'] || (content ? content.slice(0, 60) + '...' : ''),
            content: content,
            img: sanitizeImageUrl(rawImg)
          };
        });
      if (validArts.length > 0) ARTICLES_DATA = validArts.reverse();
    }

    if (docRows.length > 0) {
      const nanziDocs = [];
      const dachangDocs = [];
      docRows
        .filter(r => (r['姓名'] || r['col_1']) && (r['姓名'] || r['col_1']) !== '姓名')
        .forEach(r => {
          const branch = r['院區'] || r['col_0'] || '楠梓院';
          const rawImg = r['照片網址'] || r['col_5'] || '';
          const docObj = {
            name: r['姓名'] || r['col_1'] || '',
            title: r['職稱'] || r['col_2'] || '醫師',
            edu: r['學經歷'] || r['col_3'] || '安成中醫診所主治醫師',
            specialty: r['主治專長'] || r['col_4'] || '',
            img: sanitizeImageUrl(rawImg)
          };
          if (branch === '大昌院') dachangDocs.push(docObj);
          else nanziDocs.push(docObj);
        });
      if (nanziDocs.length > 0) DOCTORS_DATA.nanzi = nanziDocs;
      if (dachangDocs.length > 0) DOCTORS_DATA.dachang = dachangDocs;
    }

    if (schRows.length > 0) {
      const nanziSch = [];
      const dachangSch = [];
      schRows
        .filter(r => (r['時段'] || r['col_1']) && (r['時段'] || r['col_1']) !== '時段')
        .forEach(r => {
          const branch = r['院區'] || r['col_0'] || '楠梓院';
          const rawPeriod = r['時段'] || r['col_1'] || '';
          const schObj = {
            period: rawPeriod.replace(' ', '\n'),
            shortPeriod: rawPeriod,
            mon: r['週一'] || r['col_2'] || '休診',
            tue: r['週二'] || r['col_3'] || '休診',
            wed: r['週三'] || r['col_4'] || '休診',
            thu: r['週四'] || r['col_5'] || '休診',
            fri: r['週五'] || r['col_6'] || '休診',
            sat: r['週六'] || r['col_7'] || '休診'
          };
          if (branch === '大昌院') dachangSch.push(schObj);
          else nanziSch.push(schObj);
        });
      if (nanziSch.length > 0) SCHEDULE_DATA.nanzi = nanziSch;
      if (dachangSch.length > 0) SCHEDULE_DATA.dachang = dachangSch;
    }

    IS_SHEETS_SYNCED = true;
  } catch (err) {
    console.warn('Google 試算表讀取異常：', err);
  }

  if (onCompleteCallback) onCompleteCallback();
}

// 6. Tailwind 主題色設定
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FAF7F2',
          card: '#FFFFFF',
          sand: '#EFE8DC',
          wood: '#7A5C43',
          woodLight: '#9C7B5E',
          sage: '#6B7F6A',
          ink: '#2E2925',
          muted: '#6E655F',
          line: '#06C755'
        }
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'sans-serif'],
        serif: ['"Noto Serif TC"', 'serif'],
      }
    }
  }
};

// 7. 全站通用「門診時間表浮動視窗（Modal）」引擎
let CURRENT_MODAL_BRANCH = 'nanzi';

function ensureScheduleModalExists() {
  if (document.getElementById('global-schedule-modal')) return;

  const modalWrapper = document.createElement('div');
  modalWrapper.id = 'global-schedule-modal';
  modalWrapper.className = 'fixed inset-0 z-50 hidden bg-black/60 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4';
  modalWrapper.onclick = function (e) {
    if (e.target === modalWrapper) closeScheduleModal();
  };

  modalWrapper.innerHTML = `
    <div class="bg-[#FAF7F2] max-w-4xl w-full max-h-[82dvh] sm:max-h-[92vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-brand-sand">
      <!-- 固定頂部區 1：標題、院別切換與關閉鈕 -->
      <div class="px-3.5 sm:px-5 py-2.5 sm:py-3.5 bg-white border-b border-brand-sand flex items-center justify-between gap-2 shrink-0">
        <div class="flex items-center gap-2 sm:gap-3 min-w-0">
          <h3 class="font-serif text-base sm:text-xl font-bold text-brand-ink truncate">門診時間表</h3>
          <div class="inline-flex p-0.5 sm:p-1 rounded-full bg-brand-sand/70 border border-brand-sand shrink-0">
            <button type="button" id="modal-tab-nanzi" onclick="renderScheduleModalContent('nanzi')" class="px-3 py-1 rounded-full text-xs font-bold transition bg-brand-wood text-white">
              楠梓院
            </button>
            <button type="button" id="modal-tab-dachang" onclick="renderScheduleModalContent('dachang')" class="px-3 py-1 rounded-full text-xs font-bold transition text-brand-muted hover:text-brand-ink">
              大昌院
            </button>
          </div>
        </div>
        <button type="button" onclick="closeScheduleModal()" aria-label="關閉視窗" class="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-sand/80 hover:bg-brand-sand text-brand-ink flex items-center justify-center text-xl leading-none shrink-0 transition">
          &times;
        </button>
      </div>

      <!-- 固定頂部區 2：院別＋電話＋住址（左兩列）與 正方形 LINE 預約方塊（右），捲動門診表時固定不動 -->
      <div id="modal-sch-meta" class="px-3.5 sm:px-5 py-2.5 bg-brand-bg/95 border-b border-brand-sand shrink-0"></div>

      <!-- 僅下方的門診時段表單獨捲動 -->
      <div class="p-3 sm:p-4 overflow-y-auto space-y-2.5 sm:space-y-3">
        <div class="hidden md:block bg-white rounded-xl border border-brand-sand overflow-hidden shadow-sm">
          <table class="w-full text-center border-collapse">
            <thead>
              <tr class="bg-brand-wood text-white text-xs sm:text-sm">
                <th class="py-2.5 px-2 font-medium w-32">門診時段</th>
                <th class="py-2.5 px-2 font-medium">週一</th>
                <th class="py-2.5 px-2 font-medium">週二</th>
                <th class="py-2.5 px-2 font-medium">週三</th>
                <th class="py-2.5 px-2 font-medium">週四</th>
                <th class="py-2.5 px-2 font-medium">週五</th>
                <th class="py-2.5 px-2 font-medium">週六</th>
              </tr>
            </thead>
            <tbody id="modal-sch-tbody" class="divide-y divide-brand-sand text-xs sm:text-sm"></tbody>
          </table>
        </div>

        <div id="modal-sch-mobile" class="md:hidden space-y-2"></div>

        <p class="text-[11px] text-brand-muted leading-relaxed">※ 週日全天休診。實際看診醫師若遇國定假日或臨時調診，請以診所公告或 LINE / 電話洽詢為準。</p>
      </div>
    </div>
  `;

  document.body.appendChild(modalWrapper);
}

function renderScheduleModalContent(branch) {
  CURRENT_MODAL_BRANCH = branch;
  const meta = BRANCH_META[branch];
  const rows = SCHEDULE_DATA[branch] || [];

  const nanziTab = document.getElementById('modal-tab-nanzi');
  const dachangTab = document.getElementById('modal-tab-dachang');
  const activeTabClass = 'px-3 py-1 rounded-full text-xs font-bold transition bg-brand-wood text-white shadow-sm';
  const activeDachangClass = 'px-3 py-1 rounded-full text-xs font-bold transition bg-brand-sage text-white shadow-sm';
  const inactiveTabClass = 'px-3 py-1 rounded-full text-xs font-bold transition text-brand-muted hover:text-brand-ink';

  if (branch === 'nanzi') {
    nanziTab.className = activeTabClass;
    dachangTab.className = inactiveTabClass;
  } else {
    dachangTab.className = activeDachangClass;
    nanziTab.className = inactiveTabClass;
  }

  // 右側正方形 LINE 預約方塊（不顯示 @ID，僅兩行精簡文字）
  const squareLineBoxHtml = meta.lineUrl
    ? `<a href="${meta.lineUrl}" target="_blank" rel="noopener noreferrer" class="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#06C755] hover:opacity-90 text-white flex flex-col items-center justify-center shrink-0 shadow-sm active:scale-95 transition">
         <span class="text-xs sm:text-sm font-bold leading-tight tracking-wide">LINE</span>
         <span class="text-[11px] sm:text-xs font-bold leading-tight mt-0.5">預約</span>
       </a>`
    : `<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-brand-sand/80 text-brand-muted flex flex-col items-center justify-center shrink-0 border border-brand-sand">
         <span class="text-[11px] font-bold leading-tight">LINE</span>
         <span class="text-[10px] leading-tight mt-0.5">籌備中</span>
       </div>`;

  // 左側兩列（第一列：院別＋電話；第二列：住址）＋ 右側正方形 LINE 方塊
  document.getElementById('modal-sch-meta').innerHTML = `
    <div class="bg-white px-3.5 py-2.5 rounded-xl border border-brand-sand flex items-center justify-between gap-3">
      <div class="min-w-0 space-y-1">
        <div class="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs sm:text-sm">
          <span class="font-bold text-brand-ink">${meta.name}</span>
          <span class="text-brand-sand">|</span>
          <a href="${meta.phoneHref}" class="font-bold text-brand-wood underline">${meta.phone}</a>
        </div>
        <div class="text-xs text-brand-muted truncate">${meta.address}</div>
      </div>
      ${squareLineBoxHtml}
    </div>
  `;

  document.getElementById('modal-sch-tbody').innerHTML = rows.map(r => `
    <tr class="hover:bg-brand-bg/60 transition">
      <td class="py-2.5 px-2 font-bold text-brand-wood bg-brand-bg/40 whitespace-pre-line leading-snug">${r.period}</td>
      <td class="py-2.5 px-2 whitespace-pre-line leading-snug ${r.mon === '休診' ? 'text-brand-muted/50' : 'font-medium'}">${r.mon}</td>
      <td class="py-2.5 px-2 whitespace-pre-line leading-snug ${r.tue === '休診' ? 'text-brand-muted/50' : 'font-medium'}">${r.tue}</td>
      <td class="py-2.5 px-2 whitespace-pre-line leading-snug ${r.wed === '休診' ? 'text-brand-muted/50' : 'font-medium'}">${r.wed}</td>
      <td class="py-2.5 px-2 whitespace-pre-line leading-snug ${r.thu === '休診' ? 'text-brand-muted/50' : 'font-medium'}">${r.thu}</td>
      <td class="py-2.5 px-2 whitespace-pre-line leading-snug ${r.fri === '休診' ? 'text-brand-muted/50' : 'font-medium'}">${r.fri}</td>
      <td class="py-2.5 px-2 whitespace-pre-line leading-snug ${r.sat === '休診' ? 'text-brand-muted/50' : 'font-medium'}">${r.sat}</td>
    </tr>
  `).join('');

  const days = [
    { key: 'mon', label: '週一', dayNum: 1 },
    { key: 'tue', label: '週二', dayNum: 2 },
    { key: 'wed', label: '週三', dayNum: 3 },
    { key: 'thu', label: '週四', dayNum: 4 },
    { key: 'fri', label: '週五', dayNum: 5 },
    { key: 'sat', label: '週六', dayNum: 6 }
  ];
  const todayNum = new Date().getDay();

  document.getElementById('modal-sch-mobile').innerHTML = days.map(d => {
    const isToday = d.dayNum === todayNum;
    return `
      <div class="bg-white rounded-xl border ${isToday ? 'border-brand-wood ring-1 ring-brand-wood/30' : 'border-brand-sand'} p-3">
        <div class="flex items-center justify-between pb-1.5 mb-1.5 border-b border-brand-sand">
          <span class="font-serif font-bold text-sm text-brand-wood">${d.label}門診</span>
          ${isToday ? '<span class="px-2 py-0.5 rounded-full bg-brand-wood text-white text-[10px] font-bold">今日看診</span>' : ''}
        </div>
        <div class="space-y-1 text-xs">
          ${rows.map(r => {
            const val = r[d.key].replace(/\n/g, '、');
            const isClosed = val === '休診';
            return `
              <div class="flex items-start justify-between gap-3">
                <span class="text-brand-muted shrink-0">${r.shortPeriod}</span>
                <span class="text-right ${isClosed ? 'text-brand-muted/50' : 'font-bold text-brand-ink'}">${val}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function openScheduleModal(branch = 'nanzi') {
  ensureScheduleModalExists();
  renderScheduleModalContent(branch);
  document.getElementById('global-schedule-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  if (!IS_SHEETS_SYNCED && GOOGLE_SHEET_ID) {
    syncAllFromGoogleSheets(() => {
      renderScheduleModalContent(CURRENT_MODAL_BRANCH);
    });
  }
}

function closeScheduleModal() {
  const modal = document.getElementById('global-schedule-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// 8. 全站通用「雙院區 LINE 預約選擇浮動視窗（Modal）」
function openLineModal() {
  let modal = document.getElementById('global-line-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-line-modal';
    modal.className = 'fixed inset-0 z-50 hidden bg-black/60 backdrop-blur-sm flex items-center justify-center p-4';
    modal.onclick = function (e) {
      if (e.target === modal) closeLineModal();
    };
    document.body.appendChild(modal);
  }

  const branches = [
    { key: 'nanzi', badgeClass: 'bg-brand-wood text-white' },
    { key: 'dachang', badgeClass: 'bg-brand-sage text-white' }
  ];

  const cardsHtml = branches.map(b => {
    const meta = BRANCH_META[b.key];
    const lineAction = meta.lineUrl
      ? `<a href="${meta.lineUrl}" target="_blank" rel="noopener noreferrer" class="block w-full py-3 rounded-xl bg-[#06C755] hover:opacity-90 text-white text-center text-sm font-bold transition shadow-sm">
           前往${meta.name} LINE
         </a>`
      : `<div class="w-full py-2.5 rounded-xl bg-brand-sand/70 text-brand-muted text-center text-xs font-medium">
           ${meta.name} LINE 官方帳號籌備中
         </div>`;

    return `
      <div class="bg-white p-4 rounded-xl border border-brand-sand space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="px-2.5 py-0.5 rounded-md text-xs font-bold ${b.badgeClass}">${meta.name}</span>
          <a href="${meta.phoneHref}" class="text-xs font-bold text-brand-wood underline">電話：${meta.phone}</a>
        </div>
        <p class="text-xs text-brand-muted">${meta.address}</p>
        ${lineAction}
      </div>
    `;
  }).join('');

  modal.innerHTML = `
    <div class="bg-[#FAF7F2] max-w-md w-full rounded-2xl overflow-hidden shadow-2xl border border-brand-sand">
      <div class="px-5 py-3.5 bg-white border-b border-brand-sand flex items-center justify-between">
        <h3 class="font-serif text-lg font-bold text-brand-ink">選擇 LINE 線上預約院區</h3>
        <button type="button" onclick="closeLineModal()" aria-label="關閉視窗" class="w-8 h-8 rounded-full bg-brand-sand/80 hover:bg-brand-sand text-brand-ink flex items-center justify-center text-xl leading-none transition">
          &times;
        </button>
      </div>
      <div class="p-4 space-y-3">
        ${cardsHtml}
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLineModal() {
  const modal = document.getElementById('global-line-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// 9. 全站共用導覽列、頁尾與手機版底部快捷列
function renderLayout(activePage) {
  document.body.classList.add('pb-16', 'md:pb-0');

  const navItems = [
    { id: 'home', label: '首頁', href: 'index.html' },
    { id: 'doctors', label: '醫師與門診', href: 'doctors.html' },
    { id: 'weight-loss', label: '減重專區', href: 'weight-loss.html' },
    { id: 'articles', label: '中醫衛教', href: 'articles.html' },
    { id: 'contact', label: '院區與預約', href: 'contact.html' }
  ];

  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <a href="index.html" class="flex items-center gap-2.5 sm:gap-3">
          <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-brand-wood text-brand-bg flex items-center justify-center font-serif font-bold text-lg sm:text-xl shadow-sm">
            安
          </div>
          <div>
            <div class="font-serif font-bold text-lg sm:text-xl tracking-wider text-brand-wood leading-tight">安成中醫診所</div>
            <div class="text-[10px] sm:text-[11px] tracking-[0.2em] text-brand-muted uppercase">An Cheng TCM</div>
          </div>
        </a>

        <nav class="hidden md:flex items-center gap-6 lg:gap-8 text-[15px] font-medium">
          ${navItems.map(item => `
            <a href="${item.href}" class="${activePage === item.id ? 'text-brand-wood font-bold border-b-2 border-brand-wood pb-1' : 'text-brand-ink hover:text-brand-wood transition'}">
              ${item.label}
            </a>
          `).join('')}
          <a href="contact.html" class="px-5 py-2.5 rounded-full bg-brand-wood text-white hover:bg-brand-woodLight transition shadow-sm">
            立即預約
          </a>
        </nav>

        <button onclick="document.getElementById('mobile-menu').classList.toggle('hidden')" aria-label="開啟選單" class="md:hidden p-2.5 rounded-xl text-brand-wood bg-white border border-brand-sand shadow-sm active:scale-95 transition">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <div id="mobile-menu" class="hidden md:hidden bg-brand-bg border-b border-brand-sand px-4 py-4 space-y-2 shadow-lg">
        ${navItems.map(item => `
          <a href="${item.href}" class="block py-3 px-4 rounded-xl text-base ${activePage === item.id ? 'bg-brand-wood text-white font-bold' : 'text-brand-ink hover:bg-brand-sand/60 font-medium'}">
            ${item.label}
          </a>
        `).join('')}
      </div>
    `;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    const nanziLineBtn = BRANCH_META.nanzi.lineUrl
      ? `<a href="${BRANCH_META.nanzi.lineUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-lg bg-[#06C755] hover:opacity-90 text-xs font-bold text-white transition">LINE 預約</a>`
      : `<span class="px-4 py-2.5 rounded-lg bg-white/5 text-xs text-[#9E958C] border border-white/10">LINE 籌備中</span>`;

    const dachangLineBtn = BRANCH_META.dachang.lineUrl
      ? `<a href="${BRANCH_META.dachang.lineUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-lg bg-[#06C755] hover:opacity-90 text-xs font-bold text-white transition">LINE 預約</a>`
      : `<span class="px-4 py-2.5 rounded-lg bg-white/5 text-xs text-[#9E958C] border border-white/10">LINE 籌備中</span>`;

    footerEl.innerHTML = `
      <div class="bg-[#2E2925] text-[#EAE3D9] pt-12 sm:pt-14 pb-10">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6 sm:gap-8 pb-10 border-b border-white/10">
          <div class="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="font-serif text-lg font-bold text-white">安成中醫診所｜楠梓院</h3>
              <span class="text-xs px-2.5 py-0.5 rounded bg-brand-wood text-white">楠梓院</span>
            </div>
            <p class="text-sm text-[#C7BEB5]">地址：高雄市楠梓區清豐二路320號</p>
            <p class="text-sm text-[#C7BEB5]">電話：<a href="tel:073551550" class="text-white underline">07-3551550</a></p>
            <div class="pt-2 flex flex-wrap gap-2.5">
              ${nanziLineBtn}
              <button type="button" onclick="openScheduleModal('nanzi')" class="px-4 py-2.5 rounded-lg bg-brand-wood hover:bg-brand-woodLight text-xs text-white transition">楠梓院門診表</button>
              <a href="contact.html#nanzi" class="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition">交通與地圖</a>
            </div>
          </div>

          <div class="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="font-serif text-lg font-bold text-white">安成中醫診所｜大昌院</h3>
              <span class="text-xs px-2.5 py-0.5 rounded bg-brand-sage text-white">大昌院</span>
            </div>
            <p class="text-sm text-[#C7BEB5]">地址：高雄市三民區大昌二路101號</p>
            <p class="text-sm text-[#C7BEB5]">電話：<a href="tel:073955101" class="text-white underline">07-3955101</a></p>
            <div class="pt-2 flex flex-wrap gap-2.5">
              ${dachangLineBtn}
              <button type="button" onclick="openScheduleModal('dachang')" class="px-4 py-2.5 rounded-lg bg-brand-sage hover:opacity-90 text-xs text-white transition">大昌院門診表</button>
              <a href="contact.html#dachang" class="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition">交通與地圖</a>
            </div>
          </div>
        </div>

        <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9E958C] gap-3 text-center sm:text-left">
          <div>© 2026 安成中醫診所 An Cheng TCM. All Rights Reserved.</div>
          <div>本網站衛教資訊僅供健康參考，實際治療與用藥請經專業中醫師現場診斷。</div>
        </div>
      </div>

      <div class="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur border-t border-brand-sand shadow-[0_-4px_16px_rgba(46,41,37,0.08)] grid grid-cols-3 divide-x divide-brand-sand">
        <button type="button" onclick="openLineModal()" class="flex flex-col items-center justify-center py-2.5 bg-[#06C755] text-white active:opacity-90">
          <span class="text-[11px] font-bold">LINE 預約</span>
          <span class="text-[10px] text-white/90">選擇院區</span>
        </button>
        <a href="contact.html" class="flex flex-col items-center justify-center py-2.5 text-brand-wood active:bg-brand-sand/40">
          <span class="text-[11px] font-bold">雙院區預約</span>
          <span class="text-[10px] text-brand-muted">電話 / 地圖</span>
        </a>
        <button type="button" onclick="openScheduleModal('nanzi')" class="flex flex-col items-center justify-center py-2.5 bg-brand-wood text-white active:opacity-90">
          <span class="text-xs font-bold">門診時間表</span>
          <span class="text-[10px] text-white/80">即時查看</span>
        </button>
      </div>
    `;
  }
}
