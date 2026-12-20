// Restaurants section, Hungarian. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodHu = {
  nav: "Éttermek",
  crumb: "Ayia Napa éttermei",
  hub: {
    h1: "Éttermek Ayia Napa városában",
    seoTitle: "Ayia Napa éttermei: tavernák és halas helyek a kikötőnél",
    desc: "Ayia Napa éttermei egyenként: történet, mit rendelnek a vendégek, mikor vannak nyitva, fotók az Instagramjukról és a vendégeiktől.",
    lead: "Minden étteremnek külön oldal: mióta működik, mit rendelnek ott, nyitva van-e télen, és fotók az étterem Instagramjáról és a vendégeitől.",
    listH: "Éttermek",
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeken a helyeken nem ettünk a portál nevében, és nem is értékeljük őket. Minden oldal összegyűjti, amit az étterem saját magáról mond, amit a vendégei és gasztrobloggerek közzétettek, valamint a megjelent kritikákat; minden forrás fel van sorolva az oldal alján.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Fotók megjelenítése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
      "Ayia Napa sok vendéglátóhelye télre bezár. Ezt minden oldalon jelezzük, az utolsó ellenőrzés dátumával együtt.",
    ],
  },
  ui: {
    factsH: "Röviden",
    since: "Alapítva",
    cuisine: "Konyha",
    season: "Nyitva",
    address: "Cím",
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    checked: (d: S) => `Ellenőrizve: ${d}. A nyitvatartás változhat: indulás előtt érdemes megnézni az étterem Instagramját.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "Az étterem bejegyzése",
    guest: "Vendég bejegyzése",
    load: "Fotók megjelenítése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem ettünk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kind: { own: "az étterem Instagramja", site: "az étterem weboldala", instagram: "vendég Instagram-bejegyzése", review: "étteremkritika", guide: "étteremkalauz", listing: "adatlap" } as Record<S, S>,
    moreH: "További éttermek Ayia Napa városában",
    nearH: "Szintén Ayia Napa városában",
    weatherLink: (n: S) => `${n} időjárása havonta`,
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
    allYear: "Egész évben nyitva",
    seasonal: "Télen zárva",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagram-bejegyzések</h2>
<p>Az Instagramról semmi sem töltődik be, amíg meg nem nyomja a „Fotók megjelenítése” gombot. Ekkor a bejegyzések keretekben töltődnek be az Instagram szervereiről: az Instagram (Meta Platforms) látja az Ön IP-címét, és saját adatvédelmi szabályzata szerint sütiket tárolhat a böngészőjében. Az Instagramra mutató linkek az Instagram oldalán nyitják meg a bejegyzést.</p>`,
  r: {
    "taverna-napa": {
      kicker: "Ciprusi taverna 1976 óta",
      seoTitle: "Taverna Napa, Ayia Napa: ciprusi taverna 1976 óta",
      desc: "Taverna Napa, Ayia Napa: családi taverna egy régi kőházban 1976 óta. Meze, stifado és kleftiko; télen zárva, márciusban nyit újra.",
      lead: "Családi taverna egy régi kőházban a Demokratias utcában. 1976 óta működik, és a család szerint ez volt Ayia Napa első tavernája. Esti hely hosszú ciprusi vacsorákhoz, télre bezár.",
      cuisine: "Ciprusi: meze, raguk, grillételek, hal",
      season: "Esténként, tavasztól őszig. Télen zárva; 2027 márciusában nyit újra",
      body: [
        { h: "Ötven év a Demokratias utcában", p: [
          "Christos (Chris) Ashiotis 1976-ban nyitotta meg a tavernát, amikor Ayia Napa még halászfalu volt. A család a város első tavernájaként emlegeti; ez a saját állításuk, és nem találtunk más forrást, amely ezt megerősítené.",
          "Ma is a család vezeti. Az Instagramon a bejegyzéseket „Assiotis Family” aláírással teszik közzé, a weboldal Ashiotisként írja a nevet, a konyhát pedig Niki néni vezeti, aki sok ételt családi receptek alapján főz. A taverna szívesen meséli, hogy akik gyerekként jöttek ide először a szüleikkel, most a saját gyerekeikkel térnek vissza.",
        ] },
        { h: "A ház", p: [
          "A taverna egy hagyományos ciprusi házban működik, a központ északi bejáratánál. A ház nagyjából százéves: a család weboldala szerint 1918-ban épült, az Exodos egyik adatlapja és a taverna Instagramjának egy 2026-os bejegyzése viszont 1932-t ad meg.",
          "Megmaradtak a kőfalak, a fa részletek és a régi szobák elrendezése, a termekben és az udvaron pedig olyan agyagedények állnak, amilyeneket egykor minden ciprusi konyhában használtak.",
        ] },
        { h: "Mit érdemes rendelni", p: [
          "Az étlap az előételektől és a ciprusi különlegességektől a halakon, grillételeken, salátákon és házi tésztákon át a desszertekig terjed. A legegyszerűbb belépő a meze: 18 meleg és hideg fogás, két vagy több főre. Egy vendég, aki 2026 októberében a húsos mezéről posztolt, pontosan erre használta: hogy mindenből kóstoljon egy kicsit.",
          "Ha egyetlen fogást választana, a ragukról írnak a legtöbben. Egy gasztroblogger, aki 2026 szeptemberében járt itt, stifadót és vegyes grilltálat rendelt, és a stifadót emelte ki: a hús szétomlott a sűrű szószban; az agyagedényben készült étel, amelyet a párja szeretett volna, aznap estére már elfogyott. Az étlapon szerepel még 450 g-os báránycsülök kleftiko, muszaka és keftedes, a taverna saját bejegyzései pedig koupepiát (rizzsel és darált hússal töltött szőlőlevelet) és reszelt halloumival megszórt ciprusi raviolit mutatnak.",
          "A tengeri ételek közül van grillezett aranydurbincs, polip és kalmár, a ház salátáját pedig szentjánoskenyér-kétszersülttel és anari sajttal tálalják. A vegetáriánusok vegetáriánus és vegán tálat, valamint a házi makaronia vegán változatát kaphatják. Az online étlapon nincsenek árak.",
        ] },
        { h: "Foglalás és szezon", p: [
          "Érdemes előre foglalni. Ugyanez a blogger egy hétköznap 20 óra körül foglalás nélkül érkezett: asztalra várni kellett, a később érkező, foglalás nélküli vendégeket pedig elküldték. Aznapi asztalhoz vagy 12 főnél nagyobb csoporthoz a taverna telefonos foglalást kér: +357 23 721280. Zártkörű rendezvényeket is vállal.",
          "A nyitvatartás adatlaponként eltér, de mindegyik esti tavernát ír le: 16 vagy 17 órakor nyit, és 23 óra és hajnali 1 óra között zár, egy adatlap szerint pedig hétfőn zárva van. A 2026-os szezon november 15-én ért véget; a weboldal szerint a taverna 2027 márciusában nyit újra.",
        ] },
      ],
      posts: {
        "DfHo-1PAdnD": "A taverna bemutatja a házát: kőfalak, fa részletek és a régi szobák.",
        DdoqwergCKe: "Stifado és vegyes grilltál, és egy megjegyzés a foglalás nélküli várakozásról.",
        DecOapSDPzZ: "Húsos meze két főre, egy vendég román nyelvű bejegyzése 2026 októberéből.",
        DfR8GKvDflE: "Koupepia: rizzsel és darált hússal töltött szőlőlevél.",
      },
      photosText: "A taverna a régi kőházát és a koupepiát mutatja, egy gasztroblogger stifadót és vegyes grilltálat, egy vendég pedig húsos mezét két főre.",
      faq: [
        { q: "Nyitva van télen a Taverna Napa?", a: "Nem. A 2026-os szezon november 15-én ért véget, és a taverna weboldala szerint 2027 márciusában nyit újra." },
        { q: "Taverna Napa: kell asztalt foglalni?", a: "Érdemes. 2026 szeptemberében egy gasztroblogger hétköznap 20 órakor teltházat talált, a foglalás nélküli vendégeknek várniuk kellett, vagy elküldték őket. Aznapi asztalt és 12 főnél nagyobb csoportot telefonon lehet foglalni." },
        { q: "Van valami vegetáriánusoknak?", a: "Igen: az étlapon van vegetáriánus és vegán tál, valamint a házi makaronia vegán változata." },
        { q: "Hol található a Taverna Napa?", a: "A Demokratias 15. szám alatt, egy régi kőházban, Ayia Napa központjának északi bejáratánál." },
      ],
    },
    "vassos-psarolimano": {
      kicker: "Halas taverna a kikötőben 1962 óta",
      seoTitle: "Vassos Psarolimano, Ayia Napa: halas taverna 1962 óta",
      desc: "Vassos Psarolimano: halas taverna Ayia Napa kikötőjében 1962 óta. A halat a pultnál választja ki, súly szerint fizet; sushi és homár. Egész évben nyitva.",
      lead: "Halas taverna Ayia Napa halászkikötőjében, 1962 óta ugyanott. A halat a pultnál választja ki, lemérik, és úgy készítik el, ahogy kéri; az asztalokról a hajókra lát. Egész évben nyitva van.",
      cuisine: "Hal és tenger gyümölcsei, ciprusi ételek, sushi",
      season: "Egész évben, késő délelőttől éjfélig",
      body: [
        { h: "A halászok kávézójától a nagy kikötői tavernáig", p: [
          "A Psarolimano görögül „halászkikötőt” jelent, és a taverna 1962 óta áll ott, amikor egy Vassos nevű helyi halász megnyitotta. Egy adatlap hozzáteszi, hogy halászok kávézójaként indult, ahol a felesége, Zympoullou főzte meg a fogásukat; ezt a történetet csak ez az egy forrás meséli el.",
          "Ma nagy hely: ugyanezen adatlap szerint mintegy 400 férőhellyel, a kikötő mentén kinti asztalokkal, lounge bárral és élőzenés estékkel, amelyeket a taverna külön szekciókban mutat be az Instagramján.",
        ] },
        { h: "Hogyan zajlik a rendelés", p: [
          "A halak egy pulton vannak kiterítve. Kiválaszt egyet, lemérik, súly szerint számolják el, Ön pedig megmondja, hogyan készítsék el. Az Exodos adatlapjának görög változata szerint a halat aznap fogják helyi halászok.",
          "A taverna 2026 őszi bejegyzései megmutatják, mi érkezik: vörös márna, vörös tengeri keszeg, kékúszójú tonhal (amelyet az Exodos a ház specialitásának nevez), carpaccióként tálalt farkassügér, osztriga, vénuszkagyló és apró garnélarák. Van sushi is, amelyről a taverna maga mondja, hogy mindenki erről beszél, és homár: egy vendég 2026 novemberében egy koktéllal együtt posztolt róla.",
          "Egy közösségi fiók 2026 novemberi összeállítása a ciprusi halas tavernákról a Vassos tavernát tette az első helyre, és kiemelte a friss halat, a homáros tésztát, a sushit, valamint a szokásos tavernáknál modernebb tálalást, a klasszikus kikötői kilátással.",
        ] },
        { h: "Árak", p: [
          "Online árlista nincs. Mivel a halat súly szerint számolják el, a számla attól függ, mit választ, ezért kérdezze meg a hal árát, mielőtt a grillre kerül.",
        ] },
        { h: "Mikor érdemes menni", p: [
          "A taverna az Instagramon azt írja, hogy egész évben nyitva van, az adatlapok szerint 11-től éjfélig, így egy hosszú vízparti ebédre is alkalmas. Esti, kikötőre néző asztalhoz érdemes előre foglalni: +357 23 721884.",
        ] },
      ],
      posts: {
        DdqkSnKjmTU: "Farkassügér-carpaccio a taverna saját oldaláról.",
        DgXQ_LciAJh: "Homár és koktél a kikötőnél, egy vendég bejegyzése 2026 novemberéből.",
        DgHlBFjjUl4: "Öt ciprusi halas taverna összeállítása, az élen a Vassos tavernával (ukrán nyelven).",
        DdQbNCxDKce: "Reggel a halászkikötő felett, a tavernából nézve.",
      },
      photosText: "A taverna farkassügér-carpacciót és reggeleket posztol a halászkikötő felett; a vendégek homárt tesznek hozzá a víz mellől, valamint ciprusi halas tavernák összeállítását, az élen a Vassosszal.",
      faq: [
        { q: "Nyitva van télen a Vassos Psarolimano?", a: "Igen. A taverna az Instagramján azt írja, hogy egész évben nyitva van, az adatlapok szerint 11-től éjfélig." },
        { q: "Hogyan számolják el a halat a Vassos tavernában?", a: "A halat a pultnál választja ki, lemérik, súly szerint számolják el, és úgy készítik el, ahogy kéri. Az árat érdemes elkészítés előtt megkérdezni." },
        { q: "Van sushi a Vassos Psarolimano kínálatában?", a: "Igen. A halak és a tenger gyümölcsei mellett a taverna sushit is kínál, ezt saját bejegyzései és a vendégek bejegyzései is mutatják." },
        { q: "Hol található a Vassos Psarolimano?", a: "Ayia Napa halászkikötőjében, az Archbishop Makarios III utca 51. szám alatt, a hajókra néző asztalokkal." },
      ],
    },
    "old-village-tavern": {
      kicker: "Meze-taverna élőzenével",
      seoTitle: "Old Village Tavern, Ayia Napa: meze és élőzene",
      desc: "Old Village Tavern, Ayia Napa, Nissi Avenue: falusi meze, görög élőzene, tánc és tányértörés. 2017 óta működik.",
      lead: "A név ellenére a taverna fiatal: 2017-ben nyílt a Nissi Avenue mentén, a központ szélén. Falusi tavernának rendezték be, kőívekkel és bougainvilleával, az estéken pedig görög élőzene, tánc és tányértörés várja a vendégeket.",
      cuisine: "Ciprusi meze, raguk és grillételek; vegetáriánus meze",
      season: "Egész évben (egy 2023-as cikk szerint), 16 órától éjfélig",
      body: [
        { h: "Új taverna régi stílusban", p: [
          "Az Old Village Tavern 2017-ben nyílt meg. A What's On Cyprus szerint előtte mintegy harminc évig ugyanannak a tulajdonosnak a kínai étterme működött az épületben. A taverna weboldala szerint a tulajdonosok Chris és Nicholas, a receptek pedig a „vörös falvak” nagymamáitól származnak: így nevezik Famagusta kerület földművelő falvait vörös talajuk miatt.",
          "A taverna saját Instagramján 2020 óta nem jelent meg bejegyzés, ezért az oldalon látható fotók vendégektől származnak.",
        ] },
        { h: "A hely", p: [
          "Ott áll, ahol a Nissi Avenue és az Ayias Mavris utca elágazik, távol a központ legforgalmasabb részétől. A Cyprus Mail kritikusa 2021-ben kőíveket, régi szekérkerekeket és bougainvilleát írt le; egy 2023-as cikk ehhez belül régiségeket és egy rózsaszín londoni telefonfülkét tesz hozzá. Egy vendég, aki 2023 decemberében járt itt, mennyezeti ventilátorokról, rengeteg növényről és egy gitárral éneklő férfiról írt.",
        ] },
        { h: "Az asztalon", p: [
          "A meze három változatban kapható: húsos, halas (kilenc tengeri fogással) és vegetáriánus. Az önálló ételek közül a források a kleftikót, a stifadót, az afeliát, a muszakát és a vegetáriánus muszakát említik, desszertnek galaktobourekót és baklavát. Aki mást szeretne, választhat Angus steaket, burgert és házi pizzát.",
          "Az általunk talált árak néhány évesek. 2021-ben a Cyprus Mail fejenként 18,90 €-t fizetett a mezéért és 15 €-t egy üveg borért. 2023 decemberében egy vendég hat mártogatósból álló tálat posztolt meleg pitával és savanyúsággal 7,90 €-ért, egy nagy muszakát 15 €-ért és házi limonádét 9 €-ért.",
        ] },
        { h: "Zene, tánc és tányérok", p: [
          "A források nem egyeznek a programban. Egy 2023-as cikk szerint minden este 18:30-tól szól élőzene, buzukival és harmonikával; a CyprusAlive szerint élőzene kedden, pénteken és szombaton, hagyományos tánc csütörtökön és vasárnap van. Foglaláskor érdemes rákérdezni. A tányértörés a műsor része: 2021-ben egy 12 tányérból álló készlet 15 €-ba került.",
          "A taverna weboldala szerint minden nap 16 órától éjfélig van nyitva, és foglalási űrlapja is van; telefonon is lehet foglalni: +357 23 723950. A táncos estékre érdemes foglalni.",
        ] },
      ],
      posts: {
        C1KreTssxqh: "Egy vendég részletes beszámolója árakkal: mártogatós tál, muszaka és házi limonádé (2023. december).",
        DYT0CgCDENC: "Fotók egy vendég vacsorájáról, 2026 májusából.",
        C2ac1ubt7rn: "Egy ciprusi ajánlófiók felveszi a tavernát a listájára, ételfotókkal (2024. január).",
      },
      photosText: "Itt csak vendégek fotói vannak, mert a taverna saját fiókja 2020 óta hallgat: részletes beszámoló mártogatós tállal, muszakával és házi limonádéval, egy 2026. májusi vacsora és az ételek egy ciprusi ajánlófiókban.",
      faq: [
        { q: "Old Village Tavern: minden este van élőzene?", a: "A források eltérnek: egy 2023-as cikk szerint minden este 18:30-tól, a CyprusAlive szerint zene kedden, pénteken és szombaton, tánc csütörtökön és vasárnap van. Foglaláskor érdemes rákérdezni." },
        { q: "Old Village Tavern: mennyibe kerül a meze?", a: "A legutóbbi közzétett ár 2021-es: fejenként 18,90 €, a bor üvegenként 15 €. Az árak azóta valószínűleg emelkedtek." },
        { q: "Old Village Tavern: jó választás vegetáriánusoknak?", a: "Van vegetáriánus meze és vegetáriánus muszaka." },
        { q: "Old Village Tavern: nyitva van télen?", a: "Egy 2023-as cikk szerint egész évben nyitva van, a weboldala pedig minden napra 16 órától éjfélig ad meg nyitvatartást. A 2026-os téli nyitvatartást nem tudtuk megerősíteni, ezért érdemes előre telefonálni." },
      ],
    },
  } as Record<S, RestaurantText>,
} satisfies FoodDict;
