export interface SeerahChapter {
  id: string;
  era: string;
  yearLabel: string;
  title: string;
  arabicBadge: string;
  location: string;
  summary: string;
  paragraphs: string[];
  keyHighlights: string[];
}

export const SEERAH_CHAPTERS: SeerahChapter[] = [
  {
    id: "early-life",
    era: "Before Prophethood",
    yearLabel: "570 – 610 CE",
    title: "Birth, Orphanhood, and Al-Amin in Makkah",
    arabicBadge: "الصادق الأمين",
    location: "Makkah al-Mukarramah",
    summary:
      "Born into the noble Banu Hashim clan, Muhammad ﷺ grew up with profound integrity, earning the universal titles Al-Sadiq (The Truthful) and Al-Amin (The Trustworthy).",
    paragraphs: [
      "Prophet Muhammad ibn ‘Abdullah ﷺ was born in Makkah in the Year of the Elephant (c. 570 CE). His father ‘Abdullah passed away before his birth, and his mother Aminah bint Wahb passed away when he was six years old, leaving him in the loving care of his grandfather ‘Abd al-Muttalib and later his uncle Abu Talib.",
      "In his youth, he worked as a shepherd and later as a conscientious merchant. Impressed by his honesty and noble conduct during trade journeys to Syria, Sayyidah Khadijah bint Khuwaylid (may Allah be pleased with her) proposed marriage. Their 25-year partnership remained a sanctuary of mutual respect, mercy, and steadfast support.",
      "Even when settling disputes over placing the Black Stone (Hajar al-Aswad) during the rebuilding of the Kaabah, the leaders of Quraysh trusted his fairness without hesitation—placing the stone upon a cloak held by all clans together.",
    ],
    keyHighlights: [
      "Known across Makkah as Al-Sadiq (The Truthful) and Al-Amin (The Trustworthy).",
      "Participated in Hilf al-Fudul, a pact pledging to defend the oppressed and uphold justice.",
      "Practiced quiet contemplation (Tahannuth) in the Cave of Hira above Makkah.",
    ],
  },
  {
    id: "revelation",
    era: "Beginning of Prophethood",
    yearLabel: "610 CE",
    title: "The First Revelation in the Cave of Hira",
    arabicBadge: "اقْرَأْ بِاسْمِ رَبِّكَ",
    location: "Jabal al-Nour, Makkah",
    summary:
      "At age forty during Ramadan, Angel Jibril (AS) delivered the opening verses of Surah Al-‘Alaq, inaugurating the final revelation to humanity.",
    paragraphs: [
      "During the quiet nights of Ramadan in the Cave of Hira, Angel Jibril (AS) appeared and commanded: ‘Iqra’ (Read!). When the Prophet ﷺ replied that he could not read, the Angel embraced him and recited the opening five verses of Surah Al-‘Alaq: ‘Read in the name of your Lord who created—created man from a clinging substance.’",
      "Trembling from the weight of revelation, he returned home to Sayyidah Khadijah (RA), who comforted him with memorable words: ‘Never! By Allah, Allah will never disgrace you. You keep good relations with your kin, help the weak, honor guests, and assist those afflicted by calamity.’",
      "Soon after, Waraqah ibn Nawfal affirmed that the same Messenger who came to Musa (AS) had visited him, marking the dawn of 23 years of Quranic revelation.",
    ],
    keyHighlights: [
      "First believers: Khadijah (RA), Abu Bakr (RA), ‘Ali ibn Abi Talib (RA), and Zayd ibn Harithah (RA).",
      "Early Makkan revelations focused on Tawhid (Oneness of Allah), moral purity, compassion for the poor, and accountability in the Hereafter.",
    ],
  },
  {
    id: "makkan-perseverance",
    era: "Makkan Period",
    yearLabel: "613 – 622 CE",
    title: "Steadfastness, Abyssinia, Year of Sorrow & Al-Isra wal-Mi‘raj",
    arabicBadge: "الإسراء والمعراج",
    location: "Makkah & Al-Quds",
    summary:
      "Through mockery, boycott, and the loss of Khadijah and Abu Talib, the Prophet ﷺ responded with patience, sending vulnerable believers to safety and receiving the gift of five daily prayers.",
    paragraphs: [
      "When the call to worship Allah alone became public, Quraysh leaders responded with ridicule, social boycott in Shi‘b Abi Talib, and persecution of vulnerable Muslims such as Bilal ibn Rabah and the family of Yasir.",
      "To protect his followers, the Prophet ﷺ sent groups of Muslims to Abyssinia under the just Christian king Al-Najashi (Negus), where Ja‘far ibn Abi Talib eloquently summarized Islam’s teachings on truth, charity, and honoring Jesus and Mary.",
      "Following the Year of Sorrow—when both Khadijah (RA) and Abu Talib passed away—Allah comforted His Messenger with Al-Isra wal-Mi‘raj: the miraculous night journey to Masjid al-Aqsa and ascension through the heavens, where the five daily prayers (Salah) were prescribed.",
    ],
    keyHighlights: [
      "After harsh rejection in Ta’if, he refused to pray for their destruction and instead hoped for future generations of believers.",
      "The Pledges of ‘Aqabah with visitors from Yathrib opened the path to migration.",
    ],
  },
  {
    id: "hijrah-madinah",
    era: "Madinan Period",
    yearLabel: "622 CE (1 AH)",
    title: "The Hijrah & Founding the Community in Madinah",
    arabicBadge: "المدينة المنورة",
    location: "Madinah al-Munawwarah",
    summary:
      "The migration from Makkah to Madinah marks the beginning of the Islamic Hijri calendar, uniting Muhajirun and Ansar under brotherhood and constitutional justice.",
    paragraphs: [
      "Accompanied by Abu Bakr al-Siddiq (RA), the Prophet ﷺ migrated safely to Madinah, pausing at Quba to establish the first mosque in Islam before arriving in Madinah to joyful welcome.",
      "Upon arrival, he focused immediately on three pillars: constructing Masjid al-Nabawi as a center of worship and learning, pairing Makkan emigrants (Muhajirun) with Madinan hosts (Ansar) in brotherhood, and drafting the Charter of Madinah—a civic covenant securing mutual defense, religious freedom, and shared justice among diverse tribes.",
    ],
    keyHighlights: [
      "Established brotherhood (Mu’akhah) between Muhajirun and Ansar.",
      "Instituted the Adhan (call to prayer) and regular educational circles at Al-Suffah.",
    ],
  },
  {
    id: "milestones-makkah",
    era: "Consolidation & Mercy",
    yearLabel: "2 – 8 AH",
    title: "Trials, Hudaybiyyah & The Peaceful Opening of Makkah",
    arabicBadge: "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا",
    location: "Badr, Uhud, Hudaybiyyah & Makkah",
    summary:
      "Through defense at Badr, Uhud, and the Trench, the strategic Peace Treaty of Hudaybiyyah paved the way for the bloodless Opening of Makkah and universal amnesty.",
    paragraphs: [
      "Despite numerical disadvantage at Badr (2 AH), the Muslims stood firm through discipline and reliance upon Allah. Subsequent trials at Uhud (3 AH) and the Trench (5 AH) forged resilience and community solidarity.",
      "In 6 AH, the Treaty of Hudaybiyyah secured ten years of peace—described by the Quran as a ‘Clear Victory’—allowing Islam’s message to spread peacefully across Arabia.",
      "In 8 AH, when Quraysh allies breached the treaty, the Prophet ﷺ entered Makkah peacefully with 10,000 companions, bowed in humility, cleared the Kaabah of idols, and declared general amnesty to his former adversaries: ‘Go, for you are free.’",
    ],
    keyHighlights: [
      "Forgave longstanding enemies upon entering Makkah in total victory.",
      "Received delegations from tribes across the Arabian Peninsula in 9 AH (Year of Delegations).",
    ],
  },
  {
    id: "farewell-sermon",
    era: "Final Legacy",
    yearLabel: "10 – 11 AH (632 CE)",
    title: "The Farewell Pilgrimage & Lasting Message",
    arabicBadge: "حجة الوداع",
    location: "‘Arafat & Madinah",
    summary:
      "At Mount ‘Arafat before over 100,000 companions, Prophet Muhammad ﷺ proclaimed sacred human dignity, equality, and fidelity to the Quran and Sunnah.",
    paragraphs: [
      "During Hajjat al-Wada‘ (10 AH), the Prophet ﷺ delivered his timeless Farewell Sermon on the plains of ‘Arafat, declaring the sanctity of life, property, and honor, abolishing tribal arrogance and usury, and affirming the rights and mutual kindness owed between spouses.",
      "‘All mankind is from Adam and Eve. An Arab has no superiority over a non-Arab, nor does a non-Arab have superiority over an Arab; a white person has no superiority over a black person, nor a black over a white—except by piety and good action.’",
      "Soon after returning to Madinah, he passed from this world in 11 AH (632 CE) in the home of Sayyidah ‘Aishah (RA), leaving behind the Quran, his Sunnah, and a living example of mercy to all worlds.",
    ],
    keyHighlights: [
      "Affirmed universal human equality regardless of race or lineage.",
      "Entrusted the Ummah with two inseparable anchors: the Book of Allah and his Sunnah.",
    ],
  },
];

export const PROPHETIC_TRAITS = [
  {
    title: "Mercy & Gentleness (Rahmah)",
    description:
      "He never spoke harshly, smiled readily, showed special tenderness to children and the elderly, and forgave personal wrongs.",
  },
  {
    title: "Humility & Service",
    description:
      "He mended his own shoes, helped with household chores, sat among companions without pomp, and visited the sick regardless of status.",
  },
  {
    title: "Honesty & Trustworthiness",
    description:
      "Even bitter opponents left valuables in his safekeeping; upon migrating to Madinah, he instructed ‘Ali (RA) to return every trust.",
  },
  {
    title: "Devotion & Gratitude",
    description:
      "He stood in night prayer until his feet swelled; when asked why, he replied: ‘Should I not be a grateful servant?’",
  },
];

export interface HistorySectionData {
  id: string;
  era: string;
  title: string;
  arabicTitle: string;
  summary: string;
  highlights: { heading: string; detail: string }[];
}

export const HISTORY_SECTIONS: HistorySectionData[] = [
  {
    id: "sacred-sanctuaries",
    era: "Sacred Geography",
    title: "The Three Sacred Sanctuaries in Islam",
    arabicTitle: "الحرمان الشريفان والمسجد الأقصى",
    summary:
      "Islam honors three sacred mosques toward which spiritual journeys are uniquely blessed: Al-Masjid al-Haram in Makkah, Al-Masjid al-Nabawi in Madinah, and Al-Masjid al-Aqsa in Al-Quds.",
    highlights: [
      {
        heading: "Al-Masjid al-Haram & The Kaabah (Makkah)",
        detail:
          "The first House of worship built for humanity, raised by Prophets Ibrahim and Isma‘il (AS), serving as the unified Qiblah for Muslims worldwide.",
      },
      {
        heading: "Al-Masjid al-Nabawi (Madinah)",
        detail:
          "Built by Prophet Muhammad ﷺ and his companions upon arrival in 1 AH; houses the Rawdah and serves as a timeless center of worship and scholarship.",
      },
      {
        heading: "Al-Masjid al-Aqsa (Al-Quds / Jerusalem)",
        detail:
          "Islam’s first Qiblah and the sanctuary to which Prophet Muhammad ﷺ traveled during Al-Isra wal-Mi‘raj, blessed in the Quran (17:1).",
      },
    ],
  },
  {
    id: "rashidun",
    era: "11 – 40 AH (632 – 661 CE)",
    title: "The Rightly Guided Caliphs (Al-Khulafa al-Rashidun)",
    arabicTitle: "الخلفاء الراشدون",
    summary:
      "Following the passing of Prophet Muhammad ﷺ, his closest companions preserved unity, compiled the written Mushaf, and established public justice and administration.",
    highlights: [
      {
        heading: "Abu Bakr al-Siddiq (11–13 AH)",
        detail:
          "Stabilized the community after the Prophet’s passing and ordered the first unified written compilation of the Quran under Zayd ibn Thabit (RA).",
      },
      {
        heading: "‘Umar ibn al-Khattab (13–23 AH)",
        detail:
          "Established the Hijri calendar, public treasury (Bayt al-Mal), judiciary, and equitable welfare institutions across emerging provinces.",
      },
      {
        heading: "‘Uthman ibn ‘Affan (23–35 AH)",
        detail:
          "Standardized official copies of the Quranic Mushaf distributed across major Islamic centers to safeguard identical recitation worldwide.",
      },
      {
        heading: "‘Ali ibn Abi Talib (35–40 AH)",
        detail:
          "Renowned for deep wisdom, legal acumen, eloquent sermons, and steadfast devotion amidst profound communal trials.",
      },
    ],
  },
  {
    id: "scholarship-civilization",
    era: "Classical & Golden Era",
    title: "Preservation of Knowledge & Islamic Civilization",
    arabicTitle: "حضارة العلم والمعرفة",
    summary:
      "Inspired by the Quranic call to seek knowledge and reflect on creation, Muslim scholars preserved Hadith, jurisprudence, medicine, astronomy, and literature across historic cities.",
    highlights: [
      {
        heading: "Centers of Learning",
        detail:
          "Masjid al-Nabawi, Bayt al-Hikmah in Baghdad, Al-Azhar in Cairo, Al-Qarawiyyin in Fez (founded by Fatima al-Fihri), and Cordoba in Al-Andalus.",
      },
      {
        heading: "Pioneers of Sciences",
        detail:
          "Figures such as Al-Khwarizmi (algebra), Ibn Sina (medicine), Ibn al-Haytham (optics & scientific method), and Al-Biruni contributed enduring advancements.",
      },
      {
        heading: "Hadith & Legal Tradition",
        detail:
          "Six canonical Hadith compilers and the major schools of Fiqh preserved prophetic teachings with rigorous chain verification (Isnad).",
      },
    ],
  },
];

export type DuaCategory =
  | "Morning & Evening"
  | "Quranic Rabbana"
  | "Salah & Mosque"
  | "Forgiveness"
  | "Peace & Relief"
  | "Parents & Family";

export interface DuaItem {
  id: string;
  category: DuaCategory;
  title: string;
  arabic: string;
  transliteration: string;
  english: string;
  urdu: string;
  source: string;
  repeatNote?: string;
}

export const DUA_CATEGORIES: DuaCategory[] = [
  "Morning & Evening",
  "Quranic Rabbana",
  "Salah & Mosque",
  "Forgiveness",
  "Peace & Relief",
  "Parents & Family",
];

export const AUTHENTIC_DUAS: DuaItem[] = [
  {
    id: "sayyid-al-istighfar",
    category: "Morning & Evening",
    title: "Sayyid al-Istighfar (Master Supplication for Forgiveness)",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allāhumma Anta Rabbī lā ilāha illā Anta, khalaqtanī wa ana ‘abduka, wa ana ‘alā ‘ahdika wa wa‘dika mastaṭa‘tu, a‘ūdhu bika min sharri mā ṣana‘tu, abū’u laka bi-ni‘matika ‘alayya wa abū’u bi-dhanbī faghfir lī fa-innahu lā yaghfirudh-dhunūba illā Anta.",
    english:
      "O Allah, You are my Lord; there is no deity worthy of worship except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favors upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.",
    urdu:
      "اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، میں اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے کیے ہوئے برے اعمال کے شر سے تیری پناہ مانگتا ہوں، تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا اعتراف کرتا ہوں، پس مجھے بخش دے کیونکہ تیرے سوا گناہوں کو معاف کرنے والا کوئی نہیں۔",
    source: "Sahih al-Bukhari (6306)",
    repeatNote: "Morning & Evening (1x)",
  },
  {
    id: "bismillah-protection",
    category: "Morning & Evening",
    title: "Protection Against Every Harm",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillāhil-ladhī lā yaḍurru ma‘as-mihi shay’un fil-arḍi wa lā fis-samā’i wa Huwas-Samī‘ul-‘Alīm.",
    english:
      "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.",
    urdu:
      "اس اللہ کے نام سے جس کے نام کی برکت سے زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ خوب سننے والا، سب کچھ جاننے والا ہے۔",
    source: "Sunan Abi Dawud (5088), Jami‘ at-Tirmidhi (3388)",
    repeatNote: "Morning & Evening (3x)",
  },
  {
    id: "hasbunallah",
    category: "Morning & Evening",
    title: "Sufficiency & Reliance Upon Allah",
    arabic:
      "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    transliteration:
      "Ḥasbiyallāhu lā ilāha illā Huwa ‘alayhi tawakkaltu wa Huwa Rabbul-‘Arshil-‘Aẓīm.",
    english:
      "Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.",
    urdu:
      "میرے لیے اللہ کافی ہے، اس کے سوا کوئی معبود نہیں، میں نے اسی پر بھروسہ کیا اور وہی عرشِ عظیم کا مالک ہے۔",
    source: "Surah At-Tawbah (9:129) / Sunan Abi Dawud (5081)",
    repeatNote: "Morning & Evening (7x)",
  },
  {
    id: "rabbana-atina",
    category: "Quranic Rabbana",
    title: "Goodness in This World & the Hereafter",
    arabic:
      "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ‘adhāban-nār.",
    english:
      "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    urdu:
      "اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی دے، اور ہمیں آگ کے عذاب سے بچا۔",
    source: "Surah Al-Baqarah (2:201) & Sahih al-Bukhari (6389)",
  },
  {
    id: "rabbana-steadfast",
    category: "Quranic Rabbana",
    title: "Steadfastness of the Heart",
    arabic:
      "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ",
    transliteration:
      "Rabbanā lā tuzigh qulūbanā ba‘da idh hadaytanā wa hab lanā mil-ladunka raḥmatan innaka Antal-Wahhāb.",
    english:
      "Our Lord, let not our hearts deviate after You have guided us, and grant us mercy from Yourself. Indeed, You are the Bestower.",
    urdu:
      "اے ہمارے رب! جب تو نے ہمیں ہدایت دے دی ہے تو اس کے بعد ہمارے دلوں کو ٹیڑھا نہ کر، اور ہمیں اپنے پاس سے رحمت عطا فرما، بے شک تو ہی بہت عطا کرنے والا ہے۔",
    source: "Surah Aal-Imran (3:8)",
  },
  {
    id: "rabbi-zidni-ilma",
    category: "Quranic Rabbana",
    title: "Increase in Beneficial Knowledge",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    transliteration: "Rabbi zidnī ‘ilmā.",
    english: "My Lord, increase me in knowledge.",
    urdu: "اے میرے رب! میرے علم میں اضافہ فرما۔",
    source: "Surah Ta-Ha (20:114)",
  },
  {
    id: "entering-mosque",
    category: "Salah & Mosque",
    title: "Entering the Mosque",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    transliteration: "Allāhummaf-taḥ lī abwāba raḥmatik.",
    english: "O Allah, open for me the gates of Your mercy.",
    urdu: "اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔",
    source: "Sahih Muslim (713)",
  },
  {
    id: "between-sujood",
    category: "Salah & Mosque",
    title: "Between the Two Prostrations in Salah",
    arabic:
      "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
    transliteration: "Rabbigh-fir lī, Rabbigh-fir lī.",
    english: "My Lord, forgive me; my Lord, forgive me.",
    urdu: "اے میرے رب مجھے بخش دے، اے میرے رب مجھے بخش دے۔",
    source: "Sunan Abi Dawud (874), Sunan Ibn Majah (897)",
  },
  {
    id: "after-salah-aid",
    category: "Salah & Mosque",
    title: "Aid in Remembrance, Gratitude & Good Worship",
    arabic:
      "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration:
      "Allāhumma a‘innī ‘alā dhikrika wa shukrika wa ḥusni ‘ibādatik.",
    english:
      "O Allah, help me to remember You, to thank You, and to worship You in the best of manners.",
    urdu:
      "اے اللہ! اپنے ذکر، اپنے شکر اور اپنی بہترین عبادت پر میری مدد فرما۔",
    source: "Sunan Abi Dawud (1522)",
  },
  {
    id: "dua-yunus",
    category: "Forgiveness",
    title: "Supplication of Prophet Yunus (AS)",
    arabic:
      "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    transliteration:
      "Lā ilāha illā Anta subḥānaka innī kuntu minaẓ-ẓālimīn.",
    english:
      "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
    urdu:
      "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصورواروں میں سے تھا۔",
    source: "Surah Al-Anbiya (21:87) & Jami‘ at-Tirmidhi (3505)",
  },
  {
    id: "afuwwun",
    category: "Forgiveness",
    title: "Seeking Pardon (Especially in Ramadan)",
    arabic:
      "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    transliteration:
      "Allāhumma innaka ‘Afuwwun tuḥibbul-‘afwa fa‘fu ‘annī.",
    english:
      "O Allah, indeed You are Pardoning and love pardon, so pardon me.",
    urdu:
      "اے اللہ! بے شک تو بہت معاف فرمانے والا ہے، معاف کرنے کو پسند فرماتا ہے، پس مجھے معاف فرما دے۔",
    source: "Jami‘ at-Tirmidhi (3513)",
  },
  {
    id: "relief-from-anxiety",
    category: "Peace & Relief",
    title: "Refuge from Anxiety, Sorrow & Debt",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    transliteration:
      "Allāhumma innī a‘ūdhu bika minal-hammi wal-ḥazani, wal-‘ajzi wal-kasali, wal-bukhli wal-jubni, wa ḍala‘id-dayni wa ghalabatir-rijāl.",
    english:
      "O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from miserliness and cowardice, and from being overwhelmed by debt and the oppression of men.",
    urdu:
      "اے اللہ! میں غم و فکر، عاجزی و سستی، بخل و بزدلی، قرض کے بوجھ اور لوگوں کے غلبے سے تیری پناہ مانگتا ہوں۔",
    source: "Sahih al-Bukhari (6369)",
  },
  {
    id: "ya-hayyu-qayyum",
    category: "Peace & Relief",
    title: "Seeking Mercy & Rectification of All Affairs",
    arabic:
      "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    transliteration:
      "Yā Ḥayyu yā Qayyūmu bi-raḥmatika astaghīth, aṣliḥ lī sha’nī kullahu wa lā takilnī ilā nafsī ṭarfata ‘ayn.",
    english:
      "O Ever-Living, O Sustainer of all, in Your mercy I seek relief. Rectify all of my affairs and do not leave me to myself even for the blink of an eye.",
    urdu:
      "اے زندہ اور ہمیشہ قائم رہنے والے! تیری رحمت کے وسیلے سے فریاد کرتا ہوں، میرے تمام معاملات درست فرما دے اور پلک جھپکنے کے برابر بھی مجھے میرے نفس کے حوالے نہ کر۔",
    source: "Sunan an-Nasa’i al-Kubra (10330)",
  },
  {
    id: "dua-for-parents",
    category: "Parents & Family",
    title: "Mercy Upon Parents",
    arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    transliteration: "Rabbir-ḥamhumā kamā rabbayānī ṣaghīrā.",
    english:
      "My Lord, have mercy upon them both as they brought me up when I was small.",
    urdu:
      "اے میرے رب! ان دونوں (والدین) پر رحم فرما جیسا کہ انہوں نے بچپن میں میری پرورش کی۔",
    source: "Surah Al-Isra (17:24)",
  },
  {
    id: "dua-righteous-family",
    category: "Parents & Family",
    title: "Righteous Spouse & Offspring",
    arabic:
      "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    transliteration:
      "Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata a‘yunin waj-‘alnā lil-muttaqīna imāmā.",
    english:
      "Our Lord, grant us from among our wives and offspring comfort to our eyes, and make us an example for the righteous.",
    urdu:
      "اے ہمارے رب! ہمیں ہماری بیویوں اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا پیشوا بنا۔",
    source: "Surah Al-Furqan (25:74)",
  },
];

export interface LifestyleTab {
  id: "pillars" | "salah" | "ramadan" | "zakah" | "adab";
  label: string;
  title: string;
  arabicBadge: string;
  intro: string;
  items: {
    heading: string;
    subtitle?: string;
    detail: string;
  }[];
}

export const LIFESTYLE_TABS: LifestyleTab[] = [
  {
    id: "pillars",
    label: "Five Pillars",
    title: "The Five Pillars of Islam (Arkan al-Islam)",
    arabicBadge: "أركان الإسلام",
    intro:
      "Prophet Muhammad ﷺ taught that Islam is built upon five foundational acts of devotion that unite inward faith with outward practice.",
    items: [
      {
        heading: "1. Shahadah (Testimony of Faith)",
        subtitle: "Ashhadu an lā ilāha illAllāh wa ashhadu anna Muḥammadan Rasūlullāh",
        detail:
          "Sincere affirmation that none has the right to be worshipped except Allah, and that Muhammad ﷺ is His final Messenger.",
      },
      {
        heading: "2. Salah (Five Daily Prayers)",
        subtitle: "Fajr • Dhuhr • Asr • Maghrib • Isha",
        detail:
          "Establishing the five prescribed prayers daily—purifying the heart and maintaining direct connection with Allah.",
      },
      {
        heading: "3. Zakah (Purifying Charity)",
        subtitle: "2.5% annually on qualifying net savings",
        detail:
          "Giving a prescribed share from eligible wealth to support the poor, needy, and community welfare.",
      },
      {
        heading: "4. Sawm (Fasting in Ramadan)",
        subtitle: "Dawn to sunset in the 9th lunar month",
        detail:
          "Abstaining from food, drink, and base behavior from Fajr to Maghrib to nurture Taqwa (mindfulness of Allah).",
      },
      {
        heading: "5. Hajj (Pilgrimage to Makkah)",
        subtitle: "Once in a lifetime for those physically & financially able",
        detail:
          "Gathering at the sacred sanctuaries in Makkah and ‘Arafat in humility and unity before Allah.",
      },
    ],
  },
  {
    id: "salah",
    label: "Wudu & Salah",
    title: "Purification (Wudu) & Daily Salah Overview",
    arabicBadge: "الوضوء والصلاة",
    intro:
      "Before standing in prayer, a Muslim performs Wudu (ablution) with clean water and faces the Qiblah with humility and focus (Khushu‘).",
    items: [
      {
        heading: "Steps of Wudu (Ablution)",
        detail:
          "Make sincere intention (Niyyah), say Bismillah, wash hands 3x, rinse mouth and nose 3x, wash face 3x, wash arms up to elbows 3x, wipe head and ears once, and wash feet up to ankles 3x.",
      },
      {
        heading: "Fajr (Dawn) — 2 Sunnah, 2 Fard",
        detail:
          "Prayed between true dawn and sunrise, beginning the believer’s day in remembrance.",
      },
      {
        heading: "Dhuhr (Midday) — 4 Fard",
        detail:
          "Prayed after the sun passes its zenith, pausing midday work for spiritual renewal.",
      },
      {
        heading: "Asr (Late Afternoon) — 4 Fard",
        detail:
          "Guarded especially in Quranic encouragement (2:238) during the busy afternoon hours.",
      },
      {
        heading: "Maghrib (Sunset) — 3 Fard & Isha (Night) — 4 Fard",
        detail:
          "Marking sunset gratitude and closing the night in peace, often followed by Witr prayer.",
      },
    ],
  },
  {
    id: "ramadan",
    label: "Ramadan",
    title: "Ramadan: Fasting, Quran & Laylatul Qadr",
    arabicBadge: "شهر رمضان",
    intro:
      "Ramadan is the month in which the Quran was revealed—a blessed season of fasting, night prayer (Tarawih), generosity, and seeking the Night of Decree.",
    items: [
      {
        heading: "Suhoor & Iftar",
        detail:
          "Taking a blessed pre-dawn meal (Suhoor) before Fajr and breaking the fast promptly at sunset (Maghrib) with dates and water.",
      },
      {
        heading: "Companion of the Quran",
        detail:
          "Completing a reading of the Holy Quran (1 Juz per day) and listening to Tarawih recitation at night.",
      },
      {
        heading: "The Last Ten Nights & Laylatul Qadr",
        detail:
          "Seeking Laylatul Qadr in the odd nights of the final ten days—better than a thousand months—with sincere Dua and forgiveness.",
      },
      {
        heading: "Zakat al-Fitr",
        detail:
          "A charitable food contribution given before Eid prayer so every household can share in the joy of Eid al-Fitr.",
      },
    ],
  },
  {
    id: "zakah",
    label: "Zakah & Charity",
    title: "Zakah & Sadaqah in Daily Life",
    arabicBadge: "الزكاة والصدقة",
    intro:
      "Wealth in Islam is a trust (Amanah). Giving Zakah purifies one’s earnings and uplifts dignity across society.",
    items: [
      {
        heading: "Nisab & 2.5% Rate",
        detail:
          "Once savings above essential needs reach the Nisab threshold and remain for one full lunar year, 2.5% is due in Zakah.",
      },
      {
        heading: "Eight Quranic Categories (Surah At-Tawbah 9:60)",
        detail:
          "Includes the poor, the needy, Zakah administrators, those in debt, travelers in need, and freeing hardships.",
      },
      {
        heading: "Sadaqah Jariyah (Ongoing Charity)",
        detail:
          "Contributing toward clean water, schools, mosques, or beneficial knowledge whose reward continues even after one’s passing.",
      },
    ],
  },
  {
    id: "adab",
    label: "Manners (Adab)",
    title: "Islamic Manners & Noble Character (Akhlaq)",
    arabicBadge: "الأخلاق والآداب",
    intro:
      "Prophet Muhammad ﷺ said: ‘I was only sent to perfect noble character.’ Faith shines brightest through daily kindness, honesty, and respect.",
    items: [
      {
        heading: "Honoring Parents & Kinship",
        detail:
          "Speaking gently to parents, never uttering even ‘uff,’ serving them cheerfully, and staying connected with relatives.",
      },
      {
        heading: "Neighborly Kindness & Hospitality",
        detail:
          "Checking on neighbors, sharing food, avoiding harm, and welcoming guests warmly.",
      },
      {
        heading: "Truthful Speech & Avoiding Backbiting",
        detail:
          "Speaking what is good or remaining silent, keeping promises, and protecting others’ honor in their absence.",
      },
      {
        heading: "Greeting with Peace (As-Salamu ‘Alaykum)",
        detail:
          "Spreading peace, smiling as charity, and practicing gratitude (‘Alhamdulillah’) in every circumstance.",
      },
    ],
  },
];
