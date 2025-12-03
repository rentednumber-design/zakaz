'use client';

import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react';

type Language = 'kaz' | 'eng';

type LanguageContextType = {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  kaz: {
    // Navigation
    home: 'ҚОҒАМДЫҚ ҚОРҒАНСЫЗДАНДЫРУ',
    homeLink: 'ЕАСТЫ БЕТ',
    doctorant: 'ДОКТОРАНТ',
    services: 'ЗӘРТЕУ-ҚҰМЫСЫ',
    results: 'НӘТИЖЕЛЕР',

    // Auth
    login: 'КІРУ',
    signIn: 'Кіру',
    signInButton: 'Кіру',
    signInDescription: 'Тіркелгіге кіру',
    signInLoading: 'Кіру...',
    signUp: 'Тіркелу',
    email: 'Электрондық пошта',
    password: 'Құпия сөз',
    noAccount: 'Тіркелгіңіз жоқ па?',
    backToHome: 'Басты бетке оралу',

    // Admin
    adminPanel: 'Әкімші панелі',
    logout: 'Шығу',
    loggedInAs: 'Кіру атауы',

    // Language
    language: 'ҚАЗ',

    // About Page
    aboutProject: 'ЖОБА ТУРАЛЫ',
    aboutDescription: 'Бұл жоба Қазақстандағы су ресурстарын цифрландыруды көрсетеді, ғылыми зерттеулерді, интерактивті карталарды, аналитиканы және AI көмекшісінің мүмкіндіктерін біріктіреді.',

    // Objectives
    objectives: 'Мақсаты',
    objective1: 'Қазақстандағы су ресурстарын басқарудағы ғылыми зерттеулер мен цифрлық технологияларды көрсету.',
    objective2: 'Аймақтар бойынша деректерді, аналитикалық диаграммаларды және карталарды интерактивті түрде ұсыну.',
    objective3: 'Пайдаланушыларға AI көмекші арқылы сұрақ қою және ақпарат алу мүмкіндігін беру.',
    objective4: 'Деректерге рөлдік қолжетімділікті енгізу: кейбір ақпарат тек авторизацияланған пайдаланушыларға қолжетімді болу керек.',
    objective5: 'Барлық мазмұнды (текстер, деректер, карталар, графиктер, AI база) оңай жаңартуға мүмкіндік беру.',
    // After heroDescription4
    kazakhstanMap: 'ҚАЗАҚСТАН КАРТАСЫ',
    mapDescription: 'Қазақстанның 20 аймағын зерттеп, әр аймаққа арналған статистиканы көріңіз. Курсорды апар...',
    // Relevance
    relevance: 'Актуалдығы',
    relevance1: 'Су ресурстары Қазақстан үшін стратегиялық маңызды және тиімді басқаруды қажет етеді.',
    relevance2: 'Цифрландыру мен ғылыми зерттеулер шешімдерді жылдам және дәл қабылдауға мүмкіндік береді.',
    relevance3: 'Пайдаланушылар үшін ақпарат ашық, аналитикалық деректер қолжетімді болуы қажет.',
    footerText: 'Arpenov',
    footerTemplatePages: 'Паракшалар',
    footerSocial: 'Социалдық тармактар',
    footerTerms: 'Қолдануу қолдануу',
    footerPrivacy: 'Қолдануу қолдануу',
    aboutLink: 'Бірікім',
    mapLink: 'Картаны зерттеу',
    // Directions
    directions: 'Бағыттары',
    interactiveMap: 'Интерактивті карта',
    interactiveMapDesc: '20 аймақ бойынша статистикалық деректерді көрсету.',
    analyticsAndCharts: 'Аналитика мен графиктер',
    analyticsAndChartsDesc: 'уақыт бойынша өзгерістерді салыстыру және трендтерді визуалдау.',
    aiAssistant: 'AI көмекші',
    aiAssistantDesc: 'ғылыми материалдарға негізделген сұрақтарға жауап беру.',
    roleBasedAccess: 'Деректерге рөлдік қолжетімділік',
    roleBasedAccessDesc: 'ақпаратты тек авторизацияланған пайдаланушыларға беру.',
    documentsAndReports: 'Құжаттар мен есептер',
    documentsAndReportsDesc: 'жүктеу және көру рұқсаттарын басқару.',

    // Actions
    exploreMap: 'Картаны зерттеу',

    // Hero Section
    projectNameLine1: 'ARPENOV',
    projectNameLine2: 'PROJECT',
    heroDescription1: 'Вахбертен Абсенов. ҚР Президенті жанындағы',
    heroDescription2: 'Мемлекеттік басқару академиясының докторанты',
    heroDescription3: 'Докторлық диссертация тақырыбы. Цифрландыру тұжырымдамасы аясында',
    heroDescription4: 'су ресурстарын басқару құралдарын жетілдіру.',
  },
  eng: {
    // Navigation
    home: 'SOCIAL VULNERABILITY',
    homeLink: 'HOME',
    doctorant: 'DOCTORAL',
    services: 'SERVICES',
    results: 'RESULTS',

    // Auth
    login: 'LOGIN',
    signIn: 'Sign In',
    signInButton: 'Sign In',
    signInDescription: 'Sign in to your account',
    signInLoading: 'Signing in...',
    signUp: 'Sign Up',
    email: 'Email',
    password: 'Password',
    noAccount: 'Don\'t have an account?',
    backToHome: 'Back to home',

    // Admin
    adminPanel: 'Admin Panel',
    logout: 'Logout',
    loggedInAs: 'Logged in as',

    // Language
    language: 'ENG',
    aboutLink: 'About',
    mapLink: 'Map',
    // About Page
    aboutProject: 'ABOUT THE PROJECT',
    aboutDescription: 'This project demonstrates the digitalization of water resources in Kazakhstan, combining scientific research, interactive maps, analytics, and AI assistant capabilities.',

    // Objectives
    objectives: 'Objectives',
    objective1: 'Showcase scientific research and digital technologies in water resource management in Kazakhstan.',
    objective2: 'Provide interactive presentation of data, analytical diagrams, and maps by region.',
    objective3: 'Enable users to ask questions and receive information through an AI assistant.',
    objective4: 'Implement role-based data access: some information should only be available to authorized users.',
    objective5: 'Allow easy updating of all content (texts, data, maps, charts, AI database).',

    // Relevance
    relevance: 'Relevance',
    relevance1: 'Water resources are strategically important for Kazakhstan and require efficient management.',
    relevance2: 'Digitalization and scientific research enable faster and more accurate decision-making.',
    relevance3: 'Information should be accessible, and analytical data should be available to users.',

    // Directions
    directions: 'Directions',
    interactiveMap: 'Interactive Map',
    interactiveMapDesc: 'Display statistical data across 20 regions.',
    analyticsAndCharts: 'Analytics and Charts',
    analyticsAndChartsDesc: 'Compare changes over time and visualize trends.',
    aiAssistant: 'AI Assistant',
    aiAssistantDesc: 'Answer questions based on scientific materials.',
    roleBasedAccess: 'Role-Based Access',
    roleBasedAccessDesc: 'Provide information only to authorized users.',
    documentsAndReports: 'Documents and Reports',
    documentsAndReportsDesc: 'Manage download and view permissions.',
    footerText: 'Arpenov',
    footerTemplatePages: 'Template Pages',
    footerSocial: 'Social',
    footerTerms: 'Terms &amp; Conditions',
    footerPrivacy: 'Privacy Policy',
    // Actions
    exploreMap: 'Explore Map',

    // Hero Section
    projectNameLine1: 'ARPENOV',
    projectNameLine2: 'PROJECT',
    heroDescription1: 'Vakhberten Absenov. Doctoral student at the',
    heroDescription2: 'Academy of Public Administration under the President of the Republic of Kazakhstan',
    heroDescription3: 'PhD dissertation topic. Improving water resource management tools',
    heroDescription4: 'within the framework of digitalization concept.',
    // After heroDescription4
    kazakhstanMap: 'KAZAKHSTAN MAP',
    mapDescription: 'Explore 20 regions of Kazakhstan and view statistics for each region. Hover over...',
  },

};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('kaz');

  useEffect(() => {
    // Check for saved language preference in localStorage
    const savedLang = localStorage.getItem('language') as Language | null;
    if (savedLang && (savedLang === 'kaz' || savedLang === 'eng')) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'kaz' ? 'eng' : 'kaz';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = (key: string): string => {
    // @ts-ignore - We know the key exists in our translations
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
