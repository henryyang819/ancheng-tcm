// =========================================================
// 安成中醫診所 - 全站共用資料與 Google 試算表即時同步引擎 (js/data.js)
// =========================================================

// 1. 【請在此填入你的 Google 試算表 ID】
// 留空時會自動顯示下方預設資料；填入後網頁會自動抓取試算表最新內容
const GOOGLE_SHEET_ID = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJ7H6ChrhRcGiu_fVIgj2jtDsD_yPXCkQTs0mHQiFJGZsejY5uX4KLR6VIInnGyrn7k89KpBJRXC8v/pubhtml";

// 2. 雙院區基本資料（並列稱呼「楠梓院」、「大昌院」）
const BRANCH_META = {
  nanzi: {
    name: '楠梓院',
    address: '高雄市楠梓區清豐二路320號',
    phone: '07-3551550',
    phoneHref: 'tel:073551550',
    mapUrl: 'https://maps.google.com/?q=高雄市楠梓區清豐二路320號',
    mapEmbed: 'https://maps.google.com/maps?q=高雄市楠梓區清豐二路320號&t=&z=16&ie=UTF8&iwloc=&output=embed'
  },
  dachang: {
    name: '大昌院',
    address: '高雄市三民區大昌二路101號',
    phone: '07-3955101',
    phoneHref: 'tel:073955101',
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
  },
  {
    date: '2026-11-20',
    category: '婦兒調理',
    title: '換季鼻過敏好困擾？把握「三九貼」黃金期改善虛寒體質',
    summary: '每逢早晚溫差大就噴嚏連連、鼻水不止？透過冬季穴位敷貼溫通經絡，有助於提升呼吸道防禦力...',
    content: '每逢秋冬早晚溫差大，許多大人與孩童便開始出現晨起打噴嚏、流清涕、眼睛癢等過敏症狀。\n\n中醫講求「冬病冬防」，在一年中最寒冷的「三九天」期間，選用溫熱屬性的中藥材製成藥餅，敷貼於背部特定穴位，能幫助驅散體內寒氣、溫補肺脾腎陽氣，減少來年過敏發作頻率。',
    img: ''
  },
  {
    date: '2026-11-10',
    category: '筋骨保健',
    title: '長期低頭滑手機肩頸僵硬？3個辦公室穴道按壓快速舒緩',
    summary: '長時間維持固定姿勢容易導致氣血瘀滯、頸部肌群緊繃，每天花 3 分鐘按壓風池穴與合谷穴...',
    content: '現代人長時間使用電腦與手機，頸部前傾會大幅增加頸椎負擔，進而引發緊縮性頭痛與肩背痠痛。\n\n建議每工作 50 分鐘起身活動，並按壓以下穴位：\n• 風池穴：位於後頸部兩側髮際凹陷處，有助於放鬆頸部肌肉與緩解頭脹。\n• 合谷穴：位於手背虎口處，能疏通頭面部與上肢氣血。\n\n若痠痛持續未改善，建議由專業中醫師評估是否需搭配針灸或傷科理筋治療。',
    img: ''
  }
];

// 4. Google 試算表 JSON 讀取與同步引擎
async function fetchSheetTab(sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url);
  const text = await res.text();
  // 剝除 Google Visualization API 外層包裝，取得純 JSON
  const json = JSON.parse(text.substring(47).slice(0, -2));
  const cols = json.table.cols.map(c => (c.label || '').trim());
  return json.table.rows.map(row => {
    const obj = {};
    row.c.forEach((cell, idx) => {
      const key = cols[idx] || `col_${idx}`;
      obj[key] = cell ? (cell.f || cell.v || '').toString().trim() : '';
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

    // 同步衛教文章（最新發布的排在最前面）
    if (artRows.length > 0) {
      const validArts = artRows.filter(r => r['標題']).map(r => ({
        date: r['日期'] || new Date().toISOString().slice(0, 10),
        category: r['分類'] || '節氣養生',
        title: r['標題'],
        summary: r['摘要'] || (r['內文'] ? r['內文'].slice(0, 60) + '...' : ''),
        content: r['內文'] || '',
        img: r['圖片網址'] || ''
      }));
      if (validArts.length > 0) ARTICLES_DATA = validArts.reverse();
    }

    // 同步雙院區醫師陣容
    if (docRows.length > 0) {
      const nanziDocs = [];
      const dachangDocs = [];
      docRows.filter(r => r['姓名']).forEach(r => {
        const docObj = {
          name: r['姓名'],
          title: r['職稱'] || '醫師',
          edu: r['學經歷'] || '安成中醫診所主治醫師',
          specialty: r['主治專長'] || '',
          img: r['照片網址'] || ''
        };
        if (r['院區'] === '大昌院') dachangDocs.push(docObj);
        else nanziDocs.push(docObj);
      });
      if (nanziDocs.length > 0) DOCTORS_DATA.nanzi = nanziDocs;
      if (dachangDocs.length > 0) DOCTORS_DATA.dachang = dachangDocs;
    }

    // 同步雙院區門診表
    if (schRows.length > 0) {
      const nanziSch = [];
      const dachangSch = [];
      schRows.filter(r => r['時段']).forEach(r => {
        const rawPeriod = r['時段'];
        const schObj = {
          period: rawPeriod.replace(' ', '\n'),
          shortPeriod: rawPeriod,
          mon: r['週一'] || '休診',
          tue: r['週二'] || '休診',
          wed: r['週三'] || '休診',
          thu: r['週四'] || '休診',
          fri: r['週五'] || '休診',
          sat: r['週六'] || '休診'
        };
        if (r['院區'] === '大昌院') dachangSch.push(schObj);
        else nanziSch.push(schObj);
      });
      if (nanziSch.length > 0) SCHEDULE_DATA.nanzi = nanziSch;
      if (dachangSch.length > 0) SCHEDULE_DATA.dachang = dachangSch;
    }
  } catch (err) {
    console.warn('Google 試算表讀取失敗，已自動切換為內建預設資料：', err);
  }

  if (onCompleteCallback) onCompleteCallback();
}

// 5. Tailwind 主題色設定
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
          muted: '#6E655F'
        }
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'sans-serif'],
        serif: ['"Noto Serif TC"', 'serif'],
      }
    }
  }
};

// 6. 全站共用導覽列、頁尾與手機版底部快捷列
function renderLayout(activePage) {
  document.body.classList.add('pb-16', 'md:pb-0');

  const navItems = [
    { id: 'home', label: '首頁', href: 'index.html' },
    { id: 'doctors', label: '醫師與門診', href: 'doctors.html' },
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

        <nav class="hidden md:flex items-center gap-8 text-[15px] font-medium">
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
            <div class="pt-2 flex flex-wrap gap-3">
              <a href="contact.html#nanzi" class="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition">交通與地圖</a>
              <a href="doctors.html?branch=nanzi" class="px-4 py-2.5 rounded-lg bg-brand-wood hover:bg-brand-woodLight text-xs text-white transition">楠梓院門診表</a>
            </div>
          </div>

          <div class="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="font-serif text-lg font-bold text-white">安成中醫診所｜大昌院</h3>
              <span class="text-xs px-2.5 py-0.5 rounded bg-brand-sage text-white">大昌院</span>
            </div>
            <p class="text-sm text-[#C7BEB5]">地址：高雄市三民區大昌二路101號</p>
            <p class="text-sm text-[#C7BEB5]">電話：<a href="tel:073955101" class="text-white underline">07-3955101</a></p>
            <div class="pt-2 flex flex-wrap gap-3">
              <a href="contact.html#dachang" class="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition">交通與地圖</a>
              <a href="doctors.html?branch=dachang" class="px-4 py-2.5 rounded-lg bg-brand-sage hover:opacity-90 text-xs text-white transition">大昌院門診表</a>
            </div>
          </div>
        </div>

        <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9E958C] gap-3 text-center sm:text-left">
          <div>© 2026 安成中醫診所 An Cheng TCM. All Rights Reserved.</div>
          <div>本網站衛教資訊僅供健康參考，實際治療與用藥請經專業中醫師現場診斷。</div>
        </div>
      </div>

      <div class="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur border-t border-brand-sand shadow-[0_-4px_16px_rgba(46,41,37,0.08)] grid grid-cols-3 divide-x divide-brand-sand">
        <a href="tel:073551550" class="flex flex-col items-center justify-center py-2.5 text-brand-wood active:bg-brand-sand/40">
          <span class="text-[11px] font-bold">撥打楠梓院</span>
          <span class="text-[10px] text-brand-muted">07-3551550</span>
        </a>
        <a href="tel:073955101" class="flex flex-col items-center justify-center py-2.5 text-brand-sage active:bg-brand-sand/40">
          <span class="text-[11px] font-bold">撥打大昌院</span>
          <span class="text-[10px] text-brand-muted">07-3955101</span>
        </a>
        <a href="doctors.html" class="flex flex-col items-center justify-center py-2.5 bg-brand-wood text-white active:opacity-90">
          <span class="text-xs font-bold">門診時間表</span>
          <span class="text-[10px] text-white/80">線上查詢</span>
        </a>
      </div>
    `;
  }
}