// Restaurants section, Russian. Same keys and signatures as en.ts.
// Names passed into functions are not declined (as in ../ru.ts and ../rent/ru.ts): they go before a colon
// («Taverna Napa: вопросы»). Fixed texts decline freely («в Айя-Напе»). Restaurant and street names stay in Latin script.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodRu = {
  nav: "Рестораны",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Рестораны Кипра",
    seoTitle: "Рестораны Кипра: таверны, мезе и рыба по городам",
    desc: "Рестораны Кипра по городам: Айя-Напа, Пафос, Лимасол, Ларнака, Латчи, Никосия и деревни Троодоса. Что заказывают, работают ли зимой, и фото из Instagram.",
    lead: "Отдельная страница для каждого ресторана, по городам: сколько лет он работает, что там заказывают, открыт ли он зимой, и фотографии из Instagram ресторана и его гостей.",
    listH: "Рестораны",
    townsH: "Города",
    count: (n: S) => `Ресторанов: ${n}`,
    howH: "Как сделаны эти страницы",
    how: [
      "Мы не ужинали в этих заведениях от имени портала и не ставим им оценок. На каждой странице собрано то, что ресторан рассказывает о себе, что публиковали его гости и фуд-блогеры, и опубликованные отзывы; все источники перечислены внизу страницы.",
      "Фотографии остаются в Instagram. Посты появляются на странице, только когда вы нажмёте «Показать фото»; до этого страница ничего не загружает из Instagram.",
      "Многие заведения у моря закрываются на зиму. Мы отмечаем это на каждой странице вместе с датой последней проверки.",
    ],
  },
  top: {
    label: "Топ-10",
    note: (d: S) => `До десяти ресторанов в каждом городе: самые высокие оценки в Google Maps на ${d} среди мест, у которых на сайте есть фото из Instagram.`,
    fact: (d: S) => `по оценке в Google Maps на ${d}`,
    how: (d: S, n: S) => `Отметку «Топ-10» получают до десяти ресторанов в каждом городе. Берём места, у которых на странице есть фото из Instagram и не меньше ${n} отзывов в Google Maps, и выбираем те, у кого на ${d} там была самая высокая оценка. Эти оценки ставят пользователи Google Maps, а не мы, и со временем они меняются.`,
  },
  ui: {
    factsH: "Коротко",
    since: "Работает с",
    cuisine: "Кухня",
    season: "Когда открыт",
    address: "Адрес",
    map: "Открыть в Google Maps",
    website: "Сайт",
    phone: "Телефон",
    checked: (d: S) => `Проверено: ${d} Часы работы меняются: перед визитом загляните в Instagram ресторана.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Проверено: ${d} Часы работы меняются: перед визитом позвоните в ресторан.`,
    photosH: (n: S) => `${n} в Instagram`,
    own: "Пост ресторана",
    guest: "Пост гостя",
    load: "Показать фото",
    frame: (by: S) => `Пост @${by} в Instagram`,
    faqH: (n: S) => `${n}: вопросы`,
    sourcesH: "Источники",
    sourcesNote: "Сами мы здесь не ели. Эта страница собрана по источникам ниже, нашими словами.",
    kind: { own: "Instagram ресторана", site: "сайт ресторана", instagram: "пост гостя в Instagram", review: "обзор ресторана", guide: "ресторанный гид", listing: "карточка в каталоге" } as Record<S, S>,
    weatherLink: (n: S) => `${n}: погода по месяцам`,
    rentLink: (n: S) => `${n}: аренда авто`,
    allYear: "Открыт круглый год",
    seasonal: "Зимой закрыт",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Посты из Instagram</h2>
<p>Из Instagram ничего не загружается, пока вы не нажмёте «Показать фото». Тогда посты загружаются с серверов Instagram во фреймах: Instagram (Meta Platforms) видит ваш IP-адрес и может сохранять cookie в вашем браузере в соответствии со своей политикой конфиденциальности. Ссылки на Instagram открывают пост на сайте Instagram.</p>`,
} satisfies FoodDict;
