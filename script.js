const translations = {
  zh: {
    pageTitle: 'PromptGrab — 把好提示词，从网页里捞出来',
    pageDescription: 'PromptGrab 是一个本地优先的 Chrome 扩展，自动发现、识别并收藏网页中的高质量 AI 提示词。',
    brandAria: 'PromptGrab 首页', navAria: '主导航', navProduct: '产品', navFeatures: '能力', navPrivacy: '本地优先', navInstall: '安装',
    headerCta: '开始捕捉', heroTitle: '把好提示词，<br><span>从网页里捞出来。</span>',
    heroLead: 'PromptGrab 会在你浏览网页时识别真正可复用的 AI 提示词，精准高亮、保留来源与图片，并沉淀成属于你的灵感素材库。',
    heroInstall: '前往 Chrome 网上应用店', heroHow: '看它如何工作', heroProofAria: '产品优势', proofUploads: '云端上传', proofTypes: '提示词类型',
    proofPrecision: 'X 识别精确率', demoAria: 'PromptGrab 产品演示', demoPromptType: '图片提示词 · GPT Image 2',
    demoIntro: '从观众视角记录一场户外日式剧场表演。', demoPrompt: '从观众席记录一场户外日式剧场表演。舞台上，两位年轻演员相隔数米站立，面向彼此，仿佛即将展开一场对决。',
    videoFrameAlt: '户外日式剧场表演的视频抽帧', portraitAlt: '窗边柔和自然光人像', fantasyAlt: '竖版奇幻战斗场景', copy: '复制', save: '保存',
    saved: '已保存', toastTitle: '已保存到素材库', toastText: '保留来源、类型和预览图', typesAria: '支持的提示词类型',
    ideaTitle: '灵感不该消失在<br><em>下一次滚动</em>里。', ideaTextOne: '你每天都在遇见值得保存的提示词。它们藏在推文、评论、教程、案例和图片旁边。',
    ideaTextTwo: 'PromptGrab 把“看见一个好提示词”变成一个完整工作流：判断它、标记它、收藏它，然后在需要时重新找到它。', exploreFeatures: '探索产品能力',
    detectTitle: '只标记真正可复用的内容', detectText: '浏览网页时自动发现值得保存的提示词，让普通内容保持安静。',
    scanPrompt: '一幅具有东方诗意气质的中国山水写实画面，竖版 9:16 构图，冷青灰色调...', scanning: '正在识别图片提示词',
    captureTitle: '一键带走正文、来源与素材', captureText: '悬停高亮内容即可复制或保存，原始网页、提示词类型和附近图片会一起进入素材库。',
    reuseTitle: '让收藏真正变成生产资料', reuseText: '按类型、模型、来源快速筛选；查看原比例预览图；复制提示词或回到原帖，继续你的下一次创作。',
    videoPrompt: '视频提示词', imagePrompt: '图片提示词', featuresTitle: '少一点收藏焦虑，<br>多一点可用灵感。',
    precisionTitle: '从发现灵感，<br>到随时复用', precisionText: 'PromptGrab 帮你把浏览时遇见的好提示词，变成随时可以再次使用的创作素材。',
    precisionDiscoverTitle: '发现提示词', precisionDiscoverText: '浏览网页时发现值得保存的创作灵感', precisionDiscoverState: '发现',
    precisionCaptureTitle: '完整收藏', precisionCaptureText: '提示词、来源和附近素材一起保留', precisionCaptureState: '收藏',
    precisionReuseTitle: '随时复用', precisionReuseText: '从素材库继续下一次创作', precisionReuseState: '复用',
    localTitle: '你的素材，<br>留在你的浏览器里。', localText: '使用 Chrome 本地存储，可选择同步到自己的本地目录。',
    modelsTitle: '自动识别类型<br>与具体模型', libraryTitle: '一座会记得来源的灵感库', libraryText: '搜索提示词、模型和来源；按原始比例浏览图片；随时回到最初发现它的地方。',
    assetList: '素材列表', metricsTitle: '准确率不是一句<br>营销文案。', metricsText: '专注减少误高亮与漏识别，让真正可复用的提示词更容易被发现，让普通内容保持安静。',
    metricPrecision: '识别精确率', metricRecall: '提示词覆盖率', metricRealWorld: '真实场景召回率', metricFalsePositive: '误识别率',
    privacyTitle: '灵感属于你。<br>数据也一样。', privacyText: 'PromptGrab 的识别、分类与收藏默认都在本地完成。没有账号墙，没有为了“智能”而上传你的浏览内容。',
    privacyRule: '浏览器内本地识别', privacyLibrary: 'Chrome 本地素材库', privacySync: '可选本地文件夹同步', privacyExport: '随时导出 JSON',
    installTitle: '下一条好提示词，<br>别再让它溜走。', installText: 'PromptGrab 已在 Chrome 网上应用店上线，只需三步即可开始捕捉提示词。',
    installStepOneTitle: '前往网上应用店', installStepOneText: '点击官网按钮进入 PromptGrab 的 Chrome 网上应用店页面。', installStepTwoTitle: '添加至 Chrome',
    installStepTwoText: '在网上应用店页面点击“添加至 Chrome”，完成扩展安装。', installStepThreeTitle: '开始捕捉',
    installStepThreeText: '打开网页，让值得留下的提示词自己浮现出来。', installCtaTitle: '已在 Chrome 网上应用店上线。', installStorePending: '前往 Chrome 网上应用店',
    footerPrivacy: '隐私政策', footerDocs: '文档', switchLanguage: 'Switch to English'
  },
  en: {
    pageTitle: 'PromptGrab — Capture great prompts from the web',
    pageDescription: 'PromptGrab is a local-first Chrome extension that finds, identifies, and saves high-quality AI prompts from the web.',
    brandAria: 'PromptGrab home', navAria: 'Primary navigation', navProduct: 'Product', navFeatures: 'Features', navPrivacy: 'Local-first', navInstall: 'Install',
    headerCta: 'Start capturing', heroTitle: 'Great prompts,<br><span>captured from the web.</span>',
    heroLead: 'PromptGrab spots genuinely reusable AI prompts as you browse, highlights them precisely, preserves their source and images, and builds your personal inspiration library.',
    heroInstall: 'Visit Chrome Web Store', heroHow: 'See how it works', heroProofAria: 'Product advantages', proofUploads: 'cloud uploads', proofTypes: 'prompt types',
    proofPrecision: 'X detection precision', demoAria: 'PromptGrab product demo', demoPromptType: 'Image prompt · GPT Image 2',
    demoIntro: 'An outdoor Japanese theater performance recorded from the audience.', demoPrompt: 'Create a recording from the audience at an outdoor Japanese theater performance. On stage, two young actors stand several meters apart, facing each other as if they are about to fight.',
    videoFrameAlt: 'Video frame from an outdoor Japanese theater performance', portraitAlt: 'Soft natural-light portrait by a window', fantasyAlt: 'Vertical fantasy battle scene', copy: 'Copy', save: 'Save',
    saved: 'Saved', toastTitle: 'Saved to your library', toastText: 'Source, type, and preview preserved', typesAria: 'Supported prompt types',
    ideaTitle: 'Inspiration should not vanish<br>with your <em>next scroll.</em>', ideaTextOne: 'Every day, you encounter prompts worth keeping. They are tucked inside posts, replies, tutorials, case studies, and images.',
    ideaTextTwo: 'PromptGrab turns “that is a great prompt” into a complete workflow: identify it, mark it, save it, and find it again when you need it.', exploreFeatures: 'Explore product features',
    detectTitle: 'Mark only genuinely reusable content', detectText: 'Discover prompts worth keeping as you browse, while ordinary content stays quiet.',
    scanPrompt: 'A realistic Chinese landscape with an Eastern poetic mood, vertical 9:16 composition, cool cyan-gray palette...', scanning: 'Identifying image prompt',
    captureTitle: 'Capture the prompt, source, and media', captureText: 'Hover over highlighted content to copy or save it. The original page, prompt type, and nearby images enter your library together.',
    reuseTitle: 'Turn saved prompts into working material', reuseText: 'Filter by type, model, or source; view images in their original ratio; copy the prompt or return to the original post for your next creation.',
    videoPrompt: 'Video prompt', imagePrompt: 'Image prompt', featuresTitle: 'Less collecting anxiety.<br>More usable inspiration.',
    precisionTitle: 'From discovering ideas<br>to reusing them', precisionText: 'PromptGrab turns great prompts you encounter while browsing into creative materials you can use again.',
    precisionDiscoverTitle: 'Discover prompts', precisionDiscoverText: 'Find creative ideas worth keeping as you browse', precisionDiscoverState: 'Find',
    precisionCaptureTitle: 'Save the whole idea', precisionCaptureText: 'Keep the prompt, source, and nearby media together', precisionCaptureState: 'Save',
    precisionReuseTitle: 'Reuse anytime', precisionReuseText: 'Continue your next creation from the library', precisionReuseState: 'Reuse',
    localTitle: 'Your material stays<br>inside your browser.', localText: 'Uses Chrome local storage, with optional sync to a folder you control.',
    modelsTitle: 'Identifies prompt types<br>and specific models', libraryTitle: 'An inspiration library that remembers the source', libraryText: 'Search prompts, models, and sources; browse images at their original ratio; return to where you first found them.',
    assetList: 'Material library', metricsTitle: 'Accuracy is more than<br>marketing copy.', metricsText: 'Focused on reducing false highlights and missed prompts, so reusable prompts stand out while ordinary content stays quiet.',
    metricPrecision: 'Detection precision', metricRecall: 'Prompt coverage', metricRealWorld: 'Real-world recall', metricFalsePositive: 'False positive rate',
    privacyTitle: 'Your inspiration.<br>Your data, too.', privacyText: 'PromptGrab identifies, classifies, and saves locally by default. No account wall, and no uploading your browsing content in the name of intelligence.',
    privacyRule: 'In-browser local recognition', privacyLibrary: 'Local Chrome library', privacySync: 'Optional local folder sync', privacyExport: 'Export JSON anytime',
    installTitle: 'Do not let the next<br>great prompt slip away.', installText: 'PromptGrab is now available in the Chrome Web Store. Getting started takes only three steps.',
    installStepOneTitle: 'Visit the Web Store', installStepOneText: 'Use the website button to open the PromptGrab page in the Chrome Web Store.', installStepTwoTitle: 'Add to Chrome',
    installStepTwoText: 'Click “Add to Chrome” on the store page to install the extension.', installStepThreeTitle: 'Start capturing',
    installStepThreeText: 'Open the web and let worthwhile prompts reveal themselves.', installCtaTitle: 'Now available in the Chrome Web Store.', installStorePending: 'Open Chrome Web Store',
    footerPrivacy: 'Privacy Policy', footerDocs: 'Docs', switchLanguage: '切换到中文'
  }
};

let currentLanguage = (() => {
  try {
    return localStorage.getItem('promptgrab.language') || (navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en');
  } catch {
    return 'zh';
  }
})();

const translate = (key) => translations[currentLanguage][key] || translations.zh[key] || key;

function applyLanguage(language, persist = true) {
  currentLanguage = language === 'en' ? 'en' : 'zh';
  const dictionary = translations[currentLanguage];

  document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : 'en';
  document.documentElement.dataset.language = currentLanguage;
  document.title = dictionary.pageTitle;
  document.querySelector('meta[name="description"]').content = dictionary.pageDescription;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    element.innerHTML = translate(element.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', translate(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.setAttribute('alt', translate(element.dataset.i18nAlt));
  });

  const languageToggle = document.querySelector('.language-toggle');
  if (languageToggle) {
    languageToggle.setAttribute('aria-label', dictionary.switchLanguage);
    languageToggle.setAttribute('aria-pressed', String(currentLanguage === 'en'));
    languageToggle.querySelectorAll('[data-lang-option]').forEach((option) => {
      option.classList.toggle('is-active', option.dataset.langOption === currentLanguage);
    });
  }

  if (persist) {
    try {
      localStorage.setItem('promptgrab.language', currentLanguage);
    } catch {
      // The page remains usable when storage is unavailable.
    }
  }
}

applyLanguage(currentLanguage, false);

document.querySelector('.language-toggle')?.addEventListener('click', () => {
  applyLanguage(currentLanguage === 'zh' ? 'en' : 'zh');
});

const revealElements = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px' });

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(element);
  });
}

const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
  window.addEventListener('pointermove', (event) => {
    cursorGlow.style.opacity = '1';
    cursorGlow.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  }, { passive: true });
}

document.querySelectorAll('.magnetic').forEach((element) => {
  if (reducedMotion) return;

  element.addEventListener('pointermove', (event) => {
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
    element.style.transform = `translate(${x}px, ${y}px)`;
  });

  element.addEventListener('pointerleave', () => {
    element.style.transform = '';
  });
});

const saveButton = document.querySelector('.save-demo');
const floatingToast = document.querySelector('.floating-toast');
if (saveButton && floatingToast) {
  saveButton.addEventListener('click', () => {
    floatingToast.animate([
      { transform: 'translateY(0) scale(1)' },
      { transform: 'translateY(-10px) scale(1.04)' },
      { transform: 'translateY(0) scale(1)' }
    ], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
    saveButton.textContent = translate('saved');
    window.setTimeout(() => {
      saveButton.textContent = translate('save');
    }, 1600);
  });
}

const browserWindow = document.querySelector('.browser-window');
if (browserWindow && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
  const stage = browserWindow.closest('.hero-stage');
  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    browserWindow.style.transform = `rotateY(${x * 7 - 4}deg) rotateX(${y * -5 + 1}deg) rotateZ(${x * 0.8}deg)`;
  });

  stage.addEventListener('pointerleave', () => {
    browserWindow.style.transform = '';
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
