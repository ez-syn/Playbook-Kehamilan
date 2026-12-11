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
  // KATEGORI 1: UNTUK YANG SEDANG PROMIL (POSITIVE VIBES)
  // ============================================
  {
    id: 'doa-promil-1',
    category: 'promil',
    categoryLabel: 'Sedang Promil',
    audienceLabel: 'Doa Hati Gembira Menyambut Buah Hati',
    title: 'Menyambut Keajaiban Kecil dengan Hati yang Ringan & Penuh Syukur',
    subtitle: 'Menikmati perjalanan ikhtiar dengan rasa optimis, tenang, dan penuh suka cita.',
    prayerText: 
      '“Tuhan Yang Maha Baik, terima kasih atas semua kebahagiaan dan rezeki hangat yang sudah Engkau titipkan di rumah kami sampai hari ini.\n\nDengan hati yang tenang dan penuh suka cita, kami menitipkan doa terbaik untuk hadirnya buah hati di waktu yang paling indah menurut-Mu. Lapangkanlah hati kami agar selalu dipenuhi rasa syukur, pikiran yang cerah, dan semangat yang positif setiap hari.\n\nLancarkanlah setiap ikhtiar baik yang kami jalani berdua. Hadirkanlah malaikat kecil kami di saat kami berdua paling siap, paling bahagia, dan paling hangat untuk menyambutnya. Aamiin.”',
    whisperTip: 'Tarik napas pelan sambil tersenyum hangat... Letakkan tangan di dada, rasakan rasa syukur dan tenang yang mengalir di seluruh tubuhmu.',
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
    audienceLabel: 'Doa Kesehatan, Kesuburan & Energi Positif',
    title: 'Tubuh yang Sehat, Segar, dan Siap Menjadi Rumah Ternyaman',
    subtitle: 'Mengirimkan rasa sayang dan energi baik untuk diri sendiri setiap hari.',
    prayerText: 
      '“Tuhan Yang Maha Pengasih, terima kasih untuk tubuh yang sehat, kuat, dan terus bekerja dengan luar biasa setiap hari. Aku mencintai dan merawat tubuh ini dengan penuh rasa syukur.\n\nBerkahilah setiap makanan bergizi yang kami nikmati, vitamin yang kami konsumsi, istirahat yang cukup, dan langkah-langkah sehat yang kami biasakan. Jadikanlah rahim ini tempat yang hangat, subur, nyaman, dan penuh cinta untuk bertumbuhnya kehidupan baru.\n\nAlirkan ketenangan di setiap sel tubuh kami, jauhkan pikiran dari rasa terburu-buru, dan biarkan semuanya tumbuh sealami dan seindah rencana-Mu.”',
    whisperTip: 'Ucapkan terima kasih pada dirimu sendiri hari ini. Kamu hebat sudah merawat tubuh dan pikiranmu dengan penuh cinta.',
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
    audienceLabel: 'Doa Suami-Istri Penuh Cinta & Tawa',
    title: 'Menikmati Momen Berdua dengan Penuh Mesra dan Bahagia',
    subtitle: 'Menjadikan masa persiapan ini sebagai momen manis untuk makin jatuh cinta lagi.',
    prayerText: 
      '“Tuhan, terima kasih telah mempertemukan kami berdua sebagai pasangan yang saling melengkapi. Di masa persiapan ini, berkahilah hari-hari kami dengan banyak tawa, obrolan hangat, dan kencan-kencan kecil yang menyenangkan.\n\nJadikanlah rumah kami selalu penuh energi positif dan rasa aman. Biarkan setiap pelukan dan genggaman tangan kami makin menguatkan cinta yang sudah Engkau tumbuhkan, sambil hati kami bersiap menyambut anggota keluarga baru dengan senyuman terbaik.\n\nSemoga kebahagiaan kami berdua menjadi jalan datangnya rezeki anak yang sehat, ceria, dan membawa berkah bagi keluarga kecil kami. Aamiin.”',
    whisperTip: 'Bacalah doa ini berdua sambil berpelukan atau menggenggam tangan pasangan dengan senyum manis.',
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
