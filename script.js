const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const menuLabel = menuButton?.querySelector('.sr-only');
let menuScrollPosition = 0;

function setMenuLabel(isOpen) {
  if (!menuLabel) return;
  const isBulgarian = document.documentElement.lang === 'bg';
  menuLabel.textContent = isOpen
    ? (isBulgarian ? 'Затвори менюто' : 'Close menu')
    : (isBulgarian ? 'Отвори менюто' : 'Open menu');
  menuButton.setAttribute('aria-label', menuLabel.textContent);
}

function unlockPage() {
  const storedPosition = Number(document.body.dataset.menuScroll || menuScrollPosition || 0);
  document.body.classList.remove('menu-open');
  document.body.style.removeProperty('top');
  delete document.body.dataset.menuScroll;
  window.scrollTo(0, storedPosition);
}

function closeMenu({ restoreFocus = false } = {}) {
  const wasOpen = menuButton?.getAttribute('aria-expanded') === 'true';
  menuButton?.setAttribute('aria-expanded', 'false');
  navigation?.setAttribute('aria-hidden', String(window.innerWidth <= 1100));
  navigation?.classList.remove('is-open');
  setMenuLabel(false);
  if (wasOpen) unlockPage();
  if (restoreFocus && wasOpen) menuButton?.focus({ preventScroll: true });
}

function openMenu() {
  if (!menuButton || !navigation) return;
  menuScrollPosition = window.scrollY;
  document.body.dataset.menuScroll = String(menuScrollPosition);
  document.body.style.top = `-${menuScrollPosition}px`;
  document.body.classList.add('menu-open');
  menuButton.setAttribute('aria-expanded', 'true');
  navigation.setAttribute('aria-hidden', 'false');
  navigation.classList.add('is-open');
  setMenuLabel(true);

  const currentLink = navigation.querySelector('[aria-current="page"]');
  const firstLink = navigation.querySelector('a');
  window.requestAnimationFrame(() => (currentLink || firstLink)?.focus({ preventScroll: true }));
}

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  if (open) closeMenu({ restoreFocus: true });
  else openMenu();
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu({ restoreFocus: true });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1100) closeMenu();
  else if (menuButton?.getAttribute('aria-expanded') !== 'true') navigation?.setAttribute('aria-hidden', 'true');
});

window.addEventListener('pagehide', () => closeMenu());

navigation?.setAttribute('aria-hidden', window.innerWidth <= 1100 ? 'true' : 'false');
setMenuLabel(false);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const brandSlider = document.querySelector('.brand-marquee');
const brandPrevious = document.querySelector('.brand-arrow-prev');
const brandNext = document.querySelector('.brand-arrow-next');

function moveBrandSlider(direction) {
  if (!brandSlider) return;
  brandSlider.scrollBy({
    left: direction * brandSlider.clientWidth * 0.72,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

brandPrevious?.addEventListener('click', () => moveBrandSlider(-1));
brandNext?.addEventListener('click', () => moveBrandSlider(1));

const coachingPathButtons = [...document.querySelectorAll('[data-coaching-path]')];
const coachingPathResult = document.querySelector('[data-path-result]');
const coachingPathTitle = document.querySelector('[data-path-title]');
const coachingPathCopy = document.querySelector('[data-path-copy]');
const coachingPathLink = document.querySelector('[data-path-link]');
const coachingPathReset = document.querySelector('[data-path-reset]');

const coachingPaths = {
  en: {
    work: ['Work that still feels like yours', 'Make room to hear what you want from work now, then explore whether the next step is to stay, reshape it or leave.', 'coaching.html'],
    transition: ['Your next chapter', 'Understand what you want to keep, what no longer fits and what a more meaningful next chapter could look like.', 'coaching.html'],
    identity: ['Identity and self-trust', 'Find the thread between your roles, values and desires so your choices and the way you show up feel more like you.', 'coaching.html'],
    patterns: ['Emotional awareness', 'Notice what sits beneath familiar reactions and practise a more compassionate, deliberate response.', 'coaching.html#integrative-coaching'],
    creation: ['Ideas into movement', 'Turn the project you keep thinking about into a clear first experiment, a realistic rhythm and visible progress.', 'coaching.html'],
    overwhelm: ['Steadiness before strategy', 'Begin by lowering the noise. We work with attention, boundaries and simple grounding practices so focus can return. Coaching complements, but does not replace, mental-health care.', 'coaching.html#wellbeing-coaching'],
    relationships: ['Relationships and boundaries', 'Clarify what you need and how to communicate it without abandoning yourself.', 'coaching.html'],
    wellbeing: ['Nutrition and wellbeing for real life', 'Build a steadier relationship with food, energy and daily habits through practical coaching without perfection or punishment.', 'coaching.html'],
  },
  bg: {
    work: ['Яснота в кариерата', 'Създайте пространство да чуете какво искате от работата си сега и да проверите дали следващата стъпка е да останете, да я промените или да си тръгнете.', 'coaching.html#life-transition'],
    transition: ['Преход и преоткриване', 'Назовете какво приключва, какво искате да запазите и коя е следващата честна стъпка към глава, която все още е неясна.', 'coaching.html#life-transition'],
    identity: ['Идентичност и посока', 'Открийте нишката между ролите, ценностите и амбициите си, за да бъдат изборите ви и начинът, по който се представяте, по-цялостни.', 'coaching.html#integrative-coaching'],
    patterns: ['Емоционална осъзнатост', 'Забележете какво стои под познатите реакции и упражнете по-съзнателен и състрадателен отговор.', 'coaching.html#integrative-coaching'],
    creation: ['От идея към движение', 'Превърнете проекта, за който продължавате да мислите, в първи ясен експеримент, реалистичен ритъм и видим напредък.', 'coaching.html#life-transition'],
    overwhelm: ['Първо устойчивост, после стратегия', 'Започваме с намаляване на шума. Работим с внимание, граници и прости заземяващи практики, за да се върне фокусът. Коучингът допълва, но не замества грижата за психичното здраве.', 'coaching.html#wellbeing-coaching'],
    relationships: ['Взаимоотношения и граници', 'Изяснете от какво имате нужда, какво сте готови да промените и как да го изразите, без да изоставяте себе си.', 'coaching.html#integrative-coaching'],
    wellbeing: ['Благополучие за реалния живот', 'Изградете по-стабилна връзка с храненето, енергията и ежедневните навици чрез практичен коучинг без съвършенство и наказания.', 'coaching.html#wellbeing-coaching'],
  },
};

Object.assign(coachingPaths.en, {
  "clarity": [
    "Find your own direction",
    "Separate what matters to you from the expectations around you, then choose one useful next step.",
    "coaching.html#coaching-journeys-title"
  ],
  "procrastination": [
    "Make room to begin",
    "Explore what makes starting difficult and turn a big intention into a small, realistic action.",
    "coaching.html#coaching-journeys-title"
  ],
  "confidence": [
    "Practise trusting yourself",
    "Notice the stories that make you hold back and practise acting from your strengths, values and experience.",
    "coaching.html#coaching-journeys-title"
  ],
  "perfectionism": [
    "Progress with less pressure",
    "Explore the standards you hold yourself to and define what good enough could look like in practice.",
    "coaching.html#coaching-journeys-title"
  ],
  "decisions": [
    "Choose with more clarity",
    "Look at your options, trade-offs and values so you can make a considered choice without needing certainty.",
    "coaching.html#coaching-journeys-title"
  ],
  "boundaries": [
    "Make space for your needs",
    "Identify your limits and practise expressing them clearly, including saying no without over-explaining.",
    "coaching.html#coaching-journeys-title"
  ],
  "visibility": [
    "Let your voice take up space",
    "Explore what being seen brings up for you and choose a manageable way to share your voice or work.",
    "coaching.html#coaching-journeys-title"
  ],
  "validation": [
    "Build your own measure of enough",
    "Notice where approval shapes your decisions and reconnect with what feels meaningful to you.",
    "coaching.html#coaching-journeys-title"
  ],
  "conflict": [
    "Prepare for an honest conversation",
    "Clarify what you want to communicate, recognise your part in the pattern and practise a calmer response.",
    "coaching.html#coaching-journeys-title"
  ]
});
Object.assign(coachingPaths.bg, {
  "clarity": [
    "Открийте своята посока",
    "Разграничете важното за вас от чуждите очаквания и изберете една полезна следваща стъпка.",
    "coaching.html#coaching-journeys-title"
  ],
  "procrastination": [
    "Създайте пространство за начало",
    "Изследвайте какво затруднява началото и превърнете голямото намерение в малка, реалистична стъпка.",
    "coaching.html#coaching-journeys-title"
  ],
  "confidence": [
    "Упражнявайте доверие в себе си",
    "Забележете убежденията, които ви спират, и упражнявайте действия, основани на силните ви страни, ценностите и опита ви.",
    "coaching.html#coaching-journeys-title"
  ],
  "perfectionism": [
    "Напредък с по-малко напрежение",
    "Изследвайте изискванията към себе си и определете как изглежда достатъчно доброто на практика.",
    "coaching.html#coaching-journeys-title"
  ],
  "decisions": [
    "Избирайте с повече яснота",
    "Разгледайте възможностите, компромисите и ценностите си, за да направите обмислен избор без нужда от пълна сигурност.",
    "coaching.html#coaching-journeys-title"
  ],
  "boundaries": [
    "Дайте място на нуждите си",
    "Определете границите си и упражнявайте ясното им изразяване, включително да казвате не без прекомерни обяснения.",
    "coaching.html#coaching-journeys-title"
  ],
  "visibility": [
    "Дайте пространство на гласа си",
    "Изследвайте какво събужда у вас видимостта и изберете постижим начин да споделите гласа или работата си.",
    "coaching.html#coaching-journeys-title"
  ],
  "validation": [
    "Открийте собствената си мярка за достатъчно",
    "Забележете къде одобрението определя решенията ви и се свържете отново с това, което е смислено за вас.",
    "coaching.html#coaching-journeys-title"
  ],
  "conflict": [
    "Подгответе се за откровен разговор",
    "Изяснете какво искате да кажете, разпознайте своята роля в повтарящия се модел и упражнете по-спокойна реакция.",
    "coaching.html#coaching-journeys-title"
  ]
});

function selectCoachingPath(key) {
  const language = document.documentElement.lang === 'bg' ? 'bg' : 'en';
  const selection = coachingPaths[language][key];
  if (!selection || !coachingPathResult || !coachingPathTitle || !coachingPathCopy || !coachingPathLink) return;
  coachingPathButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.coachingPath === key)));
  coachingPathTitle.textContent = selection[0];
  coachingPathCopy.textContent = selection[1];
  const link = new URL(selection[2], window.location.href);
  if (language === 'bg') link.searchParams.set('lang', 'bg');
  coachingPathLink.href = `${link.pathname}${link.search}${link.hash}`;
  coachingPathResult.hidden = false;
  window.requestAnimationFrame(() => coachingPathResult.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' }));
}

coachingPathButtons.forEach((button) => button.addEventListener('click', () => selectCoachingPath(button.dataset.coachingPath)));
coachingPathReset?.addEventListener('click', () => {
  coachingPathButtons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
  if (coachingPathResult) coachingPathResult.hidden = true;
  coachingPathButtons[0]?.focus({ preventScroll: true });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
const quickNavigationLinks = [...document.querySelectorAll('.mobile-quick-nav a')];
const desktopNavigationLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const quickNavigationSections = quickNavigationLinks
  .map((link) => ({ link, target: document.querySelector(link.getAttribute('href')) }))
  .filter(({ target }) => target);
const desktopNavigationSections = desktopNavigationLinks
  .map((link) => ({ link, target: document.querySelector(link.getAttribute('href')) }))
  .filter(({ target }) => target);

let navigationFrame;
function updateMobileNavigation() {
  navigationFrame = null;
  header?.classList.toggle('is-scrolled', window.scrollY > 36);

  const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableDistance > 0 ? Math.min(100, (window.scrollY / scrollableDistance) * 100) : 0;
  header?.style.setProperty('--page-progress', `${progress}%`);

  const marker = window.scrollY + window.innerHeight * 0.34;
  let current = quickNavigationSections[0];
  quickNavigationSections.forEach((item) => {
    if (item.target.offsetTop <= marker) current = item;
  });

  quickNavigationLinks.forEach((link) => {
    const active = link === current?.link;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });

  let currentDesktopSection;
  desktopNavigationSections.forEach((item) => {
    if (item.target.offsetTop <= marker) currentDesktopSection = item;
  });
  desktopNavigationLinks.forEach((link) => {
    const active = link === currentDesktopSection?.link;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  navigationFrame = undefined;
}

function requestMobileNavigationUpdate() {
  if (navigationFrame) return;
  navigationFrame = window.requestAnimationFrame(updateMobileNavigation);
}

window.addEventListener('scroll', requestMobileNavigationUpdate, { passive: true });
window.addEventListener('resize', requestMobileNavigationUpdate);
quickNavigationLinks.forEach((link) => link.addEventListener('click', requestMobileNavigationUpdate));
updateMobileNavigation();

const compassForm = document.querySelector('[data-compass-form]');
const compassResult = document.querySelector('[data-compass-result]');
const compassCanvas = document.querySelector('[data-compass-chart]');
const compassPreviewCanvas = document.querySelector('[data-compass-preview-chart]');
const compassPreviewVideo = document.querySelector('[data-compass-preview-video]');
const compassToggle = document.querySelector('[data-compass-toggle]');
const compassPanel = document.querySelector('[data-compass-panel]');
const compassSummary = document.querySelector('[data-compass-summary]');
const compassFocus = document.querySelector('[data-compass-focus]');
const compassReset = document.querySelector('[data-compass-reset]');
const compassEmail = document.querySelector('[data-compass-email]');
const compassPreviewValues = [3, 3, 4, 2, 5, 1];
let lastCompassValues = null;

const compassContent = {
  en: {
    labels: ['Clarity', 'Confidence', 'Authenticity', 'Wellbeing', 'Boundaries', 'Meaning'],
    summary: 'This is a snapshot, not a verdict. It shows what is supporting you today and where a thoughtful conversation could help you move forward.',
    strengthLabel: 'A strength to carry with you',
    attentionLabel: 'A place to begin',
    strength: {
      clarity: 'You have a clear sense of what matters. Let that clarity guide the area that feels less certain.',
      leadership: 'You trust your own voice. Let that confidence support the area that feels less certain.',
      transition: 'You have room to be yourself beyond roles and expectations. That authenticity is a real resource.',
      wellbeing: 'You have supportive ways of caring for your energy. They can hold you as you work on something harder.',
      boundaries: 'Your relationships leave room for your own voice. That is a strong foundation for an honest life.',
      meaning: 'You are connected to what gives life meaning. Let it become a compass for your next decision.'
    },
    focus: {
      clarity: 'Clarity & direction: explore the decision, crossroads or pattern that is asking for a more honest next step.',
      leadership: 'Confidence & self-trust: practise hearing and expressing your own voice without shrinking or overexplaining.',
      transition: 'Identity & authenticity: reconnect with who you are beyond the roles and expectations you have carried.',
      wellbeing: 'Energy & wellbeing: build rhythms that help your body and attention sustain the life you want to lead.',
      boundaries: 'Relationships & boundaries: notice where clearer needs, limits or conversations could bring you back to yourself.',
      meaning: 'Meaning & possibility: reconnect with what makes your life feel alive, not just productive.'
    }
  },
  bg: {
    labels: ['Яснота', 'Увереност', 'Автентичност', 'Благополучие', 'Граници', 'Смисъл'],
    summary: 'Това е моментна снимка, а не присъда. Тя показва какво ви подкрепя днес и къде един смислен разговор може да ви помогне да продължите напред.',
    strengthLabel: 'Сила, която да носите със себе си',
    attentionLabel: 'Място, от което да започнете',
    strength: {
      clarity: 'Имате ясно усещане за важното. Нека тази яснота ви води в областта, която усещате по-несигурна.',
      leadership: 'Доверявате се на собствения си глас. Нека тази увереност подкрепи областта, която усещате по-несигурна.',
      transition: 'Имате пространство да бъдете себе си отвъд ролите и очакванията. Тази автентичност е истински ресурс.',
      wellbeing: 'Имате подкрепящи начини да се грижите за енергията си. Те могат да ви държат, докато работите върху нещо по-трудно.',
      boundaries: 'В отношенията ви има място за вашия собствен глас. Това е здрава основа за честна промяна.',
      meaning: 'Свързани сте с това, което дава смисъл на живота ви. Нека то бъде компас за следващото ви решение.'
    },
    focus: {
      clarity: 'Яснота и посока: разгледайте решението, кръстопътя или модела, които изискват по-честна следваща стъпка.',
      leadership: 'Увереност и доверие в себе си: упражнявайте да чувате и изразявате собствения си глас, без да се смалявате.',
      transition: 'Идентичност и автентичност: свържете се отново с това кои сте отвъд ролите и очакванията.',
      wellbeing: 'Енергия и благополучие: изградете ритъм, който помага на тялото и вниманието ви да поддържат живота, който искате да водите.',
      boundaries: 'Връзки и граници: забележете къде по-ясните нужди, граници или разговори могат да ви върнат към самите вас.',
      meaning: 'Смисъл и възможност: свържете се отново с това, което кара живота ви да се усеща жив, а не просто продуктивен.'
    }
  }
};

function drawCompass(canvas, values) {
  if (!canvas) return;
  const content = compassContent[document.documentElement.lang === 'bg' ? 'bg' : 'en'];
  const bounds = canvas.getBoundingClientRect();
  const size = Math.max(260, Math.floor(Math.min(bounds.width || 360, bounds.height || 360)));
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = size * ratio;
  canvas.height = size * ratio;
  const context = canvas.getContext('2d');
  context.scale(ratio, ratio);
  context.clearRect(0, 0, size, size);

  const center = size / 2;
  const radius = size * 0.32;
  const points = values.length;
  const angleAt = (index) => -Math.PI / 2 + (index * Math.PI * 2) / points;
  const pointAt = (index, distance) => ({ x: center + Math.cos(angleAt(index)) * distance, y: center + Math.sin(angleAt(index)) * distance });

  context.lineWidth = 1;
  for (let level = 1; level <= 5; level += 1) {
    context.beginPath();
    for (let index = 0; index < points; index += 1) {
      const point = pointAt(index, (radius * level) / 5);
      if (index === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.closePath();
    context.strokeStyle = 'rgba(244,239,227,0.18)';
    context.stroke();
  }

  context.font = `${Math.max(9, Math.round(size * 0.03))}px Manrope, sans-serif`;
  context.fillStyle = 'rgba(244,239,227,0.72)';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  for (let index = 0; index < points; index += 1) {
    const edge = pointAt(index, radius);
    context.beginPath();
    context.moveTo(center, center);
    context.lineTo(edge.x, edge.y);
    context.strokeStyle = 'rgba(244,239,227,0.18)';
    context.stroke();
    const label = pointAt(index, radius + size * 0.09);
    context.fillText(content.labels[index], label.x, label.y);
  }

  context.beginPath();
  values.forEach((value, index) => {
    const point = pointAt(index, (radius * value) / 5);
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.closePath();
  context.fillStyle = 'rgba(182,146,74,0.36)';
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = '#d9c999';
  context.stroke();

  values.forEach((value, index) => {
    const point = pointAt(index, (radius * value) / 5);
    context.beginPath();
    context.arc(point.x, point.y, Math.max(3, size * 0.012), 0, Math.PI * 2);
    context.fillStyle = '#f4efe3';
    context.fill();
  });
}

if (compassPreviewCanvas) {
  window.requestAnimationFrame(() => drawCompass(compassPreviewCanvas, compassPreviewValues));
}

if (compassPreviewVideo && prefersReducedMotion) {
  compassPreviewVideo.pause();
}

compassToggle?.addEventListener('click', () => {
  if (!compassPanel) return;
  const isOpening = compassPanel.hidden;
  compassPanel.hidden = !isOpening;
  compassToggle.setAttribute('aria-expanded', String(isOpening));
  if (isOpening) {
    window.requestAnimationFrame(() => compassPanel.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' }));
  }
});

if (compassForm && compassResult && compassSummary && compassFocus) {
  compassForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!compassForm.reportValidity()) return;
    const areas = ['clarity', 'leadership', 'transition', 'wellbeing', 'boundaries', 'meaning'];
    const data = new FormData(compassForm);
    const values = areas.map((area) => {
      const first = Number(data.get(`${area}_1`));
      const second = Number(data.get(`${area}_2`));
      return (first + second) / 2;
    });
    lastCompassValues = values;
    const content = compassContent[document.documentElement.lang === 'bg' ? 'bg' : 'en'];
    const lowestScore = Math.min(...values);
    const focusAreas = areas.filter((area, index) => values[index] === lowestScore).slice(0, 2);
    const highestScore = Math.max(...values);
    const strengthArea = areas.find((area, index) => values[index] === highestScore);
    compassSummary.textContent = content.summary;
    const strength = document.createElement('p');
    strength.className = 'compass-strength';
    const strengthHeading = document.createElement('strong');
    strengthHeading.textContent = content.strengthLabel;
    strength.append(strengthHeading, content.strength[strengthArea]);
    const attentionHeading = document.createElement('p');
    attentionHeading.className = 'compass-attention-label';
    attentionHeading.textContent = content.attentionLabel;
    compassFocus.replaceChildren(strength, attentionHeading, ...focusAreas.map((area) => {
      const reflection = document.createElement('p');
      reflection.textContent = content.focus[area];
      return reflection;
    }));
    if (compassEmail) {
      const isBulgarian = document.documentElement.lang === 'bg';
      const subject = isBulgarian ? 'Моят Коучинг компас' : 'My Coaching Compass reflection';
      const scoreLines = content.labels.map((label, index) => `${label}: ${values[index].toFixed(1)}/5`).join('\n');
      const focusLines = focusAreas.map((area) => content.focus[area]).join('\n\n');
      const prompts = isBulgarian
        ? 'Въпроси за размисъл:\nКакво иска вниманието ми точно сега?\nКоя е най-малката честна стъпка, която мога да направя?'
        : 'Reflection prompts:\nWhat wants my attention right now?\nWhat is the smallest honest step I can take?';
      compassEmail.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${subject}\n\n${scoreLines}\n\n${focusLines}\n\n${prompts}`)}`;
    }
    compassResult.hidden = false;
    window.requestAnimationFrame(() => drawCompass(compassCanvas, values));
    compassResult.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
});

let compassResizeFrame;
window.addEventListener('resize', () => {
  if (compassResizeFrame) window.cancelAnimationFrame(compassResizeFrame);
  compassResizeFrame = window.requestAnimationFrame(() => {
    drawCompass(compassPreviewCanvas, compassPreviewValues);
    if (lastCompassValues && compassResult && !compassResult.hidden) drawCompass(compassCanvas, lastCompassValues);
    compassResizeFrame = undefined;
  });
});

  compassReset?.addEventListener('click', () => {
    compassForm.reset();
    compassResult.hidden = true;
    compassForm.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
}

const topicsTrack = document.querySelector('#coaching-topics');
const topicsPrev = document.querySelector('[data-topics-prev]');
const topicsNext = document.querySelector('[data-topics-next]');
if (topicsTrack && topicsPrev && topicsNext) {
  const updateTopicArrows = () => {
    topicsPrev.disabled = topicsTrack.scrollLeft <= 2;
    topicsNext.disabled = topicsTrack.scrollLeft >= topicsTrack.scrollWidth - topicsTrack.clientWidth - 2;
  };
  const moveTopics = (direction) => {
    const cardWidth = topicsTrack.firstElementChild.getBoundingClientRect().width;
    const visibleCards = Math.max(1, Math.floor((topicsTrack.clientWidth + 2) / cardWidth));
    topicsTrack.scrollBy({ left: direction * cardWidth * visibleCards, behavior: prefersReducedMotion ? 'instant' : 'smooth' });
  };
  topicsPrev.addEventListener('click', () => moveTopics(-1));
  topicsNext.addEventListener('click', () => moveTopics(1));
  topicsTrack.addEventListener('scroll', updateTopicArrows, { passive: true });
  window.addEventListener('resize', updateTopicArrows);
  updateTopicArrows();
}
