# SEO-аудит сайта о Кипре по методике praslinrent.com

**Дата:** 2026-11-29
**Сайт:** https://justc3po.github.io/cyprus/ (Astro, статическая сборка, GitHub Pages)
**Методика:** `~/SashaWork/Praslin/Audit/14.08.2026/audit.md` (TZ-01…15), ТЗ по Schema
(`Praslin/TZ-Schema-Markup-PraslinRent.docx`), поздние правки Praslin (TZ-18, 404, LCP, анти-склейка).
**Как повторить:** `cd site && node scripts/audit-live.mjs` — обходит все URL из sitemap опубликованного сайта
и печатает PASS / FAIL по каждому пункту. Правила реализации — `site/SEO.md`.

## Итог: 18 из 21

| # | Проверка | Было до аудита | Сейчас | Как закрыто |
|---|---|---|---|---|
| TZ-01 | URL в sitemap на своём хосте | PASS | PASS | `SITE_URL` из настроек Pages |
| TZ-01b | robots.txt в корне хоста | FAIL | **FAIL** | нужен свой домен (на github.io корень не наш) |
| TZ-02 | Уникальные title и description | PASS | PASS | 17 одноимённых мест различаются ближайшим городом |
| TZ-03 | Self-canonical | PASS | PASS | |
| TZ-04 | hreflang en/ru + x-default | PASS | PASS | |
| TZ-05 | FAQ на страницу, схема = текст | PASS | PASS | 1038 страниц, ни одного повтора набора |
| TZ-06 | Реальные юр. страницы | PASS | PASS | «Конфиденциальность», noindex |
| TZ-07 | Open Graph + Twitter Card | PASS | PASS | |
| TZ-08 | http → https одним 301 | PASS | PASS | делает GitHub Pages |
| TZ-09 | Слэш в конце: 301 | PASS | PASS | |
| TZ-10 | Search Console + аналитика | FAIL | **FAIL** | нужны аккаунты владельца; места под коды готовы |
| TZ-11 | Без `<lastmod>` | PASS | PASS | |
| TZ-12 | Своя OG-картинка 1200×630 | PASS | PASS | карточка на каждую страницу и язык |
| TZ-13 | Контентные посадочные (гайды) | FAIL | PASS | «Температура моря на Кипре», «Когда лучше ехать на Кипр» (EN/RU) |
| TZ-14 | Локационные посадочные | PASS | PASS | 504 места × 2 языка |
| TZ-15 | llms.txt | PARTIAL | **PARTIAL** | файл есть, но в корне хоста — только со своим доменом |
| TZ-18 | Корень сайта с SEO-метой | FAIL | PASS | настоящая страница: title, canonical, hreflang, коды подтверждения; переход по языку браузера |
| 404 | Мусорный URL → 404, noindex | PASS | PASS | |
| LCP | Шрифты свои и с preload | PARTIAL | PASS | preload Archivo + Inter (latin / cyrillic) |
| TEXT | ≥150 слов своего текста на странице | PASS | PASS | на главной добавлен «Климат Кипра коротко» |
| H1 | Одна `<h1>` и robots на странице | PASS | PASS | |

## Что осталось и почему

1. **Свой домен** (TZ-01b, TZ-15). Поисковики читают `robots.txt` и `llms.txt` только в корне хоста;
   `justc3po.github.io` нам не принадлежит. После переезда: `SITE_URL` = домен, `BASE_PATH=/`, один 301
   с `www`/`http` на основной адрес.
2. **Search Console и Яндекс.Вебмастер** (TZ-10). Подтвердить владение (свойство с префиксом
   `https://justc3po.github.io/cyprus/` или домен), код — в переменные репозитория `GSC_VERIFICATION`,
   `YANDEX_VERIFICATION`; тег появится в `<head>` всех страниц и корня. Отправить `sitemap-index.xml`.
3. **Аналитика** (TZ-10). GA4 / Метрика — только вместе с баннером согласия на cookies и правкой
   страницы «Конфиденциальность».

## Не применимо к сайту о погоде

AutoRental, Product (цены авто), рейтинги и отзывы, Organization (у портала пока нет имени и логотипа),
Terms / Cookie (нет услуг и cookies), видео-sitemap (нет видео).
