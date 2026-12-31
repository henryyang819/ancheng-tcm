// 五型體質測驗（減重專區彈窗）
// 題目與計分沿用原測驗：每個選項對應一型，選到該型加 1 分，最高分的類型即為結果；同分時最多顯示兩型。
// 計分規則待診所確認（2026-12-31），確認前如需調整，只改本檔的 QUIZ_QUESTIONS 即可。
// 作答只在瀏覽器內計算，不會儲存或傳送。
const QUIZ_QUESTIONS = [
  {
    scene: '日常情境：早晨剛醒來',
    title: '每天早上鬧鐘響起、準備下床時，你通常最常出現哪種身體感受？',
    options: [
      ['木', '覺得壓力很大、頭兩側微微發脹，想到要上班就心情煩躁。'],
      ['火', '覺得喉嚨乾癢、口氣不好，很想趕快喝杯冰水。'],
      ['土', '覺得全身沉重，照鏡子發現臉和眼皮浮浮腫腫的。'],
      ['水', '常手腳冰冷不想離開被窩，而且昨晚半夜還爬起來上廁所。']
    ]
  },
  {
    scene: '日常情境：面對工作壓力',
    title: '當今天被主管或客戶瘋狂轟炸、壓力大到臨界點時，你的直覺反應是？',
    options: [
      ['木', '狂喝手搖飲或吃零食，靠瘋狂咀嚼來紓壓。'],
      ['火', '肚子餓得特別快，晚上想去吃麻辣鍋或高熱量炸物狠狠發洩。'],
      ['土', '整個人累到提不起勁，肚子脹脹的什麼都不想吃。'],
      ['金', '覺得胸口悶、呼吸不順暢，甚至覺得講話好累。']
    ]
  },
  {
    scene: '日常情境：揪團吃火鍋',
    title: '和朋友一起去吃火鍋時，你的飲食習慣最接近以下哪一種？',
    options: [
      ['火', '食慾極佳、吃得非常快，而且一定要喝冰飲料才過癮。'],
      ['土', '喜歡火鍋料等澱粉食品，但吃完常常覺得胃脹、消化慢。'],
      ['金', '吃不多、很快就飽了，而且只要吹到店內冷氣，就開始流鼻水。'],
      ['水', '醬料一定要加蔥薑蒜等辛香料提味，最喜歡喝熱熱的湯。']
    ]
  },
  {
    scene: '日常情境：下午茶的誘惑',
    title: '到了下午三、四點，同事準備揪團訂下午茶，你通常會因為什麼原因加入？',
    options: [
      ['木', '純粹是工作卡關、心情悶，想喝杯茶飲或吃甜點轉移注意力。'],
      ['火', '肚子真的餓了！除了飲料還想加點炸雞排或點心。'],
      ['金', '覺得體力下滑、昏昏欲睡，想喝杯熱咖啡或熱茶來「補個氣」。'],
      ['水', '身體開始發冷，想點一杯熱桂圓紅棗茶或薑汁奶茶來暖暖身子。']
    ]
  },
  {
    scene: '日常情境：走進冷氣房',
    title: '夏天從炎熱的室外走進冷氣開很強的辦公室或超商時，你的身體反應是？',
    options: [
      ['木', '太陽穴或後腦勺容易突然緊繃、一陣微痛。'],
      ['土', '皮膚沒太大感覺，但到了下午會明顯覺得皮膚水腫。'],
      ['金', '鼻子立刻抗議，開始連續打噴嚏，或者喉嚨開始乾癢想咳嗽。'],
      ['水', '手腳瞬間變得冰冷，必須趕快套上預備的厚外套或圍巾。']
    ]
  },
  {
    scene: '日常情境：進洗手間排便',
    title: '關於你平時上廁所的「順暢度」與糞便型態，最常符合以下哪種描述？',
    options: [
      ['木', '排便很不規律，只要生活一緊張就容易拉肚子。'],
      ['火', '常常便秘，大便乾硬呈顆粒狀，且排便時常伴隨肛門灼熱感。'],
      ['土', '大便偏軟、不成形，而且非常容易黏在馬桶壁上，很難沖乾淨。'],
      ['水', '排便還算正常，但一到晚上要起來好幾次小便。']
    ]
  },
  {
    scene: '日常情境：下班後的運動',
    title: '好不容易下班了，當你嘗試進行快走、跑步或有氧運動時，你的體能表現是？',
    options: [
      ['木', '運動能讓緊繃的身體放鬆，流汗後心情會變好、壓力大減。'],
      ['火', '爆發力很好、不怕流汗，很享受高強度重訓或爆汗的痛快感。'],
      ['土', '跑沒多久就覺得身體很沉重，而且流的汗水摸起來黏黏的。'],
      ['金', '稍微小跑步或爬兩層樓梯就喘到不行，需要休息很久。']
    ]
  },
  {
    scene: '日常情境：觀察自己的身型',
    title: '站在全身鏡前，你對自己目前體態最不滿意、或覺得最難瘦的地方是？',
    options: [
      ['火', '全身肉質摸起來都滿結實的，雖然壯碩但骨架大、面色紅潤。'],
      ['土', '肉質鬆鬆軟軟的，特別是下半身的臀部和大腿，看起來腫腫的。'],
      ['金', '膚色白白淡淡的，但肌肉完全沒有線條、鬆垮垮的沒有彈性。'],
      ['水', '上半身沒問題，但臀部以下異常臃腫，且經常伴隨下肢冰冷。']
    ]
  },
  {
    scene: '日常情境：熬夜後的隔天',
    title: '不小心追劇或加班熬夜，隔天上班時，你的臉部與身體會出現什麼抗議？',
    options: [
      ['木', '眼睛乾澀、佈滿血絲，情緒比平時更容易感到莫名煩躁、易怒。'],
      ['火', '臉上大出油，立刻冒出「大悶痘」，還伴隨嚴重口臭。'],
      ['金', '免疫力下降，隔天立刻出現感冒前兆（如喉嚨痛、流鼻水）。'],
      ['水', '黑眼圈非常深，整天腰膝酸軟、精神渙散，感覺元氣大傷。']
    ]
  },
  {
    scene: '日常情境：換季時節',
    title: '每逢春夏交替或秋冬轉折、氣溫不穩定的季節，你的身體最容易出現什麼毛病？',
    options: [
      ['木', '睡眠品質變差，容易失眠、多夢，或是半夜常常醒來。'],
      ['土', '身體濕疹發作、皮膚敏感搔癢，或者常常覺得頭暈、身體重。'],
      ['金', '呼吸道首當其衝，只要周遭有人感冒，自己一定第一個被傳染。'],
      ['水', '關節容易酸痛，比平時更怕風、更怕冷，整天只想窩在室內。']
    ]
  }
];

// 對應 weight-loss.html「五型體質詳細說明」的卡片順序；圖片為 images/body-01～05.gif
const QUIZ_TYPE_CARDS = ['金', '木', '水', '火', '土'];

// 同分時的優先順序（與原測驗相同）；三型以上同分時，依此順序取前 QUIZ_MAX_RESULTS 型
const QUIZ_MAX_RESULTS = 2;
const QUIZ_TIE_ORDER = ['土', '火', '水', '木', '金'];

let quizAnswers = []; // 每題選到的選項序號
let quizStep = 0;     // 目前題目；等於題數時為結果頁
let quizLocked = false;

function getQuizResult(answers) {
  const scores = {};
  answers.forEach((choice, i) => {
    const type = QUIZ_QUESTIONS[i].options[choice][0];
    scores[type] = (scores[type] || 0) + 1;
  });
  const top = Math.max(...Object.values(scores));
  return QUIZ_TIE_ORDER.filter(type => scores[type] === top).slice(0, QUIZ_MAX_RESULTS);
}

// 說明文字直接取自頁面上的「五型體質詳細說明」，避免同一段文字寫兩份
function getQuizTypeInfo(type) {
  const idx = QUIZ_TYPE_CARDS.indexOf(type);
  const card = document.getElementById('body-type-details').children[idx];
  const [symptoms, detail] = card.querySelectorAll('p');
  return {
    name: card.querySelector('h4').firstChild.textContent.trim(),
    subtitle: card.querySelector('h4 span').textContent.trim(),
    symptoms: symptoms.textContent.trim(),
    detail: detail.textContent.trim(),
    img: `images/body-0${idx + 1}.gif`
  };
}

// 由寬鬆到緊湊：[字級 px, 間距倍率, 結果圖最小高度 px]；前兩級只用於大螢幕
const QUIZ_FIT_LEVELS = [
  [20, 1.1, 320], [18, 1.05, 280],
  [16, 1, 230], [16, 0.7, 200], [15, 0.6, 180], [15, 0.4, 160],
  [14, 0.35, 140], [14, 0.15, 120], [13, 0.1, 100], [12, 0, 80]
];

// 依螢幕大小選擇「不需捲動」的最寬鬆版面；極小的螢幕才保留捲動
function fitQuiz() {
  const body = document.getElementById('quiz-body');
  const maxFont = window.innerWidth >= 2200 ? 20 : window.innerWidth >= 1600 ? 18 : 16;
  const levels = QUIZ_FIT_LEVELS.filter(([font]) => font <= maxFont);
  body.style.minHeight = '';
  if (quizStep >= QUIZ_QUESTIONS.length) {
    fitQuizResult(levels);
    return;
  }
  // 優先讓選項高度也一致；放不下時只固定題目高度，避免字太小
  if (!fitQuizQuestions(levels.filter(([font]) => font >= 14), true)) fitQuizQuestions(levels, false);
  body.innerHTML = buildQuizQuestionHtml(quizStep);
}

function setQuizVars(vars) {
  const panel = document.getElementById('quiz-panel');
  Object.entries(vars).forEach(([name, value]) => panel.style.setProperty(name, value));
}

function isQuizFit() {
  const body = document.getElementById('quiz-body');
  return body.scrollHeight <= body.clientHeight;
}

function fitQuizResult(levels) {
  for (const [font, space, minImg] of levels) {
    setQuizVars({ '--f': `${font}px`, '--s': space });
    for (let h = Math.max(font, 16) * 18; h >= minImg; h -= 10) {
      setQuizVars({ '--ih': `${h}px` });
      if (isQuizFit()) return;
    }
  }
}

// 十題採用相同的字級、題目高度與彈窗高度（以最長的題目為準），換題時選項位置才不會跳動
function fitQuizQuestions(levels, sameOptionHeight) {
  const body = document.getElementById('quiz-body');
  const eachQuestion = check => QUIZ_QUESTIONS.every((_, i) => {
    body.innerHTML = buildQuizQuestionHtml(i);
    return check() !== false;
  });
  for (const [font, space] of levels) {
    setQuizVars({ '--f': `${font}px`, '--s': space, '--th': '0px', '--oh': '0px' });
    let title = 0;
    let option = 0;
    eachQuestion(() => {
      title = Math.max(title, document.getElementById('quiz-title').offsetHeight);
      body.querySelectorAll('.quiz-option').forEach(el => { option = Math.max(option, el.offsetHeight); });
    });
    // offsetHeight 會四捨五入，加 1px 確保每題都套用到相同高度
    setQuizVars({ '--th': `${title + 1}px`, '--oh': sameOptionHeight ? `${option + 1}px` : '0px' });
    let height = 0;
    if (eachQuestion(() => { height = Math.max(height, body.offsetHeight); return isQuizFit(); })) {
      body.style.minHeight = `${height}px`;
      return true;
    }
  }
  return false;
}

function renderQuiz() {
  const total = QUIZ_QUESTIONS.length;
  const done = quizStep >= total;
  const types = done ? getQuizResult(quizAnswers) : [];
  document.getElementById('quiz-progress-text').textContent = done ? '測驗結果' : `第 ${quizStep + 1} 題，共 ${total} 題`;
  document.getElementById('quiz-progress-bar').style.width = `${(done ? total : quizStep) / total * 100}%`;
  document.getElementById('quiz-panel').classList.toggle('is-wide', types.length > 1);
  const body = document.getElementById('quiz-body');
  body.innerHTML = done ? buildQuizResultHtml(types) : buildQuizQuestionHtml(quizStep);
  fitQuiz();
  body.scrollTop = 0;
  document.getElementById('quiz-title').focus({ preventScroll: true });
}

function buildQuizQuestionHtml(step) {
  const q = QUIZ_QUESTIONS[step];
  return `
    <div class="quiz-scene">${q.scene}</div>
    <h3 id="quiz-title" tabindex="-1" class="quiz-title font-serif">${q.title}</h3>
    <div class="quiz-options">
      ${q.options.map(([, text], i) => `
        <button type="button" data-quiz-option="${i}" aria-pressed="${quizAnswers[step] === i}" onclick="answerQuiz(${i})"
                class="quiz-option ${quizAnswers[step] === i ? 'is-selected' : ''}">${text}</button>`).join('')}
    </div>
    <div class="quiz-prev">
      ${step > 0 ? '<button type="button" onclick="prevQuiz()" class="h-full">← 上一題</button>' : ''}
    </div>`;
}

function buildQuizResultHtml(types) {
  const infos = types.map(getQuizTypeInfo);
  return `
    <div class="quiz-summary">
      <span>${infos.length > 1 ? `你同時有 ${infos.length} 種體質傾向` : '你的體質傾向是'}</span>
      <h3 id="quiz-title" tabindex="-1" class="font-serif">${infos.map(t => t.name).join('、')}</h3>
    </div>
    <div class="quiz-results ${infos.length > 1 ? 'is-pair' : 'is-single'}">
      ${infos.map(t => `
        <div data-quiz-result class="quiz-card">
          <div class="quiz-card-img"><img src="${t.img}" alt="" onerror="this.remove()" /></div>
          <div class="quiz-card-text">
            <h4 class="font-serif">${t.name}<span>${t.subtitle}</span></h4>
            <p>${t.symptoms}</p>
            <p>${t.detail}</p>
          </div>
        </div>`).join('')}
    </div>
    <p class="quiz-note">結果僅供參考，實際體質請由醫師診斷。</p>
    <div class="quiz-actions">
      <a href="booking.html">預約方式</a>
      <button type="button" onclick="restartQuiz()">重新測驗</button>
      <button type="button" onclick="shareLink('你是哪一型？3 分鐘測出你的五型體質', new URL('weight-loss.html#quiz', window.location.href).href, this)">分享</button>
    </div>`;
}

function answerQuiz(choice) {
  if (quizLocked) return; // 避免連點時誤答下一題
  quizLocked = true;
  quizAnswers[quizStep] = choice;
  document.querySelectorAll('[data-quiz-option]').forEach((btn, i) => btn.classList.toggle('is-selected', i === choice));
  setTimeout(() => {
    quizStep++;
    renderQuiz();
    quizLocked = false;
  }, 300);
}

function prevQuiz() {
  if (quizLocked || quizStep === 0) return;
  quizStep--;
  renderQuiz();
}

function restartQuiz() {
  quizAnswers = [];
  quizStep = 0;
  renderQuiz();
}

// 關閉後保留進度，再次開啟時從原本的題目繼續
function openQuiz() {
  document.getElementById('quiz-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  renderQuiz();
  if (document.fonts) document.fonts.ready.then(refitQuiz); // 字型載入後字寬可能改變，再調整一次
}

// 調整視窗大小或手機轉向時重新計算
function refitQuiz() {
  if (!document.getElementById('quiz-modal').classList.contains('hidden') && !quizLocked) fitQuiz();
}
window.addEventListener('resize', refitQuiz);

function closeQuiz() {
  const modal = document.getElementById('quiz-modal');
  if (modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  document.getElementById('quiz-open').focus({ preventScroll: true });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeQuiz();
});

// 由分享連結（#quiz）進入時，等版面高度確定後再捲到測驗區塊
window.addEventListener('load', () => {
  if (window.location.hash === '#quiz') requestAnimationFrame(() => document.getElementById('quiz').scrollIntoView({ block: 'center' }));
});
