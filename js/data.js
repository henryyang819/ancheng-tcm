// =========================================================
// 安成中醫診所 - 全站共用資料與 Google 試算表即時同步引擎 (js/data.js)
// （內建 XSS 資安防護、橫版書法 Logo 自動讀取與防呆、雙院區 LINE 預約、
//   全站門診表浮動視窗、全站 Google 地圖導航浮動視窗、右側浮動 FB 按鈕）
// =========================================================

// 1. Google 試算表 ID
const GOOGLE_SHEET_ID = "16C4w3UN7UQUVilz0F5wDN8DklHAlzxuA7iXsRQc5aJ0";

// 1-2. 網站公開網址（結尾要有 /）：文章獨立網頁的分享設定與網站地圖使用，換正式網域時只改這裡
const SITE_URL = "https://henryyang819.github.io/ancheng-tcm/";

// 2. 雙院區基本資料
const BRANCH_META = {
  nanzi: {
    name: '楠梓院',
    fullName: '安成中醫診所｜楠梓院',
    area: '高雄楠梓',
    address: '高雄市楠梓區清豐二路320號',
    phone: '07-3551550',
    phoneHref: 'tel:073551550',
    lineUrl: 'https://line.me/R/ti/p/@yrn4525n',
    fbUrl: 'https://www.facebook.com/TCM.DR.LU',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=高雄市楠梓區清豐二路320號',
    mapEmbed: 'https://maps.google.com/maps?q=高雄市楠梓區清豐二路320號&t=&z=16&ie=UTF8&iwloc=&output=embed',
    img: 'images/clinic-nanzi.jpg',
    // 專屬棕色系設定
    theme: {
      bg: '#7A5C43',          // 主背景色（按鈕、表頭、今日看診標籤）
      text: '#7A5C43',        // 白底文字色
      badgeBg: 'rgba(122, 92, 67, 0.12)', // 職稱/標籤淡底色
      border: '#7A5C43',      // 邊框色
      ring: 'rgba(122, 92, 67, 0.30)',    // 手機版今日看診外框暈光
      hoverRow: 'rgba(244, 227, 208, 0.70)', // 首頁清單 hover 底色
      fallbackGrad: 'linear-gradient(135deg, #D9C7B2, #BFA78C)' // 無圖片時的底色漸層
    }
  },
  dachang: {
    name: '大昌院',
    fullName: '安成中醫診所｜大昌院',
    area: '高雄三民',
    address: '高雄市三民區大昌二路101號',
    phone: '07-3955101',
    phoneHref: 'tel:073955101',
    lineUrl: 'https://lin.ee/RWKYEEN',
    fbUrl: 'https://www.facebook.com/TCM.DA.CHANG',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=高雄市三民區大昌二路101號',
    mapEmbed: 'https://maps.google.com/maps?q=高雄市三民區大昌二路101號&t=&z=16&ie=UTF8&iwloc=&output=embed',
    img: 'images/clinic-dachang.jpg',
    // 專屬粉棕色 #D1A6A1 色系設定
    theme: {
      bg: '#D1A6A1',
      text: '#9E6E69',        // 白底文字略深一點，閱讀更清晰
      badgeBg: 'rgba(209, 166, 161, 0.22)',
      border: '#D1A6A1',
      ring: 'rgba(209, 166, 161, 0.45)',
      hoverRow: 'rgba(209, 166, 161, 0.18)',
      fallbackGrad: 'linear-gradient(135deg, #E6CBC7, #D1A6A1)'
    }
  }
  // 未來新增第三間分院時，只要在這裡多複製貼上一段即可！
};

// 3. 試算表資料（一律由 Google 試算表讀取，不放內建資料，避免顯示過時或示意內容）
let DOCTORS_DATA = { nanzi: [], dachang: [] };
let SCHEDULE_DATA = { nanzi: [], dachang: [] };
let ARTICLES_DATA = [];

// 各分頁讀取狀態：loading（讀取中）／ready（已取得）／error（讀取失敗）
let DOCTORS_STATUS = 'loading';
let SCHEDULE_STATUS = 'loading';
let ARTICLES_STATUS = 'loading';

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

// 將 sanitizeText 過濾後的文字還原成原始符號（&amp; 必須最後還原，避免重複解碼）
// 注意：只能用於 textContent、圖片 alt 屬性或文字比對，絕不可放進 innerHTML
function decodeSanitizedText(str) {
  if (!str) return '';
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

function sanitizeImageUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();

  // 外部圖片：只接受 https，由瀏覽器解析並編碼特殊符號
  if (/^https:\/\//i.test(trimmed)) {
    try {
      return new URL(trimmed).href.replace(/"/g, '%22').replace(/'/g, '%27');
    } catch (err) {
      return '';
    }
  }

  // 站內圖片：檔名可含中文、空格與括號，不接受冒號、引號、角括號、& 等符號
  if (/^[\p{L}\p{M}\p{N}_\-./ ()（）]+\.(jpg|jpeg|png|webp|gif)$/iu.test(trimmed)) {
    return trimmed;
  }
  return '';
}

// 文章連結代號：以日期產生（例：2026-12-04），同一天第二篇起加 -2、-3
// 依試算表由上到下編號，往下新增文章不會影響舊連結；日期空白或無法辨識時改用列序（例：row-5）
function assignArticleIds(articles) {
  const dateCounts = {};
  articles.forEach((art, idx) => {
    const m = art.rawDate.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
    if (!m) {
      art.id = `row-${idx + 1}`;
      return;
    }
    const dateId = `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    dateCounts[dateId] = (dateCounts[dateId] || 0) + 1;
    art.id = dateCounts[dateId] === 1 ? dateId : `${dateId}-${dateCounts[dateId]}`;
  });
}

// 文章獨立網頁的連結（articles/pages.js 由 scripts/build-articles.mjs 自動產生）
// 剛新增、尚未產生獨立網頁的文章，先用衛教頁彈窗連結，避免連到不存在的網頁
function getArticleHref(id) {
  return (window.ARTICLE_PAGES || []).includes(id) ? `articles/${id}.html` : `articles.html?article=${id}`;
}

// 一般點擊才由程式接手；按住 Ctrl／Cmd 等另開分頁時，交給瀏覽器開啟獨立網頁
function isPlainClick(e) {
  return e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;
}

// 分享連結：手機開啟系統分享選單（可傳到其他 App 或複製連結），不支援的瀏覽器改為直接複製
async function shareLink(title, url, btn) {
  if (navigator.share) {
    try {
      await navigator.share({ title, url });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return; // 使用者自行關閉分享選單
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    btn.textContent = '已複製連結';
    setTimeout(() => { btn.textContent = '分享'; }, 2000);
  } catch (err) {
    window.prompt('請複製以下連結：', url);
  }
}

// 5. 強化版 Google 試算表讀取與同步引擎
async function fetchSheetTab(sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:json&headers=1&sheet=${encodeURIComponent(sheetName)}&_t=${Date.now()}`;
  // 逾時 10 秒視為失敗，避免畫面一直停在「載入中」
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);
  let text;
  try {
    const res = await fetch(url, { signal: controller.signal });
    text = await res.text();
  } finally {
    clearTimeout(timeoutId);
  }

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
    DOCTORS_STATUS = SCHEDULE_STATUS = ARTICLES_STATUS = 'error';
    if (onCompleteCallback) onCompleteCallback();
    return;
  }

  if (DOCTORS_STATUS !== 'ready') DOCTORS_STATUS = 'loading';
  if (SCHEDULE_STATUS !== 'ready') SCHEDULE_STATUS = 'loading';
  if (ARTICLES_STATUS !== 'ready') ARTICLES_STATUS = 'loading';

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
            rawDate: r['日期'] || r['col_0'] || '',
            date: r['日期'] || r['col_0'] || new Date().toISOString().slice(0, 10),
            category: r['分類'] || r['col_1'] || '節氣養生',
            title: title,
            summary: r['摘要'] || r['col_3'] || (content ? sanitizeText(decodeSanitizedText(content).slice(0, 60)) + '...' : ''),
            content: content,
            img: sanitizeImageUrl(rawImg)
          };
        });
      if (validArts.length > 0) {
        assignArticleIds(validArts);
        ARTICLES_DATA = validArts.reverse();
        ARTICLES_STATUS = 'ready';
      }
    }

    if (docRows.length > 0) {
      const nanziDocs = [];
      const dachangDocs = [];
      docRows
        .filter(r => (r['姓名'] || r['col_1']) && (r['姓名'] || r['col_1']) !== '姓名')
        .forEach(r => {
          const branch = r['院區'] || r['col_0'] || '楠梓院';
          const rawImg = r['照片網址'] || r['col_6'] || '';
          const docObj = {
            name: r['姓名'] || r['col_1'] || '',
            title: r['職稱'] || r['col_2'] || '醫師',
            edu: r['學經歷'] || r['col_3'] || '',
            specialty: r['主治專長'] || r['col_4'] || '',
            img: sanitizeImageUrl(rawImg),
            specialtyDetail: r['主治專長說明'] || r['col_5'] || ''
          };
          if (branch === '大昌院') dachangDocs.push(docObj);
          else nanziDocs.push(docObj);
        });
      if (nanziDocs.length > 0) DOCTORS_DATA.nanzi = nanziDocs;
      if (dachangDocs.length > 0) DOCTORS_DATA.dachang = dachangDocs;
      if (nanziDocs.length > 0 || dachangDocs.length > 0) DOCTORS_STATUS = 'ready';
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

      // 確實取得門診表才算同步完成；失敗時下次開啟門診表會再重試
      if (nanziSch.length > 0 || dachangSch.length > 0) {
        SCHEDULE_STATUS = 'ready';
        IS_SHEETS_SYNCED = true;
      }
    }
  } catch (err) {
    console.warn('Google 試算表讀取異常：', err);
  }

  if (DOCTORS_STATUS !== 'ready') DOCTORS_STATUS = 'error';
  if (SCHEDULE_STATUS !== 'ready') SCHEDULE_STATUS = 'error';
  if (ARTICLES_STATUS !== 'ready') ARTICLES_STATUS = 'error';
  if (onCompleteCallback) onCompleteCallback();
}

// 讀取失敗時請病患電話洽詢（列出兩院電話）
function buildPhoneNoticeHtml(message) {
  const phonesHtml = Object.values(BRANCH_META).map(meta => `
    <div>${meta.name}：<a href="${meta.phoneHref}" class="font-bold text-brand-wood underline">${meta.phone}</a></div>
  `).join('');
  return `
    <div class="py-6 text-center text-sm text-brand-ink space-y-1.5">
      <div class="font-bold">${message}</div>
      ${phonesHtml}
    </div>
  `;
}

// 沒有門診資料時的提示（讀取中，或讀取失敗改請電話洽詢）
function buildScheduleNoticeHtml() {
  if (SCHEDULE_STATUS === 'loading') {
    return '<div class="py-6 text-center text-sm text-brand-muted">門診時間表載入中…</div>';
  }
  return buildPhoneNoticeHtml('目前無法顯示門診時間表，請電話洽詢');
}

// 沒有醫師資料時的提示（讀取中，或讀取失敗改請電話洽詢）
function buildDoctorsNoticeHtml() {
  if (DOCTORS_STATUS === 'loading') {
    return '<div class="py-6 text-center text-sm text-brand-muted">醫師資料載入中…</div>';
  }
  return buildPhoneNoticeHtml('目前無法顯示醫師資料，請電話洽詢');
}

// 沒有文章時的提示（首頁與衛教頁共用）
function buildArticlesNoticeHtml() {
  const message = ARTICLES_STATUS === 'loading' ? '文章載入中…' : '目前無法載入文章，請稍後再試';
  return `<div class="col-span-full py-12 text-center text-brand-muted">${message}</div>`;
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
          sage: '#D1A6A1',
          ink: '#2E2925',
          muted: '#6E655F',
          line: '#06C755'
        }
      },
      fontFamily: {
        sans: ['"Noto Sans TC"', 'sans-serif'],
        serif: ['"Noto Serif TC"', 'serif'],
      },
      // 全站內容寬度：一般螢幕同 Tailwind 預設，超過約 1536px 的大螢幕逐漸加寬，最寬 1440px
      maxWidth: {
        '6xl': 'clamp(72rem, 75vw, 90rem)',
        '7xl': 'clamp(80rem, 75vw, 90rem)'
      }
    }
  }
};

// 共用元件：左兩列（院別＋電話 / 地址）＋ 右側 LINE 預約方塊（手機正方形、電腦加寬橫向膠囊方塊）
function buildBranchCompactCardHtml(branchKey) {
  const meta = BRANCH_META[branchKey];
  const squareLineBoxHtml = meta.lineUrl
    ? `<a href="${meta.lineUrl}" target="_blank" rel="noopener noreferrer" class="w-14 h-14 sm:w-36 sm:h-12 rounded-xl bg-[#06C755] hover:opacity-90 text-white flex flex-col sm:flex-row items-center justify-center sm:gap-1.5 shrink-0 shadow-sm active:scale-95 transition">
         <span class="text-xs sm:text-sm font-bold leading-tight tracking-wide">LINE</span>
         <span class="text-[11px] sm:text-sm font-bold leading-tight mt-0.5 sm:mt-0">預約</span>
       </a>`
    : `<div class="w-14 h-14 sm:w-36 sm:h-12 rounded-xl bg-brand-sand/80 text-brand-muted flex flex-col sm:flex-row items-center justify-center sm:gap-1 shrink-0 border border-brand-sand">
         <span class="text-[11px] sm:text-xs font-bold leading-tight">LINE</span>
         <span class="text-[10px] sm:text-xs leading-tight mt-0.5 sm:mt-0">籌備中</span>
       </div>`;

  return `
    <div class="bg-white px-3.5 sm:px-4 py-2.5 rounded-xl border border-brand-sand flex items-center justify-between gap-3">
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
}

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
    <div class="bg-[#FAF7F2] max-w-4xl w-full max-h-[min(82dvh,100%)] sm:max-h-[min(92vh,100%)] rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-brand-sand">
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

      <!-- 固定頂部區 2：院別＋電話＋住址（左兩列）與 響應式 LINE 預約方塊（右），捲動門診表時固定不動 -->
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

  document.getElementById('modal-sch-meta').innerHTML = buildBranchCompactCardHtml(branch);

  if (rows.length === 0) {
    const noticeHtml = buildScheduleNoticeHtml();
    document.getElementById('modal-sch-tbody').innerHTML = `<tr><td colspan="7">${noticeHtml}</td></tr>`;
    document.getElementById('modal-sch-mobile').innerHTML = `<div class="bg-white rounded-xl border border-brand-sand px-3">${noticeHtml}</div>`;
    return;
  }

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

  // 先啟動同步再渲染，讓重試時顯示「載入中」而非上次的失敗提示
  if (!IS_SHEETS_SYNCED && GOOGLE_SHEET_ID) {
    syncAllFromGoogleSheets(() => {
      renderScheduleModalContent(CURRENT_MODAL_BRANCH);
      document.dispatchEvent(new Event('sheets-synced'));
    });
  }

  renderScheduleModalContent(branch);
  document.getElementById('global-schedule-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeScheduleModal() {
  const modal = document.getElementById('global-schedule-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// 7-2. 全站通用「Google 地圖導航浮動視窗（Modal）」引擎
function ensureMapModalExists() {
  if (document.getElementById('global-map-modal')) return;

  const modalWrapper = document.createElement('div');
  modalWrapper.id = 'global-map-modal';
  modalWrapper.className = 'fixed inset-0 z-50 hidden bg-black/60 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4';
  modalWrapper.onclick = function (e) {
    if (e.target === modalWrapper) closeMapModal();
  };

  modalWrapper.innerHTML = `
    <div class="bg-[#FAF7F2] max-w-4xl w-full max-h-full rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-brand-sand">
      <!-- 頂部標題與關閉鈕 -->
      <div class="px-4 sm:px-5 py-3 bg-white border-b border-brand-sand flex items-center justify-between gap-2 shrink-0">
        <div class="min-w-0">
          <h3 id="modal-map-title" class="font-serif text-base sm:text-xl font-bold text-brand-ink truncate">google地圖導航</h3>
          <p id="modal-map-address" class="text-xs text-brand-muted truncate mt-0.5"></p>
        </div>
        <button type="button" onclick="closeMapModal()" aria-label="關閉視窗" class="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-sand/80 hover:bg-brand-sand text-brand-ink flex items-center justify-center text-xl leading-none shrink-0 transition">
          &times;
        </button>
      </div>

      <!-- Google 內嵌地圖 -->
      <div class="w-full h-[65vh] sm:h-[520px] min-h-0 bg-brand-sand">
        <iframe id="modal-map-iframe" class="w-full h-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src=""></iframe>
      </div>

      <!-- 底部輔助按鈕 -->
      <div class="px-4 sm:px-5 py-3 bg-white border-t border-brand-sand flex items-center justify-end gap-2.5">
        <a id="modal-map-external" href="#" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg bg-[#1A73E8] hover:opacity-90 text-white text-xs sm:text-sm font-bold transition shadow-sm">
          在 Google 地圖中開啟
        </a>
        <button type="button" onclick="closeMapModal()" class="px-4 py-2 rounded-lg bg-brand-sand/80 hover:bg-brand-sand text-brand-ink text-xs sm:text-sm font-medium transition">
          關閉
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modalWrapper);
}

function openMapModal(branch = 'nanzi') {
  ensureMapModalExists();
  const meta = BRANCH_META[branch];
  if (!meta) return;

  const mapEmbed = meta.mapEmbed || `https://maps.google.com/maps?q=${encodeURIComponent(meta.address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const mapUrl = meta.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meta.address)}`;

  document.getElementById('modal-map-title').textContent = `安成中醫診所｜${meta.name} - 交通位置`;
  document.getElementById('modal-map-address').textContent = meta.address;
  document.getElementById('modal-map-iframe').src = mapEmbed;
  document.getElementById('modal-map-external').href = mapUrl;

  document.getElementById('global-map-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeMapModal() {
  const modal = document.getElementById('global-map-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// 按 Esc 關閉門診表或地圖彈窗
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const isOpen = id => {
    const modal = document.getElementById(id);
    return modal && !modal.classList.contains('hidden');
  };
  if (isOpen('global-schedule-modal')) closeScheduleModal();
  if (isOpen('global-map-modal')) closeMapModal();
});

// 8. 全站共用導覽列、頁尾、手機版底部快捷列與右側浮動 FB 按鈕
function renderLayout(activePage) {
  document.body.classList.add('pb-16', 'md:pb-0');

  // 導覽列順序：首頁、診所理念、減重專區、中醫衛教、醫師與門診、院區與交通、（右側）立即預約
  const navItems = [
    { id: 'home', label: '首頁', href: 'index.html' },
    { id: 'philosophy', label: '診所理念', href: 'philosophy.html' },
    { id: 'weight-loss', label: '減重專區', href: 'weight-loss.html' },
    { id: 'articles', label: '中醫衛教', href: 'articles.html' },
    { id: 'doctors', label: '醫師與門診', href: 'doctors.html' },
    { id: 'contact', label: '院區與交通', href: 'contact.html' }
  ];

  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="max-w-6xl md:max-w-none mx-auto px-4 sm:px-6 md:pl-[max(1.5rem,min(8.5vw,calc(50vw-34.5rem)))] md:pr-[max(1.5rem,min(120px,calc(50vw-34.5rem)))] h-16 sm:h-20 flex items-center justify-between">
        <a href="index.html" class="flex items-center shrink-0">
          <!-- 直接使用橫版書法 Logo（images/logo.png），依導覽列高度等比例縮放 -->
          <img src="images/logo.png" alt="安成中醫診所" class="h-9 sm:h-11 w-auto object-contain" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div style="display:none;" class="items-center gap-2.5">
            <div class="w-9 h-9 rounded-lg bg-brand-wood text-brand-bg flex items-center justify-center font-serif font-bold text-lg shadow-sm">安</div>
            <div class="font-serif font-bold text-lg tracking-wider text-brand-wood">安成中醫診所</div>
          </div>
        </a>

        <nav class="hidden md:flex items-center gap-3 lg:gap-7 text-sm lg:text-[15px] font-medium whitespace-nowrap">
          ${navItems.map(item => `
            <a href="${item.href}" class="${activePage === item.id ? 'text-brand-wood font-bold border-b-2 border-brand-wood pb-1' : 'text-brand-ink hover:text-brand-wood transition'}">
              ${item.label}
            </a>
          `).join('')}
          <a href="booking.html" class="px-4 lg:px-5 py-2.5 rounded-full bg-brand-wood text-white hover:bg-brand-woodLight transition shadow-sm">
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
        <a href="booking.html" class="block py-3 px-4 rounded-xl text-base text-center font-bold bg-brand-wood text-white hover:bg-brand-woodLight shadow-sm mt-2">
          立即預約
        </a>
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
      <div class="bg-[#2E2925] text-[#EAE3D9] pt-8 md:pt-14 pb-10">
        <div class="max-w-6xl mx-auto px-4 sm:px-6">
          <!-- 雙院區深色資訊卡片：手機版隱藏（避免與底部快捷列重複），電腦版（md 以上）維持顯示 -->
          <div class="hidden md:grid md:grid-cols-2 gap-6 sm:gap-8 pb-10 border-b border-white/10">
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
                <button type="button" onclick="openMapModal('nanzi')" class="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition">google地圖導航</button>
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
                <button type="button" onclick="openMapModal('dachang')" class="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition">google地圖導航</button>
              </div>
            </div>
          </div>

          <div class="md:pt-8 flex flex-col sm:flex-row items-center sm:items-end justify-between text-xs text-[#9E958C] gap-3 text-center sm:text-left">
            <div class="space-y-1">
              <div>© 2026 安成中醫診所 An Cheng TCM. All Rights Reserved.</div>
              <div>和捷關鍵資訊股份有限公司開發</div>
            </div>
            <div>本網站衛教資訊僅供健康參考，實際治療與用藥請經專業中醫師現場診斷。</div>
          </div>
        </div>
      </div>

      <!-- 手機版底部固定快捷列：採用網站主色系雙色（鼠尾草綠＋木質深棕） -->
      <div class="fixed bottom-0 inset-x-0 z-40 md:hidden shadow-[0_-4px_16px_rgba(46,41,37,0.12)] grid grid-cols-2 divide-x divide-white/20">
        <a href="contact.html" class="flex flex-col items-center justify-center py-2.5 bg-brand-sage text-white active:opacity-90">
          <span class="text-xs font-bold">院區與交通</span>
          <span class="text-[10px] text-white/85">地址 / 地圖導航</span>
        </a>
        <a href="booking.html" class="flex flex-col items-center justify-center py-2.5 bg-brand-wood text-white active:opacity-90">
          <span class="text-xs font-bold">立即預約</span>
          <span class="text-[10px] text-white/85">預約規則 / 掛號</span>
        </a>
      </div>
    `;
  }

  // 全站右側固定浮動 Facebook 按鈕（動態讀取 BRANCH_META 中的 fbUrl）
  if (!document.getElementById('global-floating-fb')) {
    const fbEntries = Object.keys(BRANCH_META)
      .map(key => ({ key, meta: BRANCH_META[key] }))
      .filter(item => item.meta && item.meta.fbUrl);

    if (fbEntries.length > 0) {
      const fbWrap = document.createElement('div');
      fbWrap.id = 'global-floating-fb';
      fbWrap.className = 'fixed right-2 top-[4.5rem] md:right-4 md:top-auto md:bottom-16 z-40 flex flex-col gap-1.5 md:gap-2';

      fbWrap.innerHTML = fbEntries.map(({ meta }) => {
        const bg = (meta.theme && meta.theme.bg) ? meta.theme.bg : '#1877F2';
        return `
          <a href="${meta.fbUrl}" target="_blank" rel="noopener noreferrer"
             aria-label="${meta.name} Facebook 粉絲專頁"
             title="${meta.name} FB 粉絲專頁"
             style="background-color:${bg};"
             class="group flex items-center gap-1 md:gap-1.5 px-2 py-1 md:px-3 md:py-2 rounded-full text-white shadow-md border border-white/80 hover:opacity-95 hover:-translate-x-0.5 transition">
            <svg class="w-3.5 h-3.5 md:w-5 md:h-5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
            </svg>
            <span class="text-[10px] md:text-xs font-bold whitespace-nowrap leading-none">${meta.name}</span>
          </a>
        `;
      }).join('');

      document.body.appendChild(fbWrap);
    }
  }
}
