// =====================================================================
//  UĞUR.AZ — ELANLAR (объявления)
//  Чтобы добавить дом: скопируйте один блок { ... }, вставьте ниже,
//  поменяйте id (новый номер), цену, комнаты, площадь и район.
//
//  kind:     'flat' (mənzil) | 'house' (həyət evi) | 'villa'
//  tikili:   'new' (yeni tikili) | 'old' (köhnə tikili)
//  district: binaqadi, narimanov, nasimi, nizami, sabail, sabunchu,
//            surakhani, xatai, xazar, yasamal, qaradag, pirallahi,
//            absheron, mardakan, novxani
//  photos:   ['photos/1020-1.jpg', 'photos/1020-2.jpg']  (файлы в папке photos)
//  video:    'https://youtu.be/...'  или ''  (необязательно)
// =====================================================================

window.LISTINGS = [
  { id: 1017, price: 200000, kind: 'flat', rooms: 1, area: 60, floor: '5 / 12', tikili: 'new', district: 'yasamal', premium: false, renovated: true, kupca: true, photos: [], video: '' },
  { id: 1018, price: 250000, kind: 'flat', rooms: 2, area: 85, floor: '9 / 16', tikili: 'new', district: 'nasimi', premium: false, renovated: true, kupca: true, photos: [], video: '' },
  { id: 1019, price: 300000, kind: 'flat', rooms: 2, area: 95, floor: '3 / 9', tikili: 'old', district: 'xatai', premium: false, renovated: false, kupca: true, photos: [], video: '' },
  { id: 1020, price: 400000, kind: 'flat', rooms: 3, area: 120, floor: '14 / 25', tikili: 'new', district: 'narimanov', premium: false, renovated: true, kupca: true, photos: [], video: '',
    desc: { az: 'Nərimanov rayonunda, yeni tikilidə təmirli 3 otaqlı mənzil. Geniş qonaq otağı, şəhər mənzərəli eyvan, mətbəx-studiya. Binada lift, mühafizə və yeraltı parkinq var.', ru: 'Квартира с ремонтом, 3 комнаты, в новостройке Наримановского района. Просторная гостиная, балкон с видом на город, кухня-студия. В доме лифт, охрана и подземный паркинг.', en: 'Renovated 3-room apartment in a new building in Narimanov district. Spacious living room, balcony with city views, open-plan kitchen. Lift, security and underground parking.' } },
  { id: 1021, price: 450000, kind: 'flat', rooms: 3, area: 140, floor: '4 / 5', tikili: 'old', district: 'sabail', premium: false, renovated: true, kupca: true, photos: [], video: '' },
  { id: 1022, price: 600000, kind: 'house', rooms: 4, area: 220, floor: '2', tikili: 'old', district: 'mardakan', premium: true, renovated: true, kupca: true, photos: [], video: '' },
  { id: 1023, price: 700000, kind: 'flat', rooms: 4, area: 200, floor: '18 / 22', tikili: 'new', district: 'nasimi', premium: true, renovated: true, kupca: true, photos: [], video: '' },
  { id: 1024, price: 900000, kind: 'villa', rooms: 5, area: 340, floor: '2', tikili: 'old', district: 'novxani', premium: true, renovated: true, kupca: true, photos: [], video: '' }
];
