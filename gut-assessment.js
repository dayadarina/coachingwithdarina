(() => {
  "use strict";

  const language = new URLSearchParams(window.location.search).get("lang") === "bg" ? "bg" : "en";
  document.documentElement.lang = language;

  const L = (en, bg) => language === "bg" ? bg : en;
  const copy = {
    navHome: L("Home", "Начало"),
    navCoaching: L("Coaching", "Коучинг"),
    navGut: L("Gut assessment", "Оценка на храносмилането"),
    resources: L("Resources", "Ресурси"),
    navStory: L("My story", "Моята история"),
    navTestimonials: L("Testimonials", "Отзиви"),
    navStart: L("Start assessment", "Започни"),
    heroEyebrow: L("Your gut assessment", "Твоята оценка на храносмилането"),
    heroTitle: L("Notice the pattern,<br><em>not just the symptom.</em>", "Виж модела,<br><em>не само симптома.</em>"),
    heroCopy: L("A calm, private check-in across digestion, bowel rhythm, food, stress, sleep and daily life. Your answers become a personal snapshot you can keep or share with a qualified professional.", "Спокойна и поверителна проверка на храносмилането, чревния ритъм, храненето, стреса, съня и ежедневието. Отговорите ти се превръщат в лична картина, която можеш да запазиш или споделиш с квалифициран специалист."),
    heroCta: L("Start my assessment", "Започвам оценката"),
    heroMeta: L("About 7 minutes · no email required", "Около 7 минути · без имейл"),
    privacy: L("Your answers stay in this browser unless you choose to copy or share them.", "Отговорите остават в този браузър, освен ако не решиш да ги копираш или споделиш."),
    previewLabel: L("Example snapshot", "Примерен резултат"),
    previewScore: L("Areas asking for support", "Области, които искат внимание"),
    previewOne: L("Digestive comfort", "Храносмилателен комфорт"),
    previewTwo: L("Bowel rhythm", "Чревен ритъм"),
    previewThree: L("Meal rhythm", "Ритъм на хранене"),
    previewFour: L("Stress connection", "Връзка със стреса"),
    previewFive: L("Daily foundations", "Ежедневни основи"),
    boundaryOne: L("<strong>See patterns.</strong> Bring scattered observations into one clear view.", "<strong>Виж моделите.</strong> Събери разпръснатите наблюдения в ясна картина."),
    boundaryTwo: L("<strong>Notice safety flags.</strong> Know when medical advice matters more than wellness coaching.", "<strong>Разпознай предупредителните знаци.</strong> Разбери кога медицинският съвет е по-важен от уелнес коучинга."),
    boundaryThree: L("<strong>Choose a next step.</strong> Leave with useful questions, not a restrictive food list.", "<strong>Избери следваща стъпка.</strong> Тръгни си с полезни въпроси, а не с ограничаващ хранителен списък."),
    assessmentEyebrow: L("A reflective wellbeing tool", "Инструмент за осъзнато благополучие"),
    assessmentTitle: L("Your gut, in context.", "Храносмилането ти в контекст."),
    introKicker: L("Before we begin", "Преди да започнем"),
    introTitle: L("Useful reflection starts with safe boundaries.", "Полезната самооценка започва с ясни граници."),
    introCopy: L("This check-in can help you organise what you have noticed. It cannot diagnose IBS, food intolerance or any other condition, and it does not replace care from a doctor or registered dietitian.", "Тази проверка може да ти помогне да подредиш наблюденията си. Тя не диагностицира синдром на раздразненото черво, хранителна непоносимост или друго състояние и не замества лекар или регистриран диетолог."),
    limitsTitle: L("What it can and cannot tell you", "Какво може и какво не може да покаже"),
    limitsCopy: L("Your snapshot shows which everyday areas may deserve attention and gives you language for a professional conversation. A score is not a diagnosis, test result or measure of gut health.", "Резултатът показва кои ежедневни области може да заслужават внимание и ти дава език за разговор със специалист. Оценката не е диагноза, изследване или мярка за здравето на червата."),
    safetyLegend: L("Are you experiencing any of these now?", "Имаш ли някое от следните в момента?"),
    safetyHelp: L("Select all that apply. These answers only create a safety note in your result.", "Избери всички приложими. Тези отговори създават единствено бележка за безопасност в резултата."),
    back: L("Back", "Назад"),
    begin: L("Begin the check-in", "Започни проверката"),
    next: L("Continue", "Напред"),
    results: L("See my snapshot", "Виж резултата"),
    methodEyebrow: L("Designed with care", "Създадено с грижа"),
    methodTitle: L("A better conversation starts with a better record.", "По-добрият разговор започва с по-ясни наблюдения."),
    methodCopy: L("The questions reflect the information clinicians commonly ask about: symptom duration and impact, bowel frequency and form, food and drink, medication, activity, stress and sleep. If symptoms persist or worry you, take your snapshot to a qualified healthcare professional.", "Въпросите следват теми, за които специалистите обичайно питат: продължителност и влияние на симптомите, честота и форма на изхождането, храна и напитки, лекарства, движение, стрес и сън. Ако симптомите продължават или те тревожат, покажи резултата на квалифициран медицински специалист."),
    sourcesTitle: L("Evidence and sources", "Доказателства и източници"),
    practiceEyebrow: L("Gentle movement and daily support", "Нежно движение и ежедневна подкрепа"),
    practiceTitle: L("Ten yoga poses to explore.", "Десет йога пози за проба."),
    practiceIntro: L("This is a supportive sequence, not a prescription. Choose three to five poses that feel comfortable, move slowly and avoid practising immediately after a large meal.", "Това е подкрепяща последователност, а не предписание. Избери три до пет удобни пози, движи се бавно и не практикувай веднага след обилно хранене."),
    poseOne: L("Calm belly breathing", "Спокойно коремно дишане"),
    poseOneCopy: L("Sit or lie comfortably. Let the exhale become a little longer than the inhale for one to two minutes.", "Седни или легни удобно. Нека издишването стане малко по-дълго от вдишването за една до две минути."),
    poseTwo: L("Cat and cow", "Котка и крава"),
    poseTwoCopy: L("On hands and knees, gently alternate between rounding and lengthening the spine for six to eight breaths.", "На длани и колене нежно редувай извиване и удължаване на гръбнака за шест до осем вдишвания."),
    poseThree: L("Child's pose", "Поза на детето"),
    poseThreeCopy: L("Rest the hips towards the heels and support the head if needed. Keep the abdomen spacious.", "Отпусни таза към петите и подпрѝ главата, ако е нужно. Остави пространство за корема."),
    poseFour: L("Knees to chest", "Колене към гърдите"),
    poseFourCopy: L("Lie down and draw one or both knees in without forcing. Breathe comfortably for five breaths.", "Легни и приближи едното или двете колена без насилие. Дишай спокойно пет пъти."),
    poseFive: L("Supine twist", "Усукване по гръб"),
    poseFiveCopy: L("Let bent knees move gently to one side while both shoulders remain easy. Repeat on the other side.", "Пусни свитите колене нежно на едната страна, докато раменете са отпуснати. Повтори от другата страна."),
    poseSix: L("Gentle seated twist", "Нежно седнало усукване"),
    poseSixCopy: L("Sit tall and rotate from the ribs rather than pulling with the arms. Keep the breath smooth.", "Седни изправено и се завърти от ребрата, без да дърпаш с ръце. Запази дишането плавно."),
    poseSeven: L("Low lunge", "Нисък напад"),
    poseSevenCopy: L("Step one foot forward, lower the back knee and lengthen through the front of the hip. Change sides.", "Стъпи с единия крак напред, свали задното коляно и удължи предната част на таза. Смени страните."),
    poseEight: L("Supported bridge", "Поддържан мост"),
    poseEightCopy: L("Lift the hips only as far as comfortable, or rest the pelvis on a firm cushion. Keep the neck still.", "Повдигни таза само докъдето е удобно или го подпрѝ на стабилна възглавница. Не движи врата."),
    poseNine: L("Reclined butterfly", "Полегнала пеперуда"),
    poseNineCopy: L("Lie back with the soles of the feet together and support the outer thighs with cushions.", "Легни със събрани стъпала и подпрѝ външната страна на бедрата с възглавници."),
    poseTen: L("Legs up the wall", "Крака на стената"),
    poseTenCopy: L("Rest with the legs supported by a wall or chair for three to five minutes, if this position is suitable for you.", "Остани с крака, подпрени на стена или стол, за три до пет минути, ако позицията е подходяща за теб."),
    practiceSafetyTitle: L("Practise with care", "Практикувай с грижа"),
    practiceSafetyCopy: L("Stop if you feel pain, dizziness, nausea or worsening symptoms. Ask a qualified teacher or clinician for modifications if you are pregnant or have reflux, a hernia, recent abdominal surgery, glaucoma, uncontrolled blood pressure, or back, neck or knee concerns.", "Спри при болка, замайване, гадене или влошаване на симптомите. Потърси адаптация от квалифициран преподавател или медицински специалист при бременност, рефлукс, херния, скорошна коремна операция, глаукома, неконтролирано кръвно налягане или проблеми с гърба, врата или коленете."),
    tipsEyebrow: L("Everyday foundations", "Ежедневни основи"),
    tipsTitle: L("Begin with rhythm, not restriction.", "Започни с ритъм, не с ограничения."),
    tipOne: L("Keep a simple seven-day record of meals, symptoms, bowel rhythm, stress and sleep.", "Води прост седемдневен запис на хранене, симптоми, чревен ритъм, стрес и сън."),
    tipTwo: L("Eat at a calmer pace and chew well. Notice timing and portion size before blaming one food.", "Храни се по-спокойно и дъвчи добре. Наблюдавай времето и размера на порциите, преди да обвиняваш една храна."),
    tipThree: L("Drink enough fluid for you, unless a clinician has advised a restriction.", "Приемай достатъчно течности за твоите нужди, освен ако медицински специалист не е препоръчал ограничение."),
    tipFour: L("If you increase fibre, do it gradually. A sudden increase can make gas and bloating worse.", "Ако увеличаваш фибрите, прави го постепенно. Рязкото увеличение може да засили газовете и подуването."),
    tipFive: L("Include regular walking or other comfortable movement in your day.", "Включи редовно ходене или друго комфортно движение в деня си."),
    tipSix: L("Avoid removing many foods or whole food groups without guidance from a doctor or registered dietitian.", "Не изключвай много храни или цели хранителни групи без насока от лекар или регистриран диетолог.")
  };

  document.querySelectorAll("[data-gut-copy]").forEach((node) => {
    const value = copy[node.dataset.gutCopy];
    if (value) node.innerHTML = value;
  });
  document.querySelectorAll("[data-language]").forEach((node) => node.classList.toggle("active", node.dataset.language === language));

  const safetyOptions = [
    ["blood", "Blood in stool, black/tarry stool or vomiting blood", "Кръв в изпражненията, черни изпражнения или повръщане на кръв"],
    ["weight", "Unintentional weight loss or a marked loss of appetite", "Неволно отслабване или силна загуба на апетит"],
    ["pain", "Severe, sudden or worsening abdominal pain", "Силна, внезапна или влошаваща се коремна болка"],
    ["vomiting", "Persistent vomiting, fever, jaundice or difficulty swallowing", "Продължително повръщане, температура, жълтеница или затруднено преглъщане"],
    ["blocked", "A swollen abdomen with inability to pass stool or gas", "Подуване с невъзможност за изхождане или отделяне на газове"],
    ["other", "Other", "Друго"],
    ["none", "None of these", "Нито едно от изброените"]
  ];

  const O = (value, en, bg, load = 0, domains = []) => ({ value, label: L(en, bg), load, domains });
  const questions = [
    {
      title: L("What are you noticing?", "Какво забелязваш?"),
      intro: L("Begin with what you can observe. There is no perfect answer.", "Започни с това, което можеш да наблюдаваш. Няма идеален отговор."),
      items: [
        { id: "symptoms", type: "multi", required: true, max: 6, label: L("Which symptoms have been present recently?", "Кои симптоми присъстват напоследък?"), help: L("Choose all that apply.", "Избери всички приложими."), options: [
          O("bloating", "Bloating or visible distension", "Подуване или видимо разширяване", 2, ["comfort"]), O("gas", "Frequent or uncomfortable gas", "Чести или неприятни газове", 1, ["comfort"]), O("pain", "Abdominal pain or cramping", "Коремна болка или спазми", 3, ["comfort"]), O("constipation", "Constipation", "Запек", 3, ["bowel"]), O("loose", "Loose or urgent stools", "Редки или спешни изхождания", 3, ["bowel"]), O("reflux", "Reflux or burning", "Рефлукс или парене", 2, ["comfort"]), O("heavy", "Heaviness after eating", "Тежест след хранене", 2, ["meals"]), O("energy", "Low energy after eating", "Ниска енергия след хранене", 1, ["foundations"]), O("none", "None of these", "Нито едно", 0, [])
        ]},
        { id: "duration", type: "single", required: true, label: L("How long has this been happening?", "От колко време се случва?"), options: [O("days", "A few days", "Няколко дни", 0), O("weeks", "Several weeks", "Няколко седмици", 1), O("months", "Several months", "Няколко месеца", 2), O("year", "A year or longer", "Година или повече", 3)] },
        { id: "impact", type: "single", required: true, label: L("How much does it affect daily life?", "Колко влияе на ежедневието ти?"), options: [O("little", "Hardly at all", "Почти никак", 0), O("some", "I notice it, but manage", "Забелязвам го, но се справям", 1), O("often", "It changes what I eat or do", "Променя какво ям или правя", 2), O("major", "It significantly limits my day", "Значително ограничава деня ми", 4)] }
      ]
    },
    {
      title: L("Bowel rhythm", "Чревен ритъм"), intro: L("Frequency and form often tell a clearer story together.", "Честотата и формата често разказват по-ясна история заедно."),
      items: [
        { id: "frequency", type: "single", required: true, label: L("How often do you usually have a bowel movement?", "Колко често обикновено се изхождаш?"), options: [O("lt3week", "Fewer than 3 times a week", "По-малко от 3 пъти седмично", 4, ["bowel"]), O("daily", "About once a day", "Около веднъж дневно", 0, ["bowel"]), O("two", "2–3 times a day", "2–3 пъти дневно", 1, ["bowel"]), O("four", "4 or more times a day", "4 или повече пъти дневно", 4, ["bowel"]), O("varies", "It varies a lot", "Силно варира", 3, ["bowel"])] },
        { id: "form", type: "single", required: true, label: L("Which description is closest most often?", "Кое описание е най-близо до обичайното?"), options: [O("hard", "Hard, dry or separate pieces", "Твърди, сухи или отделни парчета", 4, ["bowel"]), O("formed", "Soft, formed and easy to pass", "Меки, оформени и лесни за изхождане", 0, ["bowel"]), O("mushy", "Soft or mushy", "Меки или кашави", 2, ["bowel"]), O("watery", "Watery", "Воднисти", 4, ["bowel"]), O("mixed", "A mixture", "Смесено", 3, ["bowel"])] },
        { id: "complete", type: "single", required: true, label: L("Afterwards, how does it usually feel?", "Как се чувстваш обикновено след това?"), options: [O("easy", "Easy and complete", "Лесно и пълно", 0, ["bowel"]), O("incomplete", "Incomplete", "Непълно", 2, ["bowel"]), O("strain", "I need to strain", "Трябва да се напъвам", 3, ["bowel"]), O("urgent", "Urgent or difficult to control", "Спешно или трудно за контрол", 3, ["bowel"])] },
        { id: "night", type: "single", required: true, label: L("Do bowel symptoms wake you at night?", "Будят ли те чревни симптоми през нощта?"), options: [O("never", "Never", "Никога", 0), O("rare", "Rarely", "Рядко", 1), O("yes", "Sometimes or often", "Понякога или често", 4)] }
      ]
    },
    {
      title: L("Food and digestive rhythm", "Храна и храносмилателен ритъм"), intro: L("This is about rhythm and response, not good or bad foods.", "Тук гледаме ритъма и реакциите, а не „добри“ и „лоши“ храни."),
      items: [
        { id: "appetite", type: "single", required: true, label: L("How would you describe your appetite?", "Как би описал/а апетита си?"), options: [O("steady", "Steady and reliable", "Стабилен и предвидим", 0, ["meals"]), O("low", "Often low", "Често нисък", 2, ["meals"]), O("strong", "Very strong or sudden", "Много силен или внезапен", 2, ["meals"]), O("variable", "Unpredictable", "Непредвидим", 3, ["meals"])] },
        { id: "after", type: "multi", required: true, max: 3, label: L("What tends to happen after meals?", "Какво обикновено се случва след хранене?"), options: [O("comfortable", "Comfortable and satisfied", "Комфорт и ситост", 0, []), O("bloated", "Bloating or pressure", "Подуване или напрежение", 3, ["comfort"]), O("sleepy", "Sleepiness or an energy dip", "Сънливост или спад на енергията", 2, ["foundations"]), O("burning", "Burning or reflux", "Парене или рефлукс", 3, ["comfort"]), O("hungry", "Hungry again quickly", "Бързо отново огладнявам", 1, ["meals"])] },
        { id: "regularity", type: "single", required: true, label: L("How regular are your meals?", "Колко редовни са храненията ти?"), options: [O("regular", "Mostly at similar times", "Предимно по сходно време", 0, ["meals"]), O("some", "Some structure, some variation", "Има структура, но и промени", 1, ["meals"]), O("irregular", "Often skipped, delayed or rushed", "Често пропуснати, закъснели или набързо", 4, ["meals"])] },
        { id: "morning", type: "single", required: true, label: L("What usually comes first in the morning?", "Какво обикновено е първо сутрин?"), options: [O("water", "Water or a non-caffeinated drink", "Вода или напитка без кофеин", 0, ["foundations"]), O("food", "Food", "Храна", 0, ["foundations"]), O("coffee", "Coffee or tea before food", "Кафе или чай преди храна", 2, ["foundations"]), O("nothing", "Nothing for several hours", "Нищо в продължение на часове", 2, ["foundations"])] }
      ]
    },
    {
      title: L("Your everyday food context", "Ежедневният хранителен контекст"), intro: L("Short, ordinary answers are more useful than an idealised day.", "Кратките и реални отговори са по-полезни от идеалния ден."),
      items: [
        { id: "day", type: "textarea", required: false, label: L("What did you eat and drink yesterday?", "Какво яде и пи вчера?"), help: L("A simple list is enough. Do not calculate calories.", "Кратък списък е достатъчен. Не изчислявай калории."), placeholder: L("Breakfast, lunch, dinner, snacks, drinks…", "Закуска, обяд, вечеря, междинни храни, напитки…") },
        { id: "temperature", type: "single", required: true, label: L("Which pattern is most common?", "Кой модел е най-чест?"), options: [O("warm", "Mostly warm, cooked food", "Предимно топла, сготвена храна", 0, ["meals"]), O("mixed", "A mix of cooked and raw", "Смес от сготвена и сурова храна", 0, ["meals"]), O("cold", "Mostly cold, raw or on-the-go food", "Предимно студена, сурова или храна в движение", 2, ["meals"])] },
        { id: "triggers", type: "textarea", required: false, label: L("Foods or situations that seem to trigger symptoms", "Храни или ситуации, които изглежда провокират симптоми"), placeholder: L("For example: large meals, dairy, travel, eating late…", "Например: големи порции, млечни продукти, пътуване, късно хранене…") },
        { id: "avoid", type: "single", required: true, label: L("Are you restricting foods because of symptoms?", "Ограничаваш ли храни заради симптоми?"), options: [O("no", "No", "Не", 0), O("few", "A few foods", "Няколко храни", 1), O("many", "Many foods or whole food groups", "Много храни или цели хранителни групи", 4)] },
        { id: "tongueCoating", type: "single", required: false, subsection: { eyebrow: L("Optional traditional lens", "Незадължителна традиционна перспектива"), title: L("Morning tongue and mouth observations", "Сутрешни наблюдения на езика и устата"), copy: L("Ayurveda has traditionally included tongue observation. Here it is used only as a prompt to notice, never to diagnose. Persistent white patches, soreness or bad breath deserve a dentist or doctor.", "Аюрведа традиционно включва наблюдение на езика. Тук то е само покана за наблюдение, никога диагноза. Устойчиви бели петна, болезненост или лош дъх трябва да се обсъдят със стоматолог или лекар.") }, label: L("When you first look at your tongue in the morning, what do you notice?", "Когато погледнеш езика си сутрин, какво забелязваш?"), options: [O("clear", "No noticeable coating", "Без забележим налеп"), O("light", "A light white coating", "Лек бял налеп"), O("thick", "A thick white or coloured coating", "Плътен бял или оцветен налеп"), O("patches", "White patches, redness or soreness", "Бели петна, зачервяване или болезненост"), O("unsure", "I am not sure", "Не съм сигурен/на")] },
        { id: "tongueSurface", type: "single", required: false, label: L("How would you describe the surface of your tongue?", "Как би описал/а повърхността на езика си?"), options: [O("smooth", "Mostly smooth and whole", "Предимно гладък и цял"), O("fine", "Fine lines", "Фини линии"), O("fissures", "Noticeable cracks or fissures", "Забележими пукнатини или бразди"), O("irregular", "Irregular or map-like patches", "Неравномерни петна като карта"), O("unsure", "I am not sure", "Не съм сигурен/на")] },
        { id: "breath", type: "single", required: false, label: L("Have you noticed bad breath that persists beyond waking or strong-smelling food?", "Забелязваш ли лош дъх, който продължава след събуждане или не е свързан със силно ароматна храна?"), options: [O("no", "No", "Не"), O("sometimes", "Sometimes", "Понякога"), O("persistent", "Most days or persistently", "През повечето дни или постоянно"), O("unsure", "I am not sure", "Не съм сигурен/на")] }
      ]
    },
    {
      title: L("Stress, movement and sleep", "Стрес, движение и сън"), intro: L("The gut and nervous system are in constant conversation.", "Червата и нервната система са в постоянен диалог."),
      items: [
        { id: "stress", type: "scale", required: true, label: L("How high has your stress felt recently?", "Колко висок е стресът ти напоследък?"), help: L("1 is low, 5 is very high.", "1 е нисък, 5 е много висок."), domain: "nervous" },
        { id: "stresslink", type: "single", required: true, label: L("Do symptoms change with stress, worry or emotional strain?", "Променят ли се симптомите при стрес, тревога или емоционално напрежение?"), options: [O("no", "Not that I notice", "Не забелязвам", 0, ["nervous"]), O("maybe", "Possibly", "Възможно е", 1, ["nervous"]), O("clear", "Yes, clearly", "Да, ясно", 4, ["nervous"])] },
        { id: "sleep", type: "single", required: true, label: L("How restorative is your sleep?", "Колко възстановяващ е сънят ти?"), options: [O("good", "Usually restorative", "Обикновено възстановяващ", 0, ["foundations"]), O("mixed", "Variable", "Променлив", 2, ["foundations"]), O("poor", "Often poor or too short", "Често лош или твърде кратък", 4, ["foundations"])] },
        { id: "movement", type: "single", required: true, label: L("How much gentle movement is part of your day?", "Колко леко движение има в деня ти?"), options: [O("daily", "Most days", "Повечето дни", 0, ["foundations"]), O("some", "A few days a week", "Няколко дни седмично", 1, ["foundations"]), O("little", "Very little", "Много малко", 3, ["foundations"])] }
      ]
    },
    {
      title: L("What may have shifted?", "Какво може да се е променило?"), intro: L("Context helps separate a passing change from a longer pattern.", "Контекстът помага да различим временна промяна от по-дълъг модел."),
      items: [
        { id: "shift", type: "multi", required: true, max: 5, label: L("Did symptoms begin or change after any of these?", "Започнаха или се промениха симптомите след нещо от изброеното?"), options: [O("infection", "A stomach infection or illness", "Стомашна инфекция или заболяване", 1), O("antibiotics", "Antibiotics or a new medicine/supplement", "Антибиотици или ново лекарство/добавка", 1), O("travel", "Travel or relocation", "Пътуване или преместване", 1), O("stress", "A stressful period or major life event", "Стресов период или важно житейско събитие", 1), O("diet", "A major dietary change", "Голяма промяна в храненето", 1), O("unsure", "I am not sure", "Не съм сигурен/на", 0), O("none", "None of these", "Нито едно", 0)] },
        { id: "tried", type: "multi", required: false, max: 5, label: L("What have you already tried?", "Какво вече си опитал/а?"), options: [O("tracking", "Food or symptom tracking", "Проследяване на храна или симптоми"), O("restriction", "Removing foods", "Изключване на храни"), O("supplements", "Supplements or probiotics", "Добавки или пробиотици"), O("medical", "Medical tests or treatment", "Медицински изследвания или лечение"), O("mindbody", "Breathing, yoga or stress support", "Дишане, йога или подкрепа за стреса"), O("nothing", "Nothing yet", "Все още нищо")] },
        { id: "professional", type: "single", required: true, label: L("Have you discussed these symptoms with a healthcare professional?", "Обсъждал/а ли си симптомите с медицински специалист?"), options: [O("yes", "Yes", "Да", 0), O("planned", "Not yet, but I plan to", "Все още не, но планирам", 0), O("no", "No", "Не", 0)] },
        { id: "helped", type: "textarea", required: false, label: L("What has helped, even a little?", "Какво е помогнало, дори малко?"), placeholder: L("A food, routine, treatment, environment or moment…", "Храна, рутина, лечение, среда или момент…") }
      ]
    },
    {
      title: L("What matters now?", "Какво е важно сега?"), intro: L("Choose the outcomes that would make the biggest difference.", "Избери резултатите, които биха променили най-много ежедневието ти."),
      items: [
        { id: "goal", type: "multi", required: true, max: 3, label: L("What would you most like support with?", "За какво най-много би искал/а подкрепа?"), help: L("Choose up to three.", "Избери до три."), options: [O("comfort", "Less bloating, pain or discomfort", "По-малко подуване, болка или дискомфорт"), O("bowel", "A steadier bowel rhythm", "По-стабилен чревен ритъм"), O("meals", "Understanding food patterns without fear", "Разбиране на хранителните модели без страх"), O("energy", "More energy and steadier daily habits", "Повече енергия и по-стабилни навици"), O("stress", "Calming the stress–gut loop", "Успокояване на връзката стрес–черва"), O("prepare", "Preparing for a professional appointment", "Подготовка за среща със специалист")] },
        { id: "priority", type: "textarea", required: false, label: L("In your own words, what would feeling better allow you to do?", "С твои думи: какво би ти позволило да правиш това да се чувстваш по-добре?"), placeholder: L("For example: travel confidently, focus at work, enjoy meals…", "Например: да пътувам спокойно, да се фокусирам в работата, да се наслаждавам на храната…") },
        { id: "notes", type: "textarea", required: false, label: L("Anything else you want your snapshot to remember?", "Нещо друго, което искаш резултатът да запомни?"), placeholder: L("Optional", "По желание") }
      ]
    }
  ];

  const form = document.querySelector("[data-gut-form]");
  if (!form) return;
  const steps = [...form.querySelectorAll("[data-step]")];
  const nextButton = form.querySelector("[data-gut-next]");
  const backButton = form.querySelector("[data-gut-back]");
  const error = form.querySelector("[data-gut-error]");
  const results = document.querySelector("[data-gut-results]");
  const progressBar = document.querySelector("[data-gut-progress-bar]");
  const progressLabel = document.querySelector("[data-gut-progress-label]");
  const progressCount = document.querySelector("[data-gut-progress-count]");
  const progress = document.querySelector(".gut-progress");
  let current = 0;

  const optionMarkup = (question, option, index) => {
    const type = question.type === "multi" ? "checkbox" : "radio";
    const name = question.type === "multi" ? `${question.id}[]` : question.id;
    return `<label class="gut-option"><input type="${type}" name="${name}" value="${option.value}" data-load="${option.load || 0}" data-domains="${(option.domains || []).join(",")}"><span>${option.label}</span></label>`;
  };

  const otherWriteMarkup = (id) => `<div class="gut-other-write" data-other-for="${id}" hidden><label for="${id}-other">${L("Tell me more", "Разкажи ми повече")}</label><textarea id="${id}-other" name="${id}_other" rows="2" placeholder="${L("Write a few words…", "Напиши няколко думи…")}"></textarea></div>`;

  const questionMarkup = (question, index) => {
    const help = question.help ? `<p class="gut-question-help">${question.help}</p>` : "";
    const subsection = question.subsection ? `<div class="gut-optional-note"><p>${question.subsection.eyebrow}</p><h4>${question.subsection.title}</h4><span>${question.subsection.copy}</span></div>` : "";
    if (question.type === "textarea") return `${subsection}<div class="gut-question" data-question="${question.id}"><label for="${question.id}">${question.label}</label>${help}<textarea id="${question.id}" name="${question.id}" rows="3" placeholder="${question.placeholder || ""}"></textarea></div>`;
    const type = question.type === "multi" ? "checkbox" : "radio";
    const name = question.type === "multi" ? `${question.id}[]` : question.id;
    const options = question.type === "scale"
      ? [1, 2, 3, 4, 5].map((value) => `<label class="gut-scale-option"><input type="radio" name="${question.id}" value="${value}" data-load="${Math.max(0, value - 1)}" data-domains="${question.domain}"><span>${value}</span></label>`).join("")
      : `${question.options.map((option, optionIndex) => optionMarkup(question, option, optionIndex)).join("")}<label class="gut-option gut-option-other"><input type="${type}" name="${name}" value="other" data-load="0" data-domains="" data-other-toggle="${question.id}"><span>${L("Other", "Друго")}</span></label>`;
    const klass = question.type === "scale" ? "gut-scale" : "gut-option-grid";
    const scaleOther = question.type === "scale" ? `<div class="gut-scale-context"><label class="gut-option gut-option-context"><input type="checkbox" name="${question.id}_other_toggle" value="other" data-other-toggle="${question.id}"><span>${L("Other / add context", "Друго / добави контекст")}</span></label></div>` : "";
    return `${subsection}<fieldset class="gut-question" data-question="${question.id}" ${question.max ? `data-max="${question.max}"` : ""}><legend>${question.label}</legend>${help}<div class="${klass}">${options}</div>${scaleOther}${otherWriteMarkup(question.id)}</fieldset>`;
  };

  questions.forEach((section, index) => {
    steps[index + 1].innerHTML = `<div class="gut-step-heading"><span>0${index + 1}</span><div><p>${L("Part", "Част")} ${index + 1} ${L("of", "от")} 7</p><h3>${section.title}</h3><p>${section.intro}</p></div></div><div class="gut-question-list">${section.items.map(questionMarkup).join("")}</div>`;
  });

  const safetyWrap = form.querySelector("[data-safety-options]");
  safetyWrap.innerHTML = `${safetyOptions.map(([value, en, bg]) => `<label class="gut-option"><input type="checkbox" name="safety[]" value="${value}" ${value === "other" ? 'data-other-toggle="safety"' : ""}><span>${L(en, bg)}</span></label>`).join("")}${otherWriteMarkup("safety")}`;

  form.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const isNone = input.value === "none" || input.value === "nothing";
    if (isNone && input.checked) {
      form.querySelectorAll(`input[name="${CSS.escape(input.name)}"]`).forEach((other) => { if (other !== input) other.checked = false; });
    } else if (input.checked) {
      form.querySelectorAll(`input[name="${CSS.escape(input.name)}"][value="none"], input[name="${CSS.escape(input.name)}"][value="nothing"]`).forEach((other) => { other.checked = false; });
    }
    const fieldset = input.closest("[data-max]");
    if (fieldset) {
      const checked = fieldset.querySelectorAll(`input[name="${CSS.escape(input.name)}"]:checked`);
      if (checked.length > Number(fieldset.dataset.max)) {
        input.checked = false;
        showError(L(`Choose up to ${fieldset.dataset.max}.`, `Избери до ${fieldset.dataset.max}.`));
      }
    }
    const container = input.closest("[data-question], [data-safety-fieldset]");
    if (container) {
      const toggle = container.querySelector("[data-other-toggle]");
      const write = container.querySelector("[data-other-for]");
      if (toggle && write) write.hidden = !toggle.checked;
    }
  });

  function showError(message) {
    error.textContent = message;
    error.hidden = false;
  }

  function validateOther(container) {
    const toggles = [...container.querySelectorAll("[data-other-toggle]:checked")];
    for (const toggle of toggles) {
      const field = container.querySelector(`[name="${toggle.dataset.otherToggle}_other"]`);
      if (field && !field.value.trim()) {
        showError(L("Please add a few words for Other.", "Моля, добави няколко думи към „Друго“."));
        field.scrollIntoView({ behavior: "smooth", block: "center" });
        field.focus({ preventScroll: true });
        return false;
      }
    }
    return true;
  }

  function validateStep() {
    error.hidden = true;
    if (current === 0) {
      if (!steps[0].querySelector('input[name="safety[]"]:checked')) {
        showError(L("Please choose one answer before beginning.", "Моля, избери един отговор, преди да започнеш."));
        steps[0].querySelector("[data-safety-fieldset]")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return false;
      }
      return validateOther(steps[0]);
    }
    const config = questions[current - 1];
    for (const question of config.items) {
      if (!question.required) continue;
      const selected = steps[current].querySelector(`[name="${question.id}"]:checked, [name="${question.id}[]"]:checked`);
      if (!selected) {
        showError(L("Please answer each question before continuing.", "Моля, отговори на всеки въпрос, преди да продължиш."));
        steps[current].querySelector(`[data-question="${question.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        return false;
      }
    }
    return validateOther(steps[current]);
  }

  function showStep(index) {
    current = index;
    steps.forEach((step, stepIndex) => { step.hidden = stepIndex !== index; });
    backButton.hidden = index === 0;
    nextButton.querySelector("span:first-child").textContent = index === 0 ? copy.begin : index === 7 ? copy.results : copy.next;
    progressBar.style.width = `${(index / 7) * 100}%`;
    progress.setAttribute("aria-valuenow", String(index));
    progressLabel.textContent = index === 0 ? L("Introduction", "Въведение") : index === 7 ? L("Final reflection", "Последна част") : questions[index - 1].title;
    progressCount.textContent = `${index} / 7`;
    error.hidden = true;
    document.querySelector(".gut-assessment-header").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  nextButton.addEventListener("click", () => {
    if (!validateStep()) return;
    if (current < 7) showStep(current + 1);
    else buildResults();
  });
  backButton.addEventListener("click", () => { if (current > 0) showStep(current - 1); });
  document.querySelectorAll("[data-gut-start]").forEach((button) => button.addEventListener("click", () => {
    document.querySelector("#gut-assessment").scrollIntoView({ behavior: "smooth" });
  }));

  function selectedValues(name) {
    return [...form.querySelectorAll(`[name="${name}"], [name="${name}[]"]:checked`)].filter((input) => input.checked).map((input) => input.value);
  }

  function answerText(id) {
    const textarea = form.elements[id];
    if (textarea instanceof HTMLTextAreaElement) return textarea.value.trim();
    const checked = [...form.querySelectorAll(`[name="${id}"], [name="${id}[]"]`)].filter((input) => input.checked);
    const labels = checked.filter((input) => input.value !== "other").map((input) => input.closest("label")?.innerText.trim() || input.value);
    const other = form.elements[`${id}_other`]?.value?.trim();
    if (other) labels.push(`${L("Other", "Друго")}: ${other}`);
    return labels.join(", ");
  }

  const escapeHTML = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

  async function copyText(value) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const helper = document.createElement("textarea");
    helper.value = value;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }

  const domainNames = {
    comfort: L("Digestive comfort", "Храносмилателен комфорт"), bowel: L("Bowel rhythm", "Чревен ритъм"), meals: L("Food & meal rhythm", "Храна и ритъм"), nervous: L("Gut–stress connection", "Връзка черва–стрес"), foundations: L("Daily foundations", "Ежедневни основи")
  };

  function calculateScores() {
    const load = { comfort: 0, bowel: 0, meals: 0, nervous: 0, foundations: 0 };
    const maximum = { comfort: 14, bowel: 17, meals: 12, nervous: 8, foundations: 12 };
    form.querySelectorAll("input[data-domains]").forEach((input) => {
      const domains = input.dataset.domains.split(",").filter(Boolean);
      if (input.checked) domains.forEach((domain) => load[domain] += Number(input.dataset.load || 0));
    });
    return Object.fromEntries(Object.keys(load).map((domain) => {
      const percentage = 100 - (Math.min(load[domain], maximum[domain]) / maximum[domain]) * 100;
      return [domain, Math.max(12, Math.round(percentage))];
    }));
  }

  function radar(scores) {
    const keys = Object.keys(domainNames);
    const center = 150;
    const radius = 104;
    const point = (index, amount) => {
      const angle = (-90 + index * 72) * Math.PI / 180;
      return `${center + Math.cos(angle) * radius * amount},${center + Math.sin(angle) * radius * amount}`;
    };
    const rings = [0.25, 0.5, 0.75, 1].map((level) => `<polygon points="${keys.map((_, i) => point(i, level)).join(" ")}"/>`).join("");
    const axes = keys.map((_, i) => `<line x1="${center}" y1="${center}" x2="${point(i, 1).split(",")[0]}" y2="${point(i, 1).split(",")[1]}"/>`).join("");
    const shape = keys.map((key, i) => point(i, scores[key] / 100)).join(" ");
    return `<svg class="gut-radar" viewBox="0 0 300 300" role="img" aria-label="${L("Your five-area gut wellbeing snapshot", "Твоята картина в пет области")}"><g class="gut-radar-grid">${rings}${axes}</g><polygon class="gut-radar-shape" points="${shape}"/>${keys.map((key, i) => { const [x, y] = point(i, scores[key] / 100).split(","); return `<circle cx="${x}" cy="${y}" r="5"/>`; }).join("")}</svg>`;
  }

  function safetyMessage() {
    const safety = selectedValues("safety[]");
    const urgentValues = new Set(["blood", "weight", "pain", "vomiting", "blocked"]);
    if (safety.some((value) => urgentValues.has(value))) return { level: "urgent", title: L("Please seek medical advice promptly", "Потърси медицински съвет възможно най-скоро"), text: L("You selected a symptom that should be assessed by a healthcare professional rather than interpreted through this wellbeing snapshot. If symptoms are severe or sudden, seek urgent care now.", "Избра симптом, който трябва да бъде оценен от медицински специалист, а не чрез тази уелнес самооценка. Ако симптомите са силни или внезапни, потърси спешна помощ.") };
    if (safety.includes("other")) return { level: "followup", title: L("Consider a professional check-in", "Помисли за консултация със специалист"), text: L("You added another current concern. This assessment cannot interpret it safely, so speak with a qualified healthcare professional if it is persistent, worsening or worrying you.", "Добави друго актуално притеснение. Тази оценка не може да го интерпретира безопасно, затова се свържи с квалифициран медицински специалист, ако то продължава, влошава се или те тревожи.") };
    const mouthFollowup = selectedValues("tongueCoating")[0] === "patches" || selectedValues("breath")[0] === "persistent";
    if (mouthFollowup) return { level: "followup", title: L("A dental or medical check-in would be useful", "Полезна е консултация със стоматолог или лекар"), text: L("You noted persistent bad breath or white, red or sore patches in the mouth. These observations are not a diagnosis and are best assessed by a dentist or doctor.", "Отбеляза постоянен лош дъх или бели, зачервени или болезнени петна в устата. Тези наблюдения не са диагноза и е най-добре да бъдат оценени от стоматолог или лекар.") };
    const persistent = ["months", "year"].includes(selectedValues("duration")[0]);
    const highImpact = selectedValues("impact")[0] === "major";
    const night = selectedValues("night")[0] === "yes";
    const restriction = selectedValues("avoid")[0] === "many";
    if (persistent || highImpact || night || restriction) return { level: "followup", title: L("A professional check-in would be wise", "Добре е да се консултираш със специалист"), text: L("Your answers suggest a persistent, disruptive or restrictive pattern. Consider sharing this snapshot with a doctor or registered dietitian, even if you also explore everyday wellbeing support.", "Отговорите ти подсказват продължителен, ограничаващ или смущаващ модел. Помисли да споделиш резултата с лекар или регистриран диетолог, дори ако паралелно търсиш подкрепа за ежедневните навици.") };
    return { level: "gentle", title: L("Begin with observation", "Започни с наблюдение"), text: L("No urgent flag appeared in your answers. That does not rule out a health condition. If symptoms persist, change suddenly or worry you, speak with a qualified healthcare professional.", "Отговорите ти не показаха спешен предупредителен знак. Това не изключва здравословно състояние. Ако симптомите продължават, внезапно се променят или те тревожат, говори с квалифициран медицински специалист.") };
  }

  function interpretation(key) {
    const map = {
      comfort: L("Notice when discomfort appears: before eating, during a meal or in the hours after. Timing is often more useful than guessing one ‘bad’ food.", "Наблюдавай кога се появява дискомфортът: преди, по време или в часовете след хранене. Времето често е по-полезно от търсенето на една „лоша“ храна."),
      bowel: L("Track frequency and form together for seven days. A simple record can make a medical or nutrition conversation far more useful.", "Проследявай честотата и формата заедно в продължение на седем дни. Простият запис може да направи разговора с лекар или нутриционист много по-полезен."),
      meals: L("Look for rhythm before restriction: meal timing, portion size, pace and what happens afterwards.", "Потърси ритъм преди ограничения: час на хранене, размер на порцията, темпо и какво се случва след това."),
      nervous: L("Your answers suggest that stress may be part of the picture. Gentle regulation can support comfort, but persistent symptoms still deserve medical attention.", "Отговорите подсказват, че стресът може да е част от картината. Нежното регулиране може да подкрепи комфорта, но продължителните симптоми все пак заслужават медицинско внимание."),
      foundations: L("Sleep, hydration and movement do not explain every symptom, but they can change how supported your system feels from day to day.", "Сънят, хидратацията и движението не обясняват всеки симптом, но могат да променят усещането за подкрепа от ден на ден.")
    };
    return map[key];
  }

  function buildSummary(scores, ordered) {
    const symptom = answerText("symptoms") || L("No recent symptoms selected", "Няма избрани скорошни симптоми");
    const goal = answerText("goal");
    const safetyNote = form.elements.safety_other?.value?.trim();
    const stressValue = selectedValues("stress")[0] || L("not recorded", "не е записан");
    const stressContext = form.elements.stress_other?.value?.trim();
    const mouth = [answerText("tongueCoating"), answerText("tongueSurface"), answerText("breath")].filter(Boolean).join("; ") || L("not recorded", "не са записани");
    return `${L("What I have noticed", "Какво забелязвам")}: ${symptom}.\n${safetyNote ? `${L("Other current concern", "Друго актуално притеснение")}: ${safetyNote}.\n` : ""}${L("How long", "От колко време")}: ${answerText("duration")}.\n${L("Daily impact", "Влияние върху ежедневието")}: ${answerText("impact")}.\n${L("Bowel rhythm", "Чревен ритъм")}: ${answerText("frequency")}; ${answerText("form")}; ${answerText("complete")}.\n${L("Food context", "Хранителен контекст")}: ${answerText("day") || L("not recorded", "не е записан")}.\n${L("Possible triggers", "Възможни провокатори")}: ${answerText("triggers") || L("not recorded", "не са записани")}.\n${L("Morning mouth observations", "Сутрешни наблюдения на устата")}: ${mouth}.\n${L("Stress and sleep", "Стрес и сън")}: ${stressValue}/5${stressContext ? ` (${stressContext})` : ""}; ${answerText("sleep")}.\n${L("What I want help with", "За какво искам подкрепа")}: ${goal}.\n${L("Priority areas", "Приоритетни области")}: ${ordered.slice(0, 3).map(([key]) => domainNames[key]).join(", ")}.`;
  }

  function fullAnswerTranscript() {
    const notAnswered = L("Not answered", "Няма отговор");
    const lines = [
      L("Darina Tzaneva — Gut Assessment", "Дарина Цанева — Оценка на храносмилането"),
      "",
      copy.safetyLegend,
      answerText("safety") || notAnswered
    ];
    questions.forEach((section, sectionIndex) => {
      lines.push("", `${sectionIndex + 1}. ${section.title}`);
      section.items.forEach((question) => {
        lines.push(`${question.label}: ${answerText(question.id) || notAnswered}`);
      });
    });
    lines.push("", L("This is a reflective wellbeing record, not a diagnosis.", "Това е уелнес запис за самооценка, а не диагноза."));
    return lines.join("\n");
  }

  function buildResults() {
    const scores = calculateScores();
    const ordered = Object.entries(scores).sort((a, b) => a[1] - b[1]);
    const flag = safetyMessage();
    const summary = buildSummary(scores, ordered);
    const fullAnswers = fullAnswerTranscript();
    const emailUrl = `mailto:darina.tzaneva@gmail.com?subject=${encodeURIComponent(L("My Gut Assessment", "Моята оценка на храносмилането"))}&body=${encodeURIComponent(fullAnswers)}`;
    const whatsappUrl = `https://wa.me/919663060029?text=${encodeURIComponent(fullAnswers)}`;
    form.hidden = true;
    document.querySelector(".gut-assessment-header").hidden = true;
    results.hidden = false;
    results.innerHTML = `
      <header class="gut-results-head"><div><p class="eyebrow">${L("Your personal snapshot", "Твоят личен резултат")}</p><h2 id="gut-results-title">${L("A clearer place to begin.", "По-ясно място, от което да започнеш.")}</h2><p>${L("This is a reflection of your answers today, not a diagnosis or a fixed label.", "Това е отражение на отговорите ти днес, а не диагноза или постоянен етикет.")}</p></div><div class="gut-results-radar">${radar(scores)}</div></header>
      <div class="gut-flag gut-flag-${flag.level}"><span>${flag.level === "urgent" ? "!" : "i"}</span><div><h3>${flag.title}</h3><p>${flag.text}</p></div></div>
      <section class="gut-results-section"><p class="eyebrow">${L("Five areas", "Пет области")}</p><div class="gut-domain-grid">${Object.entries(scores).map(([key, score]) => `<article><div><span>${domainNames[key]}</span><strong>${score}<small>/100</small></strong></div><div class="gut-domain-meter"><span style="width:${score}%"></span></div><p>${score < 55 ? interpretation(key) : L("This area appears relatively supported in today’s answers. Keep noticing what helps it stay steady.", "Тази област изглежда сравнително подкрепена в днешните отговори. Продължи да наблюдаваш какво я поддържа стабилна.")}</p></article>`).join("")}</div></section>
      <section class="gut-results-section gut-priorities"><div><p class="eyebrow">${L("Your starting points", "Твоите отправни точки")}</p><h3>${L("Begin with the three areas asking for the most support.", "Започни с трите области, които искат най-много подкрепа.")}</h3></div><ol>${ordered.slice(0, 3).map(([key, score], index) => `<li><span>0${index + 1}</span><div><strong>${domainNames[key]}</strong><p>${interpretation(key)}</p></div></li>`).join("")}</ol></section>
      <section class="gut-results-section gut-seven-day"><p class="eyebrow">${L("A useful next step", "Полезна следваща стъпка")}</p><h3>${L("Observe for seven days before changing everything.", "Наблюдавай седем дни, преди да променяш всичко.")}</h3><p>${L("Once a day, note the time of meals, main foods, symptoms and their timing, bowel frequency and form, stress, sleep and anything unusual. Avoid starting a highly restrictive diet from this result alone.", "Веднъж дневно записвай часа на храненията, основните храни, симптомите и кога се появяват, честотата и формата на изхождането, стреса, съня и всичко необичайно. Не започвай силно ограничаващ режим само въз основа на този резултат.")}</p></section>
      <details class="gut-ayurveda"><summary>${L("Optional: a traditional Ayurvedic reflection", "По желание: традиционна аюрведична гледна точка")}</summary><p>${L("Traditional Ayurveda describes digestion through qualities such as variable, intense or slow. This can be a gentle prompt for observation, but it is not a medical classification and is kept separate from the evidence-informed safety guidance above.", "Традиционната аюрведа описва храносмилането чрез качества като променливо, интензивно или бавно. Това може да бъде нежна покана за наблюдение, но не е медицинска класификация и е отделено от насоките за безопасност по-горе.")}</p></details>
      <section class="gut-summary"><div><p class="eyebrow">${L("For your next conversation", "За следващия ти разговор")}</p><h3>${L("A summary you can take with you.", "Обобщение, което можеш да вземеш със себе си.")}</h3></div><textarea readonly data-gut-summary rows="10">${escapeHTML(summary)}</textarea></section>
      <section class="gut-results-section gut-full-answers"><div><p class="eyebrow">${L("Every answer", "Всички отговори")}</p><h3>${L("Your complete assessment record.", "Пълният запис на оценката ти.")}</h3><p class="gut-share-note">${L("Review everything here before sharing. Nothing is sent automatically; you decide whether to copy, email or send it to Darina on WhatsApp.", "Прегледай всичко тук преди споделяне. Нищо не се изпраща автоматично; ти решаваш дали да копираш, изпратиш по имейл или WhatsApp на Дарина.")}</p></div><textarea readonly data-gut-full-answers rows="24">${escapeHTML(fullAnswers)}</textarea></section>
      <div class="gut-result-actions"><button type="button" class="button button-light" data-copy-answers>${L("Copy all answers", "Копирай всички отговори")}</button><button type="button" class="button button-outline" data-share-answers>${L("Share all answers", "Сподели всички отговори")}</button><a class="button button-outline" href="${emailUrl}">${L("Email to Darina", "Изпрати по имейл на Дарина")}</a><a class="text-link" href="${whatsappUrl}" target="_blank" rel="noreferrer">${L("Send to Darina on WhatsApp", "Изпрати на Дарина по WhatsApp")} <span aria-hidden="true">↗</span></a><button type="button" class="button button-outline" data-print-results>${L("Save or print", "Запази или принтирай")}</button><button type="button" class="gut-restart" data-gut-restart>${L("Start again", "Започни отново")}</button></div>`;
    results.querySelector("[data-copy-answers]").addEventListener("click", async (event) => {
      await copyText(fullAnswers);
      event.currentTarget.textContent = L("Copied", "Копирано");
    });
    results.querySelector("[data-share-answers]").addEventListener("click", async (event) => {
      if (navigator.share) {
        try {
          await navigator.share({ title: L("My Gut Assessment", "Моята оценка на храносмилането"), text: fullAnswers });
          return;
        } catch (error) {
          if (error.name === "AbortError") return;
        }
      }
      await copyText(fullAnswers);
      event.currentTarget.textContent = L("Copied for sharing", "Копирано за споделяне");
    });
    results.querySelector("[data-print-results]").addEventListener("click", () => window.print());
    results.querySelector("[data-gut-restart]").addEventListener("click", () => {
      form.reset();
      form.querySelectorAll("[data-other-for]").forEach((node) => { node.hidden = true; });
      form.hidden = false; results.hidden = true; document.querySelector(".gut-assessment-header").hidden = false; showStep(0);
    });
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  showStep(0);
})();
