/* ==========================================================================
   BOGIM ADVENTI NAPTÁRA – A TARTALOM
   --------------------------------------------------------------------------
   Minden szöveg itt van, ezt a fájlt nyugodtan szerkeszd.

   Fontos szabályok, hogy ne romoljon el:
   - Minden szöveg "idézőjelek" között van. Ha a szövegben idézni akarsz,
     használd a magyar „ és ” jeleket, ne a sima " jelet.
   - Egy bekezdés = egy sor a szoveg: [ ... ] listában, vesszővel a végén.
   - <em>dőlt</em> és <strong>vastag</strong> használható a szövegben.

   Médiafájlok (nem kötelezők!):
   - Ha egy ajtónál van media: { ... }, de a fájlt nem teszed be a media/
     mappába, az oldal egyszerűen nem mutatja, és csak a szöveg marad.
     Vagyis semmi nem romlik el, ha valamelyiket kihagyod.
   ========================================================================== */

window.ADVENT = {

  ev: 2026,
  nev: "Bogi",
  alairas: "Nico",
  focim: "Bogim adventi naptára",
  alcim: "24 ajtó, minden napra egy. Ne kukucskálj előre. 😌",

  /* A kapcsolat kezdete (év-hónap-nap). A 11. ajtó számlálója ebből számol. */
  kapcsolatKezdete: "2025-02-09",

  /* Hány órakor nyíljon az aznapi ajtó (0 = éjfélkor). */
  nyitasOra: 0,

  /* Előnézet: index.html?nico=EZ_A_KULCS  -> minden ajtó nyitva.
     index.html?nico=EZ_A_KULCS&datum=2026-12-07 -> úgy tesz, mintha dec. 7. lenne.
     Írd át valami saját szóra, mielőtt elküldöd neki! */
  elonezetKulcs: "nico-a1d5bdb6",

  /* Ez jelenik meg, amikor bevált egy kupont. */
  kuponBevaltas: "Csinálj egy képernyőfotót, és küldd el nekem. A többit én intézem. 😌",

  /* A Wrapped mutassa-e külön, ki hány üzenetet írt (true / false). */
  wrappedSzemelyenkent: false,

  ajtok: [

    /* ------------------------------------------------------------------ 1 */
    {
      nap: 1,
      tipus: "level",
      emoji: "🕯️",
      cim: "Szia, Bogim",
      szoveg: [
        "Ez itt a te adventi naptárad. Huszonnégy ajtó, minden decemberi napra egy. Mindegyik mögött van valami, amit neked készítettem: levelek, történetek, egy-két játék, kuponok, amiket tényleg be lehet váltani, és pár meglepetés, amiről most még nem mondok semmit.",
        "A szabály egyszerű: minden nap csak a saját ajtaja nyílik ki. Tudom, hogy kíváncsi vagy, de előre kukucskálni nem lehet. Megpróbáltam úgy megcsinálni, hogy megérje várni. 😌",
        "Ha egy nap kimarad, nem baj, a régebbi ajtók nyitva maradnak, bármikor visszajöhetsz hozzájuk.",
        "Az első ajtó csak ennyit akart mondani: gondolok rád. Ma is, és a következő huszonhárom napon is."
      ]
    },

    /* ------------------------------------------------------------------ 2 */
    {
      nap: 2,
      tipus: "kupon",
      emoji: "🎬",
      cim: "Az első kupon",
      bevezeto: [
        "December csak most kezdődött, és ehhez jár egy közös filmes este. Akkor váltod be, amikor szeretnéd."
      ],
      kupon: "1 film, amit te választasz",
      apro: "Végignézem, panaszkodás nélkül. Romkomot is. Még a folytatását is, ha van."
    },

    /* ------------------------------------------------------------------ 3 */
    {
      nap: 3,
      tipus: "tortenet",
      emoji: "❄️",
      cim: "Az első hó",
      szoveg: [
        "Képzeld el, hogy reggel arra ébredsz, hogy furcsán csendes minden. Kinézel az ablakon, és fehér az egész utca. Az első hó, ami idén tényleg megmaradt.",
        "Írok neked, hogy öltözz fel, mert öt perc múlva ott vagyok a kapu előtt. Persze tizenöt perc lesz belőle, mert öt perc alatt senki nem készül el, és ezt én is tudom, úgyhogy direkt korábban szólok. 😏",
        "Amikor kilépsz, félrecsúszott a sapkád, az orrod már most piros, és úgy nézel rám, mintha azt kérdeznéd: „Ezért kellett felkelnem?” Aztán meglátod, hogy két forró csokit tartok a kezemben, és máris megbocsátasz.",
        "Elindulunk a parkba, ahol még senki nem járt. Csak a mi lábnyomaink vannak a hóban, egymás mellett, néha összecsúszva, mert hozzám bújsz, amikor fúj a szél. Hideg a kezed, úgyhogy beteszem a kabátom zsebébe a sajátommal együtt, és ott fogom.",
        "Valahol a park közepén lehajolok, és mire észbe kapsz, már repül is feléd az első hógolyó. Nem talállak el. Te viszont igen, pont az arcomat. Olyan hangosan nevetsz, hogy egy kutyát sétáltató néni is ránk néz, és ez az a hang, amit az egész télre el szeretnék tenni magamnak.",
        "A végén mindketten csurom vizesek vagyunk, átfagyunk, és teljesen megéri. Hazafelé a vállamra hajtod a fejed, a hó tovább esik, és arra gondolok, hogy ennél szebb reggelt nem tudnék kitalálni.",
        "Egyszer ez nem csak történet lesz. Addig is, ha idén leesik az első hó, nézz ki az ablakon, és gondolj rám. Én is rád fogok."
      ]
    },

    /* ------------------------------------------------------------------ 4 */
    {
      nap: 4,
      tipus: "level",
      emoji: "🎶",
      cim: "A mi dalunk",
      media: { tipus: "audio", src: "zene/in-this-shirt.mp3", felirat: "The Irrepressibles – In This Shirt" },
      szoveg: [
        "Van egy dal, amit nem tudok úgy meghallgatni, hogy ne te jussál eszembe. Ha valahol meghallom, egy pillanatra megállok, és ott vagy a fejemben.",
        "Sok minden van benne, amit nem tudok szépen megfogalmazni: a várakozás, a hiány, és az az érzés, hogy valaki ennyire hozzám tartozik, akkor is, ha messze van.",
        "Ma hallgasd meg. Fülhallgatóval, lehetőleg este, amikor már csend van. És közben tudd, hogy valahol messze én is pont erre gondolok: rád."
      ]
    },

    /* ------------------------------------------------------------------ 5 */
    /* A kérdéseket nyugodtan írd át saját, igazi kérdésekre!
       jo: a helyes válasz sorszáma 0-tól (0 = első). null = mindegyik jó. */
    {
      nap: 5,
      tipus: "kviz",
      emoji: "🤔",
      cim: "Mennyire ismersz?",
      bevezeto: [
        "Öt kérdés. Nincs rossz válasz… na jó, van, de nem fogok megsértődni."
      ],
      kerdesek: [
        {
          kerdes: "Mit csinálok, amikor fél órája nem válaszolsz?",
          valaszok: ["Nyugodtan várok, felnőtt ember vagyok", "Ránézek a telefonomra. Ötször.", "Már három üzenetet megírtam és kitöröltem"],
          jo: null,
          reakciok: ["Ezt most te se hiszed el. 😂", "Csak ötször? Kedves vagy. 😅", "Lebuktam. 🙈"]
        },
        {
          kerdes: "Melyik a kedvenc hangom a világon?",
          valaszok: ["Az értesítés, amikor írsz", "A nevetésed", "Mindkettő, de a második jobban"],
          jo: 2,
          reakciok: ["Közel jársz, de nem egészen. 😌", "Majdnem tökéletes!", "Pontosan. Erről van szó. 🤍"]
        },
        {
          kerdes: "Mire gondolok legelőször reggel?",
          valaszok: ["A kávéra", "Rád", "Arra, hogy még öt perc"],
          jo: 1,
          reakciok: ["A kávé csak a második. 😌", "Igen. Minden reggel.", "Az a harmadik, rögtön utánad. 😴"]
        },
        {
          kerdes: "Ha most itt lennél mellettem, mit csinálnánk?",
          valaszok: ["Filmet néznénk, és egyikünk se figyelne a filmre", "Elmennénk enni valahova", "Csak feküdnénk és beszélgetnénk"],
          jo: null,
          reakciok: ["Erős tipp. 😏", "Ez mindig jó ötlet.", "Ezt is nagyon szeretném. 🤍"]
        },
        {
          kerdes: "Mennyire szeretlek?",
          valaszok: ["Nagyon", "Nagyon-nagyon", "Erre nincs jó válasz, mert minden szó kevés"],
          jo: 2,
          reakciok: ["Kevés. 😤", "Még mindig kevés.", "Na végre, valaki érti. 🤍"]
        }
      ],
      vege: [
        "Kész is vagy! Ha nem lett meg mind az öt, az se baj: a lényeg, hogy közben mosolyogtál. Remélem, legalább egyszer."
      ]
    },

    /* ------------------------------------------------------------------ 6 */
    {
      nap: 6,
      tipus: "lista",
      emoji: "🎅",
      cim: "Mikulás-csomag",
      bevezeto: [
        "Ma Mikulás van, és mivel a csizmádba most nem tudok semmit tenni, összeraktam egy virtuális csomagot. Bontsd ki egyenként."
      ],
      elemek: [
        { emoji: "🍬", szoveg: "Egy szaloncukor. A jó fajta, nem az, amit mindenki otthagy a fán." },
        { emoji: "🍊", szoveg: "Egy mandarin, mert az kötelező. Meghámozom neked, még a fehér részeket is leszedem róla." },
        { emoji: "🧦", szoveg: "Egy pár vastag zokni a hideg estékre. Rénszarvasos, mert ilyenkor szabad giccsesnek lenni." },
        { emoji: "🌰", szoveg: "Egy marék dió és mogyoró, mert a hagyomány az hagyomány." },
        { emoji: "🪵", szoveg: "És egy virgács is, mert néha rossz voltál. Például amikor azt írtad, hogy „5 perc és megyek aludni”, aztán még egy órát beszélgettünk. (Bár ebben én is bűnös vagyok.) 😏" },
        { emoji: "🤍", szoveg: "A csomag legalján pedig egy cetli. Rajta csak ennyi: „Te vagy a kedvenc ajándékom. Minden évben.”" }
      ]
    },

    /* ------------------------------------------------------------------ 7 */
    /* HANGÜZENET: vegyél fel egy hangüzenetet, nevezd el így: hang-07.mp3
       (vagy .m4a, akkor írd át lent), és tedd a media mappába.
       Ha nem teszed be, csak a levél fog látszani. */
    {
      nap: 7,
      tipus: "level",
      emoji: "🌙",
      cim: "Esti gondolatok",
      media: { tipus: "audio", src: "media/hang-07.mp3", felirat: "Egy kis hang tőlem 🎧" },
      szoveg: [
        "Van az estéinknek egy része, amit nagyon szeretek. Amikor már mindketten fáradtak vagyunk, már csak félig írunk értelmes mondatokat, és egyikünk se akarja abbahagyni.",
        "Olyankor a nap összes zaja elcsendesedik, és csak te maradsz. Nem kell semmit megoldani, semmit megmagyarázni. Csak vagyunk, valahol két képernyő két oldalán, és mégis közel.",
        "Ha ma este elalvás előtt ezt olvasod: aludj jól. Holnap is itt leszek, és holnapután is."
      ]
    },

    /* ------------------------------------------------------------------ 8 */
    {
      nap: 8,
      tipus: "tortenet",
      emoji: "🎪",
      cim: "Karácsonyi vásár",
      szoveg: [
        "Ma este elviszlek a karácsonyi vásárba. Tele van fényekkel a belváros, mindenhol fahéj- és forraltbor-illat, és a tömegben szorosan fogom a kezed, nehogy elveszíts.",
        "Te persze minden második standnál megállsz. Megnézed a kézzel festett díszeket, a gyertyákat, a horgolt sapkákat, és mindegyikre azt mondod: „Ez annyira cuki.” Én pedig minden alkalommal bólintok, mert igazad van, és mert jó nézni, ahogy örülsz.",
        "Veszünk egy kürtőskalácsot, fahéjasat, és félbetépjük. A te feled nagyobb lesz, ezt én így intézem. Közben megégeted a nyelved, és rám nézel, mintha én tehetnék róla. Kicsit tényleg én tehetek, mert mondtam, hogy már nem forró.",
        "Az egyik standnál kiválasztasz egy díszt: egy kicsi, üvegből fújt szívet. Azt mondod, ez lesz a mi díszünk, és minden évben ezt akasztjuk fel elsőnek a fára. A közös fánkra.",
        "Aztán leülünk egy padra a nagy karácsonyfa mellett, kezünkben két forró pohárral. A fények visszatükröződnek a szemedben, a vállamra hajtod a fejed, és egy ideig csak nézzük az embereket. Senki nem siet sehova. Mi se.",
        "Ha egyszer tényleg elmegyünk egy karácsonyi vásárba, eszedbe fog jutni, hogy ez a történet már előtte megvolt. Én már ki is választottam a padot."
      ]
    },

    /* ------------------------------------------------------------------ 9 */
    {
      nap: 9,
      tipus: "memoria",
      emoji: "🎴",
      cim: "Párosítós",
      bevezeto: [
        "Egy kis játék mára. Fordítsd fel a kártyákat, és találd meg a párokat. Ha mind megvan, vár rád valami."
      ],
      parok: ["🎄", "❄️", "🦌", "🎁", "☕", "🧣", "🕯️", "🤍"],
      nyeremeny: [
        "A nyereményed: egy hosszú, meleg ölelés, amit az első találkozásunkkor váltok be. Nem évül el, és nem lehet visszaküldeni. 🤍"
      ]
    },

    /* ----------------------------------------------------------------- 10 */
    {
      nap: 10,
      tipus: "kupon",
      emoji: "📞",
      cim: "Még egy kupon",
      bevezeto: [
        "Ez a kupon a tiéd, a te feltételeiddel. Te döntöd el, mikor, meddig, és hogy miről beszélünk."
      ],
      kupon: "1 hívás, amit te indítasz",
      apro: "Csak hang, bármikor, bármeddig. Nem kérek hozzá semmit, és nem várok semmit. Ha közben elalszol, az is belefér, csendben a vonalban maradok."
    },

    /* ----------------------------------------------------------------- 11 */
    {
      nap: 11,
      tipus: "szamlalo",
      emoji: "⏳",
      cim: "Ennyi ideje",
      bevezeto: [
        "Néha elgondolkodom, mennyi idő telt el azóta, hogy minden elkezdődött. Ki is számoltam. Ez a számláló most is megy:"
      ],
      szoveg: [
        "Ebből egyetlen napot sem cserélnék el. A jókat azért nem, mert jók voltak, a nehezeket pedig azért nem, mert azokon is együtt mentünk át.",
        "És a számláló nem áll meg. Holnap is többet fog mutatni, meg holnapután is."
      ]
    },

    /* ----------------------------------------------------------------- 12 */
    {
      nap: 12,
      tipus: "bakancslista",
      emoji: "📝",
      cim: "Egyszer, együtt",
      bevezeto: [
        "Írtam egy listát arról, amit egyszer veled szeretnék csinálni. Ha valamelyik megtörténik, gyere vissza ide, és pipáld ki."
      ],
      elemek: [
        "Megölelni téged egy pályaudvaron, úgy, hogy a táskák leesnek a földre",
        "Közös reggeli, amit én csinálok (és nem égetem oda)",
        "Egy egész napos kirándulás, tervezés nélkül",
        "Naplementét nézni egy hegytetőn",
        "Karácsonyi vásár, kürtőskalács és forró csoki",
        "Egy esős délután takaró alatt, sorozatmaratonnal",
        "Együtt főzni valamit, ami vagy nagyon jó lesz, vagy nagyon rossz",
        "Elutazni valahova, ahol még egyikünk se járt",
        "Táncolni a konyhában, zene nélkül is",
        "Közösen feldíszíteni egy karácsonyfát",
        "Csillagokat nézni egy pokrócon fekve",
        "Kiugrani egy repülőből ejtőernyővel. Én nem félek, de azért fogom a kezed",
        "Személyesen elmondani, hogy szeretlek, és közben a szemedbe nézni"
      ],
      vege: [
        "Nem kell sietni egyikkel se. Csak tudd, hogy mindegyiket veled képzelem el."
      ]
    },

    /* ----------------------------------------------------------------- 13 */
    {
      nap: 13,
      tipus: "tortenet",
      emoji: "🏔️",
      cim: "Faház a hegyen",
      szoveg: [
        "Valahol a hegyekben kibérelünk egy kis faházat. Mire odaérünk, már sötét van, és elkezd esni a hó. Kiszedem a táskákat a csomagtartóból, te már a lépcsőn toporogsz, mert nálam van a kulcs, és persze nem találom.",
        "Bent hideg van, úgyhogy az első dolgom begyújtani a kandallót. Te közben felfedezed az egész házat, és mindegyik szobából kiabálsz valamit: „Van egy hintaszék!”, „Az ágy tele van párnával!”, „Itt még társasjáték is van!”",
        "Amikor a tűz végre rendesen ég, főzök két bögre teát, és odaviszem a kanapéhoz. Te már a legnagyobb takaróba csavarodtál, csak az arcod látszik ki belőle. Felemeled a takaró szélét, hogy bebújhassak melléd.",
        "Kint egyre jobban esik a hó. Bent csak a tűz ropog, és néha megreccsen a fa. Elővesszük a társasjátékot, és kiderül, hogy rettenetesen versengő vagy. Háromszor nyersz egymás után, és mindháromszor ugyanazzal a győztes mosollyal nézel rám. A negyediket hagyom, hogy megnyerd, de ezt nem fogod megtudni. (Most már igen. 😌)",
        "Késő este lekapcsoljuk a lámpát, és csak a kandalló fénye marad. A mellkasomon fekszel, hallom, ahogy lassul a lélegzeted, és nem merek megmozdulni, nehogy felébresszelek. A kanapén alszunk el, pedig ott van mellettünk egy egész ágy.",
        "Reggelre a hó mindent betemetett, az autót is. Senki nem tud se jönni, se menni. Kinézel a fehérségre, aztán rám, és azt mondod: „Akkor ma itt maradunk.” Pont ezt akartam hallani."
      ]
    },

    /* ----------------------------------------------------------------- 14 */
    /* VIDEÓ: ha akarsz ide egy rövid videót, nevezd el video-14.mp4-nek
       és tedd a media mappába. Ha nagy (25 MB fölött), inkább töltsd fel
       Google Drive-ra, és használd ezt helyette:
       media: { tipus: "drive", id: "A_DRIVE_LINKBEN_LEVO_AZONOSITO" },  */
    {
      nap: 14,
      tipus: "level",
      emoji: "🎬",
      cim: "Félúton",
      media: { tipus: "video", src: "media/video-14.mp4", felirat: "Egy kis mozi tőlem 🎬" },
      szoveg: [
        "Ma van a naptár közepe. Tíz ajtó még hátravan, és elárulok egy titkot: ezeket volt a legnehezebb megcsinálni, mert annyi mindent szeretnék elmondani neked, hogy nem fér el huszonnégy napban.",
        "Úgyhogy ha valamelyik nap túl rövidnek érzed, tudd, hogy mögötte még sok minden van, amit majd egyszer élőben mondok el."
      ]
    },

    /* ----------------------------------------------------------------- 15 */
    /* Ezt érdemes a saját szavaiddal kiegészíteni vagy átírni:
       ha eszedbe jut valami konkrét apróság róla, az mindennél többet ér. */
    {
      nap: 15,
      tipus: "lista",
      emoji: "🤍",
      cim: "Amit szeretek benned",
      bevezeto: [
        "Ma nem kapsz kupont, se történetet. Csak pár apróságot, amit szeretek benned. Egyenként bontsd ki, ne siess."
      ],
      elemek: [
        { emoji: "😂", szoveg: "Ahogy nevetsz, amikor valami tényleg vicces, és nem tudod abbahagyni. Olyankor én is mindig elkezdek nevetni, pedig sokszor nem is tudom, min." },
        { emoji: "🌙", szoveg: "A hangod késő este, amikor már félig alszol, de még mondanál valamit." },
        { emoji: "💬", szoveg: "Az üzeneteid. Már egy „jóéjt”-ből is tudom, milyen napod volt." },
        { emoji: "🔥", szoveg: "Hogy van saját véleményed, és nem adod fel csak azért, mert én mást mondok. Idegesítő, és nagyon szeretem." },
        { emoji: "✨", szoveg: "Hogy tudsz örülni kicsi dolgoknak. Egy jó dalnak, egy cuki állatos videónak, egy szép naplementének." },
        { emoji: "🌱", szoveg: "Hogy sokkal több mindenben vagy jó, mint amennyit te magadról gondolsz." },
        { emoji: "🤍", szoveg: "És hogy te vagy. Ezt nem tudom jobban megmagyarázni, de nem is kell." }
      ],
      vege: [
        "A lista nem teljes, és sosem lesz az. Minden héten találok bele valami újat."
      ]
    },

    /* ----------------------------------------------------------------- 16 */
    {
      nap: 16,
      tipus: "veletlen",
      emoji: "☁️",
      cim: "Ha rossz napod van",
      bevezeto: [
        "Ezt az ajtót nem csak ma nyithatod ki. Ha valamikor rossz napod van, gyere vissza ide, és nyomd meg a gombot. Annyiszor, ahányszor kell."
      ],
      gomb: "Kérek egyet 🤍",
      uzenetek: [
        "Nem kell ma tökéletesnek lenned. Elég, ha vagy.",
        "Igyál egy pohár vizet. Komolyan. Megvárlak.",
        "Bármi történt ma, holnap új nap lesz.",
        "Sokkal erősebb vagy, mint amilyennek most érzed magad.",
        "Ha sírni van kedved, sírj nyugodtan. Az is rendben van.",
        "Emlékszel, milyen jót nevettünk legutóbb? Lesz még ilyen. Sok.",
        "Most küldök egy ölelést. Hosszút. Még tart. Még mindig.",
        "A rossz napok is elmúlnak. Ez is el fog.",
        "Vegyél fel egy meleg pulcsit, bújj be a takaró alá, és ma ne foglalkozz senkivel. Velem se, ha nincs kedved.",
        "Nem kell megmagyaráznod semmit. Elég annyi, hogy „rossz nap”.",
        "Büszke vagyok rád. Azért is, amit látok, és azért is, amit nem mutatsz meg.",
        "Ha ma valaki rosszat mondott neked, az nem tudja, kivel beszél.",
        "Tedd be a kedvenc dalodat, hangosan. Három perc, és egy kicsit jobb lesz.",
        "Szeretlek. Ma is. A rossz napokon is."
      ]
    },

    /* ----------------------------------------------------------------- 17 */
    {
      nap: 17,
      tipus: "level",
      emoji: "💌",
      cim: "Amit ritkán mondok ki",
      szoveg: [
        "Van pár dolog, amit ritkán mondok ki egyben, mert hívás közben mindig elakad valahol. Úgyhogy most leírom.",
        "Köszönöm, hogy vagy. Hogy már majdnem két éve ott vagy a napjaimban: az első üzenetben reggel és az utolsóban este. Hogy van kinek elmondanom, ha valami jó történt, és van kinek, ha valami rossz.",
        "Tudom, hogy a távolság mindkettőnknek nehéz, csak máshogy. Vannak napok, amikor neked is sok minden. Olyankor nem kell erősnek lenned előttem, és nem kell megmagyaráznod semmit.",
        "Nem vagyunk tökéletesek, és ez a kapcsolat se az. De a miénk, és én nagyon szeretem.",
        "Ez a mai ajtó nem kér semmit, és nem ígér semmi nagyot. Csak annyit mond, hogy nagyon fontos vagy nekem."
      ]
    },

    /* ----------------------------------------------------------------- 18 */
    {
      nap: 18,
      tipus: "kepeslap",
      emoji: "🌅",
      cim: "Képeslap a jövőből",
      bevezeto: [
        "Ma postát kaptál. Kicsit furcsa a feladás dátuma."
      ],
      elolap: "Üdvözlet a Balatonról!",
      datum: "2027 nyara",
      belyeg: "⛵",
      hatlap: [
        "Szia, Bogim!",
        "Ezt a lapot a jövőből küldöm. Itt most nyár van, harminc fok, és épp egy stégen ülünk. Te napozol, én pedig azon dolgozom, hogy a sirály ne vigye el a lángosodat. Eddig kétszer sikerült.",
        "Este lemegyünk a partra naplementét nézni. A lapot egyébként nem adom postára, inkább a kezedbe adom. 🤍",
        "Puszi: Nico"
      ],
      cimzett: ["Bogi részére", "Valahol, ahol éppen vagy", "a világ legjobb helyén"]
    },

    /* ----------------------------------------------------------------- 19 */
    {
      nap: 19,
      tipus: "tortenet",
      emoji: "🎆",
      cim: "Éjfélkor",
      szoveg: [
        "Szilveszter este van. Egy tetőteraszon állunk, körülöttünk rengeteg ember, zene, nevetés, valaki már tízkor elkezdte a visszaszámlálást. Te a kabátod ujjába húzod a kezed, és úgy teszel, mintha nem fáznál.",
        "Odaadom a sálamat. Először tiltakozol, aztán belefúrod az arcod, és azt mondod, jó illata van. Ennél nagyobb bókot még nem kaptam.",
        "Valaki pezsgőt nyom a kezünkbe. Koccintunk, és megkérdezed, mit kívánok jövőre. Azt mondom, titok, mert ha elmondom, nem teljesül. Igazából csak nem merem kimondani, mert az egész kívánságom te vagy, és tudom, hogy elpirulnál.",
        "Tíz. Kilenc. Nyolc. Az emberek egyre hangosabban kiabálnak, te pedig egyre közelebb állsz hozzám. Három. Kettő. Rám nézel.",
        "Egy. Az eget teleszórja a tűzijáték, piros, arany és fehér fények mindenfelé, de én nem látom őket, mert épp megcsókollak. Az év első másodperce, amit tényleg együtt kezdünk.",
        "Ha idén éjfélkor nem lehetek ott, akkor is ott leszek. Írj nekem pontban éjfélkor, és én is írni fogok. Ugyanabban a másodpercben."
      ]
    },

    /* ----------------------------------------------------------------- 20 */
    {
      nap: 20,
      tipus: "kupon",
      emoji: "✨",
      cim: "Az utolsó kupon",
      bevezeto: [
        "Ez a legerősebb kupon az egész naptárban. Jól gondold meg, mire használod.",
        "Ha nem tudod eldönteni, van egy ötletem: kérhetsz vele egy esti mesét. Megírom csak neked, rólunk, és hangüzenetben felolvasom, hogy azzal aludj el. Lehet, hogy közben elnevetem magam, de az is benne van az árban."
      ],
      kupon: "1 kívánság",
      apro: "Bármi lehet. Hogy mi fér bele, azt te döntöd el. Még az ejtőernyőzés is jöhet, nem vagyok félős. 😏"
    },

    /* ----------------------------------------------------------------- 21 */
    /* A WRAPPED: a számokat a wrapped-adat.js fájlból veszi.
       Amíg az üres, a "tartalek" levél jelenik meg helyette. */
    {
      nap: 21,
      tipus: "wrapped",
      emoji: "📊",
      cim: "Mi ketten, számokban",
      bevezeto: [
        "Ma van az év leghosszabb éjszakája. Pont jó alkalom arra, hogy visszanézzük, milyen volt velünk ez a majdnem két év."
      ],
      wrappedNyito: "Összeszámoltam pár dolgot az üzeneteinkből. Koppints, és nézzük.",
      wrappedZaro: "És ez még csak a kezdet.",
      tartalek: [
        "Ma van az év leghosszabb éjszakája. Holnaptól minden nap egy kicsit hosszabb lesz a világos rész. Eleinte csak egy-két perccel, alig észrevehetően, de minden egyes nap.",
        "Valahogy így érzem magam veled is. A távolság néha olyan, mint egy hosszú téli éjszaka. De minden nap, ami eltelik, egy kicsivel közelebb visz ahhoz a naphoz, amikor végre nem képernyőn keresztül látlak.",
        "Szóval ma este, ha kinézel a sötétbe, gondolj arra, hogy innen már csak világosodni fog."
      ]
    },

    /* ----------------------------------------------------------------- 22 */
    {
      nap: 22,
      tipus: "csillagok",
      emoji: "✨",
      cim: "Csillagos ég",
      bevezeto: [
        "Vedd lejjebb a képernyő fényerejét, és keresd meg a csillagokat. Mindegyik mögött egy üzenet van."
      ],
      uzenetek: [
        "Ez a csillag a nevetésedé.",
        "Ez azért ragyog, mert most épp ezt olvasod.",
        "Ez a csillag minden jó éjtet számol, amit küldtél. Már nagyon fényes.",
        "Ezt elneveztem rólad. Hivatalosan nem, de nálam ez számít.",
        "Ez ugyanott van az égen nálad és nálam is. Ha felnézel, ugyanazt látjuk.",
        "Ez a csillag a türelmedé. Nagy és erős.",
        "Ez a legkisebb, de a legkitartóbb. Mint mi.",
        "Ez a csillag annyit üzen: aludj jól ma éjjel.",
        "Ezt a csillagot nem kerested, ez talált meg téged. Velem is így volt.",
        "Ez az utolsó. Ezt tedd el, és vedd elő, amikor hiányzom."
      ],
      vege: "Mind a tízet megtaláltad. Most már tudod, hol keress, ha hiányzom. ✨"
    },

    /* ----------------------------------------------------------------- 23 */
    {
      nap: 23,
      tipus: "level",
      emoji: "🌟",
      cim: "Holnap",
      szoveg: [
        "Holnap szenteste. Holnap nyílik az utolsó ajtó.",
        "Csak egy kérésem van: holnap ne siess vele. Várd meg az estét, amikor már vége a nagy rohanásnak, a fa ott áll feldíszítve, és van egy kis nyugodt időd. Akkor nyisd ki.",
        "Addig is: köszönöm, hogy minden nap benéztél ide. Vagy ha néha elfelejtetted, és egyszerre nyitottál ki hármat, azt is köszönöm. Úgy is ugyanannyit ér."
      ]
    },

    /* ----------------------------------------------------------------- 24 */
    /* A NAGY FINÁLÉ. Videó: tedd a media mappába karacsony.mp4 néven,
       vagy használd a Drive-ot, mint tavaly:
       media: { tipus: "drive", id: "A_DRIVE_LINKBEN_LEVO_AZONOSITO", felirat: "..." }, */
    {
      nap: 24,
      tipus: "finale",
      emoji: "🎄",
      cim: "Boldog karácsonyt, Bogim",
      media: { tipus: "video", src: "media/karacsony.mp4", felirat: "Egy utolsó üzenet 🎥" },
      mediaHelye: "utana",
      szoveg: [
        "Boldog karácsonyt, Bogim. 🤍",
        "Ez az utolsó ajtó. Huszonnégy nap, huszonnégy kis darab abból, amit irántad érzek.",
        "Tavaly karácsonykor azt írtam neked, hogy a távolság csak kilométer. Azóta eltelt egy év, és még mindig így gondolom. Voltak könnyű és voltak nehéz hónapok. Voltak esték, amikor a világ legszerencsésebb emberének éreztem magam, és voltak, amikor nagyon hiányoztál. De minden reggel újra téged választottalak, és ez nem változott.",
        "Ez az adventi naptár nem egy nagy ajándék, nincs benne semmi drága. De minden ajtó mögött ott van egy este, amit rád gondolva töltöttem. Ez a legtöbb, amit adni tudok: az időm és a figyelmem.",
        "Remélem, ma este meleg van nálatok, finom a vacsora, sokat nevettek, és a nap végén jut egy kis csend is. Ha abban a csendben eszedbe jutok, akkor ez a naptár elérte, amit akart.",
        "Boldog karácsonyt. Szeretlek."
      ]
    }
  ]
};
