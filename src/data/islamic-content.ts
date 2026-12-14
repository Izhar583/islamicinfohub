export type CategorySlug =
  | "quran"
  | "hadith"
  | "seerah"
  | "history"
  | "duas"
  | "lifestyle";

export interface CategoryTopic {
  title: string;
  subtitle: string;
  image: string;
  icon: "book" | "scroll" | "mosque" | "users" | "sparkles" | "compass";
  href: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  description: string;
  heroDescription: string;
  articleCountLabel: string;
  taglineLabel: string;
  image: string;
  icon: "quran" | "hadith" | "seerah" | "history" | "duas" | "lifestyle";
  topics: CategoryTopic[];
  atAGlance: {
    question: string;
    href: string;
  }[];
  featuredQuote: {
    text: string;
    source: string;
  };
}

export interface ArticleSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  shortTitle?: string;
  subtitle: string;
  excerpt: string;
  category: CategorySlug;
  categoryBadge: string;
  image: string;
  secondaryImage?: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  featuredOnHome?: boolean;
  featuredOnCategory?: boolean;
  popularOrder?: number;
  quickAnswer: {
    title: string;
    body: string;
  };
  arabicFeature?: {
    sectionTitle: string;
    arabic: string;
    translation: string;
    citation: string;
    fullSurahVerses?: {
      number: number;
      arabic: string;
      transliteration: string;
      translation: string;
    }[];
  };
  verseBreakdown?: {
    title: string;
    intro: string;
    items: {
      number: number;
      heading: string;
      description: string;
    }[];
  };
  calloutQuote?: {
    text: string;
    source: string;
  };
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  references: string[];
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "quran",
    name: "Quran",
    shortName: "Quran",
    heroTitlePrefix: "Explore the Holy",
    heroTitleHighlight: "Quran",
    description: "Tafsir, Surahs and Quranic teachings.",
    heroDescription:
      "Discover the teachings, meanings, wisdom, and guidance of the Holy Quran through carefully researched articles.",
    articleCountLabel: "45+ Articles",
    taglineLabel: "Guidance for Life",
    image: "/images/quran-rehal.jpg",
    icon: "quran",
    topics: [
      {
        title: "Quranic Surahs",
        subtitle: "Meanings and lessons",
        image: "/images/quran-rehal.jpg",
        icon: "book",
        href: "/articles/meaning-of-surah-al-fatihah",
      },
      {
        title: "Tafsir & Explanation",
        subtitle: "Understand the Quran",
        image: "/images/arabic-calligraphy.jpg",
        icon: "scroll",
        href: "/articles/understanding-ayatul-kursi",
      },
      {
        title: "Quranic Teachings",
        subtitle: "Guidance for life",
        image: "/images/hero-nabawi.jpg",
        icon: "mosque",
        href: "/articles/quranic-lessons-for-daily-life",
      },
      {
        title: "Quran & Prophets",
        subtitle: "Stories and lessons",
        image: "/images/hands-dua.jpg",
        icon: "users",
        href: "/articles/what-is-the-quran",
      },
      {
        title: "Important Verses",
        subtitle: "Key Ayat and benefits",
        image: "/images/quran-rehal.jpg",
        icon: "book",
        href: "/articles/benefits-of-quran-recitation",
      },
      {
        title: "Quranic Studies",
        subtitle: "Learning and reflection",
        image: "/images/tasbih-beads.jpg",
        icon: "sparkles",
        href: "/articles/how-to-understand-the-quran",
      },
    ],
    atAGlance: [
      {
        question: "What is the Holy Quran?",
        href: "/articles/what-is-the-quran",
      },
      {
        question: "How Many Surahs Are There?",
        href: "/articles/what-is-the-quran#structure",
      },
      {
        question: "What is Tafsir?",
        href: "/articles/how-to-understand-the-quran",
      },
      {
        question: "The Importance of the Quran",
        href: "/articles/importance-of-reading-the-quran",
      },
      {
        question: "Quranic Teachings",
        href: "/articles/quranic-lessons-for-daily-life",
      },
    ],
    featuredQuote: {
      text: "“Indeed, this Qur’an guides to that which is most suitable and gives good tidings to the believers who do righteous deeds.”",
      source: "Surah Al-Isra (17:9)",
    },
  },
  {
    slug: "hadith",
    name: "Hadith",
    shortName: "Hadith",
    heroTitlePrefix: "Authentic",
    heroTitleHighlight: "Hadith & Sunnah",
    description: "Authentic narrations and lessons.",
    heroDescription:
      "Explore authenticated sayings, actions, and approvals of Prophet Muhammad ﷺ preserved by classical scholars of Hadith.",
    articleCountLabel: "38+ Articles",
    taglineLabel: "Prophetic Wisdom",
    image: "/images/hadith-books.jpg",
    icon: "hadith",
    topics: [
      {
        title: "Sahih al-Bukhari",
        subtitle: "Methodology and gems",
        image: "/images/hadith-books.jpg",
        icon: "book",
        href: "/articles/introduction-to-sahih-al-bukhari",
      },
      {
        title: "Sahih Muslim",
        subtitle: "Authenticated narrations",
        image: "/images/arabic-calligraphy.jpg",
        icon: "scroll",
        href: "/articles/forty-hadith-of-imam-nawawi",
      },
      {
        title: "40 Hadith Nawawi",
        subtitle: "Foundational principles",
        image: "/images/quran-cover.jpg",
        icon: "sparkles",
        href: "/articles/forty-hadith-of-imam-nawawi",
      },
      {
        title: "Understanding Sunnah",
        subtitle: "Living the Prophetic way",
        image: "/images/hero-nabawi.jpg",
        icon: "mosque",
        href: "/articles/islamic-manners-in-daily-life",
      },
    ],
    atAGlance: [
      {
        question: "What makes a Hadith Sahih?",
        href: "/articles/introduction-to-sahih-al-bukhari",
      },
      {
        question: "The Six Major Hadith Books",
        href: "/articles/introduction-to-sahih-al-bukhari#kutub-al-sittah",
      },
      {
        question: "Why study Imam Nawawi's 40 Hadith?",
        href: "/articles/forty-hadith-of-imam-nawawi",
      },
      {
        question: "Role of Sunnah in Islamic Law",
        href: "/articles/introduction-to-sahih-al-bukhari#role-of-sunnah",
      },
    ],
    featuredQuote: {
      text: "“Actions are only by intentions, and every person shall only have that which they intended.”",
      source: "Sahih al-Bukhari & Sahih Muslim",
    },
  },
  {
    slug: "seerah",
    name: "Seerah",
    shortName: "Seerah",
    heroTitlePrefix: "The Noble",
    heroTitleHighlight: "Seerah",
    description: "Life and teachings of Prophet Muhammad ﷺ.",
    heroDescription:
      "Walk through the inspiring biography, compassion, leadership, and timeless character of the Final Messenger ﷺ.",
    articleCountLabel: "32+ Articles",
    taglineLabel: "Prophetic Character",
    image: "/images/hero-nabawi.jpg",
    icon: "seerah",
    topics: [
      {
        title: "Makkan Period",
        subtitle: "Patience & early revelation",
        image: "/images/kaabah-makkah.jpg",
        icon: "mosque",
        href: "/articles/life-and-character-of-prophet-muhammad",
      },
      {
        title: "Madinan Community",
        subtitle: "Brotherhood & justice",
        image: "/images/hero-nabawi.jpg",
        icon: "users",
        href: "/articles/life-and-character-of-prophet-muhammad#madinah",
      },
      {
        title: "Prophetic Character",
        subtitle: "Mercy to all worlds",
        image: "/images/islamic-lifestyle.jpg",
        icon: "sparkles",
        href: "/articles/islamic-manners-in-daily-life",
      },
      {
        title: "Lessons for Today",
        subtitle: "Wisdom in modern life",
        image: "/images/quran-rehal.jpg",
        icon: "compass",
        href: "/articles/life-and-character-of-prophet-muhammad#lessons",
      },
    ],
    atAGlance: [
      {
        question: "Who was Prophet Muhammad ﷺ?",
        href: "/articles/life-and-character-of-prophet-muhammad",
      },
      {
        question: "Why is Madinah called Al-Munawwarah?",
        href: "/articles/life-and-character-of-prophet-muhammad#madinah",
      },
      {
        question: "How did the Prophet treat others?",
        href: "/articles/islamic-manners-in-daily-life",
      },
    ],
    featuredQuote: {
      text: "“And We have not sent you, [O Muhammad], except as a mercy to the worlds.”",
      source: "Surah Al-Anbiya (21:107)",
    },
  },
  {
    slug: "history",
    name: "Islamic History",
    shortName: "History",
    heroTitlePrefix: "Explore",
    heroTitleHighlight: "Islamic History",
    description: "Important events and civilisations.",
    heroDescription:
      "Trace the sacred sanctuaries, pivotal milestones, scholarship, and enduring heritage of Islamic civilization.",
    articleCountLabel: "28+ Articles",
    taglineLabel: "Timeless Legacy",
    image: "/images/islamic-history.jpg",
    icon: "history",
    topics: [
      {
        title: "Sacred Kaabah",
        subtitle: "From Ibrahim (AS) onward",
        image: "/images/kaabah-makkah.jpg",
        icon: "mosque",
        href: "/articles/history-of-the-kaabah",
      },
      {
        title: "Masjid al-Haram",
        subtitle: "Heart of Muslim worship",
        image: "/images/islamic-history.jpg",
        icon: "compass",
        href: "/articles/history-of-the-kaabah#masjid-al-haram",
      },
      {
        title: "Golden Age of Learning",
        subtitle: "Scholars & preservation",
        image: "/images/hadith-books.jpg",
        icon: "book",
        href: "/articles/introduction-to-sahih-al-bukhari",
      },
      {
        title: "Prophetic Sanctuaries",
        subtitle: "Makkah, Madinah & Al-Quds",
        image: "/images/hero-nabawi.jpg",
        icon: "mosque",
        href: "/articles/life-and-character-of-prophet-muhammad",
      },
    ],
    atAGlance: [
      {
        question: "Who built the Kaabah?",
        href: "/articles/history-of-the-kaabah",
      },
      {
        question: "What is the significance of Zamzam?",
        href: "/articles/history-of-the-kaabah#ibrahim-legacy",
      },
      {
        question: "How was Hadith preserved historically?",
        href: "/articles/introduction-to-sahih-al-bukhari",
      },
    ],
    featuredQuote: {
      text: "“Indeed, the first House [of worship] established for mankind was that at Makkah — blessed and a guidance for the worlds.”",
      source: "Surah Aal-Imran (3:96)",
    },
  },
  {
    slug: "duas",
    name: "Duas & Supplications",
    shortName: "Duas",
    heroTitlePrefix: "Heartfelt",
    heroTitleHighlight: "Duas & Adhkar",
    description: "Daily duas and meanings.",
    heroDescription:
      "Learn authentic Prophetic and Quranic supplications with Arabic text, meanings, and spiritual reflections for daily life.",
    articleCountLabel: "40+ Articles",
    taglineLabel: "Heartfelt Worship",
    image: "/images/tasbih-beads.jpg",
    icon: "duas",
    topics: [
      {
        title: "The Power of Dua",
        subtitle: "Etiquette and acceptance",
        image: "/images/hands-dua.jpg",
        icon: "sparkles",
        href: "/articles/the-power-of-dua",
      },
      {
        title: "Morning & Evening Adhkar",
        subtitle: "Daily remembrance shield",
        image: "/images/tasbih-beads.jpg",
        icon: "book",
        href: "/articles/daily-morning-and-evening-adhkar",
      },
      {
        title: "Quranic Supplications",
        subtitle: "Rabbana Duas explained",
        image: "/images/quran-rehal.jpg",
        icon: "scroll",
        href: "/articles/meaning-of-surah-al-fatihah",
      },
      {
        title: "Duas in Ramadan",
        subtitle: "Nights of mercy",
        image: "/images/ramadan-crescent.jpg",
        icon: "mosque",
        href: "/articles/ramadan-virtues-and-blessings",
      },
    ],
    atAGlance: [
      {
        question: "What is the etiquette of making Dua?",
        href: "/articles/the-power-of-dua",
      },
      {
        question: "Best times for Dua acceptance",
        href: "/articles/the-power-of-dua#best-times",
      },
      {
        question: "Essential Morning & Evening Adhkar",
        href: "/articles/daily-morning-and-evening-adhkar",
      },
    ],
    featuredQuote: {
      text: "“And your Lord says, ‘Call upon Me; I will respond to you.’”",
      source: "Surah Ghafir (40:60)",
    },
  },
  {
    slug: "lifestyle",
    name: "Islamic Lifestyle",
    shortName: "Lifestyle",
    heroTitlePrefix: "Mindful",
    heroTitleHighlight: "Islamic Lifestyle",
    description: "Worship, manners and guidance.",
    heroDescription:
      "Practical guidance on Salah, Ramadan, noble character, family ethics, and cultivating mindfulness of Allah in everyday life.",
    articleCountLabel: "35+ Articles",
    taglineLabel: "Everyday Faith",
    image: "/images/islamic-lifestyle.jpg",
    icon: "lifestyle",
    topics: [
      {
        title: "Importance of Salah",
        subtitle: "Pillar of daily connection",
        image: "/images/hero-nabawi.jpg",
        icon: "mosque",
        href: "/articles/importance-of-salah-in-islam",
      },
      {
        title: "Virtues of Ramadan",
        subtitle: "Fasting & spiritual renewal",
        image: "/images/ramadan-crescent.jpg",
        icon: "sparkles",
        href: "/articles/ramadan-virtues-and-blessings",
      },
      {
        title: "Islamic Manners (Adab)",
        subtitle: "Kindness & integrity",
        image: "/images/islamic-lifestyle.jpg",
        icon: "users",
        href: "/articles/islamic-manners-in-daily-life",
      },
      {
        title: "Quranic Daily Habits",
        subtitle: "Living with reflection",
        image: "/images/quran-rehal.jpg",
        icon: "book",
        href: "/articles/quranic-lessons-for-daily-life",
      },
    ],
    atAGlance: [
      {
        question: "Why is Salah prayed five times daily?",
        href: "/articles/importance-of-salah-in-islam",
      },
      {
        question: "How to prepare spiritually for Ramadan",
        href: "/articles/ramadan-virtues-and-blessings",
      },
      {
        question: "Core Islamic manners toward family and neighbors",
        href: "/articles/islamic-manners-in-daily-life",
      },
    ],
    featuredQuote: {
      text: "“The most beloved of people to Allah are those who are most beneficial to people.”",
      source: "Prophetic Narration (Al-Mu’jam al-Awsat)",
    },
  },
];

export const ARTICLES: Article[] = [
  {
    slug: "meaning-of-surah-al-fatihah",
    title: "What Is the Meaning of Surah Al-Fatihah?",
    shortTitle: "Understanding Surah Al-Fatihah",
    subtitle:
      "Discover the meaning, significance and central message of the opening chapter of the Holy Quran.",
    excerpt:
      "Discover the meaning and significance of the opening chapter of the Holy Quran.",
    category: "quran",
    categoryBadge: "QURAN",
    image: "/images/quran-rehal.jpg",
    secondaryImage: "/images/islamic-lifestyle.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 24, 2025",
    updatedAt: "Apr 26, 2025",
    readTime: "8 min read",
    featuredOnHome: true,
    featuredOnCategory: true,
    popularOrder: 1,
    quickAnswer: {
      title: "Quick Answer: What Is Surah Al-Fatihah?",
      body: "Surah Al-Fatihah is the opening chapter of the Holy Quran. It consists of seven verses and expresses praise of Allah, His mercy, worship, and the request for guidance.",
    },
    arabicFeature: {
      sectionTitle: "Arabic Text and English Translation",
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      translation:
        "“In the name of Allah, the Most Gracious, the Most Merciful.”",
      citation: "(Surah Al-Fatihah: 1)",
      fullSurahVerses: [
        {
          number: 1,
          arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          transliteration: "Bismillāhir-Raḥmānir-Raḥīm",
          translation: "In the name of Allah, the Most Gracious, the Most Merciful.",
        },
        {
          number: 2,
          arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          transliteration: "Al-ḥamdu lillāhi Rabbil-‘ālamīn",
          translation: "All praise is due to Allah, Lord of all the worlds.",
        },
        {
          number: 3,
          arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
          transliteration: "Ar-Raḥmānir-Raḥīm",
          translation: "The Most Gracious, the Most Merciful.",
        },
        {
          number: 4,
          arabic: "مَالِكِ يَوْمِ الدِّينِ",
          transliteration: "Māliki yawmid-dīn",
          translation: "Master of the Day of Judgment.",
        },
        {
          number: 5,
          arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
          transliteration: "Iyyāka na‘budu wa iyyāka nasta‘īn",
          translation: "You alone we worship, and You alone we ask for help.",
        },
        {
          number: 6,
          arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
          transliteration: "Ihdinaṣ-ṣirāṭal-mustaqīm",
          translation: "Guide us to the straight path.",
        },
        {
          number: 7,
          arabic:
            "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
          transliteration:
            "Ṣirāṭal-ladhīna an‘amta ‘alayhim ghayril-maghḍūbi ‘alayhim wa laḍ-ḍāllīn",
          translation:
            "The path of those upon whom You have bestowed favor, not of those who have earned wrath nor of those who went astray.",
        },
      ],
    },
    verseBreakdown: {
      title: "Explanation of Each Verse",
      intro:
        "Each verse of Surah Al-Fatihah carries deep meaning and valuable lessons. Here is a simple explanation of its verses:",
      items: [
        {
          number: 1,
          heading: "Praise to Allah",
          description: "We begin by praising Allah, the Lord of all the worlds.",
        },
        {
          number: 2,
          heading: "His Mercy",
          description: "Allah is the Most Gracious, the Most Merciful.",
        },
        {
          number: 3,
          heading: "The Day of Judgment",
          description: "We acknowledge the Day of Resurrection.",
        },
        {
          number: 4,
          heading: "Our Worship",
          description: "We worship Allah alone and seek His help.",
        },
        {
          number: 5,
          heading: "The Straight Path",
          description: "We ask for guidance to the righteous path.",
        },
        {
          number: 6,
          heading: "Not the Path of Wrath",
          description: "Not the path of those who earned displeasure.",
        },
        {
          number: 7,
          heading: "Nor of the Lost",
          description: "Nor the path of those who went astray.",
        },
      ],
    },
    calloutQuote: {
      text: "“Surah Al-Fatihah is the greatest Surah in the Quran.”",
      source: "(Sahih Muslim)",
    },
    sections: [
      {
        id: "what-is-surah-al-fatihah",
        title: "What Is Surah Al-Fatihah?",
        paragraphs: [
          "Surah Al-Fatihah is the first chapter of the Holy Quran, consisting of seven verses. It is also known as “Umm al-Kitab” (The Mother of the Book) because it summarises the key teachings of Islam.",
          "This Surah is recited in every unit of Salah, making it the most important chapter in daily worship for every Muslim.",
        ],
      },
      {
        id: "meaning-of-surah-al-fatihah",
        title: "Meaning of Surah Al-Fatihah",
        paragraphs: [
          "The word Al-Fatihah literally means “The Opening.” It opens the Holy Quran both physically in order and spiritually as an introduction to the Creator’s relationship with humanity.",
          "The first half of the Surah affirms Allah’s majesty, universal Lordship, compassion, and sovereignty over the Hereafter. The middle verse forms a sacred covenant of exclusive worship and reliance, while the closing verses voice humanity’s deepest prayer: steadfast guidance.",
        ],
      },
      {
        id: "importance-in-salah",
        title: "Importance in Salah",
        paragraphs: [
          "Surah Al-Fatihah holds immense importance in Islam. It is recited in every Salah and is a means of seeking Allah’s guidance, mercy and help. It also teaches us to praise Allah, recognise His greatness, and rely on Him in all matters.",
          "In a famous Hadith Qudsi recorded in Sahih Muslim, Allah responds directly to the servant verse by verse during prayer, turning every unit of Salah into a living dialogue between the believer and the Creator.",
        ],
      },
      {
        id: "lessons-from-surah-al-fatihah",
        title: "Lessons from Surah Al-Fatihah",
        paragraphs: [
          "Beyond recitation, Surah Al-Fatihah shapes a Muslim’s worldview and daily character:",
        ],
        bullets: [
          {
            label: "Gratitude Before Requests",
            text: "We praise and thank Allah before asking for anything, nurturing humility and contentment.",
          },
          {
            label: "Balance of Hope and Accountability",
            text: "Reflecting on Allah’s mercy alongside the Day of Judgment keeps the heart balanced between hope and responsibility.",
          },
          {
            label: "Collective Prayer",
            text: "The Surah uses plural pronouns (‘we worship’, ‘guide us’), reminding believers that faith unites the entire community.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why is Surah Al-Fatihah called Umm al-Kitab?",
        answer:
          "Scholars explain that it is called Umm al-Kitab (The Mother of the Book) because it encapsulates the core themes of the entire Quran: Tawhid (oneness of Allah), divine mercy, accountability, worship, and seeking the straight path.",
      },
      {
        question: "How many times do Muslims recite Surah Al-Fatihah daily?",
        answer:
          "Across the five daily obligatory prayers (17 rak‘ahs in total), a Muslim recites Surah Al-Fatihah at least 17 times every day—and even more when including Sunnah and voluntary prayers.",
      },
      {
        question: "What are other names for Surah Al-Fatihah?",
        answer:
          "Among its well-known titles in classical Islamic scholarship are As-Sab‘ al-Mathani (The Seven Oft-Repeated Verses), Ash-Shifa (The Cure), and Al-Hamd (The Praise).",
      },
    ],
    references: [
      "The Holy Quran, Surah Al-Fatihah (1:1–7) and Surah Al-Hijr (15:87).",
      "Sahih al-Bukhari, Book of Tafsir & Book of Adhan.",
      "Sahih Muslim, Book of Prayer (Kitab as-Salah), Hadith on the Dialogue of Al-Fatihah.",
      "Ibn Kathir, Tafsir al-Qur’an al-‘Azim — Commentary on Surah Al-Fatihah.",
    ],
  },
  {
    slug: "life-and-character-of-prophet-muhammad",
    title: "The Life and Character of Prophet Muhammad ﷺ",
    subtitle:
      "Lessons in honesty, mercy, patience, and noble leadership for every Muslim.",
    excerpt: "Lessons for every Muslim.",
    category: "seerah",
    categoryBadge: "SEERAH",
    image: "/images/hero-nabawi.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 27, 2025",
    updatedAt: "Apr 28, 2025",
    readTime: "8 min read",
    featuredOnHome: true,
    quickAnswer: {
      title: "Quick Answer: The Character of Prophet Muhammad ﷺ",
      body: "Prophet Muhammad ﷺ was known even before prophethood as Al-Sadiq (The Truthful) and Al-Amin (The Trustworthy). His life exemplifies mercy, justice, humility, and devotion to Allah.",
    },
    calloutQuote: {
      text: "“And indeed, you are of a great moral character.”",
      source: "Surah Al-Qalam (68:4)",
    },
    sections: [
      {
        id: "early-life-and-trustworthiness",
        title: "Early Life and Trustworthiness in Makkah",
        paragraphs: [
          "Born in Makkah in 570 CE, Muhammad ﷺ grew up an orphan who earned deep respect throughout Quraysh for his integrity and fairness. Merchants entrusted him with their valuables long before the first revelation in the Cave of Hira.",
        ],
      },
      {
        id: "madinah",
        title: "Building a Compassionate Community in Madinah",
        paragraphs: [
          "Following the Hijrah to Madinah, the Prophet ﷺ established Masjid al-Nabawi as a center of worship, education, and mutual care. He united tribes through the Charter of Madinah, protecting dignity, neighborly rights, and justice.",
        ],
      },
      {
        id: "lessons",
        title: "Timeless Lessons from Prophetic Conduct",
        paragraphs: [
          "Aishah (may Allah be pleased with her) famously described his character as “the Quran,” meaning he lived every teaching of revelation in gentleness toward family, children, strangers, and even adversaries.",
        ],
        bullets: [
          {
            label: "Mercy in Strength",
            text: "At the peaceful opening of Makkah, he pardoned former enemies with remarkable magnanimity.",
          },
          {
            label: "Humility in Daily Routine",
            text: "He mended his own sandals, assisted his household, and greeted everyone warmly.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why do Muslims study the Seerah?",
        answer:
          "Studying the Seerah helps believers understand the context of Quranic revelations and provides a practical, compassionate human model for applying Islam in family, work, and society.",
      },
    ],
    references: [
      "The Holy Quran, Surah Al-Ahzab (33:21) and Surah Al-Qalam (68:4).",
      "Al-Mubarakpuri, Ar-Raheeq al-Makhtum (The Sealed Nectar).",
      "Sahih al-Bukhari, Book of Good Manners (Kitab al-Adab).",
    ],
  },
  {
    slug: "history-of-the-kaabah",
    title: "The History of the Kaabah",
    subtitle:
      "The sacred House of Allah in Makkah—from Prophet Ibrahim (AS) to the hearts of Muslims worldwide.",
    excerpt: "A sacred house for all humanity.",
    category: "history",
    categoryBadge: "KAABAH & MAKKAH",
    image: "/images/kaabah-makkah.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 25, 2025",
    updatedAt: "Apr 26, 2025",
    readTime: "7 min read",
    featuredOnHome: true,
    quickAnswer: {
      title: "Quick Answer: What Is the Kaabah?",
      body: "The Kaabah is the cubical sanctuary inside Masjid al-Haram in Makkah, rebuilt by Prophet Ibrahim (AS) and his son Isma‘il (AS) as a center of pure monotheistic worship and the Qiblah toward which Muslims face in Salah.",
    },
    calloutQuote: {
      text: "“And [mention] when Abraham was raising the foundations of the House and [with him] Ishmael, [saying], ‘Our Lord, accept [this] from us.’”",
      source: "Surah Al-Baqarah (2:127)",
    },
    sections: [
      {
        id: "ibrahim-legacy",
        title: "Prophet Ibrahim and Isma‘il (AS) Raising the Foundations",
        paragraphs: [
          "Islamic tradition teaches that the site of the Kaabah was designated from the earliest era of humanity, and later Prophet Ibrahim (AS) and his son Isma‘il (AS) raised its stone walls by Allah’s command.",
          "Nearby flows the blessed spring of Zamzam, a lasting reminder of Hajar’s unwavering trust in Allah’s provision.",
        ],
      },
      {
        id: "masjid-al-haram",
        title: "Masjid al-Haram and the Spiritual Unity of the Qiblah",
        paragraphs: [
          "During the prophetic mission in Madinah, revelation directed believers to face the Kaabah in every prayer. Five times daily, Muslims across every continent align physically toward one focal point, symbolizing unity in worship of the One Creator.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do Muslims worship the Kaabah itself?",
        answer:
          "No. Muslims worship Allah alone. The Kaabah serves strictly as the unified focal direction (Qiblah) for prayer and the sanctuary of Tawaf during Hajj and Umrah.",
      },
    ],
    references: [
      "The Holy Quran, Surah Al-Baqarah (2:125–127) and Surah Aal-Imran (3:96).",
      "Sahih al-Bukhari, Book of the Prophets.",
    ],
  },
  {
    slug: "understanding-ayatul-kursi",
    title: "What Is Ayatul Kursi?",
    shortTitle: "Understanding Ayatul Kursi",
    subtitle:
      "Exploring the Verse of the Throne (Surah Al-Baqarah 2:255), its sublime attributes of Allah, and its spiritual virtues.",
    excerpt:
      "Explore the meaning and virtues of the greatest verse in the Holy Quran.",
    category: "quran",
    categoryBadge: "QURAN",
    image: "/images/arabic-calligraphy.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 23, 2025",
    updatedAt: "Apr 25, 2025",
    readTime: "6 min read",
    featuredOnCategory: true,
    popularOrder: 2,
    quickAnswer: {
      title: "Quick Answer: What Is Ayatul Kursi?",
      body: "Ayatul Kursi is verse 255 of Surah Al-Baqarah. Prophet Muhammad ﷺ identified it as the greatest verse in the Book of Allah because it eloquently affirms Allah’s absolute life, sovereignty, knowledge, and protection.",
    },
    arabicFeature: {
      sectionTitle: "Opening Arabic Text and Translation",
      arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
      translation:
        "“Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence.”",
      citation: "(Surah Al-Baqarah: 255)",
    },
    sections: [
      {
        id: "themes-of-ayatul-kursi",
        title: "Central Themes of Ayatul Kursi",
        paragraphs: [
          "Structured around ten distinct phrases, Ayatul Kursi affirms that Allah neither slumbers nor sleeps, owns everything in the heavens and earth, and encompasses all creation with infinite knowledge while never tiring in preserving the universe.",
        ],
      },
      {
        id: "virtues-in-daily-life",
        title: "Sunnah Virtues of Reciting Ayatul Kursi",
        paragraphs: [
          "Authentic narrations encourage reciting Ayatul Kursi after each obligatory prayer, in the morning and evening, and before going to sleep for spiritual tranquility and divine protection.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why is it called the Verse of the Throne?",
        answer:
          "Because the word Kursi (Footstool/Throne of Sovereignty) appears in the verse, signifying the vastness of Allah’s dominion over the heavens and the earth.",
      },
    ],
    references: [
      "The Holy Quran, Surah Al-Baqarah (2:255).",
      "Sahih Muslim, Hadith of Ubayy ibn Ka‘b on the Greatest Verse.",
      "Sunan an-Nasa’i, Virtues of reciting Ayatul Kursi after obligatory prayers.",
    ],
  },
  {
    slug: "importance-of-reading-the-quran",
    title: "The Importance of Reading the Quran",
    subtitle:
      "How regular recitation and reflection illuminate the heart, refine character, and bring serenity.",
    excerpt:
      "Discover the spiritual rewards and inner peace gained through consistent recitation of the Quran.",
    category: "quran",
    categoryBadge: "QURAN",
    image: "/images/hero-nabawi.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 21, 2025",
    updatedAt: "Apr 23, 2025",
    readTime: "8 min read",
    featuredOnCategory: true,
    popularOrder: 3,
    quickAnswer: {
      title: "Quick Answer: Why Read the Quran Daily?",
      body: "Reading the Quran daily strengthens faith, earns immense reward for every letter recited, brings calm to anxious hearts, and anchors daily choices in divine guidance.",
    },
    calloutQuote: {
      text: "“The best among you are those who learn the Quran and teach it.”",
      source: "(Sahih al-Bukhari)",
    },
    sections: [
      {
        id: "healing-for-hearts",
        title: "Guidance and Healing for the Heart",
        paragraphs: [
          "Allah describes the Quran as a healing and mercy for believers. Setting aside even ten quiet minutes each morning with a reliable translation transforms busy routines into moments of clarity and gratitude.",
        ],
      },
      {
        id: "consistent-routine",
        title: "Building a Sustainable Daily Habit",
        paragraphs: [
          "Consistency outweighs volume. Reading a single page attentively after Fajr or before sleep builds lifelong familiarity with the Book of Allah.",
        ],
      },
    ],
    faqs: [
      {
        question: "What if someone struggles to read Arabic fluently?",
        answer:
          "Prophet Muhammad ﷺ gave glad tidings that the one who recites the Quran with difficulty and strives to learn it receives a double reward.",
      },
    ],
    references: [
      "The Holy Quran, Surah Yunus (10:57) & Surah Ar-Ra‘d (13:28).",
      "Sahih al-Bukhari, Book of the Virtues of the Quran.",
    ],
  },
  {
    slug: "quranic-lessons-for-daily-life",
    title: "Quranic Lessons for Daily Life",
    subtitle:
      "Practical wisdom from the Quran for patience, honesty, gratitude, and compassionate relationships.",
    excerpt:
      "Practical Quranic principles that nurture patience, kindness, and balance every day.",
    category: "quran",
    categoryBadge: "QURAN",
    image: "/images/quran-cover.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 19, 2025",
    updatedAt: "Apr 21, 2025",
    readTime: "7 min read",
    popularOrder: 4,
    quickAnswer: {
      title: "Quick Answer: Applying the Quran Today",
      body: "The Quran teaches practical daily ethics: speaking truthfully and kindly, showing gratitude in prosperity, practicing patience in hardship, honoring parents, and acting with fairness toward all.",
    },
    sections: [
      {
        id: "speech-and-honesty",
        title: "Mindful Speech and Integrity",
        paragraphs: [
          "Surah Al-Hujurat and Surah Luqman provide timeless guidance on avoiding backbiting, verifying news before sharing it, and speaking with gentleness and respect.",
        ],
      },
      {
        id: "patience-and-gratitude",
        title: "Patience (Sabr) and Gratitude (Shukr)",
        paragraphs: [
          "Through stories of the Prophets, the Quran reminds believers that ease follows hardship and gratitude multiplies blessings.",
        ],
      },
    ],
    faqs: [],
    references: [
      "The Holy Quran, Surah Luqman (31:12–19) & Surah Al-Hujurat (49:6–12).",
    ],
  },
  {
    slug: "what-is-the-quran",
    title: "What Is the Quran?",
    subtitle: "A complete guide to the Holy Book.",
    excerpt: "A complete guide to the Holy Book.",
    category: "quran",
    categoryBadge: "QURAN",
    image: "/images/quran-rehal.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 24, 2025",
    updatedAt: "Apr 24, 2025",
    readTime: "6 min read",
    quickAnswer: {
      title: "Quick Answer: What Is the Holy Quran?",
      body: "The Quran is the final divine revelation revealed by Allah to Prophet Muhammad ﷺ through Angel Jibril (AS) over 23 years, preserved verbatim in Arabic across 114 chapters (Surahs).",
    },
    sections: [
      {
        id: "structure",
        title: "Structure: 114 Surahs and 30 Juz",
        paragraphs: [
          "The Quran comprises 114 Surahs divided into 30 roughly equal sections (Juz) to facilitate reading the entire text within a month. Chapters revealed in Makkah emphasize faith, the Hereafter, and moral character, while Madinan chapters elaborate community ethics and worship.",
        ],
      },
      {
        id: "preservation",
        title: "Preservation Through Memory and Script",
        paragraphs: [
          "Since its revelation, millions of Muslims across generations have memorized the Quran cover to cover alongside rigorous written preservation.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many Surahs are in the Quran?",
        answer: "There are 114 Surahs in the Holy Quran, beginning with Surah Al-Fatihah and concluding with Surah An-Nas.",
      },
    ],
    references: [
      "The Holy Quran, Surah Al-Hijr (15:9) & Surah Al-Baqarah (2:2).",
    ],
  },
  {
    slug: "benefits-of-quran-recitation",
    title: "The Benefits of Quran Recitation",
    subtitle: "Spiritual and worldly blessings.",
    excerpt: "Spiritual and worldly blessings.",
    category: "quran",
    categoryBadge: "QURAN",
    image: "/images/hero-nabawi.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 22, 2025",
    updatedAt: "Apr 22, 2025",
    readTime: "7 min read",
    quickAnswer: {
      title: "Quick Answer: Blessings of Recitation",
      body: "Reciting the Quran brings tranquility (Sakinah), multiplies spiritual rewards for every letter, strengthens memory and focus, and intercedes for its devoted reader on the Day of Judgment.",
    },
    sections: [
      {
        id: "tranquility",
        title: "Inner Peace and Tranquility",
        paragraphs: [
          "“Unquestionably, by the remembrance of Allah hearts are assured.” (13:28). Reciting the Quran slowly with reflection slows down anxiety and centers the soul.",
        ],
      },
    ],
    faqs: [],
    references: [
      "Sahih Muslim, Book of Prayer of Travelers (Intercession of the Quran).",
      "Jami‘ at-Tirmidhi, Rewards for each letter recited.",
    ],
  },
  {
    slug: "how-to-understand-the-quran",
    title: "How to Understand the Quran",
    subtitle: "Simple steps for better understanding.",
    excerpt: "Simple steps for better understanding.",
    category: "quran",
    categoryBadge: "QURAN",
    image: "/images/quran-cover.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 20, 2025",
    updatedAt: "Apr 20, 2025",
    readTime: "6 min read",
    quickAnswer: {
      title: "Quick Answer: Steps to Understand the Quran",
      body: "Start with sincere intention, read a clear translation alongside trusted classical or modern Tafsir, learn the context of revelation (Asbab al-Nuzul), and reflect on how each passage applies to your life.",
    },
    sections: [
      {
        id: "what-is-tafsir",
        title: "What Is Tafsir and Why Does It Matter?",
        paragraphs: [
          "Tafsir is the scholarly explanation of the Quran grounded in Quranic cross-references, authentic Hadith, understanding of the Companions, and classical Arabic linguistics.",
        ],
      },
    ],
    faqs: [],
    references: [
      "The Holy Quran, Surah Muhammad (47:24) & Surah Sad (38:29).",
    ],
  },
  {
    slug: "importance-of-salah-in-islam",
    title: "The Importance of Salah in Islam",
    subtitle:
      "Understanding the second pillar of Islam and how five daily prayers anchor a believer’s day.",
    excerpt: "The daily pillar of connection with Allah.",
    category: "lifestyle",
    categoryBadge: "ISLAMIC LIFESTYLE",
    image: "/images/hero-nabawi.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 24, 2025",
    updatedAt: "Apr 25, 2025",
    readTime: "5 min read",
    quickAnswer: {
      title: "Quick Answer: Why Is Salah Central?",
      body: "Salah is the second pillar of Islam and the daily direct link between a believer and Allah, offering spiritual renewal, discipline, and protection from wrongdoing.",
    },
    sections: [
      {
        id: "five-daily-prayers",
        title: "Five Moments of Renewal Every Day",
        paragraphs: [
          "Distributed across dawn (Fajr), midday (Dhuhr), afternoon (Asr), sunset (Maghrib), and night (Isha), Salah interrupts worldly distraction so the heart remembers its true purpose.",
        ],
      },
    ],
    faqs: [],
    references: [
      "The Holy Quran, Surah Al-‘Ankabut (29:45) & Surah Ta-Ha (20:14).",
      "Sahih al-Bukhari, Book of Times of Prayer.",
    ],
  },
  {
    slug: "ramadan-virtues-and-blessings",
    title: "Ramadan: Its Virtues and Blessings",
    subtitle:
      "The month of fasting, Quran, generosity, and Laylatul Qadr explained clearly.",
    excerpt: "Fasting, reflection, and spiritual renewal.",
    category: "lifestyle",
    categoryBadge: "ISLAMIC LIFESTYLE",
    image: "/images/ramadan-crescent.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 22, 2025",
    updatedAt: "Apr 22, 2025",
    readTime: "6 min read",
    quickAnswer: {
      title: "Quick Answer: Why Is Ramadan Blessed?",
      body: "Ramadan is the ninth month of the Islamic lunar calendar in which the Quran was first revealed. Fasting cultivates Taqwa (God-consciousness), empathy for those in need, and self-discipline.",
    },
    sections: [
      {
        id: "month-of-quran",
        title: "The Month of the Quran and Laylatul Qadr",
        paragraphs: [
          "Ramadan culminates in the last ten nights containing Laylatul Qadr (The Night of Decree), described in the Quran as better than a thousand months.",
        ],
      },
    ],
    faqs: [],
    references: [
      "The Holy Quran, Surah Al-Baqarah (2:183–185) & Surah Al-Qadr (97:1–5).",
    ],
  },
  {
    slug: "the-power-of-dua",
    title: "The Power of Dua",
    subtitle:
      "How sincere supplication strengthens reliance on Allah and transforms difficulty into hope.",
    excerpt: "Etiquette, wisdom, and heartfelt reliance on Allah.",
    category: "duas",
    categoryBadge: "DUAS",
    image: "/images/hands-dua.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 20, 2025",
    updatedAt: "Apr 21, 2025",
    readTime: "5 min read",
    quickAnswer: {
      title: "Quick Answer: What Is Dua?",
      body: "Dua is personal supplication—turning directly to Allah with humility, gratitude, and hope. Prophet Muhammad ﷺ called Dua the very essence of worship.",
    },
    sections: [
      {
        id: "best-times",
        title: "Blessed Moments and Etiquette of Dua",
        paragraphs: [
          "Believers are encouraged to begin Dua with praise of Allah and blessings upon the Prophet ﷺ, especially during prostration (Sujud), the final third of the night, between Adhan and Iqamah, and while fasting.",
        ],
      },
    ],
    faqs: [],
    references: [
      "The Holy Quran, Surah Al-Baqarah (2:186) & Surah Ghafir (40:60).",
      "Jami‘ at-Tirmidhi, Chapters on Supplications.",
    ],
  },
  {
    slug: "islamic-manners-in-daily-life",
    title: "Islamic Manners in Daily Life",
    subtitle:
      "Cultivating truthfulness, humility, gentle speech, and kindness toward family and neighbors.",
    excerpt: "Noble character (Akhlaq) in everyday interactions.",
    category: "lifestyle",
    categoryBadge: "ISLAMIC LIFESTYLE",
    image: "/images/islamic-lifestyle.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 18, 2025",
    updatedAt: "Apr 18, 2025",
    readTime: "6 min read",
    quickAnswer: {
      title: "Quick Answer: What Are Islamic Manners (Adab)?",
      body: "Islamic manners reflect faith in action: honoring parents, treating neighbors kindly, fulfilling promises, controlling anger, and greeting others with peace (Salam).",
    },
    sections: [
      {
        id: "everyday-adab",
        title: "Faith and Good Character Are Inseparable",
        paragraphs: [
          "Prophet Muhammad ﷺ taught that nothing weighs heavier on the believer’s scale on the Day of Judgment than good character.",
        ],
      },
    ],
    faqs: [],
    references: [
      "Sunan Abi Dawud & Jami‘ at-Tirmidhi, Chapters on Righteousness and Good Conduct.",
    ],
  },
  {
    slug: "introduction-to-sahih-al-bukhari",
    title: "Understanding Sahih al-Bukhari & Hadith Preservation",
    subtitle:
      "How early Muslim scholars verified Prophetic narrations through chains of transmission (Isnad).",
    excerpt: "Discover the rigorous science of Hadith authentication.",
    category: "hadith",
    categoryBadge: "HADITH",
    image: "/images/hadith-books.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 17, 2025",
    updatedAt: "Apr 17, 2025",
    readTime: "8 min read",
    quickAnswer: {
      title: "Quick Answer: What Is Sahih al-Bukhari?",
      body: "Compiled by Imam Muhammad ibn Isma‘il al-Bukhari (d. 256 AH), Sahih al-Bukhari is universally regarded as the most authentic collection of Prophetic Hadith after the Holy Quran.",
    },
    sections: [
      {
        id: "kutub-al-sittah",
        title: "The Six Canonical Books (Kutub al-Sittah)",
        paragraphs: [
          "Alongside Sahih al-Bukhari stand Sahih Muslim, Sunan Abi Dawud, Jami‘ at-Tirmidhi, Sunan an-Nasa’i, and Sunan Ibn Majah—forming the foundational reference library of Hadith scholarship.",
        ],
      },
      {
        id: "role-of-sunnah",
        title: "The Role of Sunnah Alongside the Quran",
        paragraphs: [
          "The Sunnah explains, illustrates, and brings into living practice the commands of the Quran, such as how to perform Salah, give Zakah, and observe Hajj.",
        ],
      },
    ],
    faqs: [],
    references: [
      "Imam al-Bukhari, Al-Jami‘ al-Sahih.",
      "Ibn al-Salah, An Introduction to the Science of Hadith.",
    ],
  },
  {
    slug: "forty-hadith-of-imam-nawawi",
    title: "Lessons from the Forty Hadith of Imam al-Nawawi",
    subtitle:
      "A concise gateway to Islam’s foundational principles of sincerity, worship, and ethics.",
    excerpt: "Foundational Prophetic narrations every student of knowledge learns.",
    category: "hadith",
    categoryBadge: "HADITH",
    image: "/images/hadith-books.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 15, 2025",
    updatedAt: "Apr 15, 2025",
    readTime: "7 min read",
    quickAnswer: {
      title: "Quick Answer: Why Forty Hadith?",
      body: "Imam Yahya ibn Sharaf al-Nawawi gathered 42 comprehensive narrations that summarize the foundations of Islam, beginning with sincerity of intention and the Hadith of Jibril on Islam, Iman, and Ihsan.",
    },
    sections: [
      {
        id: "key-themes",
        title: "Core Pillars Covered in the Collection",
        paragraphs: [
          "From avoiding harm and speaking truthfully to caring for neighbors and purifying intentions, each Hadith offers a lifelong curriculum for personal growth.",
        ],
      },
    ],
    faqs: [],
    references: ["Imam al-Nawawi, Al-Arba‘in al-Nawawiyyah."],
  },
  {
    slug: "daily-morning-and-evening-adhkar",
    title: "Daily Morning & Evening Adhkar and Their Meanings",
    subtitle:
      "Anchor your day in remembrance of Allah with short authentic Prophetic remembrances.",
    excerpt: "Peaceful daily remembrances from the Sunnah.",
    category: "duas",
    categoryBadge: "DUAS",
    image: "/images/tasbih-beads.jpg",
    author: "IslamInfoHub Editorial Team",
    authorRole: "Islamic Research and Editorial",
    publishedAt: "Apr 14, 2025",
    updatedAt: "Apr 14, 2025",
    readTime: "6 min read",
    quickAnswer: {
      title: "Quick Answer: What Are Morning & Evening Adhkar?",
      body: "Adhkar are authentic phrases of praise, gratitude, and seeking protection taught by Prophet Muhammad ﷺ to be recited after Fajr and Asr each day.",
    },
    sections: [
      {
        id: "heart-shield",
        title: "Starting and Ending the Day with Gratitude",
        paragraphs: [
          "Reciting Al-Mu‘awwidhat (Surahs Al-Ikhlas, Al-Falaq, An-Nas), Ayatul Kursi, and Sayyid al-Istighfar brings serenity and spiritual resilience.",
        ],
      },
    ],
    faqs: [],
    references: [
      "Sa‘id ibn ‘Ali al-Qahtani, Hisn al-Muslim (Fortress of the Muslim).",
    ],
  },
];

export const TOPIC_DIRECTORIES = [
  {
    title: "The Holy Quran",
    slug: "/quran",
    icon: "quran" as const,
    image: "/images/quran-cover.jpg",
    links: [
      { label: "Read Quran Al-Majeed (114 Surahs)", href: "/quran" },
      { label: "Surah Al-Fatihah (The Opener)", href: "/quran/al-fatihah" },
      { label: "Surah Al-Baqarah (The Cow)", href: "/quran/al-baqarah" },
      { label: "Surah Ya-Sin (36)", href: "/quran/ya-sin" },
    ],
  },
  {
    title: "Hadith and Sunnah",
    slug: "/hadith",
    icon: "hadith" as const,
    image: "/images/hadith-books.jpg",
    links: [
      { label: "Sahih al-Bukhari (97 Books)", href: "/hadith/bukhari" },
      { label: "Sahih Muslim (57 Books)", href: "/hadith/muslim" },
      { label: "Sunan Abi Dawood (43 Books)", href: "/hadith/abudawud" },
      { label: "40 Hadith Imam al-Nawawi", href: "/hadith/nawawi" },
    ],
  },
  {
    title: "The Kaabah and Makkah",
    slug: "/history",
    icon: "mosque" as const,
    image: "/images/kaabah-makkah.jpg",
    links: [
      { label: "Three Sacred Sanctuaries", href: "/history#sacred-sanctuaries" },
      { label: "Rightly Guided Caliphs", href: "/history#rashidun" },
      { label: "Seerah in Makkah & Madinah", href: "/seerah" },
      { label: "Islamic Golden Age", href: "/history#scholarship-civilization" },
    ],
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(slug: CategorySlug): Article[] {
  return ARTICLES.filter((a) => a.category === slug);
}

export function getPopularQuranArticles(): Article[] {
  return ARTICLES.filter((a) => a.popularOrder !== undefined).sort(
    (a, b) => (a.popularOrder ?? 99) - (b.popularOrder ?? 99)
  );
}
