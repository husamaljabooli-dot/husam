const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const langToggle = document.querySelector('.lang-toggle');
const themeButtons = document.querySelectorAll('.theme-btn');
const translatable = document.querySelectorAll('[data-i18n]');
const placeholders = document.querySelectorAll('[data-i18n-placeholder]');

function animateTransition(element, className, duration = 400) {
  if (!element) return;
  element.classList.add(className);
  window.setTimeout(() => element.classList.remove(className), duration);
}

const translations = {
  ar: {
    siteTitle: 'موقعي الشخصي | سيرة ذاتية وأعمال',
    brand: 'اسمي',
    navAbout: 'من أنا',
    navWorks: 'أعمالي',
    navResume: 'السيرة',
    navContact: 'تواصل',
    heroIntro: 'مرحباً بك في موقعي',
    heroTitle: 'أنا مطوِّر / مصمم / مبرمج شبكات',
    heroText: 'أقدم حلولاً رقمية مبتكرة، وأعرض مشاريع واضحة التصميم والتنفيذ. استعرض سيرتي الذاتية، واطلع على أعمالي الحديثة.',
    heroBtnProjects: 'عرض المشاريع',
    heroBtnResume: 'تحميل السيرة',
    heroNameLabel: 'مرحباً، أنا',
    heroName: 'حسام الجبولي',
    heroRole: 'خبير شبكات ومطور ويب أعمل على تحويل الأفكار إلى حلول تقنية متكاملة.',
    aboutTitleSpan: 'من أنا',
    aboutTitle: 'نبذة قصيرة عني',
    aboutText: 'أنا مطوّر مواقع إلكترونية أعمل على بناء واجهات قوية وسهلة الاستخدام، وأحب تحويل الأفكار إلى تجربة رقمية فعّالة. خبرتي تغطي التصميم، التطوير، وإدارة المشاريع التقنية.',
    statExperience: 'سنوات خبرة',
    statProjects: 'مشروع مكتمل',
    statFields: 'مجالات تخصص',
    skillsTitle: 'مهاراتي الرئيسية',
    skillUI: 'تصميم واجهات',
    skillDev: 'تطوير ويب',
    skillCMS: 'إدارة محتوى',
    worksTitleSpan: 'مشاريعي',
    worksTitle: 'أعمالي المميزة',
    project1Title: 'موقع تجاري',
    project1Text: 'تصميم متجر إلكتروني متجاوب مع صفحة منتجات منظمة وسهلة التصفح.',
    project2Title: 'لوحة تحكم',
    project2Text: 'نظام إدارة بيانات مع تقارير ورسوم بيانية توضيحية.',
    project3Title: 'منصة تعليمية',
    project3Text: 'منصة تدريب ودورات تفاعلية تدعم المستخدمين على مختلف الأجهزة.',
    resumeTitleSpan: 'السيرة',
    resumeTitle: 'المؤهلات والخبرة',
    resumeJobTitle: 'المسمى الوظيفي',
    resumeJobLabel: 'مطوّر واجهات / مصمم UX',
    resumeJobText: 'عملت على مشاريع متنوعة في القطاعين العام والخاص، مع تركيز على الجودة وتجربة المستخدم.',
    resumeQualificationTitle: 'المؤهلات',
    resumeQualificationLabel: 'دبلوم / شهادة تخصص',
    resumeQualificationText: 'دورات في تصميم التجربة، تطوير الويب، وتحسين الأداء.',
    resumeDownloadTitle: 'تحميل السيرة الذاتية',
    resumeDownloadText: 'يمكنك تحميل السيرة الذاتية بصيغة PDF كما في الملف المرفق، أو التواصل للحصول على نسخة مفصلة.',
    resumeDownloadBtn: 'تحميل السيرة',
    contactTitleSpan: 'تواصل معي',
    contactTitle: 'رسالة سريعة',
    contactText: 'إذا أعجبتك أعمالي أو أردت التعاون، يمكنك التواصل عبر البريد الإلكتروني أو الهاتف.',
    contactEmailLabel: 'البريد:',
    contactPhoneLabel: 'الهاتف:',
    formNameLabel: 'الاسم',
    formEmailLabel: 'البريد',
    formMessageLabel: 'الرسالة',
    formName: 'اكتب اسمك',
    formEmail: 'example@mail.com',
    formMessage: 'اكتب رسالتك',
    formButton: 'أرسل الآن',
    footerText: '© 2026 جميع الحقوق محفوظة'
  },
  en: {
    siteTitle: 'My Personal Website | Portfolio & Resume',
    brand: 'My Name',
    navAbout: 'About',
    navWorks: 'Work',
    navResume: 'Resume',
    navContact: 'Contact',
    heroIntro: 'Welcome to my website',
    heroTitle: 'I am a Developer / Designer / Network Programmer',
    heroText: 'I build creative digital solutions and showcase projects with clear design and execution. Explore my resume and recent work.',
    heroBtnProjects: 'View Projects',
    heroBtnResume: 'Download Resume',
    heroNameLabel: 'Hello, I am',
    heroName: 'Husam Aljabooli',
    heroRole: 'A network specialist and web developer turning ideas into integrated technical solutions.',
    aboutTitleSpan: 'About',
    aboutTitle: 'Short Biography',
    aboutText: 'I build strong, user-friendly web interfaces and enjoy turning ideas into effective digital experiences. My expertise covers design, development, and project delivery.',
    statExperience: 'Years of experience',
    statProjects: 'Completed projects',
    statFields: 'Areas of focus',
    skillsTitle: 'Core Skills',
    skillUI: 'UI Design',
    skillDev: 'Web Development',
    skillCMS: 'Content Management',
    worksTitleSpan: 'Projects',
    worksTitle: 'Featured Work',
    project1Title: 'E-commerce Website',
    project1Text: 'Responsive online store design with organized product pages for easy navigation.',
    project2Title: 'Admin Dashboard',
    project2Text: 'Data management system with reports and visual insights.',
    project3Title: 'Learning Platform',
    project3Text: 'Interactive training and course platform that works across devices.',
    resumeTitleSpan: 'Resume',
    resumeTitle: 'Skills & Experience',
    resumeJobTitle: 'Job Title',
    resumeJobLabel: 'Frontend Developer / UX Designer',
    resumeJobText: 'I worked on diverse projects in both public and private sectors, focusing on quality and user experience.',
    resumeQualificationTitle: 'Qualifications',
    resumeQualificationLabel: 'Diploma / Certificate',
    resumeQualificationText: 'Courses in UX design, web development, and performance optimization.',
    resumeDownloadTitle: 'Download Resume',
    resumeDownloadText: 'Download the resume PDF or contact me for a detailed version.',
    resumeDownloadBtn: 'Download Resume',
    contactTitleSpan: 'Contact',
    contactTitle: 'Quick Message',
    contactText: 'If you like my work or want to collaborate, feel free to contact me by email or phone.',
    contactEmailLabel: 'Email:',
    contactPhoneLabel: 'Phone:',
    formNameLabel: 'Name',
    formEmailLabel: 'Email',
    formMessageLabel: 'Message',
    formName: 'Enter your name',
    formEmail: 'example@mail.com',
    formMessage: 'Write your message',
    formButton: 'Send Message',
    footerText: '© 2026 All Rights Reserved'
  }
};

function setLanguage(lang) {
  const translation = translations[lang] || translations.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = translation.siteTitle;

  translatable.forEach(item => {
    const key = item.dataset.i18n;
    if (key && translation[key]) {
      item.textContent = translation[key];
    }
  });

  placeholders.forEach(item => {
    const key = item.dataset.i18nPlaceholder;
    if (key && translation[key]) {
      item.placeholder = translation[key];
    }
  });

  if (langToggle) {
    const nextLabel = lang === 'ar' ? 'Go to English' : 'الانتقال إلى العربية';
    const displayCode = lang === 'ar' ? 'EN' : 'AR';
    langToggle.textContent = displayCode;
    langToggle.setAttribute('aria-label', nextLabel);
    langToggle.setAttribute('title', nextLabel);
    animateTransition(langToggle, 'lang-transition', 350);
  }
  localStorage.setItem('siteLang', lang);
}

const savedLang = localStorage.getItem('siteLang') || 'ar';
setLanguage(savedLang);

function setTheme(theme) {
  const allowedThemes = ['dark', 'light', 'sunset'];
  const chosen = allowedThemes.includes(theme) ? theme : 'dark';
  document.body.dataset.theme = chosen;
  themeButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.theme === chosen));
  animateTransition(document.body, 'theme-transition', 400);
  localStorage.setItem('siteTheme', chosen);
}

const savedTheme = localStorage.getItem('siteTheme') || 'dark';
setTheme(savedTheme);

langToggle?.addEventListener('click', () => {
  const nextLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
  setLanguage(nextLang);
});

themeButtons.forEach(button => {
  button.addEventListener('click', () => {
    setTheme(button.dataset.theme);
  });
});

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
    }
  });
});

// EmailJS handler is now in emailjs-handler.js
