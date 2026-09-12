export interface HeartfeltPrayer {
  id: string;
  category: 'promil' | 'mengandung';
  categoryLabel: string;
  audienceLabel: string;
  title: string;
  subtitle: string;
  prayerText: string;
  whisperTip: string; // Saran hening / gestur fisik (misal: sambil elus perut atau genggam tangan pasangan)
  themeColor: {
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    badgeText: string;
  };
}

export const HEARTFELT_PRAYERS: HeartfeltPrayer[] = [
  // ============================================
  // KATEGORI 1: UNTUK YANG SEDANG PROMIL (MENANTI)
  // ============================================
  {
    id: 'doa-promil-1',
    category: 'promil',
    categoryLabel: 'Sedang Promil',
    audienceLabel: 'Untuk Hati yang Menanti Garis Dua',
    title: 'Untuk Air Mata yang Sering Disembunyikan',
    subtitle: 'Bila ada hari-hari di mana lelah menepis tanya orang dan menata harap dari nol.',
    prayerText: 
      '“Tuhan Yang Maha Pengasih, Engkau tahu betul betapa dalamnya rindu kami pada hadirnya malaikat kecil di rumah ini. Engkau tahu lelahnya menepis pertanyaan kerabat, lelahnya melihat tespek yang belum bergaris dua, dan sepinya malam saat kami saling pandang berusaha menguatkan satu sama lain.\n\nHari ini, kami tarik napas dalam-dalam dan memohon: lapangkanlah rahim dan batin kami. Basuh setiap rasa kecewa dengan keyakinan bahwa Engkau tidak pernah terlambat, Engkau sedang merajut waktu terbaik.\n\nJangan biarkan ikhtiar ini mengikis kemesraan kami berdua, tapi jadikanlah ia perekat yang makin kokoh. Dan saat harinya tiba nanti, titipkanlah anak yang sehat, sempurna, dan membawa sejuk bagi kehidupan kami. Aamiin.”',
    whisperTip: 'Tarik napas perlahan... Letakkan tangan kanan di dada dan tangan kiri di perut bawah. Lepaskan segala beban yang tertahan.',
    themeColor: {
      bg: '#FFF5F6',
      border: '#F8D2D6',
      text: '#9B414C',
      badgeBg: '#F8E3E5',
      badgeText: '#9B414C'
    }
  },
  {
    id: 'doa-promil-2',
    category: 'promil',
    categoryLabel: 'Sedang Promil',
    audienceLabel: 'Doa Kesiapan Rahim & Ketenangan Jiwa',
    title: 'Tubuhku Tidak Gagal, Rahimku Sedang Dipersiapkan',
    subtitle: 'Menyembuhkan rasa bersalah pada tubuh sendiri dan menyerahkan hasil dengan damai.',
    prayerText: 
      '“Tuhan Yang Maha Lembut, peluklah tubuh dan pikiranku hari ini. Hilangkan rasa bersalah yang sering berbisik bahwa tubuh ini kurang atau tidak cukup. Aku berterima kasih pada tubuhku yang terus bertahan dan berikhtiar setiap hari.\n\nBerkahilah setiap butir vitamin yang kuminum, setiap makanan bernutrisi yang kami santap, dan setiap langkah konsultasi medis yang kami tempuh. Jadikanlah rahim ini taman yang subur, hangat, dan ramah untuk bertumbuhnya benih kehidupan.\n\nBeri kami kedamaian hati agar tidak terburu-buru oleh waktu orang lain. Kami percaya, benih cinta kami akan bersemi di musim yang paling indah menurut rencana-Mu.”',
    whisperTip: 'Ucapkan rasa terima kasih ke tubuhmu sendiri. Tubuhmu sedang bekerja sangat keras untuk mempersiapkan segalanya.',
    themeColor: {
      bg: '#FAF2F9',
      border: '#ECCFE6',
      text: '#703565',
      badgeBg: '#FAF2F9',
      badgeText: '#703565'
    }
  },
  {
    id: 'doa-promil-3',
    category: 'promil',
    categoryLabel: 'Sedang Promil',
    audienceLabel: 'Doa Suami-Istri yang Kompak',
    title: 'Kuatkan Kami Berdua, Jangan Biarkan Cinta Ini Goyah',
    subtitle: 'Agar perjalanan promil menjadi petualangan cinta, bukan beban yang memicu pertengkaran.',
    prayerText: 
      '“Tuhan, kami berdua menikah karena cinta. Maka saat ujian penantian ini terasa panjang, jangan izinkan ego atau rasa lelah membuat kami saling menyalahkan.\n\nLembutkan tutur kata kami saat kami sama-sama penat. Ingatkan kami bahwa pasangan hidup adalah rezeki yang sudah nyata kami miliki hari ini. Jadikan pelukan kami tempat paling aman untuk pulang dan menangis tanpa dihakimi.\n\nBimbing kami agar tetap saling menggenggam erat, menikmati tawa bersama, dan terus saling mencintai apa pun yang terjadi.”',
    whisperTip: 'Bacalah doa ini bersama pasangan sambil saling menggenggam tangan dengan hangat.',
    themeColor: {
      bg: '#FFF9F0',
      border: '#F5E3CE',
      text: '#8C5828',
      badgeBg: '#FCEFD2',
      badgeText: '#8C5828'
    }
  },

  // ============================================
  // KATEGORI 2: UNTUK YANG SEDANG MENGANDUNG (HAMIL)
  // ============================================
  {
    id: 'doa-hamil-1',
    category: 'mengandung',
    categoryLabel: 'Sedang Mengandung',
    audienceLabel: 'Doa untuk Janin & Tumbuh Kembangnya',
    title: 'Peluk Kasih untuk Detak Jantung Mungil di Rahim',
    subtitle: 'Menyapa si kecil yang sedang bertumbuh setiap detik di dalam perut bunda.',
    prayerText: 
      '“Tuhan Yang Maha Menjaga, di dalam rahim yang hangat ini, berdenyut satu kehidupan mungil yang begitu kami cintai bahkan sebelum kami melihat wajahnya.\n\nJagalah malaikat kecil kami ini di setiap detik tidurnya. Sempurnakanlah bentuk fisik, organ, dan akal budinya. Kuatkan degup jantungnya, luruskan tulang-tulangnya, dan lembutkan jiwanya. Alirkanlah nutrisi terbaik dari tubuh bunda ke tubuhnya dengan penuh kelancaran.\n\nJadikan ia anak yang tenang di dalam kandungan, tumbuh sehat walafiat, dan merasa begitu dicintai sejak detik pertama ia hadir di dunia ini.”',
    whisperTip: 'Letakkan kedua telapak tanganmu di atas perut. Bayangkan kehangatan cintamu mengalir langsung ke si kecil.',
    themeColor: {
      bg: '#FFF5F6',
      border: '#F8D2D6',
      text: '#9B414C',
      badgeBg: '#F8E3E5',
      badgeText: '#9B414C'
    }
  },
  {
    id: 'doa-hamil-2',
    category: 'mengandung',
    categoryLabel: 'Sedang Mengandung',
    audienceLabel: 'Pereda Cemas & Kelelahan Bumil',
    title: 'Penenang Hati Bunda di Kala Mual, Pegal, & Cemas Melanda',
    subtitle: 'Ketika rasa takut akan masa depan atau rasa sakit fisik membuat bunda kewalahan.',
    prayerText: 
      '“Tuhan, ada hari-hari di mana tubuh ini terasa sangat lelah. Mual yang tak kunjung reda, punggung yang pegal, dan pikiran yang mendadak cemas: ‘Apakah aku sanggup? Apakah bayiku baik-baik saja?’\n\nDekaplah hatiku yang sedang sensitif ini, Tuhan. Ringankan setiap keluhan fisik yang kurasakan, dan gantikan setiap rasa sakit itu dengan pahala kebaikan yang berlipat ganda. Tenangkanlah debar jantungku saat rasa khawatir datang tiba-tiba.\n\nIngatkan aku bahwa tubuh wanita yang Engkau rancang ini sangat kuat dan penuh keajaiban. Aku tidak sendirian, Engkau selalu menjaga kami berdua.”',
    whisperTip: 'Hembuskan napas panjang secara perlahan... Kendurkan bahu dan rahangmu. Kamu sedang melakukan hal yang luar biasa.',
    themeColor: {
      bg: '#F4F8F3',
      border: '#D2E4CE',
      text: '#3D5C37',
      badgeBg: '#E7EFE4',
      badgeText: '#3D5C37'
    }
  },
  {
    id: 'doa-hamil-3',
    category: 'mengandung',
    categoryLabel: 'Sedang Mengandung',
    audienceLabel: 'Doa Kelancaran Persalinan & Keselamatan',
    title: 'Kelancaran Jalan Lahir & Keberanian Menjelang Persalinan',
    subtitle: 'Memohon kemudahan, perlindungan ibu-bayi, dan jalan lahir yang lapang.',
    prayerText: 
      '“Tuhan Yang Maha Memudahkan Segala Urusan, tiada kemudahan kecuali apa yang Engkau jadikan mudah. Kami bersujud memohon kelancaran dan keselamatan untuk hari persalinan nanti.\n\nLemburkanlah jalan lahirnya, lapangkanlah ruangnya, dan aturlah posisi si kecil agar optimal siap menyambut dunia. Berikan ketenangan dan kekuatan napas pada sang ibu, serta bimbinglah tangan dokter dan bidan yang mendampingi agar penuh ketulusan dan kecekatan.\n\nJauhkan kami dari segala penyulit. Pertemukan kami dengan suara tangisan pertamanya dalam pelukan yang hangat, sehat, dan selamat keduanya tanpa kurang suatu apa pun. Aamiin.”',
    whisperTip: 'Visualisasikan jalan lahir yang lembut dan terbuka lapang seperti kelopak bunga yang mekar dengan anggun.',
    themeColor: {
      bg: '#FFF9F0',
      border: '#F5E3CE',
      text: '#8C5828',
      badgeBg: '#FCEFD2',
      badgeText: '#8C5828'
    }
  },
  {
    id: 'doa-hamil-4',
    category: 'mengandung',
    categoryLabel: 'Sedang Mengandung',
    audienceLabel: 'Doa Calon Ayah yang Siaga',
    title: 'Bisikan Doa Ayah: Menjadi Pelindung & Sandaran yang Kokoh',
    subtitle: 'Doa tulus seorang suami dan ayah untuk istri tercinta serta calon anak.',
    prayerText: 
      '“Tuhan, terima kasih telah mempercayakan istriku untuk mengandung darah daging kami. Jagalah ia dari rasa sakit yang berlebih dan bahaya apa pun.\n\nBeri aku kesabaran ekstra untuk memahami perubahan mood-nya, tangan yang ringan untuk membantunya, serta hati yang lembut untuk selalu mendengarkan keluh kesahnya. Jadikan aku suami yang siaga dan ayah yang kelak bisa menjadi panutan terbaik bagi anak kami.\n\nBerkahilah rezeki kami agar cukup untuk membesarkan anak ini dengan nutrisi halal dan pendidikan yang penuh cinta.”',
    whisperTip: 'Bacakan perlahan di dekat telinga istri saat sedang bersantai atau sebelum tidur malam.',
    themeColor: {
      bg: '#F0F5F9',
      border: '#CFDFEC',
      text: '#2B5270',
      badgeBg: '#E2EDF5',
      badgeText: '#2B5270'
    }
  }
];
