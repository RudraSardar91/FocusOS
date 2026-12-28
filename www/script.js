// ================= WBP & SSC MTS SPECIAL 60 QUESTIONS =================
const DEFAULT_QUESTIONS = [
    // HISTORY (15)
    { sub: 'history', q: 'হরপ্পা সভ্যতার বৃহৎ স্নানাগার কোথায় পাওয়া গেছে?', opts: ['হরপ্পা', 'মহেঞ্জোদারো', 'লোথাল', 'কালিবঙ্গান'], ans: 1 },
    { sub: 'history', q: 'মৌর্য বংশের প্রতিষ্ঠাতা কে ছিলেন?', opts: ['অশোক', 'বিন্দুসার', 'চন্দ্রগুপ্ত মৌর্য', 'বিম্বিসার'], ans: 2 },
    { sub: 'history', q: 'পানিপথের প্রথম যুদ্ধ কবে হয়েছিল?', opts: ['১৫২৬ খ্রিস্টাব্দে', '১৫৫৬ খ্রিস্টাব্দে', '১৭৬১ খ্রিস্টাব্দে', '১৫২৭ খ্রিস্টাব্দে'], ans: 0 },
    { sub: 'history', q: "'ইন্ডিকা' গ্রন্থটি কার লেখা?", opts: ['কৌটিল্য', 'ফা-হিয়েন', 'মেগাস্থিনিস', 'হিউয়েন সাঙ'], ans: 2 },
    { sub: 'history', q: 'পলাশীর যুদ্ধ কবে হয়েছিল?', opts: ['১৭৬৪ সালে', '১৭৫৭ সালে', '১৭৫৯ সালে', '১৮৫৭ সালে'], ans: 1 },
    { sub: 'history', q: 'ভারতের জাতীয় কংগ্রেস কবে প্রতিষ্ঠিত হয়?', opts: ['১৮৮৫ সালে', '১৮৮০ সালে', '১৯০৫ সালে', '১৮৯৫ সালে'], ans: 0 },
    { sub: 'history', q: "'দিল্লি চলো' ডাক কে দিয়েছিলেন?", opts: ['মহাত্মা গান্ধী', 'ভগৎ সিং', 'নেতাজি সুভাষচন্দ্র বসু', 'বাল গঙ্গাধর তিলক'], ans: 2 },
    { sub: 'history', q: 'বঙ্গভঙ্গ কবে হয়েছিল?', opts: ['১৯১১ সালে', '১৯০৫ সালে', '১৯০৭ সালে', '১৯১৯ সালে'], ans: 1 },
    { sub: 'history', q: 'জালিয়ানওয়ালাবাগ হত্যাকাণ্ড কবে ঘটে?', opts: ['১৯১৯ সালে', '১৯২০ সালে', '১৯২২ সালে', '১৯১৭ সালে'], ans: 0 },
    { sub: 'history', q: 'গৌতম বুদ্ধ কোথায় জন্মগ্রহণ করেন?', opts: ['সারনাথ', 'বোধগয়া', 'কুশীনগর', 'লুম্বিনী'], ans: 3 },
    { sub: 'history', q: "কাকে 'ভারতের নেপোলিয়ন' বলা হয়?", opts: ['চন্দ্রগুপ্ত মৌর্য', 'সমুদ্রগুপ্ত', 'কনিষ্ক', 'হর্ষবর্ধন'], ans: 1 },
    { sub: 'history', q: 'দিল্লির প্রথম মুসলিম মহিলা শাসক কে ছিলেন?', opts: ['নূরজাহান', 'রাজিয়া সুলতানা', 'মমতাজ', 'চাঁদ বিবি'], ans: 1 },
    { sub: 'history', q: 'ভারত ছাড়ো আন্দোলন কবে শুরু হয়?', opts: ['১৯৩০ সালে', '১৯৪০ সালে', '১৯৪২ সালে', '১৯৪৬ সালে'], ans: 2 },
    { sub: 'history', q: 'সিপাহী বিদ্রোহের (১৮৫৭) প্রথম শহিদ কে ছিলেন?', opts: ['তাঁতিয়া তোপে', 'নানা সাহেব', 'মঙ্গল পাণ্ডে', 'রানি লক্ষ্মীবাঈ'], ans: 2 },
    { sub: 'history', q: 'আর্য সমাজ কে প্রতিষ্ঠা করেন?', opts: ['রাজা রামমোহন রায়', 'স্বামী বিবেকানন্দ', 'স্বামী দয়ানন্দ সরস্বতী', 'ঈশ্বরচন্দ্র বিদ্যাসাগর'], ans: 2 },

    // POLITY (15)
    { sub: 'polity', q: 'ভারতীয় সংবিধানের জনক কাকে বলা হয়?', opts: ['ড. রাজেন্দ্র প্রসাদ', 'জওহরলাল নেহরু', 'ড. বি. আর. আম্বেদকর', 'সর্দার প্যাটেল'], ans: 2 },
    { sub: 'polity', q: 'ভারতের সংবিধান কবে কার্যকর হয়?', opts: ['১৫ আগস্ট ১৯৪৭', '২৬ নভেম্বর ১৯৪৯', '২৬ জানুয়ারি ১৯৫০', '২৬ জানুয়ারি ১৯৪৯'], ans: 2 },
    { sub: 'polity', q: 'বর্তমানে ভারতীয় সংবিধানে মোট কয়টি মৌলিক অধিকার রয়েছে?', opts: ['৭টি', '৬টি', '৮টি', '৫টি'], ans: 1 },
    { sub: 'polity', q: 'ভারতের রাষ্ট্রপতি হওয়ার ন্যূনতম বয়স কত?', opts: ['২৫ বছর', '৩০ বছর', '৩৫ বছর', '৪০ বছর'], ans: 2 },
    { sub: 'polity', q: "সংবিধানের কত নম্বর ধারায় 'অস্পৃশ্যতা দূরীকরণ' আছে?", opts: ['১৪ নম্বর ধারা', '১৫ নম্বর ধারা', '১৭ নম্বর ধারা', '২১ নম্বর ধারা'], ans: 2 },
    { sub: 'polity', q: 'লোকসভার সদস্যদের স্বাভাবিক কার্যকালের মেয়াদ কত বছর?', opts: ['৪ বছর', '৫ বছর', '৬ বছর', '৩ বছর'], ans: 1 },
    { sub: 'polity', q: 'রাজ্যসভার পদাধিকারবলে সভাপতি কে হন?', opts: ['প্রধানমন্ত্রী', 'রাষ্ট্রপতি', 'উপরাষ্ট্রপতি', 'স্পিকার'], ans: 2 },
    { sub: 'polity', q: "কোন ধারাকে 'সংবিধানের হৃদয় ও আত্মা' বলা হয়?", opts: ['ধারা ১৯', 'ধারা ২১', 'ধারা ৩২', 'ধারা ৪৪'], ans: 2 },
    { sub: 'polity', q: 'অর্থবিল (Money Bill) প্রথম কোথায় পেশ করা হয়?', opts: ['রাজ্যসভায়', 'লোকসভায়', 'যৌথ অধিবেশনে', 'সুপ্রিম কোর্টে'], ans: 1 },
    { sub: 'polity', q: 'ভারতে পঞ্চায়েতি রাজ ব্যবস্থা কোন সংশোধনীর মাধ্যমে যুক্ত হয়?', opts: ['৪২তম', '৪৪তম', '৭৩তম', '৮৬তম'], ans: 2 },
    { sub: 'polity', q: "কোন সংশোধনীকে 'মিনি সংবিধান' (Mini Constitution) বলা হয়?", opts: ['৪২তম সংশোধনী', '৪৪তম সংশোধনী', '৬১তম সংশোধনী', '৭৪তম সংশোধনী'], ans: 0 },
    { sub: 'polity', q: 'ভোটদানের বয়স ২১ থেকে কমিয়ে ১৮ বছর করা হয় কোন সংশোধনীতে?', opts: ['৪২তম', '৫২তম', '৬১তম', '৮৬তম'], ans: 2 },
    { sub: 'polity', q: 'মৌলিক কর্তব্য (Fundamental Duties) কোন দেশের সংবিধান থেকে নেওয়া?', opts: ['আমেরিকা', 'ব্রিটেন', 'রাশিয়া (USSR)', 'আয়ারল্যান্ড'], ans: 2 },
    { sub: 'polity', q: 'সংবিধানের কত নম্বর ধারায় জরুরি অবস্থা (National Emergency) আছে?', opts: ['ধারা ৩৫২', 'ধারা ৩৫৬', 'ধারা ৩৬০', 'ধারা ৩৬৮'], ans: 0 },
    { sub: 'polity', q: 'সুপ্রিম কোর্টের বিচারপতিদের অবসরের বয়স কত?', opts: ['৬০ বছর', '৬২ বছর', '৬৫ বছর', '৭০ বছর'], ans: 2 },

    // GK (15)
    { sub: 'gk', q: 'আয়তনের দিক থেকে ভারতের বৃহত্তম রাজ্য কোনটি?', opts: ['মধ্যপ্রদেশ', 'মহারাষ্ট্র', 'উত্তরপ্রদেশ', 'রাজস্থান'], ans: 3 },
    { sub: 'gk', q: 'ভারতের দীর্ঘতম নদী কোনটি?', opts: ['ব্রহ্মপুত্র', 'গঙ্গা', 'গোদাবরী', 'যমুনা'], ans: 1 },
    { sub: 'gk', q: 'পশ্চিমবঙ্গের রাজ্য পশু (State Animal) কী?', opts: ['রয়্যাল বেঙ্গল টাইগার', 'মেছো বিড়াল', 'হরিণ', 'হাতি'], ans: 1 },
    { sub: 'gk', q: "'ভারতের ম্যানচেস্টার' কাকে বলা হয়?", opts: ['মুম্বাই', 'সুরাট', 'আহমেদাবাদ', 'কানপুর'], ans: 2 },
    { sub: 'gk', q: 'পৃথিবীর গভীরতম মহাসাগর কোনটি?', opts: ['ভারত মহাসাগর', 'আটলান্টিক মহাসাগর', 'প্রশান্ত মহাসাগর', 'সুমেরু মহাসাগর'], ans: 2 },
    { sub: 'gk', q: 'কাজিরাঙা জাতীয় উদ্যান কোন রাজ্যে অবস্থিত?', opts: ['পশ্চিমবঙ্গ', 'আসাম', 'ওড়িশা', 'উত্তরাখণ্ড'], ans: 1 },
    { sub: 'gk', q: 'ভারতের প্রথম মহাকাশচারী কে ছিলেন?', opts: ['কল্পনা চাওলা', 'রাকেশ শর্মা', 'সুনীতা উইলিয়ামস', 'বিক্রম সারাভাই'], ans: 1 },
    { sub: 'gk', q: 'রবীন্দ্রনাথ ঠাকুর কত সালে নোবেল পুরস্কার পান?', opts: ['১৯১১ সালে', '১৯১৩ সালে', '১৯১৫ সালে', '১৯১০ সালে'], ans: 1 },
    { sub: 'gk', q: "ভারতের জাতীয় সংগীত 'জন গণ মন' গাইতে কত সেকেন্ড সময় লাগে?", opts: ['৪৮ সেকেন্ড', '৫০ সেকেন্ড', '৫২ সেকেন্ড', '৬০ সেকেন্ড'], ans: 2 },
    { sub: 'gk', q: 'সূর্যের সবচেয়ে কাছের গ্রহ কোনটি?', opts: ['শুক্র', 'মঙ্গল', 'বুধ', 'পৃথিবী'], ans: 2 },
    { sub: 'gk', q: 'পশ্চিমবঙ্গের সর্বোচ্চ শৃঙ্গ কোনটি?', opts: ['টাইগার হিল', 'সান্দাকফু', 'ফালুট', 'সবরগ্রাম'], ans: 1 },
    { sub: 'gk', q: "'কথাকলি' কোন রাজ্যের শাস্ত্রীয় নৃত্য?", opts: ['তামিলনাড়ু', 'অন্ধ্রপ্রদেশ', 'কেরালা', 'কর্ণাটক'], ans: 2 },
    { sub: 'gk', q: 'ভারতের বৃহত্তম মিষ্টি জলের হ্রদ কোনটি?', opts: ['চিল্কা হ্রদ', 'উলার হ্রদ', 'ডাল হ্রদ', 'সম্বার হ্রদ'], ans: 1 },
    { sub: 'gk', q: 'ইসরো (ISRO)-এর সদর দপ্তর কোথায় অবস্থিত?', opts: ['মুম্বাই', 'হায়দ্রাবাদ', 'বেঙ্গালুরু', 'চেন্নাই'], ans: 2 },
    { sub: 'gk', q: "'বিশ্ব পরিবেশ দিবস' কবে পালিত হয়?", opts: ['৫ জুন', '২২ এপ্রিল', '১ মে', '১৬ সেপ্টেম্বর'], ans: 0 },

    // GENERAL STUDIES / SCIENCE (15)
    { sub: 'gs', q: 'মানবদেহের বৃহত্তম গ্রন্থি কোনটি?', opts: ['অগ্ন্যাশয়', 'থাইরয়েড', 'যকৃৎ (লিভার)', 'পিটুইটারি'], ans: 2 },
    { sub: 'gs', q: 'কোন ভিটামিনের অভাবে রাতকানা রোগ হয়?', opts: ['ভিটামিন A', 'ভিটামিন B', 'ভিটামিন C', 'ভিটামিন D'], ans: 0 },
    { sub: 'gs', q: 'শব্দের তীব্রতা মাপার একক কী?', opts: ['হার্জ', 'ডেসিবেল', 'ওয়াট', 'অ্যাম্পিয়ার'], ans: 1 },
    { sub: 'gs', q: 'উদ্ভিদের খাদ্য তৈরির প্রক্রিয়াকে কী বলে?', opts: ['শ্বসন', 'সালোকসংশ্লেষ', 'অভিস্রবণ', 'বাষ্পমোচন'], ans: 1 },
    { sub: 'gs', q: 'জলের রাসায়নিক সংকেত কী?', opts: ['CO₂', 'O₂', 'H₂O', 'NaCl'], ans: 2 },
    { sub: 'gs', q: 'রক্ত জমাট বাঁধতে সাহায্য করে কোন ভিটামিন?', opts: ['ভিটামিন C', 'ভিটামিন D', 'ভিটামিন E', 'ভিটামিন K'], ans: 3 },
    { sub: 'gs', q: 'বায়ুমণ্ডলে সবচেয়ে বেশি পরিমাণে কোন গ্যাস থাকে?', opts: ['অক্সিজেন', 'কার্বন ডাই অক্সাইড', 'নাইট্রোজেন', 'আর্গন'], ans: 2 },
    { sub: 'gs', q: 'মানুষের দেহের স্বাভাবিক তাপমাত্রা কত?', opts: ['৯৬.৪° F', '৯৮.৬° F', '১০০° F', '৯৭.২° F'], ans: 1 },
    { sub: 'gs', q: 'বৈদ্যুতিক বাল্বের ফিলামেন্ট কী দিয়ে তৈরি হয়?', opts: ['তামা', 'অ্যালুমিনিয়াম', 'টাংস্টেন', 'লোহা'], ans: 2 },
    { sub: 'gs', q: "কোষের 'শক্তিঘর' (Powerhouse) কাকে বলা হয়?", opts: ['নিউক্লিয়াস', 'রাইবোজোম', 'মাইটোকন্ড্রিয়া', 'লাইসোজোম'], ans: 2 },
    { sub: 'gs', q: 'রক্তচাপ মাপার যন্ত্রের নাম কী?', opts: ['ব্যারোমিটার', 'স্ফিগমোম্যানোমিটার', 'থার্মোমিটার', 'হাইগ্রোমিটার'], ans: 1 },
    { sub: 'gs', q: 'কোন রক্তের গ্রুপকে সর্বজনীন দাতা (Universal Donor) বলা হয়?', opts: ['AB+', 'O-', 'A+', 'B-'], ans: 1 },
    { sub: 'gs', q: 'খাবার সোডার রাসায়নিক নাম কী?', opts: ['সোডিয়াম ক্লোরাইড', 'সোডিয়াম বাইকার্বোনেট', 'ক্যালসিয়াম কার্বোনেট', 'সোডিয়াম হাইড্রক্সাইড'], ans: 1 },
    { sub: 'gs', q: 'লাফিং গ্যাস (Laughing Gas)-এর রাসায়নিক নাম কী?', opts: ['নাইট্রাস অক্সাইড', 'মিথেন', 'সালফার ডাই অক্সাইড', 'কার্বন মনোক্সাইড'], ans: 0 },
    { sub: 'gs', q: 'মানবদেহের সবচেয়ে বড় হাড় কোনটি?', opts: ['স্টেপিস', 'হিউমেরাস', 'ফিমার', 'টিবিয়া'], ans: 2 }
];

// ================= STORAGE KEYS =================
const STATS_KEY = 'focusos_stats_v1';
const CUSTOM_Q_KEY = 'focusos_custom_q_v1';
const MISTAKES_KEY = 'focusos_mistakes_v1';

// ================= HELPERS =================
function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function normalizeText(str) {
    return String(str || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function normalizeSubject(raw) {
    const s = String(raw || '').trim().toLowerCase();
    if (s.includes('hist') || s.includes('ইতিহাস')) return 'history';
    if (s.includes('pol') || s.includes('সংবিধান')) return 'polity';
    if (s === 'gs' || s.includes('sci') || s.includes('general stud') || s.includes('বিজ্ঞান')) return 'gs';
    return 'gk';
}

// ================= LOAD DATA =================
let stats = JSON.parse(localStorage.getItem(STATS_KEY) || 'null') || {
    date: todayStr(),
    todayMins: 0,
    totalQuizzes: 0,
    bestScore: 0,
    streak: 1
};

const today = todayStr();
if (stats.date !== today) {
    const prev = new Date(stats.date + 'T00:00:00');
    const curr = new Date(today + 'T00:00:00');
    const diffDays = Math.round((curr - prev) / 86400000);
    stats.streak = diffDays === 1 ? (stats.streak || 1) + 1 : 1;
    stats.todayMins = 0;
    stats.date = today;
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

let customQuestions = JSON.parse(localStorage.getItem(CUSTOM_Q_KEY) || '[]');
let mistakes = JSON.parse(localStorage.getItem(MISTAKES_KEY) || '[]');

function saveStats() {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    renderStats();
}

function saveMistakes() {
    localStorage.setItem(MISTAKES_KEY, JSON.stringify(mistakes));
    renderMistakesUI();
}

function renderStats() {
    document.getElementById('todayMins').innerText = `${stats.todayMins} min`;
    document.getElementById('totalQuizzes').innerText = stats.totalQuizzes;
    document.getElementById('bestScore').innerText = `${stats.bestScore}%`;
    document.getElementById('streakBadge').innerText = `🔥 ${stats.streak} Day`;
    document.getElementById('totalQCount').innerText = DEFAULT_QUESTIONS.length + customQuestions.length;
    renderMistakesUI();
}

function renderMistakesUI() {
    const cnt = mistakes.length;
    document.getElementById('mistakeCountText').innerText = cnt;
    const revBtn = document.getElementById('startMistakeBtn');
    const clrBtn = document.getElementById('clearMistakesBtn');
    revBtn.disabled = cnt === 0;
    clrBtn.style.display = cnt > 0 ? 'inline-block' : 'none';
}

// ================= SOFT BEEP SOUND =================
let audioCtx = null;
function playTone(freq = 660, dur = 0.15) {
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
}

// ================= TABS =================
function switchTab(name) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`tab-${name}`).classList.add('active');
    document.getElementById(`nav-${name}`).classList.add('active');

    if (name === 'add') {
        renderCustomList();
    }

    // ট্যাব বদলালে এক্সাম টাইমার পজ/রিজিউম করা
    if (name !== 'quiz') {
        stopQuestionTimer();
    } else if (
        document.getElementById('quizPlay').style.display !== 'none' &&
        quizMode === 'exam' &&
        !answered &&
        qTimeLeft > 0
    ) {
        resumeQuestionTimer();
    }
}

// ================= FOCUS TIMER (POMODORO) =================
let timerMins = 25;
let timeLeft = 25 * 60;
let timerId = null;
let isRunning = false;
let currentMode = 'FOCUS';

function updateTimerDisplay() {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    document.getElementById('timerDisplay').innerText = `${m}:${s}`;
}

function setTimerPreset(mins, label, btn) {
    if (isRunning) toggleTimer();
    timerMins = mins;
    timeLeft = mins * 60;
    currentMode = label;
    document.getElementById('timerModeLabel').innerText = label;
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    updateTimerDisplay();
}

function toggleTimer() {
    const btn = document.getElementById('timerToggleBtn');
    if (!isRunning) {
        isRunning = true;
        btn.innerText = '⏸ PAUSE';
        playTone(580, 0.12);
        timerId = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            if (timeLeft <= 0) {
                clearInterval(timerId);
                isRunning = false;
                btn.innerText = '▶ START';
                playTone(880, 0.4);
                if (currentMode !== 'BREAK') {
                    stats.todayMins += timerMins;
                    saveStats();
                }
                alert(`🎉 ${currentMode} সেশন সম্পন্ন হয়েছে!`);
                timeLeft = timerMins * 60;
                updateTimerDisplay();
            }
        }, 1000);
    } else {
        isRunning = false;
        clearInterval(timerId);
        btn.innerText = '▶ RESUME';
    }
}

function resetTimer() {
    clearInterval(timerId);
    isRunning = false;
    timeLeft = timerMins * 60;
    document.getElementById('timerToggleBtn').innerText = '▶ START';
    updateTimerDisplay();
}

// ================= QUIZ ENGINE (PRACTICE + EXAM MODE + MISTAKE BANK) =================
const EXAM_SECONDS = 20;
const NEGATIVE_MARK = 0.25;

let quizMode = 'practice'; // 'practice' | 'exam'
let isMistakeMode = false;
let selectedSub = 'all';
let selectedCount = 10;

let quizPool = [];
let qIdx = 0;
let correctCount = 0;
let wrongCount = 0;
let skippedCount = 0;
let answered = false;

let qTimerId = null;
let qTimeLeft = EXAM_SECONDS;

function setQuizMode(mode, btn) {
    quizMode = mode;
    document.querySelectorAll('.mode-pill-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function selectSubject(sub, btn) {
    selectedSub = sub;
    document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function selectCount(cnt, btn) {
    selectedCount = cnt;
    document.querySelectorAll('.cnt-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function getNetScore() {
    if (quizMode === 'exam') {
        return Number((correctCount - wrongCount * NEGATIVE_MARK).toFixed(2));
    }
    return correctCount;
}

function startQuiz() {
    const allQ = [...DEFAULT_QUESTIONS, ...customQuestions];
    const filtered = selectedSub === 'all' ? allQ : allQ.filter(item => item.sub === selectedSub);
    if (filtered.length === 0) {
        alert('এই সাবজেক্টে এখনো কোনো প্রশ্ন নেই!');
        return;
    }

    isMistakeMode = false;
    const shuffled = shuffleArray(filtered);
    quizPool = selectedCount > 0 ? shuffled.slice(0, selectedCount) : shuffled;
    beginQuizSession();
}

function startMistakeRevision() {
    if (mistakes.length === 0) {
        alert('কোনো ভুল প্রশ্ন জমা নেই!');
        return;
    }
    isMistakeMode = true;
    quizPool = shuffleArray(mistakes);
    beginQuizSession();
}

function beginQuizSession() {
    stopQuestionTimer();
    qIdx = 0;
    correctCount = 0;
    wrongCount = 0;
    skippedCount = 0;

    document.getElementById('quizSetup').style.display = 'none';
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizPlay').style.display = 'block';
    loadQuestion();
}

function addMistake(item) {
    const key = normalizeText(item.q);
    if (!mistakes.some(m => normalizeText(m.q) === key)) {
        mistakes.unshift({
            sub: item.sub,
            q: item.q,
            opts: [...item.opts],
            ans: item.ans
        });
        saveMistakes();
    }
}

function removeMistake(item) {
    const key = normalizeText(item.q);
    const before = mistakes.length;
    mistakes = mistakes.filter(m => normalizeText(m.q) !== key);
    if (mistakes.length !== before) {
        saveMistakes();
        return true;
    }
    return false;
}

function clearMistakes() {
    if (!confirm('সব ভুল প্রশ্নের তালিকা মুছে ফেলবে?')) return;
    mistakes = [];
    saveMistakes();
}

function stopQuestionTimer() {
    if (qTimerId) {
        clearInterval(qTimerId);
        qTimerId = null;
    }
}

function updateExamTimerUI() {
    const badge = document.getElementById('qTimerBadge');
    const bar = document.getElementById('qTimerBar');
    badge.innerText = `⏱️ ${qTimeLeft}s`;
    badge.classList.toggle('urgent', qTimeLeft <= 5);

    const pct = Math.max(0, (qTimeLeft / EXAM_SECONDS) * 100);
    bar.style.width = `${pct}%`;
    bar.classList.remove('warn', 'urgent');
    if (qTimeLeft <= 5) bar.classList.add('urgent');
    else if (qTimeLeft <= 10) bar.classList.add('warn');
}

function startQuestionTimer() {
    stopQuestionTimer();
    const badge = document.getElementById('qTimerBadge');
    const barWrap = document.getElementById('qTimerBarWrap');

    if (quizMode !== 'exam') {
        badge.style.display = 'none';
        barWrap.style.display = 'none';
        return;
    }

    qTimeLeft = EXAM_SECONDS;
    badge.style.display = 'inline-block';
    barWrap.style.display = 'block';
    updateExamTimerUI();
    resumeQuestionTimer();
}

function resumeQuestionTimer() {
    stopQuestionTimer();
    qTimerId = setInterval(() => {
        qTimeLeft--;
        updateExamTimerUI();
        if (qTimeLeft <= 0) {
            stopQuestionTimer();
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    if (answered) return;
    answered = true;
    skippedCount++;
    const item = quizPool[qIdx];
    addMistake(item);

    const allBtns = document.querySelectorAll('.opt-btn');
    allBtns.forEach(b => b.disabled = true);
    if (allBtns[item.ans]) allBtns[item.ans].classList.add('correct');

    showFeedback('⏰ সময় শেষ! কোনো নেগেটিভ নেই (0)। রিভিশনের জন্য ভুল লিস্টে সেভ হয়েছে।', 'timeout');
    playTone(300, 0.22);
    document.getElementById('qLiveScore').innerText = `স্কোর: ${getNetScore()}`;
    document.getElementById('nextQBtn').style.display = 'inline-block';
}

function showFeedback(text, type) {
    const fb = document.getElementById('qFeedback');
    fb.innerText = text;
    fb.className = `q-feedback ${type}`;
    fb.style.display = 'block';
}

function loadQuestion() {
    answered = false;
    const item = quizPool[qIdx];

    document.getElementById('qProgress').innerText = `প্রশ্ন ${qIdx + 1} / ${quizPool.length}`;
    document.getElementById('qLiveScore').innerText = `স্কোর: ${getNetScore()}`;
    document.getElementById('qSubjectTag').innerText = String(item.sub || 'gk').toUpperCase();

    const modeTag = document.getElementById('qModeTag');
    if (isMistakeMode) {
        modeTag.innerText = quizMode === 'exam' ? 'REVISION • EXAM' : 'MISTAKE REVISION';
        modeTag.className = 'q-mode-tag mistake';
    } else if (quizMode === 'exam') {
        modeTag.innerText = 'EXAM (-0.25)';
        modeTag.className = 'q-mode-tag exam';
    } else {
        modeTag.innerText = 'PRACTICE';
        modeTag.className = 'q-mode-tag';
    }

    document.getElementById('qText').innerText = item.q;
    document.getElementById('qFeedback').style.display = 'none';
    document.getElementById('nextQBtn').style.display = 'none';

    const optWrap = document.getElementById('optionsList');
    optWrap.innerHTML = item.opts.map((text, i) => `
        <button class="opt-btn" onclick="checkAnswer(${i}, this)">${String.fromCharCode(65 + i)}. ${escapeHtml(text)}</button>
    `).join('');

    startQuestionTimer();
}

function checkAnswer(chosen, btn) {
    if (answered) return;
    answered = true;
    stopQuestionTimer();

    const item = quizPool[qIdx];
    const allBtns = document.querySelectorAll('.opt-btn');
    allBtns.forEach(b => b.disabled = true);

    if (chosen === item.ans) {
        btn.classList.add('correct');
        correctCount++;
        playTone(760, 0.14);

        if (isMistakeMode) {
            removeMistake(item);
            showFeedback('🎉 সঠিক! প্রশ্নটা ভুলের লিস্ট থেকে বাদ দেওয়া হয়েছে।', 'ok');
        } else {
            showFeedback(quizMode === 'exam' ? '✅ সঠিক উত্তর! (+1)' : '✅ সঠিক উত্তর!', 'ok');
        }
    } else {
        btn.classList.add('wrong');
        if (allBtns[item.ans]) allBtns[item.ans].classList.add('correct');
        wrongCount++;
        addMistake(item);
        playTone(260, 0.18);

        if (quizMode === 'exam') {
            showFeedback('❌ ভুল উত্তর! (-0.25 কাটা গেছে • ভুল লিস্টে সেভ হয়েছে)', 'bad');
        } else {
            showFeedback('❌ ভুল উত্তর! (রিভিশনের জন্য ভুল লিস্টে সেভ হয়েছে)', 'bad');
        }
    }

    document.getElementById('qLiveScore').innerText = `স্কোর: ${getNetScore()}`;
    document.getElementById('nextQBtn').style.display = 'inline-block';
}

function nextQuestion() {
    qIdx++;
    if (qIdx < quizPool.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    stopQuestionTimer();
    const total = quizPool.length;
    const net = getNetScore();
    const pct = Math.max(0, Math.round((net / total) * 100));

    stats.totalQuizzes++;
    if (pct > stats.bestScore) stats.bestScore = pct;
    saveStats();

    document.getElementById('quizPlay').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
    document.getElementById('resTitle').innerText = isMistakeMode ? 'রিভিশন সম্পন্ন!' : (quizMode === 'exam' ? 'পরীক্ষা সম্পন্ন!' : 'কুইজ সম্পন্ন!');
    document.getElementById('resScoreText').innerText = `${net} / ${total} (${pct}%)`;
    document.getElementById('resEmoji').innerText = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪';
    document.getElementById('resMsg').innerText =
        pct >= 80 ? 'অসাধারণ প্রস্তুতি!' : pct >= 50 ? 'ভালো হয়েছে, আরও প্র্যাকটিস করো!' : 'ভুল প্রশ্নগুলো রিভিশন করে আবার টেস্ট দাও!';

    const negDeduction = Number((wrongCount * NEGATIVE_MARK).toFixed(2));
    document.getElementById('resBreakdown').innerHTML = `
        <div class="rb-box ok"><span>✅ সঠিক</span><strong>${correctCount}</strong></div>
        <div class="rb-box bad"><span>❌ ভুল${quizMode === 'exam' ? ` (-${negDeduction})` : ''}</span><strong>${wrongCount}</strong></div>
        <div class="rb-box skip"><span>⏭️ সময় শেষ / স্কিপ</span><strong>${skippedCount}</strong></div>
        <div class="rb-box net"><span>📊 ফাইনাল স্কোর</span><strong>${net}</strong></div>
    `;

    const resMstBtn = document.getElementById('resMistakeBtn');
    if (mistakes.length > 0) {
        resMstBtn.style.display = 'block';
        resMstBtn.innerText = `❌ ভুল প্রশ্ন রিভিশন (${mistakes.length})`;
    } else {
        resMstBtn.style.display = 'none';
    }
}

function exitQuiz() {
    stopQuestionTimer();
    document.getElementById('quizPlay').style.display = 'none';
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizSetup').style.display = 'block';
    renderMistakesUI();
}

// ================= SMART BULK IMPORT =================
const AI_PROMPT_TEXT = `WBP ও SSC MTS পরীক্ষার জন্য বাংলায় ৩০টি গুরুত্বপূর্ণ MCQ প্রশ্ন (History, Polity, GK ও General Studies থেকে) শুধুমাত্র নিচের JSON ফরম্যাটে দাও। কোনো বাড়তি লেখা দেবে না।
sub হবে শুধু: "history", "polity", "gk", অথবা "gs"।
ans হবে 0 (A), 1 (B), 2 (C), অথবা 3 (D)।

[
  {"sub":"history","q":"প্রশ্নটি এখানে","opts":["অপশন A","অপশন B","অপশন C","অপশন D"],"ans":0}
]`;

function copyAiPrompt() {
    const fallbackCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = AI_PROMPT_TEXT;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showBulkStatus('✅ AI প্রম্পট কপি হয়েছে! এখন যেকোনো AI-তে পেস্ট করে প্রশ্ন নিয়ে আসো।', 'ok');
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(AI_PROMPT_TEXT)
            .then(() => showBulkStatus('✅ AI প্রম্পট কপি হয়েছে! এখন যেকোনো AI-তে পেস্ট করে প্রশ্ন নিয়ে আসো।', 'ok'))
            .catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
}

function showBulkStatus(msg, type) {
    const box = document.getElementById('bulkStatus');
    box.innerText = msg;
    box.className = `bulk-status ${type}`;
    box.style.display = 'block';
}

function clearBulkBox() {
    document.getElementById('bulkInput').value = '';
    document.getElementById('bulkStatus').style.display = 'none';
}

function parseAnswerIndex(rawAns, isPipeFormat) {
    if (typeof rawAns === 'number' && rawAns >= 0 && rawAns <= 3) return rawAns;
    const s = String(rawAns ?? '').trim().toUpperCase();
    const letterMap = { A: 0, B: 1, C: 2, D: 3, 'ক': 0, 'খ': 1, 'গ': 2, 'ঘ': 3 };
    if (s in letterMap) return letterMap[s];

    const num = parseInt(s, 10);
    if (!isNaN(num)) {
        if (isPipeFormat && num >= 1 && num <= 4) return num - 1;
        if (num >= 0 && num <= 3) return num;
    }
    return -1;
}

function parseBulkQuestions(raw) {
    const cleaned = raw.trim();
    if (!cleaned) return [];

    // 1. JSON ফরম্যাট চেষ্টা (এক্সট্রা লেখা বা ```json থাকলেও অটো খুঁজে বের করবে)
    const startIdx = cleaned.indexOf('[');
    const endIdx = cleaned.lastIndexOf(']');
    if (startIdx !== -1 && endIdx > startIdx) {
        const jsonSlice = cleaned.slice(startIdx, endIdx + 1);
        try {
            const parsed = JSON.parse(jsonSlice);
            if (Array.isArray(parsed)) {
                const valid = [];
                parsed.forEach(item => {
                    if (!item || !item.q || !Array.isArray(item.opts) || item.opts.length < 4) return;
                    const ans = parseAnswerIndex(item.ans, false);
                    if (ans < 0 || ans > 3) return;
                    valid.push({
                        sub: normalizeSubject(item.sub),
                        q: String(item.q).trim(),
                        opts: item.opts.slice(0, 4).map(o => String(o).trim()),
                        ans
                    });
                });
                if (valid.length > 0) return valid;
            }
        } catch (e) {
            // নিচে পাইপ ফরম্যাটে চেষ্টা করবে
        }
    }

    // 2. সহজ লাইন ফরম্যাট: sub | প্রশ্ন | অপশন A | অপশন B | অপশন C | অপশন D | A (বা 1-4)
    const lines = cleaned.split(/\r?\n/).map(l => l.trim()).filter(l => l.includes('|'));
    const validLines = [];
    lines.forEach(line => {
        const parts = line.split('|').map(p => p.trim());
        if (parts.length >= 7) {
            const ans = parseAnswerIndex(parts[6], true);
            if (parts[1] && ans >= 0 && ans <= 3) {
                validLines.push({
                    sub: normalizeSubject(parts[0]),
                    q: parts[1],
                    opts: parts.slice(2, 6),
                    ans
                });
            }
        } else if (parts.length === 6) {
            // সাবজেক্ট ছাড়া দিলে ডিফল্ট gk ধরবে: প্রশ্ন | A | B | C | D | উত্তর
            const ans = parseAnswerIndex(parts[5], true);
            if (parts[0] && ans >= 0 && ans <= 3) {
                validLines.push({
                    sub: 'gk',
                    q: parts[0],
                    opts: parts.slice(1, 5),
                    ans
                });
            }
        }
    });

    return validLines;
}

function importBulkQuestions() {
    const raw = document.getElementById('bulkInput').value;
    if (!raw.trim()) {
        showBulkStatus('⚠️ আগে বক্সে প্রশ্ন পেস্ট করো!', 'err');
        return;
    }

    const parsed = parseBulkQuestions(raw);
    if (parsed.length === 0) {
        showBulkStatus('❌ ফরম্যাট বোঝা যায়নি! AI প্রম্পট কপি করে সঠিক JSON বা | ফরম্যাটে পেস্ট করো।', 'err');
        return;
    }

    const existingKeys = new Set(
        [...DEFAULT_QUESTIONS, ...customQuestions].map(item => normalizeText(item.q))
    );

    let added = 0;
    let skipped = 0;

    parsed.forEach(item => {
        const key = normalizeText(item.q);
        if (!key || existingKeys.has(key)) {
            skipped++;
            return;
        }
        existingKeys.add(key);
        customQuestions.unshift(item);
        added++;
    });

    if (added > 0) {
        localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(customQuestions));
        document.getElementById('bulkInput').value = '';
        renderStats();
        renderCustomList();
        playTone(760, 0.18);
        showBulkStatus(
            `✅ ${added}টি নতুন প্রশ্ন সফলভাবে যোগ হয়েছে!${skipped > 0 ? ` (${skipped}টি ডুপ্লিকেট বাদ দেওয়া হয়েছে)` : ''}`,
            'ok'
        );
    } else {
        showBulkStatus(`ℹ️ সবগুলো প্রশ্ন (${skipped}টি) আগে থেকেই অ্যাপে আছে!`, 'err');
    }
}

// ================= CUSTOM QUESTION BANK (SINGLE ADD) =================
document.getElementById('addQForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const qText = document.getElementById('newQ').value.trim();
    const key = normalizeText(qText);
    const exists = [...DEFAULT_QUESTIONS, ...customQuestions].some(item => normalizeText(item.q) === key);
    if (exists) {
        alert('এই প্রশ্নটি আগে থেকেই অ্যাপে আছে!');
        return;
    }

    const newItem = {
        sub: document.getElementById('newSub').value,
        q: qText,
        opts: [
            document.getElementById('opt0').value.trim(),
            document.getElementById('opt1').value.trim(),
            document.getElementById('opt2').value.trim(),
            document.getElementById('opt3').value.trim()
        ],
        ans: parseInt(document.getElementById('newAns').value, 10)
    };

    customQuestions.unshift(newItem);
    localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(customQuestions));
    e.target.reset();
    renderStats();
    renderCustomList();
    alert('✅ প্রশ্ন সফলভাবে যোগ হয়েছে!');
});

function renderCustomList() {
    document.getElementById('customCount').innerText = customQuestions.length;
    const clearBtn = document.getElementById('clearCustomBtn');
    clearBtn.style.display = customQuestions.length > 0 ? 'inline-block' : 'none';

    const wrap = document.getElementById('customQList');
    if (customQuestions.length === 0) {
        wrap.innerHTML = `<p class="card-sub" style="text-align:center;">এখনো কোনো নিজের প্রশ্ন যোগ করোনি।</p>`;
        return;
    }
    wrap.innerHTML = customQuestions.map((item, i) => `
        <div class="cq-item">
            <span><strong>[${escapeHtml(String(item.sub).toUpperCase())}]</strong> ${escapeHtml(item.q)}</span>
            <button class="cq-del" onclick="deleteCustomQ(${i})">✖</button>
        </div>
    `).join('');
}

function deleteCustomQ(idx) {
    customQuestions.splice(idx, 1);
    localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(customQuestions));
    renderStats();
    renderCustomList();
}

function clearAllCustomQ() {
    if (!confirm('তোমার যোগ করা সব প্রশ্ন মুছে ফেলবে? (ডিফল্ট ৬০টি থাকবে)')) return;
    customQuestions = [];
    localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(customQuestions));
    renderStats();
    renderCustomList();
}

// INIT
renderStats();
updateTimerDisplay();

// ================= 5 NEW FOCUS DASHBOARD WIDGETS =================
const EXAM_KEY = 'focusos_exam_v1';
const TODO_KEY = 'focusos_todos_v1';

if (!stats.dailyGoal) stats.dailyGoal = 120;
if (!stats.weekly) stats.weekly = {};
stats.weekly[todayStr()] = stats.todayMins;

// 1. DAILY GOAL & 5. WEEKLY GRAPH
function renderGoalAndGraph() {
    const goal = stats.dailyGoal || 120;
    const mins = stats.todayMins || 0;
    const pct = Math.min(100, Math.round((mins / goal) * 100));

    const goalText = document.getElementById('goalText');
    const goalPct = document.getElementById('goalPct');
    const goalBar = document.getElementById('goalBar');
    if (goalText) goalText.innerText = `${mins} / ${goal} min`;
    if (goalPct) goalPct.innerText = `${pct}%`;
    if (goalBar) goalBar.style.width = `${pct}%`;

    const graphEl = document.getElementById('weeklyGraph');
    if (!graphEl) return;

    const dayNames = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি'];
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const val = key === todayStr() ? mins : (stats.weekly[key] || 0);
        days.push({ label: dayNames[d.getDay()], val, isToday: i === 0 });
    }

    const maxVal = Math.max(goal, ...days.map(x => x.val), 30);
    graphEl.innerHTML = days.map(d => {
        const hPct = Math.round((d.val / maxVal) * 100);
        return `
            <div class="wg-col ${d.isToday ? 'today' : ''}">
                <span class="wg-val">${d.val > 0 ? d.val : ''}</span>
                <div class="wg-bar-wrap">
                    <div class="wg-bar" style="height:${hPct}%"></div>
                </div>
                <span class="wg-day">${d.label}</span>
            </div>
        `;
    }).join('');
}

function editDailyGoal() {
    const input = prompt('প্রতিদিন কত মিনিট পড়ার টার্গেট রাখবে?', stats.dailyGoal || 120);
    const val = parseInt(input, 10);
    if (!isNaN(val) && val >= 10) {
        stats.dailyGoal = val;
        saveStats();
    }
}

// টাইমার শেষ হয়ে saveStats() কল হলেই গ্রাফ ও গোল অটো-আপডেট হবে
const _origSaveStats = saveStats;
saveStats = function() {
    stats.weekly = stats.weekly || {};
    stats.weekly[todayStr()] = stats.todayMins;
    _origSaveStats();
    renderGoalAndGraph();
};

// 2. EXAM COUNTDOWN (ENGLISH UI)
let examData = JSON.parse(localStorage.getItem(EXAM_KEY) || 'null') || {
    name: 'SSC MTS / WBP',
    date: ''
};

function renderExamCountdown() {
    const nameEl = document.getElementById('examNameText');
    const daysEl = document.getElementById('examDaysLeft');
    const subEl = document.getElementById('examDateSub');
    if (!nameEl) return;

    nameEl.innerText = `🏆 ${examData.name}`;
    if (!examData.date) {
        daysEl.innerText = 'Not Set';
        subEl.innerText = 'Tap Edit to set target date';
        return;
    }

    const target = new Date(examData.date + 'T00:00:00');
    const now = new Date(todayStr() + 'T00:00:00');
    const diff = Math.ceil((target - now) / 86400000);

    if (diff > 0) {
        daysEl.innerText = `${diff} Days Left`;
        subEl.innerText = `Target: ${examData.date}`;
    } else if (diff === 0) {
        daysEl.innerText = 'Exam Day! 🔥';
        subEl.innerText = 'Give your best shot!';
    } else {
        daysEl.innerText = 'Completed';
        subEl.innerText = 'Tap Edit to set next exam';
    }
}

function editExamCountdown() {
    const name = prompt('Target Exam Name (e.g. SSC MTS / WBP):', examData.name);
    if (name === null) return;
    const date = prompt('Exam Date (YYYY-MM-DD, e.g. 2027-03-15):', examData.date);
    if (date === null) return;
    if (date.trim() && !/^\d{4}-\d{2}-\d{2}$/.test(date.trim())) {
        alert('Please use YYYY-MM-DD format (e.g. 2027-03-15).');
        return;
    }
    examData = { name: name.trim() || 'Target Exam', date: date.trim() };
    localStorage.setItem(EXAM_KEY, JSON.stringify(examData));
    renderExamCountdown();
}

// 3. REALISTIC RAIN + THUNDER AMBIENT ENGINE
let noiseSource = null;
let noiseGain = null;
let thunderTimer = null;

function stopAmbientSound() {
    if (thunderTimer) {
        clearTimeout(thunderTimer);
        thunderTimer = null;
    }
    if (noiseSource) {
        try { noiseSource.stop(); } catch (e) {}
        noiseSource.disconnect();
        noiseSource = null;
    }
    if (noiseGain) {
        noiseGain.disconnect();
        noiseGain = null;
    }
}

function triggerThunder() {
    if (!audioCtx || !noiseSource) return;
    const now = audioCtx.currentTime;
    const dur = 3.2;
    const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * dur), audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.04 * white) / 1.04;
        lastOut = data[i];
        data[i] *= 4.5;
    }

    const src = audioCtx.createBufferSource();
    src.buffer = buf;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(140, now);
    filter.frequency.exponentialRampToValueAtTime(55, now + dur);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.42, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    src.start(now);

    const nextDelay = 7000 + Math.random() * 8000;
    thunderTimer = setTimeout(triggerThunder, nextDelay);
}

function setAmbientSound(mode, btn) {
    document.querySelectorAll('.snd-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    stopAmbientSound();

    const statusEl = document.getElementById('soundStatusText');
    if (mode === 'off') {
        if (statusEl) statusEl.innerText = 'OFF';
        return;
    }

    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const bufferSize = audioCtx.sampleRate * 3;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            if (mode === 'rain') {
                b0 = 0.997 * b0 + white * 0.029;
                b1 = 0.985 * b1 + white * 0.032;
                b2 = 0.950 * b2 + white * 0.048;
                data[i] = (b0 + b1 + b2 + white * 0.12) * 0.5;
            } else {
                data[i] = white;
            }
        }

        const src = audioCtx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        if (mode === 'rain') {
            filter.type = 'lowpass';
            filter.frequency.value = 1100;
            gain.gain.value = 0.22;
            if (statusEl) statusEl.innerText = '⛈️ STORM ON';
            thunderTimer = setTimeout(triggerThunder, 2500);
        } else if (mode === 'deep') {
            filter.type = 'lowpass';
            filter.frequency.value = 240;
            gain.gain.value = 0.24;
            if (statusEl) statusEl.innerText = '🌊 DEEP ON';
        } else {
            filter.type = 'bandpass';
            filter.frequency.value = 1000;
            gain.gain.value = 0.07;
            if (statusEl) statusEl.innerText = '📻 WHITE ON';
        }

        src.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        src.start();

        noiseSource = src;
        noiseGain = gain;
    } catch (e) {}
}

// 4. STUDY CHECKLIST (ENGLISH UI)
let todos = JSON.parse(localStorage.getItem(TODO_KEY) || '[]');

function saveTodos() {
    localStorage.setItem(TODO_KEY, JSON.stringify(todos));
    renderTodos();
}

function renderTodos() {
    const listEl = document.getElementById('todoList');
    const cntEl = document.getElementById('todoCountText');
    if (!listEl) return;

    const doneCount = todos.filter(t => t.done).length;
    if (cntEl) cntEl.innerText = `${doneCount}/${todos.length}`;

    if (todos.length === 0) {
        listEl.innerHTML = `<li class="card-sub" style="text-align:center;margin:4px 0;">No tasks yet. Add your first target above.</li>`;
        return;
    }

    listEl.innerHTML = todos.map((t, i) => `
        <li class="todo-item ${t.done ? 'done' : ''}">
            <div class="todo-left" onclick="toggleTodo(${i})">
                <span class="todo-check">${t.done ? '✓' : ''}</span>
                <span class="todo-txt">${escapeHtml(t.text)}</span>
            </div>
            <button class="cq-del" onclick="deleteTodo(${i})">✖</button>
        </li>
    `).join('');
}

const todoForm = document.getElementById('todoForm');
if (todoForm) {
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('todoInput');
        const txt = inp.value.trim();
        if (!txt) return;
        todos.unshift({ text: txt, done: false });
        inp.value = '';
        saveTodos();
    });
}

function toggleTodo(i) {
    todos[i].done = !todos[i].done;
    saveTodos();
}

function deleteTodo(i) {
    todos.splice(i, 1);
    saveTodos();
}

// TIMER PULSE ANIMATION HOOK
const _origToggleTimer = toggleTimer;
toggleTimer = function() {
    _origToggleTimer();
    const circle = document.getElementById('timerCircle');
    if (circle) circle.classList.toggle('running', isRunning);
};

const _origResetTimer = resetTimer;
resetTimer = function() {
    _origResetTimer();
    const circle = document.getElementById('timerCircle');
    if (circle) circle.classList.remove('running');
};

// WIDGETS INIT
renderGoalAndGraph();
renderExamCountdown();
renderTodos();

// ================= STOPWATCH MODE & SUBJECT ACCURACY =================
let isStopwatch = false;
let swSeconds = 0;

function formatStopwatch(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
}

const _origSetTimerPreset = setTimerPreset;
setTimerPreset = function(mins, label, btn) {
    const resetBtn = document.querySelector('.timer-controls .sec-btn');
    if (mins === 0) {
        if (isRunning) toggleTimer();
        isStopwatch = true;
        swSeconds = 0;
        currentMode = 'STOPWATCH';
        document.getElementById('timerModeLabel').innerText = 'STOPWATCH';
        document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        document.getElementById('timerDisplay').innerText = '00:00';
        document.getElementById('timerToggleBtn').innerText = '▶ START';
        if (resetBtn) resetBtn.innerText = '💾 SAVE';
    } else {
        isStopwatch = false;
        if (resetBtn) resetBtn.innerText = '↺ RESET';
        _origSetTimerPreset(mins, label, btn);
    }
};

const _origToggleTimerSW = toggleTimer;
toggleTimer = function() {
    if (!isStopwatch) {
        _origToggleTimerSW();
        return;
    }
    const btn = document.getElementById('timerToggleBtn');
    const circle = document.getElementById('timerCircle');
    if (!isRunning) {
        isRunning = true;
        btn.innerText = '⏸ PAUSE';
        if (circle) circle.classList.add('running');
        playTone(580, 0.12);
        timerId = setInterval(() => {
            swSeconds++;
            document.getElementById('timerDisplay').innerText = formatStopwatch(swSeconds);
        }, 1000);
    } else {
        isRunning = false;
        clearInterval(timerId);
        btn.innerText = '▶ RESUME';
        if (circle) circle.classList.remove('running');
    }
};

const _origResetTimerSW = resetTimer;
resetTimer = function() {
    if (!isStopwatch) {
        _origResetTimerSW();
        return;
    }
    clearInterval(timerId);
    isRunning = false;
    const circle = document.getElementById('timerCircle');
    if (circle) circle.classList.remove('running');
    document.getElementById('timerToggleBtn').innerText = '▶ START';

    const mins = Math.floor(swSeconds / 60);
    if (mins >= 1) {
        stats.todayMins += mins;
        saveStats();
        playTone(880, 0.25);
        alert(`✅ Saved ${mins} min to Today's Study!`);
    } else if (swSeconds > 0) {
        alert('ℹ️ Study at least 1 minute to save.');
    }
    swSeconds = 0;
    document.getElementById('timerDisplay').innerText = '00:00';
};

// SUBJECT ACCURACY TRACKER
if (!stats.subStats) {
    stats.subStats = {
        history: { c: 0, t: 0 },
        polity: { c: 0, t: 0 },
        gk: { c: 0, t: 0 },
        gs: { c: 0, t: 0 }
    };
}

function recordSubjectStat(sub, isCorrect) {
    const key = ['history', 'polity', 'gk', 'gs'].includes(sub) ? sub : 'gk';
    if (!stats.subStats[key]) stats.subStats[key] = { c: 0, t: 0 };
    stats.subStats[key].t += 1;
    if (isCorrect) stats.subStats[key].c += 1;
    saveStats();
    renderSubjectAccuracy();
}

function renderSubjectAccuracy() {
    const wrap = document.getElementById('subjectAccuracyList');
    if (!wrap) return;

    const labels = {
        history: '🏛️ History',
        polity: '⚖️ Polity',
        gk: '🌍 GK',
        gs: '🔬 General Studies'
    };

    const items = Object.keys(labels).map(k => {
        const s = stats.subStats[k] || { c: 0, t: 0 };
        const pct = s.t > 0 ? Math.round((s.c / s.t) * 100) : null;
        return { key: k, label: labels[k], c: s.c, t: s.t, pct };
    });

    // সবচেয়ে দুর্বল (কম পার্সেন্টেজ) সাবজেক্ট ওপরে দেখাবে
    items.sort((a, b) => (a.pct ?? 999) - (b.pct ?? 999));

    wrap.innerHTML = items.map(it => {
        const pctText = it.pct === null ? 'No data' : `${it.pct}% (${it.c}/${it.t})`;
        const cls = it.pct === null ? 'mid' : (it.pct >= 75 ? 'high' : it.pct >= 50 ? 'mid' : 'low');
        return `
            <div class="acc-item">
                <div class="acc-top">
                    <span>${it.label}</span>
                    <strong>${pctText}</strong>
                </div>
                <div class="acc-bar-bg">
                    <div class="acc-bar-fill ${cls}" style="width:${it.pct ?? 0}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

const _origCheckAnswerAcc = checkAnswer;
checkAnswer = function(chosen, btn) {
    if (answered) return;
    const item = quizPool[qIdx];
    _origCheckAnswerAcc(chosen, btn);
    if (item) recordSubjectStat(item.sub, chosen === item.ans);
};

const _origHandleTimeoutAcc = handleTimeout;
handleTimeout = function() {
    if (answered) return;
    const item = quizPool[qIdx];
    _origHandleTimeoutAcc();
    if (item) recordSubjectStat(item.sub, false);
};

renderSubjectAccuracy();

// বাংলা সংখ্যা (০-৯) অটোমেটিক পরিষ্কার ইংরেজি সংখ্যায় (0-9) দেখানোর ফিক্স
function fixBengaliDigits(str) {
    const map = { '০':'0', '১':'1', '২':'2', '৩':'3', '৪':'4', '৫':'5', '৬':'6', '৭':'7', '৮':'8', '৯':'9' };
    return String(str).replace(/[০-৯]/g, d => map[d]);
}

const _origLoadQDigitFix = loadQuestion;
loadQuestion = function() {
    _origLoadQDigitFix();
    const qEl = document.getElementById('qText');
    if (qEl) qEl.innerText = fixBengaliDigits(qEl.innerText);
    document.querySelectorAll('.opt-btn').forEach(btn => {
        btn.innerText = fixBengaliDigits(btn.innerText);
    });
};
