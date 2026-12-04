import { Ayah, SurahWorld } from '../types/game';

export const SURAH_WORLDS: SurahWorld[] = [
  {
    id: 1,
    name: "Al-Fatihah",
    arabicName: "الفاتحة",
    numberOfAyahs: 7,
    description: "Pembukaan Al-Qur'an yang agung dan doa harian kita.",
    unlocked: true,
    starsEarned: 0,
    maxStars: 21,
    themeColor: "from-emerald-500 to-teal-600"
  },
  {
    id: 112,
    name: "Al-Ikhlas",
    arabicName: "الإخلاص",
    numberOfAyahs: 4,
    description: "Menyatakan keesaan Allah SWT.",
    unlocked: true,
    starsEarned: 0,
    maxStars: 12,
    themeColor: "from-blue-500 to-cyan-600"
  },
  {
    id: 113,
    name: "Al-Falaq",
    arabicName: "الفلق",
    numberOfAyahs: 5,
    description: "Meminta perlindungan kepada Allah dari kejahatan makhluk.",
    unlocked: true,
    starsEarned: 0,
    maxStars: 15,
    themeColor: "from-amber-500 to-orange-600"
  },
  {
    id: 114,
    name: "An-Nas",
    arabicName: "الناس",
    numberOfAyahs: 6,
    description: "Meminta perlindungan kepada Allah, Pemelihara manusia.",
    unlocked: true,
    starsEarned: 0,
    maxStars: 18,
    themeColor: "from-purple-500 to-indigo-600"
  },
  {
    id: 108,
    name: "Al-Kautsar",
    arabicName: "الكوثر",
    numberOfAyahs: 3,
    description: "Nikmat yang banyak dan perintah berkurban.",
    unlocked: true,
    starsEarned: 0,
    maxStars: 9,
    themeColor: "from-pink-500 to-rose-600"
  },
  {
    id: 103,
    name: "Al-'Asr",
    arabicName: "العصر",
    numberOfAyahs: 3,
    description: "Pentingnya waktu, iman, amal saleh, dan kesabaran.",
    unlocked: true,
    starsEarned: 0,
    maxStars: 9,
    themeColor: "from-green-600 to-emerald-700"
  },
  {
    id: 110,
    name: "An-Nasr",
    arabicName: "النصر",
    numberOfAyahs: 3,
    description: "Pertolongan Allah dan kemenangan Islam.",
    unlocked: false,
    starsEarned: 0,
    maxStars: 9,
    themeColor: "from-cyan-600 to-blue-700"
  },
  {
    id: 109,
    name: "Al-Kafirun",
    arabicName: "الكافرون",
    numberOfAyahs: 6,
    description: "Toleransi dalam aqidah (Untukmu agamamu, dan untukku agamaku).",
    unlocked: false,
    starsEarned: 0,
    maxStars: 18,
    themeColor: "from-violet-600 to-purple-700"
  }
];

export const QURAN_DATABASE: Ayah[] = [
  // Surah Al-Fatihah (1)
  {
    surahNumber: 1,
    surahName: "Al-Fatihah",
    arabicName: "الفاتحة",
    ayahNumber: 1,
    arabicText: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/001001.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 1,
    surahName: "Al-Fatihah",
    arabicName: "الفاتحة",
    ayahNumber: 2,
    arabicText: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    translation: "Segala puji bagi Allah, Tuhan seluruh alam,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/001002.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 1,
    surahName: "Al-Fatihah",
    arabicName: "الفاتحة",
    ayahNumber: 3,
    arabicText: "الرَّحْمَٰنِ الرَّحِيمِ",
    translation: "Yang Maha Pengasih, Maha Penyayang,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/001003.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 1,
    surahName: "Al-Fatihah",
    arabicName: "الفاتحة",
    ayahNumber: 4,
    arabicText: "مَالِكِ يَوْمِ الدِّينِ",
    translation: "Pemilik hari pembalasan.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/001004.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 1,
    surahName: "Al-Fatihah",
    arabicName: "الفاتحة",
    ayahNumber: 5,
    arabicText: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    translation: "Hanya kepada-kamu kami menyembah dan hanya kepada-Mu kami mohon pertolongan.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/001005.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 1,
    surahName: "Al-Fatihah",
    arabicName: "الفاتحة",
    ayahNumber: 6,
    arabicText: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    translation: "Tunjukilah kami jalan yang lurus,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/001006.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 1,
    surahName: "Al-Fatihah",
    arabicName: "الفاتحة",
    ayahNumber: 7,
    arabicText: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    translation: "(Yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan pula (jalan) mereka yang sesat.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/001007.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },

  // Surah Al-Ikhlas (112)
  {
    surahNumber: 112,
    surahName: "Al-Ikhlas",
    arabicName: "الإخلاص",
    ayahNumber: 1,
    arabicText: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    translation: "Katakanlah (Muhammad), 'Dialah Allah, Yang Maha Esa.'",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/112001.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 112,
    surahName: "Al-Ikhlas",
    arabicName: "الإخلاص",
    ayahNumber: 2,
    arabicText: "اللَّهُ الصَّمَدُ",
    translation: "Allah tempat meminta segala sesuatu.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/112002.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 112,
    surahName: "Al-Ikhlas",
    arabicName: "الإخلاص",
    ayahNumber: 3,
    arabicText: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
    translation: "(Allah) tidak beranak dan tidak pula diperanakkan.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/112003.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 112,
    surahName: "Al-Ikhlas",
    arabicName: "الإخلاص",
    ayahNumber: 4,
    arabicText: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
    translation: "Dan tidak ada sesuatu yang setara dengan Dia.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/112004.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },

  // Surah Al-Falaq (113)
  {
    surahNumber: 113,
    surahName: "Al-Falaq",
    arabicName: "الفلق",
    ayahNumber: 1,
    arabicText: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
    translation: "Katakanlah, 'Aku berlindung kepada Tuhan yang menguasai subuh (fajar),'",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/113001.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 113,
    surahName: "Al-Falaq",
    arabicName: "الفلق",
    ayahNumber: 2,
    arabicText: "مِنْ شَرِّ مَا خَلَقَ",
    translation: "Dari kejahatan (makhluk yang) Dia ciptakan,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/113002.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 113,
    surahName: "Al-Falaq",
    arabicName: "الفلق",
    ayahNumber: 3,
    arabicText: "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ",
    translation: "Dan dari kejahatan malam apabila telah gelap gulita,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/113003.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 113,
    surahName: "Al-Falaq",
    arabicName: "الفلق",
    ayahNumber: 4,
    arabicText: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
    translation: "Dan dari kejahatan perempuan-perempuan penyihir yang meniup pada simpul-simpul (tali),",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/113004.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 113,
    surahName: "Al-Falaq",
    arabicName: "الفلق",
    ayahNumber: 5,
    arabicText: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    translation: "Dan dari kejahatan orang yang dengki apabila dia dengki.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/113005.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },

  // Surah An-Nas (114)
  {
    surahNumber: 114,
    surahName: "An-Nas",
    arabicName: "الناس",
    ayahNumber: 1,
    arabicText: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
    translation: "Katakanlah, 'Aku berlindung kepada Tuhannya manusia,'",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/114001.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 114,
    surahName: "An-Nas",
    arabicName: "الناس",
    ayahNumber: 2,
    arabicText: "مَلِكِ النَّاسِ",
    translation: "Raja manusia,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/114002.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 114,
    surahName: "An-Nas",
    arabicName: "الناس",
    ayahNumber: 3,
    arabicText: "إِلَٰهِ النَّاسِ",
    translation: "Sembahan manusia,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/114003.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 114,
    surahName: "An-Nas",
    arabicName: "الناس",
    ayahNumber: 4,
    arabicText: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
    translation: "Dari kejahatan (bisikan) setan yang bersembunyi,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/114004.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 114,
    surahName: "An-Nas",
    arabicName: "الناس",
    ayahNumber: 5,
    arabicText: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
    translation: "Yang membisikkan (kejahatan) ke dalam dada manusia,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/114005.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 114,
    surahName: "An-Nas",
    arabicName: "الناس",
    ayahNumber: 6,
    arabicText: "مِنَ الْجِنَّةِ وَالنَّاسِ",
    translation: "Dari (golongan) jin dan manusia.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/114006.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },

  // Surah Al-Kautsar (108)
  {
    surahNumber: 108,
    surahName: "Al-Kautsar",
    arabicName: "الكوثر",
    ayahNumber: 1,
    arabicText: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
    translation: "Sungguh, Kami telah memberikan kepadamu (Muhammad) nikmat yang banyak.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/108001.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 108,
    surahName: "Al-Kautsar",
    arabicName: "الكوثر",
    ayahNumber: 2,
    arabicText: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
    translation: "Maka laksanakanlah shalat karena Tuhanmu, dan berkorbanlah (sebagai ibadah dan mendekatkan diri kepada Allah).",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/108002.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 108,
    surahName: "Al-Kautsar",
    arabicName: "الكوثر",
    ayahNumber: 3,
    arabicText: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
    translation: "Sungguh, orang-orang yang membencimu dialah yang terputus (dari rahmat Allah).",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/108003.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },

  // Surah Al-Asr (103)
  {
    surahNumber: 103,
    surahName: "Al-'Asr",
    arabicName: "العصر",
    ayahNumber: 1,
    arabicText: "وَالْعَصْرِ",
    translation: "Demi masa,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/103001.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 103,
    surahName: "Al-'Asr",
    arabicName: "العصر",
    ayahNumber: 2,
    arabicText: "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ",
    translation: "Sungguh, manusia berada dalam kerugian,",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/103002.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  },
  {
    surahNumber: 103,
    surahName: "Al-'Asr",
    arabicName: "العصر",
    ayahNumber: 3,
    arabicText: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
    translation: "Kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran.",
    audioUrl: "https://everyayah.com/data/Alafasy_128kbps/103003.mp3",
    verificationStatus: "VERIFIED",
    source: "Kemenag / Lajnah Pentashihan Mushaf Al-Qur'an"
  }
];
