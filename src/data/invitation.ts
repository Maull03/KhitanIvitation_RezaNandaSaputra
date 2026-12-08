export interface InvitationConfig {
  coverTitle: string;
  coverSubtitle: string;
  detailSubtitle: string;
  childName: string;
  childParents: string;
  parents: string;
  coverIntro: string;
  defaultGuest: string;
  detailIntro: string;
  countdownTitle: string;
  closingPrayer: string;
  closingThanks: string;
  closingSalam: string;
  event: {
    dayName: string;
    day: string;
    monthYear: string;
    timeText: string;
    startISO: string;
  };
  location: {
    address: string;
    mapsUrl: string;
    mapsEmbedUrl: string;
  };
  music: {
    src: string;
    volume: number;
    loop: boolean;
    startAt?: number;
  };
}

export const invitation: InvitationConfig = {
  coverTitle: 'Undangan',
  coverSubtitle: 'Tasyakuran Khitan',
  detailSubtitle: 'Tasyakuran Khitanan',
  childName: 'Reza Nanda Saputra',
  childParents: 'Putra Bapak Dani & Ibu Liawati',
  parents: 'Keluarga Bapak Dani & Ibu Liawati',

  // Cover (1.png)
  coverIntro:
    'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan syukuran khitan putra kami:',
  defaultGuest: 'Bapak/Ibu/Saudara/i',

  // Detail (2.png + 3.png)
  detailIntro:
    'Dengan penuh rasa syukur serta memohon rahmat dan rida Allah Swt., izinkan kami berbagi kebahagiaan dalam acara walimatul khitan putra kami yang insyaallah akan dilaksanakan pada:',
  countdownTitle: 'Menuju Hari Bahagia',
  closingPrayer:
    'Kehadiran adalah silaturahmi, restu adalah doa, dan keikhlasan adalah ketulusan hati. Oleh karena itu, tiada yang membuat kami lebih berbahagia selain kehadiran yang diiringi doa restu.',
  closingThanks:
    'Atas Kehadiran Dan Do’a Restu Bapak/Ibu/Saudara/i Kami Ucapkan Terima kasih.',
  closingSalam: 'Wassalamualaikum Warahmatullahi Wabarakatuh .',
  event: {
    dayName: 'Minggu',
    day: '20',
    monthYear: 'Desember 2026',
    timeText: '09.00 WIB s/d Selesai',
    startISO: '2026-12-20T09:00:00+07:00',
  },
  location: {
    address: 'Blok Puhun RT 10 RW 03 Desa Cipinang, Beber, Cirebon',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=-6.8225%2C108.51475',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=-6.8225,108.51475&t=&z=17&ie=UTF8&iwloc=&output=embed',
  },

  // Musik latar
  music: {
    src: '/audio/audioNiken.mp3',
    volume: 0.6,
    loop: true,
    startAt: 0,
  },
};
