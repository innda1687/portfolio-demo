/* Тексти головної сторінки трьома мовами. */
import type { Language } from "@/components/LanguageSwitcher";

export const BEHANCE = "https://www.behance.net/dianaluppu";
export const LINKEDIN = "https://www.linkedin.com/in/diana-luppu-190793200/";

export const EMAIL = "innda1687@gmail.com";

export const htmlLang: Record<Language, string> = { en: "en", dk: "da", ua: "uk" };

/* Назви інструментів однакові всіма мовами. */
export const designTools = ["Figma", "Photoshop", "Illustrator", "Adobe Creative Cloud"];
export const aiTools = ["Midjourney", "Claude", "Adobe Firefly", "Magnific AI"];

/* Відгуки англійською дослівно з макета: це оригінал. Переклади нижче, у recommendationTranslations. */
export const recommendations = [
  {
    tone: "sage",
    name: "Ariel S.",
    role: "Director of Growth · USA",
    highlight: "She listened carefully to feedback, paid close attention to detail and helped strengthen the final products.",
    text: "I had the opportunity to work with Diana when she was part of the Development team and collaborated with us on the designs for our products. She was a creative and thoughtful partner who could take our ideas and turn them into clear, polished visual designs. She listened carefully to feedback, paid close attention to detail, and helped strengthen the final products. Diana’s collaborative approach made working with her easy, and I would gladly recommend her to any team looking for a talented graphic designer.",
  },
  {
    tone: "plain",
    name: "Jan Høilund Christensen",
    role: "CEO - IOspect · Denmark",
    highlight: "Her keen eye for detail and ability to translate abstract concepts into visually captivating designs have greatly enhanced the aesthetic appeal and user experience of our products.",
    text: "Throughout her tenure, Diana has consistently demonstrated an exceptional level of creativity, skill, and dedication to her work, making her an invaluable asset to our team. Diana's talent as a designer shines through in every project she undertakes.",
  },
  {
    tone: "sand",
    name: "Jonas Skov Lykke",
    role: "IT Architect & Owner of SkovLykke Solutions · Denmark",
    highlight: "Diana has shown strong independence, reliability, and the ability to drive design tasks forward with minimal supervision.",
    text: "More recently, we collaborated on a project for a Danish school, where Diana designed a completely new website from scratch using Figma, with implementation in WordPress (Elementor). She quickly understood the needs, proposed multiple strong design directions, and iterated based on feedback – all while maintaining a high level of detail and usability.",
  },
] as const;

/* Переклади відгуків у тому ж порядку, що й recommendations. */
export const recommendationTranslations = {
  dk: [
    {
      role: "Director of Growth · USA",
      highlight: "Hun lyttede opmærksomt til feedback, havde stor sans for detaljen og var med til at styrke de færdige produkter.",
      text: "Jeg havde fornøjelsen af at arbejde sammen med Diana, da hun var en del af udviklingsteamet og samarbejdede med os om design til vores produkter. Hun var en kreativ og opmærksom samarbejdspartner, der kunne tage vores idéer og gøre dem til klare, gennemarbejdede visuelle designs. Hun lyttede opmærksomt til feedback, havde stor sans for detaljen og var med til at styrke de færdige produkter. Dianas samarbejdende tilgang gjorde det nemt at arbejde med hende, og jeg vil gerne anbefale hende til ethvert team, der søger en talentfuld grafisk designer.",
    },
    {
      role: "CEO - IOspect · Danmark",
      highlight: "Hendes skarpe øje for detaljer og evne til at oversætte abstrakte koncepter til visuelt fængende design har i høj grad forbedret æstetikken og brugeroplevelsen af vores produkter.",
      text: "Gennem hele hendes ansættelse har Diana konsekvent demonstreret en ekstraordinær grad af kreativitet, færdighed og dedikation til sit arbejde, hvilket gør hende til en uvurderlig ressource for vores team. Dianas talent som designer skinner igennem i hvert eneste projekt, hun påtager sig.",
    },
    {
      role: "IT-arkitekt og indehaver af SkovLykke Solutions · Danmark",
      highlight: "Diana har vist stor selvstændighed, pålidelighed og evne til at drive designopgaver fremad med minimal opfølgning.",
      text: "Senest samarbejdede vi om et projekt for en dansk skole, hvor Diana designede en helt ny hjemmeside fra bunden i Figma, implementeret i WordPress (Elementor). Hun forstod hurtigt behovene, foreslog flere stærke designretninger og arbejdede videre ud fra feedback – alt sammen med et højt niveau af detaljer og brugervenlighed.",
    },
  ],
  ua: [
    {
      role: "Director of Growth · США",
      highlight: "Вона уважно прислухалася до відгуків, пильнувала деталі й допомагала зробити кінцеві продукти сильнішими.",
      text: "Мені випала нагода працювати з Діаною, коли вона була в команді розробки й співпрацювала з нами над дизайном наших продуктів. Вона була креативним і вдумливим партнером, який умів перетворювати наші ідеї на ясні, довершені візуальні рішення. Вона уважно прислухалася до відгуків, пильнувала деталі й допомагала зробити кінцеві продукти сильнішими. Завдяки відкритості Діани до співпраці працювати з нею було легко, і я з радістю рекомендую її будь-якій команді, що шукає талановиту графічну дизайнерку.",
    },
    {
      role: "CEO - IOspect · Данія",
      highlight: "Її гостре око до деталей і вміння перетворювати абстрактні концепції на візуально привабливі рішення значно покращили естетику та користувацький досвід наших продуктів.",
      text: "Упродовж усієї роботи в нас Діана незмінно демонструвала винятковий рівень креативності, майстерності та відданості справі, що робить її безцінним членом нашої команди. Талант Діани як дизайнерки помітний у кожному проєкті, за який вона береться.",
    },
    {
      role: "IT-архітектор, власник SkovLykke Solutions · Данія",
      highlight: "Діана показала значну самостійність, надійність і здатність рухати дизайнерські завдання вперед з мінімальним наглядом.",
      text: "Нещодавно ми співпрацювали над проєктом для данської школи: Діана з нуля спроєктувала в Figma цілком новий сайт, який реалізували у WordPress (Elementor). Вона швидко зрозуміла потреби, запропонувала кілька сильних напрямів дизайну й доопрацьовувала їх за відгуками – і все це з високою увагою до деталей та зручності.",
    },
  ],
};

/* Роки, посади й назви компаній однакові всіма мовами. */
export const career = [
  { period: "2021 — 2026", title: "UX/UI Designer" },
  { period: "2022 — 2024", title: "Graphics & UX Specialist" },
  { period: "2019 — 2020", title: "Graphic Designer" },
  { period: "2012 — 2019", title: "Marketing & Design Specialist" },
];
export const careerYears = "2012 — 2026";
export const industries = "IT outsourcing / SaaS / Fintech / Edtech / E-commerce";

export const content = {
  en: {
    docTitle: "Diana Luppu — UX/UI & Brand Designer",
    /* Сторінка /contact. */
    contactPage: {
      docTitle: "Contact — Diana Luppu",
      introLabel: "Get in touch",
      formLabel: "Project request",
      title: "Contact",
      subtitle: "Tell me about your project or just write. I reply within one working day.",
      channelsLabel: "Ways to reach me",
      resume: "Resume (PDF)",
      copyEmail: "Copy email",
      copied: "Email copied",
      copyFailed: "Could not copy. Select the email above instead.",
      formTitle: "Or write here",
    },
    /* Сторінка /about: що додано до текстів головної. */
    about: {
      docTitle: "About — Diana Luppu",
      introLabel: "About me",
      experienceLabel: "Experience",
      experienceTitle: "Where I’ve worked",
      contactLabel: "Contact",
      globalTeamsText:
        "Turned business requirements into UX flows, wireframes, high-fidelity mockups and interactive prototypes. Worked with Product, Development and QA from concept to implementation, including aligning requirements and checking solutions before release. Collaborated with CRM, Affiliate and Performance teams on banners, landing pages and promo visuals. Iterated on stakeholder feedback, user insights and metrics. Used AI tools for ideas and lifestyle imagery adapted to different markets. Ran several projects at once on tight deadlines.",
    },
    nav: ["Work", "Reviews", "About", "Contact"],
    menu: "Menu",
    langLabel: "Language",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    emailMe: "Email me",
    seeWork: "See work",
    portraitAlt: "Portrait of Diana Luppu",
    role: "UX/UI & Brand Designer · Denmark · Ukraine",
    title: ["I make complex", "products look"],
    titleAccent: "clear and sell.",
    intro:
      "I work across a wide range of UX/UI design and visual communication projects, translating business requirements into intuitive user experiences and scalable design solutions. I've collaborated closely with Product, Development and QA teams to deliver end-to-end design solutions from initial concepts and user flows to high-fidelity prototypes and final implementation.",
    statusLabel: "Available now",
    statusTitle: ["Open to", "new projects"],
    statusText: "Freelance projects or full-time, remote: UX/UI, marketing design, landing pages and ad creatives.",
    expLabel: "Experience",
    expNum: "7+ yrs",
    expText: "60+ case studies across UX/UI, brand, and marketing, plus 30+ executive presentations.",
    designToolsLabel: "Design Tools",
    aiToolsLabel: "AI Tools",
    workLabel: "01 / Portfolio",
    workTitle: "Selected work",
    workAside: "Projects",
    reviewsLabel: "02 / Recommendations",
    reviewsTitle: "What colleagues say",
    reviewsAside: "3 recommendations",
    aboutLabel: "03 / About",
    aboutTitle: ["From editorial pages to digital products.", "Still designing for readers."],
    contactLabel: "04 / Contact",
    contactTitle: "Have a project in mind?",
    contactTitleAccent: "Let’s talk.",
    contactText: "Share what you’re building and where you need design help.",
    /* Тексти форми — чернетка всіма мовами: таблиці ще немає. */
    form: {
      labels: { name: "Name", email: "Email", message: "Message" },
      messageHint: "Up to 1000 characters.",
      bookCall: "Book intro call",
      sheetTitle: "Tell me what you’re working on",
      sheetText: "Write a few lines and I’ll reply by email.",
      close: "Close",
      sending: "Sending…",
      summaryTitle: "Check these fields",
      errorPrefix: "Error:",
      errors: {
        nameEmpty: "Enter your name",
        emailEmpty: "Enter your email",
        emailFormat: "Enter an email like name@example.com",
        messageEmpty: "Write a message",
        messageLong: "Shorten your message to 1000 characters",
      },
      success: "Thank you! Your request has been received.",
      failed: "Your request wasn't sent. Try again or email me directly.",
    },
    tagline: ["Clear ideas.", "Considered design."],
    storyLabel: "The story so far",
    aboutShort:
      "I’m a designer with more than seven years of experience in brand identity, digital products and visual communication. I work both strategically and hands-on, from research and concept to websites and prototypes.",
    aboutMore: "More about me",
    contactMore: "All contact options",
    story:
      "I’m a Designer with more than seven years of experience in brand identity, digital product design, graphic design and visual communication. With experience from Danish IT companies and international projects, I work both strategically and hands-on from research and concept development to final visual identities, websites, prototypes and graphic materials. I communicate fluently in English and work confidently in international and cross-functional teams.",
    jobs: [
      {
        place: "Global Teams, Denmark",
        text: "Collaborated closely with Product, Development and QA teams to deliver end-to-end design solutions from initial concepts and user flows to high-fidelity prototypes and final implementation.",
      },
      {
        place: "IOspect ApS, Denmark",
        text: "Produced visualizations for the clients' apps, websites and print materials, played a pivotal role in developing a new visual identity for the company.",
      },
      {
        place: "JVDR, Ukraine",
        text: "Created impactful product visuals and descriptions that enhance brand presence and increase sales on Amazon.",
      },
      {
        place: "Beauty Hub, Ukraine",
        text: "Designed visually appealing layouts for editorial articles, advertising spreads and covers, combining strong visual design with readability and consistent brand style.",
      },
    ],
    viewWork: "View",
    workTypes: {
      logo: "Logo design",
      packaging: "Packaging design",
      ecommerce: "E-commerce website redesign",
      dashboard: "Dashboard",
    },
  },
  dk: {
    docTitle: "Diana Luppu — UX/UI- og brand-designer",
    contactPage: {
      docTitle: "Kontakt — Diana Luppu",
      introLabel: "Kom i kontakt",
      formLabel: "Projektforespørgsel",
      title: "Kontakt",
      subtitle: "Fortæl om dit projekt eller skriv bare. Jeg svarer inden for én arbejdsdag.",
      channelsLabel: "Sådan når du mig",
      resume: "CV (PDF)",
      copyEmail: "Kopiér e-mail",
      copied: "E-mail kopieret",
      copyFailed: "Kunne ikke kopiere. Markér e-mailen ovenfor i stedet.",
      formTitle: "Eller skriv her",
    },
    about: {
      docTitle: "Om mig — Diana Luppu",
      introLabel: "Om mig",
      experienceLabel: "Erfaring",
      experienceTitle: "Hvor jeg har arbejdet",
      contactLabel: "Kontakt",
      globalTeamsText:
        "Omsatte forretningskrav til UX-flows, wireframes, high-fidelity-designs og interaktive prototyper. Arbejdede sammen med produkt-, udviklings- og QA-teams fra koncept til implementering, herunder afstemning af krav og kontrol af løsninger før release. Samarbejdede med CRM-, Affiliate- og Performance-teams om bannere, landingssider og promovisuelle materialer. Itererede på feedback fra interessenter, brugerindsigter og metrikker. Brugte AI-værktøjer til idéer og lifestyle-billeder tilpasset forskellige markeder. Styrede flere projekter samtidig under stramme deadlines.",
    },
    nav: ["Arbejde", "Anbefalinger", "Om mig", "Kontakt"],
    menu: "Menu",
    langLabel: "Sprog",
    toDark: "Skift til mørkt tema",
    toLight: "Skift til lyst tema",
    emailMe: "Skriv til mig",
    seeWork: "Se arbejde",
    portraitAlt: "Portræt af Diana Luppu",
    role: "UX/UI- og brand-designer · Danmark · Ukraine",
    title: ["Jeg gør komplekse", "produkter tydelige"],
    titleAccent: "og salgsklare.",
    intro:
      "Jeg arbejder med en bred vifte af projekter inden for UX/UI-design og visuel kommunikation, hvor jeg omsætter forretningskrav til intuitive brugeroplevelser og skalerbare designløsninger. Jeg har samarbejdet tæt med produkt-, udviklings- og QA-teams om at levere designløsninger hele vejen fra de første koncepter og brugerflows til high-fidelity-prototyper og endelig implementering.",
    statusLabel: "Ledig nu",
    statusTitle: ["Åben for", "nye projekter"],
    statusText: "Freelanceprojekter eller fuldtid, remote: UX/UI, marketingdesign, landingssider og reklamekreativer.",
    expLabel: "Erfaring",
    expNum: "7+ år",
    expText: "60+ casestudier inden for UX/UI, brand og marketing samt 30+ præsentationer for ledelsen.",
    designToolsLabel: "Designværktøjer",
    aiToolsLabel: "AI-værktøjer",
    workLabel: "01 / Portfolio",
    workTitle: "Udvalgte arbejder",
    workAside: "Projekter",
    reviewsLabel: "02 / Anbefalinger",
    reviewsTitle: "Hvad kolleger siger",
    reviewsAside: "3 anbefalinger",
    aboutLabel: "03 / Om mig",
    aboutTitle: ["Fra redaktionelle sider til digitale produkter.", "Jeg designer stadig for læserne."],
    contactLabel: "04 / Kontakt",
    contactTitle: "Har du et projekt i tankerne?",
    contactTitleAccent: "Lad os tale.",
    contactText: "Fortæl mig, hvad du bygger, og hvor du har brug for hjælp til design.",
    form: {
      labels: { name: "Navn", email: "E-mail", message: "Besked" },
      messageHint: "Højst 1000 tegn.",
      bookCall: "Book en introsamtale",
      sheetTitle: "Fortæl mig, hvad du arbejder på",
      sheetText: "Skriv et par linjer, så svarer jeg på e-mail.",
      close: "Luk",
      sending: "Sender…",
      summaryTitle: "Tjek disse felter",
      errorPrefix: "Fejl:",
      errors: {
        nameEmpty: "Skriv dit navn",
        emailEmpty: "Skriv din e-mail",
        emailFormat: "Skriv en e-mail som name@example.com",
        messageEmpty: "Skriv en besked",
        messageLong: "Forkort beskeden til højst 1000 tegn",
      },
      success: "Tak! Din forespørgsel er modtaget.",
      failed: "Din forespørgsel blev ikke sendt. Prøv igen, eller skriv direkte til min e-mail.",
    },
    tagline: ["Klare idéer.", "Gennemtænkt design."],
    storyLabel: "Historien indtil nu",
    aboutShort:
      "Jeg er designer med mere end syv års erfaring inden for brandidentitet, digitale produkter og visuel kommunikation. Jeg arbejder både strategisk og praktisk, fra research og koncept til hjemmesider og prototyper.",
    aboutMore: "Mere om mig",
    contactMore: "Alle kontaktmuligheder",
    story:
      "Jeg er designer med mere end syv års erfaring inden for brandidentitet, digitalt produktdesign, grafisk design og visuel kommunikation. Med erfaring fra danske it-virksomheder og internationale projekter arbejder jeg både strategisk og praktisk, fra research og konceptudvikling til færdige visuelle identiteter, hjemmesider, prototyper og grafiske materialer. Jeg kommunikerer flydende på engelsk og arbejder trygt i internationale og tværfaglige teams.",
    jobs: [
      {
        place: "Global Teams, Danmark",
        text: "Tæt samarbejde med produkt-, udviklings- og QA-teams om at levere designløsninger hele vejen fra de første koncepter og brugerflows til high-fidelity-prototyper og endelig implementering.",
      },
      {
        place: "IOspect ApS, Danmark",
        text: "Lavede visualiseringer til kundernes apps, hjemmesider og tryksager og spillede en central rolle i udviklingen af virksomhedens nye visuelle identitet.",
      },
      {
        place: "JVDR, Ukraine",
        text: "Skabte stærke produktvisualer og beskrivelser, der styrker brandet og øger salget på Amazon.",
      },
      {
        place: "Beauty Hub, Ukraine",
        text: "Designede indbydende layouts til redaktionelle artikler, annonceopslag og forsider med stærkt visuelt design, god læsbarhed og en ensartet brandstil.",
      },
    ],
    viewWork: "Se",
    workTypes: {
      logo: "Logodesign",
      packaging: "Emballagedesign",
      ecommerce: "Redesign af webshop",
      dashboard: "Dashboard",
    },
  },
  ua: {
    docTitle: "Діана Луппу — UX/UI- та бренд-дизайнерка",
    contactPage: {
      docTitle: "Контакти — Діана Луппу",
      introLabel: "Зв’язок",
      formLabel: "Заявка на проєкт",
      title: "Контакти",
      subtitle: "Розкажіть про проєкт або просто напишіть. Відповідаю протягом одного робочого дня.",
      channelsLabel: "Як зі мною зв’язатися",
      resume: "Резюме (PDF)",
      copyEmail: "Скопіювати пошту",
      copied: "Пошту скопійовано",
      copyFailed: "Не вдалося скопіювати. Виділіть пошту вище.",
      formTitle: "Або напишіть тут",
    },
    about: {
      docTitle: "Про мене — Діана Луппу",
      introLabel: "Про мене",
      experienceLabel: "Досвід",
      experienceTitle: "Де я працювала",
      contactLabel: "Контакти",
      globalTeamsText:
        "Перетворювала бізнес-вимоги на UX-флоу, вайрфрейми, hi-fi макети та інтерактивні прототипи. Працювала з командами Product, розробки та QA від концепції до реалізації, зокрема погоджувала вимоги й перевіряла рішення перед релізом. Співпрацювала з CRM-, Affiliate- та Performance-командами над банерами, лендингами й промовізуалами. Вносила правки за відгуками стейкхолдерів, інсайтами користувачів і метриками. Використовувала AI-інструменти для ідей і lifestyle-зображень з адаптацією під різні ринки. Вела кілька проєктів одночасно в стислі терміни.",
    },
    nav: ["Роботи", "Відгуки", "Про мене", "Контакти"],
    menu: "Меню",
    langLabel: "Мова",
    toDark: "Увімкнути темну тему",
    toLight: "Увімкнути світлу тему",
    emailMe: "Написати мені",
    seeWork: "Дивитись роботи",
    portraitAlt: "Портрет Діани Луппу",
    role: "UX/UI- та бренд-дизайнерка · Данія · Україна",
    title: ["Роблю складні", "продукти чіткими"],
    /* ­ — м'який перенос: на вузькому екрані слово ділиться як «затребу-ваними». */
    titleAccent: "й затребу­ваними.",
    intro:
      "Працюю з широким спектром проєктів з UX/UI-дизайну та візуальних комунікацій, перетворюючи бізнес-вимоги на інтуїтивний користувацький досвід і масштабовані дизайн-рішення. Тісно співпрацювала з командами Product, розробки та QA, створюючи дизайн-рішення повного циклу: від перших концепцій і користувацьких флоу до hi-fi прототипів і фінальної реалізації.",
    statusLabel: "Доступна зараз",
    statusTitle: ["Відкрита до", "нових проєктів"],
    statusText: "Фріланс-проєкти або фултайм, віддалено: UX/UI, маркетинговий дизайн, лендинги та рекламні креативи.",
    expLabel: "Досвід",
    expNum: "7+ років",
    expText: "60+ кейсів з UX/UI, бренду та маркетингу й понад 30 презентацій для топменеджменту.",
    designToolsLabel: "Інструменти дизайну",
    aiToolsLabel: "AI-інструменти",
    workLabel: "01 / Портфоліо",
    workTitle: "Вибрані роботи",
    workAside: "Проєкти",
    reviewsLabel: "02 / Рекомендації",
    reviewsTitle: "Що кажуть колеги",
    reviewsAside: "3 рекомендації",
    aboutLabel: "03 / Про мене",
    aboutTitle: ["Від редакційних сторінок до цифрових продуктів.", "Досі проєктую для читачів."],
    contactLabel: "04 / Контакти",
    contactTitle: "Маєте проєкт на думці?",
    contactTitleAccent: "Поговорімо.",
    contactText: "Розкажіть, що ви створюєте і де потрібна допомога з дизайном.",
    form: {
      labels: { name: "Ім’я", email: "Пошта", message: "Повідомлення" },
      messageHint: "До 1000 символів.",
      bookCall: "Замовити знайомчий дзвінок",
      sheetTitle: "Розкажіть, над чим працюєте",
      sheetText: "Напишіть кілька рядків, і я відповім поштою.",
      close: "Закрити",
      sending: "Надсилаю…",
      summaryTitle: "Перевірте ці поля",
      errorPrefix: "Помилка:",
      errors: {
        nameEmpty: "Напишіть своє ім’я",
        emailEmpty: "Напишіть свою пошту",
        emailFormat: "Напишіть пошту у форматі name@example.com",
        messageEmpty: "Напишіть повідомлення",
        messageLong: "Скоротіть повідомлення до 1000 символів",
      },
      success: "Дякую! Вашу заявку отримано.",
      failed: "Заявка не надіслалась. Спробуйте ще раз або напишіть мені на пошту.",
    },
    tagline: ["Чіткі ідеї.", "Продуманий дизайн."],
    storyLabel: "Моя історія",
    aboutShort:
      "Я дизайнерка з понад сімома роками досвіду в айдентиці, цифрових продуктах і візуальних комунікаціях. Працюю і стратегічно, і руками: від досліджень та концепції до сайтів і прототипів.",
    aboutMore: "Більше про мене",
    contactMore: "Усі способи зв’язку",
    story:
      "Я дизайнерка з понад сімома роками досвіду в айдентиці, дизайні цифрових продуктів, графічному дизайні та візуальних комунікаціях. Маю досвід роботи в данських IT-компаніях і на міжнародних проєктах, працюю і стратегічно, і руками: від досліджень та концепції до готових айдентик, сайтів, прототипів і графічних матеріалів. Вільно спілкуюся англійською й впевнено працюю в міжнародних кросфункціональних командах.",
    jobs: [
      {
        place: "Global Teams, Данія",
        text: "Тісно співпрацювала з командами Product, розробки та QA, створюючи дизайн-рішення повного циклу: від перших концепцій і користувацьких флоу до hi-fi прототипів і фінальної реалізації.",
      },
      {
        place: "IOspect ApS, Данія",
        text: "Створювала візуалізації для застосунків, сайтів і друкованих матеріалів клієнтів, відіграла ключову роль у розробці нової айдентики компанії.",
      },
      {
        place: "JVDR, Україна",
        text: "Створювала виразні візуали й описи товарів, які посилюють бренд і збільшують продажі на Amazon.",
      },
      {
        place: "Beauty Hub, Україна",
        text: "Верстала привабливі макети редакційних статей, рекламних розворотів та обкладинок, поєднуючи сильний візуал із читабельністю та єдиним стилем бренду.",
      },
    ],
    viewWork: "Дивитись",
    workTypes: {
      logo: "Дизайн логотипа",
      packaging: "Дизайн пакування",
      ecommerce: "Редизайн інтернет-магазину",
      dashboard: "Дашборд",
    },
  },
};
