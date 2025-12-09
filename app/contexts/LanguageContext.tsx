'use client';

import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react';

type Language = 'kaz' | 'eng' | 'rus';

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
    chatPlaceholder: 'Сұрақ қоюды бастаңыз...',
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
    footerRightsReserved: 'Барлық құқықтар қорғалған',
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
    heroAuthorLabel: 'Жоба авторы:',
    heroAuthorName: 'Бақберген АБСЕНОВ',
    heroAuthorDesc: 'Қазақстан Республикасы Президентінің жанындағы Мемлекеттік басқару академиясының докторанты',
    heroTopicLabel: 'Докторлық жоба тақырыбы:',
    heroTopicTitle: 'Цифрландыру жағдайында су ресурстарын басқару құралдарын жетілдіру',
    heroBottomText: 'Аналитикалық деректер, ИИ модельдері және цифрлық шешімдер арқылы суды пайдалануды оңтайландыру бойынша ғылыми-технологиялық жоба',

    // About Author
    iAm: 'Мен —',
    authorName: 'Бақберген Абсенов',
    authorRole: 'Қазақстан Республикасының Су ресурстары және ирригация министрлігі директордың орынбасарымын.',
    authorGratitude: 'Бұл жобаға қызығушылық танытқаныңыз үшін алғысымды білдіремін. Қазіргі уақытта бұл сайт — менің докторлық диссертацияма арналған ғылыми платформам болып табылады.',
    authorResearch: 'Қазақстанның су ресурстарын цифрландыру бағытында ғылыми зерттеу жүргізіп келемін.',
    platformOffer: 'Бұл платформада сіз:',
    platformItem1: 'су саласындағы инновациялық технологиялар,',
    platformItem2: 'аналитикалық деректер мен визуализациялар,',
    platformItem3: 'жасанды интеллектке негізделген шешімдер туралы ақпарат таба аласыз.',
    futureVision: 'Су ресурстарын басқарудың болашағы — деректерге негізделген шешімдерде.',

    // News Section
    latestNews: 'ЖОБАНЫҢ СОҢҒЫ ЖАҢАЛЫҚТАРЫ',
    news1Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news1.jpg',
    news1Title: 'Су ресурстарын басқару жөніндегі жұмыстар',
    news1Desc: 'Қазақстанның әр аймағында су ресурстарын тиімді пайдалану жөніндегі зерттеулер жүргізілуде.',
    news2Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news2.jpg',
    news2Title: 'Мемлекеттік органдармен кездесу',
    news2Desc: 'Жоба аясында мемлекеттік органдармен және халықаралық сарапшылармен кездесулер өткізілді.',
    news3Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news3.jpg',
    news3Title: 'Семинар мен оқыту',
    news3Desc: 'Су ресурстарын басқару бойынша арнайы семинарлар мен оқыту іс-шаралары өткізілді.',

    // Project Purpose Section
    whyProjectNeeded: 'НЕЛІКТЕН БҰЛ ЖОБА ҚАЖЕТ?',
    projectPurposeDesc: 'Қазақстанда су ресурстарын тиімді басқару үшін заманауи цифрлық құралдар мен ғылыми зерттеулерді біріктіру қажет. Бұл жоба деректерді талдау, аналитика және AI технологияларын қолдану арқылы шешімдер қабылдауды жеңілдетеді.',
    benefit1Title: 'Деректерді интеграциялау',
    benefit1Desc: 'Барлық аймақтардан деректерді бір жүйеде жинау және талдау.',
    benefit2Title: 'Қауіпсіздік',
    benefit2Desc: 'Деректерге қауіпсіз қолжетімділік пен рөлдік басқару.',
    benefit3Title: 'Аналитика',
    benefit3Desc: 'Нақты уақыт режімінде трендтер мен болжамдарды визуалдау.',
    benefit4Title: 'Ынтымақтастық',
    benefit4Desc: 'Мамандар мен мекемелер арасында ақпарат алмасу.',

    // Regional Data Section
    regionalDataTitle: 'ҚАЗАҚСТАН АЙМАҚТАРЫ БОЙЫНША ДЕРЕКТЕР',
    regionalDataDesc: 'Қазақстанның 20 аймағы бойынша су ресурстарына қатысты интерактивті статистиканы зерттеңіз.',
    regionalDataHint: 'Толығырақ ақпарат алу үшін картаның аймақтарына курсорды апарыңыз',

    // AI Assistant Section
    aiAssistantTitle: 'ДЕРЕКТЕРДІ ТАЛДАУҒА АРНАЛҒАН AI КӨМЕКШІ',
    aiAssistantDescription: 'Біздің AI көмекші ғылыми материалдарға, деректерге және зерттеулерге негізделген сұрақтарға жауап береді. Су ресурстарын басқару туралы кез келген сұрақ қойыңыз.',
    aiFeature1: 'Ғылыми материалдарға негізделген жауаптар',
    aiFeature2: 'Нақты уақыт режімінде деректерді талдау',
    aiFeature3: 'Аймақтық статистика мен трендтер туралы ақпарат',
    tryAI: 'AI-ды сынап көру',

    // Future Directions Section
    futureDirectionsTitle: 'БҰЛ БОЛАШАҚ',
    direction1Title: 'Су ресурстарын басқару',
    direction1Desc: 'Су ресурстарын тиімді басқару үшін заманауи технологиялар мен ғылыми әдістерді қолдану.',
    direction2Title: 'Қолжетімділікті бақылау',
    direction2Desc: 'Деректерге қауіпсіз қолжетімділік және рөлдік басқару жүйесі.',
    direction3Title: 'Болжамдау',
    direction3Desc: 'AI және машиналық оқыту арқылы су ресурстарының болашақ жағдайын болжау.',
    direction4Title: 'Құралдарды жетілдіру',
    direction4Desc: 'Су ресурстарын басқару құралдарын үздіксіз жаңарту және жетілдіру.',

    // About Page
    aboutPageHeroDesc: 'Су ресурстарын басқару құралдарын жетілдіру жөніндегі кешенді зерттеу жобасы. Цифрландыру, ғылыми зерттеулер және заманауи технологиялар.',
    projectGoalsTitle: 'ЖОБАНЫҢ МАҚСАТЫ',
    aboutGoal1Title: 'Жобаның мақсаты',
    aboutGoal1Desc: 'Су ресурстарын басқару құралдарын жетілдіру, цифрлық технологияларды енгізу және тиімді басқару жүйесін құру. Аймақтық деректерді жинау, талдау және визуалдау арқылы шешім қабылдауды жеңілдету.',
    aboutGoal2Title: 'Өзектілігі',
    aboutGoal2Desc: 'Қазақстанда су ресурстары шектеулі және стратегиялық маңызды. Климаттық өзгерістер мен экономикалық даму жағдайында тиімді басқару қажеттілігі артуда. Цифрлық құралдар мен AI технологиялары дер кезінде шешім қабылдауға мүмкіндік береді.',
    scientificTasksTitle: 'ҒЫЛЫМИ МІНДЕТТЕР',
    scientificTask1: 'Су ресурстарын басқарудың қазіргі жағдайын талдау және проблемаларды анықтау',
    scientificTask2: 'Цифрлық құралдар мен технологияларды зерттеу және бейімдеу',
    scientificTask3: 'Аймақтық деректер базасын құру және интеграциялау',
    scientificTask4: 'AI көмекшісін әзірлеу және ғылыми материалдармен оқыту',
    scientificTask5: 'Басқару құралдарының тиімділігін бағалау және ұсыныстар әзірлеу',
    methodsTechnologiesTitle: 'ӘДІСТЕР МЕН ТЕХНОЛОГИЯЛАР',
    techMachineLearning: 'Машиналық оқыту',
    techBigData: 'Big Data аналитикасы',
    techGIS: 'ГАЖ картографиялау',
    techCloudComputing: 'Бұлтты есептеу',
    techAIChatbot: 'AI чат-бот',
    techMobileApps: 'Мобильді қосымшалар',
    teamMembersTitle: 'ЖОБАНЫҢ ҒЫЛЫМИ ЖЕТЕКШІЛЕРІ',
    teamMember1Name: 'Вахбертен ФАМИЛИЯ#1',
    teamMember1Title: 'Докторант, Академия ҚР Президенті жанындағы',
    teamMember1Org: 'Мемлекеттік басқару академиясы',
    teamMember2Name: 'Вахбертен ФАМИЛИЯ#2',
    teamMember2Title: 'Докторант, Академия ҚР Президенті жанындағы',
    teamMember2Org: 'Мемлекеттік басқару академиясы',

    // Chat Page
    chatTitle: 'Құжат көмекшісі',
    chatSubtitle: 'Жүктелген құжаттар бойынша сұрақтар қойыңыз.',
    chatStartPrompt: 'Сұрақ қоюды бастаңыз...',
    chatError: 'Кешіріңіз, қате орын алды.',
    chatGenericError: 'Кешіріңіз, бірдеңе дұрыс болмады.',
    chatWelcomeTitle: 'Сіздің цифрлық AI көмекшіңіз',
    chatWelcomeSubtitle: 'Сұраңыз, зерттеңіз, жасаңыз',
    suggestion1: 'Су ресурстары туралы не білесіз?',
    suggestion2: 'Жобаның мақсаты қандай?',
    suggestion3: 'Қазақстандағы су тапшылығы',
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
    footerRightsReserved: 'All rights reserved',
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
    heroAuthorLabel: 'Project Author:',
    heroAuthorName: 'Bakbergen ABSENOV',
    heroAuthorDesc: 'Doctoral student at the Academy of Public Administration under the President of the Republic of Kazakhstan',
    heroTopicLabel: 'Doctoral Project Topic:',
    heroTopicTitle: 'Improving water resource management tools in the context of digitalization',
    heroBottomText: 'Scientific and technological project to optimize water use through analytical data, AI models and digital solutions',

    // About Author
    iAm: 'I am',
    authorName: 'Bakbergen Absenov',
    authorRole: 'Deputy Director of the Ministry of Water Resources and Irrigation of the Republic of Kazakhstan.',
    authorGratitude: 'I express my gratitude for your interest in this project. Currently, this site is my scientific platform for my doctoral dissertation.',
    authorResearch: 'I have been conducting scientific research in the direction of digitalization of water resources in Kazakhstan.',
    platformOffer: 'On this platform you can find:',
    platformItem1: 'innovative technologies in the water sector,',
    platformItem2: 'analytical data and visualizations,',
    platformItem3: 'information about solutions based on artificial intelligence.',
    futureVision: 'The future of water resource management lies in data-driven decisions.',
    // After heroDescription4
    kazakhstanMap: 'KAZAKHSTAN MAP',
    mapDescription: 'Explore 20 regions of Kazakhstan and view statistics for each region. Hover over...',

    // News Section
    latestNews: 'LATEST NEWS ABOUT THE PROJECT',
    news1Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news1.jpg',
    news1Title: 'Water Resource Management Work',
    news1Desc: 'Research is being conducted on efficient use of water resources in each region of Kazakhstan.',
    news2Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news2.jpg',
    news2Title: 'Meeting with Government Agencies',
    news2Desc: 'Meetings were held with government agencies and international experts as part of the project.',
    news3Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news3.jpg',
    news3Title: 'Seminars and Training',
    news3Desc: 'Special seminars and training events on water resource management were conducted.',

    // Project Purpose Section
    whyProjectNeeded: 'WHY IS THIS PROJECT NEEDED?',
    projectPurposeDesc: 'Efficient water resource management in Kazakhstan requires combining modern digital tools with scientific research. This project facilitates decision-making through data analysis, analytics, and AI technologies.',
    benefit1Title: 'Data Integration',
    benefit1Desc: 'Collecting and analyzing data from all regions in one system.',
    benefit2Title: 'Security',
    benefit2Desc: 'Secure access to data and role-based management.',
    benefit3Title: 'Analytics',
    benefit3Desc: 'Visualizing trends and forecasts in real-time.',
    benefit4Title: 'Collaboration',
    benefit4Desc: 'Information exchange between specialists and institutions.',

    // Regional Data Section
    regionalDataTitle: 'DATA BY REGIONS OF KAZAKHSTAN',
    regionalDataDesc: 'Explore interactive statistics on water resources across 20 regions of Kazakhstan.',
    regionalDataHint: 'Hover over regions on the map for more information',

    // AI Assistant Section
    aiAssistantTitle: 'AI ASSISTANT FOR DATA ANALYSIS',
    aiAssistantDescription: 'Our AI assistant answers questions based on scientific materials, data, and research. Ask any question about water resource management.',
    aiFeature1: 'Answers based on scientific materials',
    aiFeature2: 'Real-time data analysis',
    aiFeature3: 'Information on regional statistics and trends',
    tryAI: 'Try AI',

    // Future Directions Section
    futureDirectionsTitle: 'THIS IS THE FUTURE',
    direction1Title: 'Water Resource Management',
    direction1Desc: 'Using modern technologies and scientific methods for efficient water resource management.',
    direction2Title: 'Access Control',
    direction2Desc: 'Secure data access and role-based management system.',
    direction3Title: 'Forecasting',
    direction3Desc: 'Predicting future water resource conditions through AI and machine learning.',
    direction4Title: 'Improving Tools',
    direction4Desc: 'Continuously updating and improving water resource management tools.',

    // About Page
    aboutPageHeroDesc: 'A comprehensive research project on improving water resource management tools. Digitalization, scientific research, and modern technologies.',
    projectGoalsTitle: 'PROJECT GOALS',
    aboutGoal1Title: 'Project Goal',
    aboutGoal1Desc: 'Improving water resource management tools, implementing digital technologies, and creating an efficient management system. Facilitating decision-making through collecting, analyzing, and visualizing regional data.',
    aboutGoal2Title: 'Relevance',
    aboutGoal2Desc: 'Water resources in Kazakhstan are limited and strategically important. In the context of climate change and economic development, the need for efficient management is increasing. Digital tools and AI technologies enable timely decision-making.',
    scientificTasksTitle: 'SCIENTIFIC TASKS',
    scientificTask1: 'Analyze the current state of water resource management and identify problems',
    scientificTask2: 'Research and adapt digital tools and technologies',
    scientificTask3: 'Build and integrate regional databases',
    scientificTask4: 'Develop AI assistant and train with scientific materials',
    scientificTask5: 'Evaluate the effectiveness of management tools and develop recommendations',
    methodsTechnologiesTitle: 'METHODS & TECHNOLOGIES',
    techMachineLearning: 'Machine Learning',
    techBigData: 'Big Data Analytics',
    techGIS: 'GIS Mapping',
    techCloudComputing: 'Cloud Computing',
    techAIChatbot: 'AI Chatbot',
    techMobileApps: 'Mobile Apps',
    teamMembersTitle: 'PROJECT SCIENTIFIC SUPERVISORS',
    teamMember1Name: 'Vakhberten SURNAME#1',
    teamMember1Title: 'Doctoral Student, Academy under the President of the RK',
    teamMember1Org: 'Academy of Public Administration',
    teamMember2Name: 'Vakhberten SURNAME#2',
    teamMember2Title: 'Doctoral Student, Academy under the President of the RK',
    teamMember2Org: 'Academy of Public Administration',

    // Chat Page
    chatTitle: 'Document Assistant',
    chatSubtitle: 'Ask questions about your uploaded documents.',
    chatPlaceholder: 'Ask a question...',
    chatStartPrompt: 'Start by asking a question...',
    chatError: 'Sorry, I encountered an error.',
    chatGenericError: 'Sorry, something went wrong.',
    chatWelcomeTitle: 'Your smart AI buddy for all things digital',
    chatWelcomeSubtitle: 'Ask, build, explore',
    suggestion1: 'What do you know about water resources?',
    suggestion2: 'What is the goal of the project?',
    suggestion3: 'Water scarcity in Kazakhstan',
  },
  rus: {
    // Navigation
    home: 'СОЦИАЛЬНАЯ УЯЗВИМОСТЬ',
    homeLink: 'ГЛАВНАЯ',
    doctorant: 'ДОКТОРАНТ',
    services: 'ИССЛЕДОВАНИЯ',
    results: 'РЕЗУЛЬТАТЫ',

    // Auth
    login: 'ВОЙТИ',
    signIn: 'Войти',
    signInButton: 'Войти',
    signInDescription: 'Войти в аккаунт',
    signInLoading: 'Вход...',
    signUp: 'Регистрация',
    email: 'Электронная почта',
    password: 'Пароль',
    noAccount: 'Нет аккаунта?',
    backToHome: 'Вернуться на главную',

    // Admin
    adminPanel: 'Панель администратора',
    logout: 'Выйти',
    loggedInAs: 'Вы вошли как',

    // Language
    language: 'РУС',
    aboutLink: 'О проекте',
    mapLink: 'Карта',
    footerRightsReserved: 'Все права защищены',

    // About Page
    aboutProject: 'О ПРОЕКТЕ',
    aboutDescription: 'Этот проект демонстрирует цифровизацию водных ресурсов в Казахстане, объединяя научные исследования, интерактивные карты, аналитику и возможности AI-ассистента.',

    // Objectives
    objectives: 'Цели',
    objective1: 'Демонстрация научных исследований и цифровых технологий в управлении водными ресурсами Казахстана.',
    objective2: 'Интерактивное представление данных, аналитических диаграмм и карт по регионам.',
    objective3: 'Возможность задавать вопросы и получать информацию через AI-ассистента.',
    objective4: 'Внедрение ролевого доступа к данным: часть информации доступна только авторизованным пользователям.',
    objective5: 'Возможность легкого обновления всего контента (тексты, данные, карты, графики, база AI).',

    // Relevance
    relevance: 'Актуальность',
    relevance1: 'Водные ресурсы стратегически важны для Казахстана и требуют эффективного управления.',
    relevance2: 'Цифровизация и научные исследования позволяют принимать решения быстрее и точнее.',
    relevance3: 'Информация должна быть доступной, аналитические данные - открытыми для пользователей.',

    // Directions
    directions: 'Направления',
    interactiveMap: 'Интерактивная карта',
    interactiveMapDesc: 'Отображение статистических данных по 20 регионам.',
    analyticsAndCharts: 'Аналитика и графики',
    analyticsAndChartsDesc: 'Сравнение изменений во времени и визуализация трендов.',
    aiAssistant: 'AI-ассистент',
    aiAssistantDesc: 'Ответы на вопросы на основе научных материалов.',
    roleBasedAccess: 'Ролевой доступ к данным',
    roleBasedAccessDesc: 'Предоставление информации только авторизованным пользователям.',
    documentsAndReports: 'Документы и отчеты',
    documentsAndReportsDesc: 'Управление правами на скачивание и просмотр.',
    footerText: 'Arpenov',
    footerTemplatePages: 'Страницы',
    footerSocial: 'Социальные сети',
    footerTerms: 'Условия использования',
    footerPrivacy: 'Политика конфиденциальности',

    // Actions
    exploreMap: 'Исследовать карту',

    // Hero Section
    heroAuthorLabel: 'Автор проекта:',
    heroAuthorName: 'Бакберген АБСЕНОВ',
    heroAuthorDesc: 'Докторант Академии государственного управления при Президенте Республики Казахстан',
    heroTopicLabel: 'Тема докторского проекта:',
    heroTopicTitle: 'Совершенствование инструментов управления водными ресурсами в условиях цифровизации',
    heroBottomText: 'Научно-технологический проект по оптимизации использования воды через аналитические данные, ИИ-модели и цифровые решения',

    // About Author
    iAm: 'Я —',
    authorName: 'Бакберген Абсенов',
    authorRole: 'Заместитель директора Министерства водных ресурсов и ирригации Республики Казахстан.',
    authorGratitude: 'Выражаю благодарность за интерес к этому проекту. В настоящее время этот сайт является моей научной платформой для докторской диссертации.',
    authorResearch: 'Я провожу научные исследования в направлении цифровизации водных ресурсов Казахстана.',
    platformOffer: 'На этой платформе вы можете найти:',
    platformItem1: 'инновационные технологии в водной отрасли,',
    platformItem2: 'аналитические данные и визуализации,',
    platformItem3: 'информацию о решениях на основе искусственного интеллекта.',
    futureVision: 'Будущее управления водными ресурсами — в решениях, основанных на данных.',
    kazakhstanMap: 'КАРТА КАЗАХСТАНА',
    mapDescription: 'Исследуйте 20 регионов Казахстана и просмотрите статистику по каждому региону. Наведите курсор...',

    // News Section
    latestNews: 'ПОСЛЕДНИЕ НОВОСТИ ПРОЕКТА',
    news1Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news1.jpg',
    news1Title: 'Работы по управлению водными ресурсами',
    news1Desc: 'Проводятся исследования по эффективному использованию водных ресурсов в каждом регионе Казахстана.',
    news2Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news2.jpg',
    news2Title: 'Встреча с государственными органами',
    news2Desc: 'В рамках проекта проведены встречи с государственными органами и международными экспертами.',
    news3Image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/news3.jpg',
    news3Title: 'Семинары и обучение',
    news3Desc: 'Проведены специальные семинары и обучающие мероприятия по управлению водными ресурсами.',

    // Project Purpose Section
    whyProjectNeeded: 'ЗАЧЕМ НУЖЕН ЭТОТ ПРОЕКТ?',
    projectPurposeDesc: 'Казахстан сталкивается с ростом дефицита воды и снижением эффективности её использования. Мы разрабатываем цифровые инструменты и аналитические модели, которые помогают точно отслеживать, прогнозировать и управлять водными ресурсами',
    benefit1Title: 'АНАЛИТИКА ВОДОПОЛЬЗОВАНИЯ',
    benefit1Desc: 'Сбор и анализ данных из всех регионов в единой системе.',
    benefit2Title: 'РЕГИОНАЛЬНЫЕ ДАННЫЕ ПО СТРАНЕ',
    benefit2Desc: 'Безопасный доступ к данным и ролевое управление.',
    benefit3Title: 'AI-ПОДДЕРЖКА РЕШЕНИЙ',
    benefit3Desc: 'Визуализация трендов и прогнозов в реальном времени.',
    benefit4Title: 'ЭФФЕКТИВНОЕ ВОДОУПРАВЛЕНИЕ',
    benefit4Desc: 'Обмен информацией между специалистами и учреждениями.',

    // Regional Data Section
    regionalDataTitle: 'ДАННЫЕ ПО РЕГИОНАМ КАЗАХСТАНА',
    regionalDataDesc: 'Исследуйте интерактивную статистику по водным ресурсам в 20 регионах Казахстана.',
    regionalDataHint: 'Наведите курсор на регионы карты для получения дополнительной информации',

    // AI Assistant Section
    aiAssistantTitle: 'AI-АССИСТЕНТ ДЛЯ АНАЛИЗА ДАННЫХ',
    aiAssistantDescription: 'Наш AI-ассистент отвечает на вопросы на основе научных материалов, данных и исследований. Задайте любой вопрос об управлении водными ресурсами.',
    aiFeature1: 'Ответы на основе научных материалов',
    aiFeature2: 'Анализ данных в реальном времени',
    aiFeature3: 'Информация о региональной статистике и трендах',
    tryAI: 'Попробовать AI',

    // Future Directions Section
    futureDirectionsTitle: 'ЭТО БУДУЩЕЕ',
    direction1Title: 'Управление водными ресурсами',
    direction1Desc: 'Использование современных технологий и научных методов для эффективного управления водными ресурсами.',
    direction2Title: 'Контроль доступа',
    direction2Desc: 'Безопасный доступ к данным и система ролевого управления.',
    direction3Title: 'Прогнозирование',
    direction3Desc: 'Прогнозирование будущего состояния водных ресурсов с помощью AI и машинного обучения.',
    direction4Title: 'Совершенствование инструментов',
    direction4Desc: 'Постоянное обновление и совершенствование инструментов управления водными ресурсами.',

    // About Page
    aboutPageHeroDesc: 'Комплексный исследовательский проект по совершенствованию инструментов управления водными ресурсами. Цифровизация, научные исследования и современные технологии.',
    projectGoalsTitle: 'ЦЕЛИ ПРОЕКТА',
    aboutGoal1Title: 'Цель проекта',
    aboutGoal1Desc: 'Совершенствование инструментов управления водными ресурсами, внедрение цифровых технологий и создание эффективной системы управления. Упрощение принятия решений через сбор, анализ и визуализацию региональных данных.',
    aboutGoal2Title: 'Актуальность',
    aboutGoal2Desc: 'Водные ресурсы в Казахстане ограничены и стратегически важны. В условиях изменения климата и экономического развития растет необходимость эффективного управления. Цифровые инструменты и AI-технологии позволяют своевременно принимать решения.',
    scientificTasksTitle: 'НАУЧНЫЕ ЗАДАЧИ',
    scientificTask1: 'Анализ текущего состояния управления водными ресурсами и выявление проблем',
    scientificTask2: 'Исследование и адаптация цифровых инструментов и технологий',
    scientificTask3: 'Создание и интеграция региональных баз данных',
    scientificTask4: 'Разработка AI-ассистента и обучение на научных материалах',
    scientificTask5: 'Оценка эффективности инструментов управления и разработка рекомендаций',
    methodsTechnologiesTitle: 'МЕТОДЫ И ТЕХНОЛОГИИ',
    techMachineLearning: 'Машинное обучение',
    techBigData: 'Аналитика Big Data',
    techGIS: 'ГИС-картографирование',
    techCloudComputing: 'Облачные вычисления',
    techAIChatbot: 'AI-чатбот',
    techMobileApps: 'Мобильные приложения',
    teamMembersTitle: 'НАУЧНЫЕ РУКОВОДИТЕЛИ ПРОЕКТА',
    teamMember1Name: 'Вахбертен ФАМИЛИЯ#1',
    teamMember1Title: 'Докторант, Академия при Президенте РК',
    teamMember1Org: 'Академия государственного управления',
    teamMember2Name: 'Вахбертен ФАМИЛИЯ#2',
    teamMember2Title: 'Докторант, Академия при Президенте РК',
    teamMember2Org: 'Академия государственного управления',

    // Chat Page
    chatTitle: 'Помощник по документам',
    chatSubtitle: 'Задавайте вопросы по загруженным документам.',
    chatPlaceholder: 'Задайте вопрос...',
    chatStartPrompt: 'Начните с вопроса...',
    chatError: 'Извините, произошла ошибка.',
    chatGenericError: 'Извините, что-то пошло не так.',
    chatWelcomeTitle: 'Ваш умный AI-помощник во всем цифровом',
    chatWelcomeSubtitle: 'Спрашивайте, исследуйте, создавайте',
    suggestion1: 'Что вы знаете о водных ресурсах?',
    suggestion2: 'Какова цель проекта?',
    suggestion3: 'Дефицит воды в Казахстане',
  },

};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('rus');

  useEffect(() => {
    // Check for saved language preference in localStorage
    const savedLang = localStorage.getItem('language') as Language | null;
    if (savedLang && (savedLang === 'kaz' || savedLang === 'eng' || savedLang === 'rus')) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    let newLang: Language;
    if (language === 'kaz') {
      newLang = 'rus';
    } else if (language === 'rus') {
      newLang = 'eng';
    } else {
      newLang = 'kaz';
    }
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
