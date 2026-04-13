export type Lang = 'ru' | 'uz';

const t = {
  nav: {
    home: { ru: 'Главная', uz: 'Bosh sahifa' },
    zones: { ru: 'Зоны и Цены', uz: 'Zonalar va Narxlar' },
    hardware: { ru: 'Оборудование', uz: 'Jihozlar' },
    gallery: { ru: 'Галерея', uz: 'Galereya' },
    contacts: { ru: 'Контакты', uz: 'Aloqa' },
    book: { ru: 'Забронировать ПК', uz: 'PK Band qilish' },
  },
  hero: {
    tagline: {
      ru: 'Доминируй. Соревнуйся. Побеждай.',
      uz: "Hukmronlik qil. Raqobatlash. G'alaba qozon.",
    },
    subtitle: {
      ru: 'Премиальная игровая арена Ташкента — 4 зоны, 25 станций, безграничная мощь',
      uz: "Toshkentning premium o'yin arenasi — 4 zona, 25 stantsiya, cheksiz quvvat",
    },
    cta: { ru: 'Выбрать зону', uz: 'Zonani tanlash' },
  },
  zones: {
    heading: { ru: 'Выбери своё поле боя', uz: 'Jang maydoningni tanlang' },
    hourly: { ru: 'час', uz: 'soat' },
    hours3: { ru: '3 часа', uz: '3 soat' },
    hours5: { ru: '5 часов', uz: '5 soat' },
    weekdayOnly: {
      ru: 'Пакеты действуют только в будние дни',
      uz: 'Paketlar faqat ish kunlarida amal qiladi',
    },
    bookBtn: { ru: 'Забронировать', uz: 'Band qilish' },
    bestBadge: { ru: 'ЛУЧШИЙ ОПЫТ', uz: 'ENG YAXSHI TAJRIBA' },
    footnote: {
      ru: 'Все пакетные предложения действуют с понедельника по пятницу. В выходные — стандартная почасовая оплата.',
      uz: "Barcha paket takliflar dushanba-juma kunlari amal qiladi. Dam olish kunlari standart soatlik narx.",
    },
    computers: { ru: 'компьютеров', uz: 'kompyuter' },
  },
  hardware: {
    heading: { ru: 'Создано для победы', uz: "G'alaba uchun yaratilgan" },
    avgFps: { ru: 'CS2 Средний FPS', uz: "CS2 O'rtacha FPS" },
  },
  booking: {
    heading: { ru: 'Забронируй свою станцию', uz: 'Stantsiyangizni band qiling' },
    subtitle: {
      ru: 'Нажми кнопку — мы ответим и забронируем для тебя ПК',
      uz: "Tugmani bosing — biz javob beramiz va siz uchun PK band qilamiz",
    },
    callBtn: { ru: 'Позвонить и забронировать', uz: "Qo'ng'iroq qilib band qilish" },
    hours: {
      ru: 'Мы на связи ежедневно с 10:00 до 02:00',
      uz: 'Biz har kuni 10:00 dan 02:00 gacha aloqadamiz',
    },
    available: { ru: 'Свободно', uz: 'Bo\'sh' },
    occupied: { ru: 'Занято', uz: 'Band' },
    reserved: { ru: 'Забронировано', uz: 'Band qilingan' },
  },
  map: {
    heading: { ru: 'Как нас найти', uz: 'Bizni qanday topish mumkin' },
    address: {
      ru: 'г. Ташкент, Юнусабадский район, ул. Амира Темура, 42',
      uz: 'Toshkent sh., Yunusobod tumani, Amir Temur ko\'chasi, 42',
    },
    openHours: { ru: 'Ежедневно: 10:00 – 02:00', uz: 'Har kuni: 10:00 – 02:00' },
    taxiBtn: { ru: 'Вызвать такси', uz: 'Taksi chaqirish' },
    taxiNote: {
      ru: 'Откроется приложение Яндекс Go с маршрутом до клуба',
      uz: "Yandex Go ilovasi klubgacha yo'nalish bilan ochiladi",
    },
  },
  gallery: {
    heading: { ru: 'Атмосфера Falcon', uz: 'Falcon atmosferasi' },
    captions: {
      ru: ['Игровые станции', 'LED подсветка', 'Турниры', 'Соревнования', 'Зона отдыха', 'Оборудование', 'VIP Зона', 'Bootcamp', 'Атмосфера', 'Командная игра', 'Регулярная зона', 'Ночной режим'],
      uz: ["O'yin stantsiyalari", 'LED yoritish', 'Turnirlar', 'Musobaqalar', 'Dam olish zonasi', 'Jihozlar', 'VIP Zona', 'Bootcamp', 'Atmosfera', "Jamoaviy o'yin", 'Oddiy zona', 'Tungi rejim'],
    },
  },
  social: {
    heading: { ru: 'Мы в соцсетях', uz: 'Biz ijtimoiy tarmoqlarda' },
    subtitle: {
      ru: 'Подписывайся, чтобы быть в курсе турниров, акций и новостей',
      uz: "Turnirlar, aksiyalar va yangiliklardan xabardor bo'lish uchun obuna bo'ling",
    },
  },
  cta: {
    heading: {
      ru: 'Готов присоединиться к Falcon Gaming?',
      uz: "Falcon Gaming'ga qo'shilishga tayyormisiz?",
    },
    subtitle: {
      ru: 'Приходи или звони — твоё место ждёт',
      uz: "Keling yoki qo'ng'iroq qiling — joyingiz kutmoqda",
    },
    callBtn: { ru: 'Позвонить', uz: "Qo'ng'iroq qilish" },
    taxiBtn: { ru: 'Вызвать такси', uz: 'Taksi chaqirish' },
  },
  footer: {
    quickLinks: { ru: 'Быстрые ссылки', uz: 'Tezkor havolalar' },
    contactInfo: { ru: 'Контакты', uz: 'Aloqa' },
    openingHours: { ru: 'Режим работы', uz: 'Ish vaqti' },
    socialMedia: { ru: 'Соцсети', uz: 'Ijtimoiy tarmoqlar' },
    copyright: {
      ru: '© 2026 Falcon Gaming. Все права защищены.',
      uz: '© 2026 Falcon Gaming. Barcha huquqlar himoyalangan.',
    },
    daily: { ru: 'Ежедневно', uz: 'Har kuni' },
  },
};

export default t;
