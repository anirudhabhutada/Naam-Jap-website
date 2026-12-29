const toggle = document.querySelector('#toggle');
const nav = document.querySelector('#nav');
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  menu(open);
  if (open) nav.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== toggle) menu(false);
});

for (const button of document.querySelectorAll('[data-copy]')) {
  const label = button.querySelector('span');
  const original = label.textContent;
  let timeout;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      label.textContent = 'Copied!';
      clearTimeout(timeout);
      timeout = setTimeout(() => { label.textContent = original; }, 2400);
    } catch {
      window.prompt('Copy this text', button.dataset.copy);
    }
  });
}


const apkPolicy = document.querySelector('#direct-apk');
function revealPolicy() {
  if (!apkPolicy || !location.hash) return;
  const target = document.getElementById(location.hash.slice(1));
  if (apkPolicy.contains(target)) {
    apkPolicy.open = true;
    target.scrollIntoView();
  }
}
if (apkPolicy) {
  document.querySelector('a[href="#direct-apk"]').addEventListener('click', () => {
    apkPolicy.open = true;
  });
}
revealPolicy();
window.addEventListener('hashchange', revealPolicy);

const language = document.querySelector('#langSelect');
if (language) {
  const translations = {
    mr: {
      eyebrow: "दैनिक नामजप",
      tagline: "तुमचे नाव. तुमची मोजणी. तुमची माळ.",
      subtext: "दररोजच्या नामजपासाठी शांत आणि सोपे डिजिटल रुद्राक्ष माळ अ‍ॅप. कोणतेही खाते न उघडता तुमचा मंत्र आणि जप संख्या निवडा.",
      preview: "ॲप पहा",
    },
    hi: {
      eyebrow: "दैनिक नाम जप",
      tagline: "आपका नाम। आपकी गिनती। आपकी माला।",
      subtext: "आपके दैनिक नाम जप के लिए एक शांत और सरल डिजिटल रुद्राक्ष माला। बिना लॉगिन के अपना नाम और लक्ष्य चुनें और साधना आरंभ करें।",
      preview: "ऐप देखें",
    },
    sa: {
      eyebrow: "दैनिक नाम जपम्",
      tagline: "तव नाम। तव संख्या। तव माला।",
      subtext: "तव नित्यनामजपाय सरला शान्ता च डिजि़टल् रुद्राक्षमाला। प्रवेशं विना स्वकीयं नाम लक्ष्यं च चित्वा जपं प्रारभन्तु।",
      preview: "अनुप्रयोगं पश्यतु",
    },
    gu: {
      eyebrow: "દૈનિક નામ જપ",
      tagline: "તમારું નામ. તમારી ગણતરી. તમારી માળા.",
      subtext: "તમારા દૈનિક નામ જપ માટે એક શાંત અને સરળ ડિજિટલ રુદ્રાક્ષ માળા. કોઈપણ લૉગિન વિના તમારું નામ અને લક્ષ્ય પસંદ કરીને જપ શરૂ કરો.",
      preview: "ઍપ જુઓ",
    },
    ta: {
      eyebrow: "தினசரி நாம ஜபம்",
      tagline: "உங்கள் நாமம். உங்கள் எண்ணிக்கை. உங்கள் மாலை.",
      subtext: "உங்கள் தினசரி நாம ஜபத்திற்கான அமைதியான டிஜிட்டல் ருத்ராட்ச மாலை. கணக்கு தொடங்காமல் உங்கள் நாமத்தையும் இலக்கையும் தேர்ந்தெடுத்து ஜபத்தைத் தொடங்குங்கள்.",
      preview: "செயலி முன்னோட்டம்",
    },
    te: {
      eyebrow: "రోజువారీ నామ జపం",
      tagline: "మీ నామం. మీ లెక్కింపు. మీ మాల.",
      subtext: "మీ రోజువారీ నామ జపం కోసం ప్రశాంతమైన డిజిటల్ రుద్రాక్ష మాల. ఖాతా అవసరం లేకుండా మీ నామం మరియు లక్ష్యాన్ని ఎంచుకుని జపం ప్రారంభించండి.",
      preview: "యాప్ ప్రివ్యూ",
    },
    bn: {
      eyebrow: "দৈনিক নাম জপ",
      tagline: "আপনার নাম। আপনার গণনা। আপনার মালা।",
      subtext: "আপনার দৈনন্দিন নাম জপের জন্য একটি শান্ত ডিজিটাল রুদ্রাক্ষ মালা। কোনো অ্যাকাউন্ট ছাড়াই আপনার নাম ও লক্ষ্য নির্বাচন করে জপ শুরু করুন।",
      preview: "অ্যাপ দেখুন",
    },
    pa: {
      eyebrow: "ਰੋਜ਼ਾਨਾ ਨਾਮ ਜਪ",
      tagline: "ਤੁਹਾਡਾ ਨਾਮ। ਤੁਹਾਡੀ ਗਿਣਤੀ। ਤੁਹਾਡੀ ਮਾਲਾ।",
      subtext: "ਤੁਹਾਡੇ ਰੋਜ਼ਾਨਾ ਨਾਮ ਜਪ ਲਈ ਇੱਕ ਸ਼ਾਂਤ ਅਤੇ ਸਰਲ ਡਿਜੀਟਲ ਰੁਦਰਾਖ ਮਾਲਾ। ਬਿਨਾਂ ਲੌਗਇਨ ਆਪਣਾ ਨਾਮ ਅਤੇ ਟੀਚਾ ਚੁਣੋ, ਅਤੇ ਜਪ ਸ਼ੁਰੂ ਕਰੋ।",
      preview: "ਐਪ ਦੇਖੋ",
    }
  };
  const sections = ['features', 'how-it-works'].map(id => document.getElementById(id));
  const jumpLinks = [...nav.querySelectorAll('a')].slice(0, 3);
  function highlightSection() {
    const index = sections[1].getBoundingClientRect().bottom < 120 ? -1
      : sections.filter(section => section.getBoundingClientRect().top <= 120).length;
    if (jumpLinks[index]?.hasAttribute('aria-current')) return;
    jumpLinks.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', index ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', highlightSection, { passive: true });
  highlightSection();

  const fields = [...document.querySelectorAll('[data-i18n]')];
  translations.en = Object.fromEntries(fields.map(field => [field.dataset.i18n, field.textContent]));
  function translate() {
    const lang = language.value;
    document.querySelector('#langLabel').textContent = language.selectedOptions[0].text;
    document.querySelector('.intro').lang = lang;
    fields.forEach(field => {
      field.textContent = translations[lang][field.dataset.i18n];
      field.lang = lang;
    });
  }
  try {
    const saved = localStorage.getItem('naamjap_lang');
    if (Object.hasOwn(translations, saved)) language.value = saved;
  } catch { /* The selector works without storage. */ }
  translate();
  language.addEventListener('change', () => {
    translate();
    try { localStorage.setItem('naamjap_lang', language.value); } catch {}
  });
}

const preview = document.querySelector('#preview');
if (preview) {
  const slides = [...preview.querySelectorAll('figure')];
  let current = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    preview.querySelector('#position').textContent = (current + 1) + ' / ' + slides.length;
  }
  document.querySelectorAll('[data-preview]').forEach(button => {
    button.addEventListener('click', () => {
      show(slides.findIndex(slide => slide.dataset.id === (button.dataset.preview || "0")));
      preview.showModal();
    });
  });
  preview.querySelector('.next').addEventListener('click', () => show(current + 1));
  preview.querySelector('.prev').addEventListener('click', () => show(current - 1));
  preview.querySelector('.close').addEventListener('click', () => preview.close());
  preview.addEventListener('click', event => {
    if (event.target === preview) preview.close();
  });
  preview.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
  let start;
  preview.addEventListener('touchstart', event => { start = event.touches[0].clientX; });
  preview.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].clientX - start;
    if (Math.abs(delta) > 60) show(current + Math.sign(-delta));
  });

  const strip = document.querySelector('.filmstrip');
  const previous = document.querySelector('.gallery .prev');
  const next = document.querySelector('.gallery .next');
  function measure() {
    const pitch = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    const first = Math.round(strip.scrollLeft / pitch);
    const visible = Math.max(1, Math.round(strip.clientWidth / pitch));
    previous.disabled = first === 0;
    next.disabled = first + visible >= slides.length;
    const range = visible > 1 ? (first + 1) + '–' + Math.min(first + visible, slides.length) : first + 1;
    document.querySelector('.gallery-position').textContent = range + ' / ' + slides.length;
    return pitch * visible;
  }
  previous.addEventListener('click', () => strip.scrollBy({ left: -measure() }));
  next.addEventListener('click', () => strip.scrollBy({ left: measure() }));
  strip.addEventListener('scroll', measure, { passive:true });
  new ResizeObserver(measure).observe(strip);
  measure();

  const steps = document.querySelectorAll('[data-screen]');
  const screen = document.querySelector('#stepScreen img');
  steps.forEach(step => step.addEventListener('click', () => {
    steps.forEach(item => item.setAttribute('aria-pressed', String(step === item)));
    screen.src = '/assets/lotus/' + step.dataset.screen + '.webp';
    screen.alt = step.querySelector('strong').textContent;
  }));
}
