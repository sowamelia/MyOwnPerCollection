// status: "tested", "trying", "safe" albo "wanna"
// ilosc (opcjonalnie): "mało", "średnio", "dużo"

const chceNajbardziej = [
  "Tom Ford Lost Cherry",
  "Burberry Goddess",
  "YSL Libre Eau de Parfum",
];


const w = (nazwa, plik, glowa, serce, baza, status = "wanna") =>
  ({ nazwa, status, zdjecie: `zdjecia/${plik}.jpeg`, glowa, serce, baza });
const perfumy = [
  { nazwa: "My Way Eau de Parfum", status: "tested", zdjecie: "zdjecia/myway.jpeg",
    ocena: 2, ponownie: "nie", okazja: "dowolna", sezon: "wszystkie",
    glowa: "bergamotka, kwiat pomarańczy",
    serce: "tuberoza, jaśmin",
    baza: "wanilia, cedr, białe piżmo",
    opis: "Moja opinia: ..." },
  // wklej wewnątrz const perfumy = [ ... ]
    { nazwa: "YSL Libre Eau de Parfum", status: "wanna", zdjecie: "zdjecia/libre.jpeg",
    glowa: "mandarynka, neroli, lawenda",
    serce: "jaśmin sambac, kwiat pomarańczy",
    baza: "białe piżmo, wanilia",
  wersje: [
  w("YSL Libre Intense", "libre-intense", "mandarynka, bergamotka, lawenda", "jaśmin, kwiat pomarańczy, orchidea", "tonka, wanilia, ambra, wetiwer"),
  w("YSL Libre Le Parfum", "libre-leparfum", "bergamotka, imbir, szafran", "kwiat pomarańczy, lawenda", "wanilia, miód, wetiwer"),
  w("YSL Libre Eau de Toilette", "libre-edt", "jabłko, gruszka, mandarynka", "biała herbata, konwalia, lawenda", "białe piżmo"), // *
  w("YSL Libre L'Absolu Platine", "libre-platine", "lawenda", "kwiat pomarańczy", "piżmo"),
  w("YSL Libre Flowers & Flames", "libre-flames", "lilia", "lawenda", "wanilia"),
] },

  { nazwa: "YSL Black Opium Eau de Parfum", status: "wanna", zdjecie: "zdjecia/blackopium.jpeg",
    glowa: "gruszka, mandarynka",
    serce: "wanilia, kwiat pomarańczy, białe kwiaty",
    baza: "czarna kawa, cedr, białe piżmo, paczula",wersje: [
  w("Black Opium Le Parfum", "bo-leparfum", "migdał", "białe kwiaty", "wanilia, kawa"),
  w("Black Opium Extreme", "bo-extreme", "kawa, kakao", "jaśmin", "wanilia bourbon"),
  w("Black Opium Neon", "bo-neon", "smoczy owoc", "białe kwiaty", "czarna kawa"),
  w("Black Opium Glitter", "bo-glitter", "gruszka, zielona mandarynka", "kwiat pomarańczy", "pianka marshmallow, kawa, wanilia"),
  w("Black Opium Over Red", "bo-overred", "wiśnia", "jaśmin", "kawa"), // *
  w("Black Opium Illicit Green", "bo-green", "figa, cytrusy", "białe kwiaty", "kawa, wanilia"), // *
] },

  { nazwa: "Kayali Vanilla 28", status: "wanna", zdjecie: "zdjecia/vanilla28.jpeg",
    glowa: "orchidea waniliowa, jaśmin",
    serce: "wanilia, tonka",
    baza: "brązowy cukier, nuty ambrowo-drzewne, piżmo, paczula" },

  { nazwa: "Gucci Bloom Eau de Parfum", status: "wanna", zdjecie: "zdjecia/bloom.jpeg",
    serce: "tuberoza, pąki jaśminu, wiciokrzew indyjski",wersje: [
  w("Gucci Bloom Eau de Toilette", "bloom-edt", "neroli", "tuberoza, jaśmin", "drzewo sandałowe"), // *
  w("Gucci Bloom Acqua di Fiori", "bloom-acqua", "galbanum, pąki czarnej porzeczki", "jaśmin, tuberoza, wiciokrzew indyjski", "piżmo, drzewo sandałowe"),
  w("Gucci Bloom Nettare di Fiori", "bloom-nettare", "imbir", "róża, osmantus, tuberoza", "paczula, piżmo"),
  w("Gucci Bloom Profumo di Fiori", "bloom-profumo", "ylang-ylang", "tuberoza, jaśmin", "drzewo sandałowe, benzoes, irys"),
  w("Gucci Bloom Ambrosia di Fiori", "bloom-ambrosia", "jaśmin, tuberoza", "róża damasceńska", "irys"),
  w("Gucci Bloom Parfum", "bloom-parfum", "kardamon, morela, tuberoza", "jaśmin sambac", "balsam peruwiański, wanilia, piżmo"),
] },

  { nazwa: "Guerlain Mon Guerlain Eau de Parfum", status: "wanna", zdjecie: "zdjecia/monguerlain.jpeg",
    glowa: "lawenda, bergamotka",
    serce: "irys, jaśmin sambac",
    baza: "wanilia tahitańska, drzewo sandałowe, kumaryna",wersje: [
  w("Mon Guerlain Intense", "mg-intense", "lawenda, bergamotka", "jaśmin sambac", "wanilia, drzewo sandałowe"), // *
  w("Mon Guerlain Sparkling Bouquet", "mg-sparkling", "gruszka", "jaśmin sambac, lawenda", "wanilia, drzewo sandałowe"),
  w("Mon Guerlain Bloom of Rose", "mg-rose", "mandarynka, czarna porzeczka, zielone jabłko", "róża, jaśmin, lawenda, neroli", "wanilia, sandałowiec, białe piżmo"),
] }, 
     // wklej wewnątrz const perfumy = [ ... ]
  { nazwa: "Liis Flower Glyph", status: "trying", zdjecie: "zdjecia/liis.jpeg",
    glowa: "jagoda, atrament",
    serce: "wiciokrzew, śliwka mirabelka",
    baza: "jaśmin sambac, pyłek kwiatowy" },

      { nazwa: "Prada Paradoxe Eau de Parfum", status: "safe", zdjecie: "zdjecia/paradoxe.jpeg",
    ocena: 4, ponownie: "tak", okazja: "na co dzień", sezon: "wszystkie",
    glowa: "pąk neroli", serce: "ambra", baza: "białe piżmo",
    wersje: [
      { nazwa: "Paradoxe Intense", status: "wanna",zdjecie: "zdjecia/paradoxe-intense.jpeg",
        glowa: "jaśmin", serce: "ambra", baza: "mech" },
      { nazwa: "Paradoxe Virtual Flower", status: "wanna", zdjecie: "zdjecia/paradoxe-virtual.jpeg",
        glowa: "bergamotka", serce: "neroli, jaśmin", baza: "piżmo, ambretta" },
      { nazwa: "Paradoxe Radical Essence Parfum", status: "wanna", zdjecie: "zdjecia/paradoxe-radical.jpeg",
        glowa: "neroli, kwiat pomarańczy", serce: "solona pistacja", baza: "drzewo sandałowe" },
      { nazwa: "Paradoxe Sweet Chemistry", status: "wanna", zdjecie: "zdjecia/paradoxe-sweet.jpeg",
        glowa: "syrop z czarnej porzeczki", serce: "kwiat pomarańczy", baza: "mleczko neroli" },
      ] },

  { nazwa: "Billie Eilish Eilish No. 1", status: "safe", zdjecie: "zdjecia/eilish.jpeg",
    ocena: 4, ponownie: "tak", okazja: "na co dzień", sezon: "wszystkie",
    glowa: "cukrowe płatki, mandarynka, czerwone owoce",
    serce: "wanilia, przyprawy, kakao",
    baza: "piżmo, bób tonka, nuty drzewne" },

  { nazwa: "Carolina Herrera Good Girl", status: "safe", zdjecie: "zdjecia/goodgirl.jpeg",
    ocena: 5, ponownie: "tak", okazja: "wieczorowe", sezon: "wszystkie",
    glowa: "migdał",
    serce: "tuberoza, jaśmin sambac",
    baza: "bób tonka, kakao",
      wersje: [
      { nazwa: "Good Girl Blush", status: "wanna", zdjecie: "zdjecia/gg-blush.jpeg",
        glowa: "bergamotka, gorzki migdał", serce: "ylang-ylang, piwonia", baza: "wanilia, tonka" },
      { nazwa: "Good Girl Blush Elixir", status: "wanna", zdjecie: "zdjecia/gg-blush-elixir.jpeg",
        glowa: "bergamotka, gorzki migdał", serce: "róża, ylang-ylang", baza: "wanilia, paczula" },
      { nazwa: "Good Girl Suprême", status: "wanna", zdjecie: "zdjecia/gg-supreme.jpeg",
        glowa: "owoce jagodowe", serce: "jaśmin egipski, kwiat pomarańczy", baza: "tonka, wetiwer" },
      { nazwa: "Good Girl Midnight", status: "wanna", zdjecie: "zdjecia/gg-midnight.jpeg",
        glowa: "różowy pieprz, migdał", serce: "kwiat pomarańczy, tuberoza", baza: "wanilia, tonka, paczula" },
      { nazwa: "Good Girl Jasmine Absolute", status: "wanna", zdjecie: "zdjecia/gg-jasmine.jpeg",
        glowa: "jaśmin", baza: "toffi, prażona tonka" },
      { nazwa: "Good Girl Légère", status: "wanna", zdjecie: "zdjecia/gg-legere.jpeg",
        glowa: "ylang-ylang, mandarynka", serce: "tuberoza, jaśmin", baza: "dulce de leche, pralina" },
      { nazwa: "Very Good Girl", status: "wanna", zdjecie: "zdjecia/vgg.jpeg",
        glowa: "czerwona porzeczka, liczi", serce: "róża, lilia", baza: "wanilia bourbon, wetiwer" },
      { nazwa: "Very Good Girl Elixir", status: "wanna", zdjecie: "zdjecia/vgg-elixir.jpeg",
        glowa: "czarna wiśnia, migdał", serce: "róża", baza: "wanilia, kakao" },
      { nazwa: "Very Good Girl Glam", status: "wanna", zdjecie: "zdjecia/vgg-glam.jpeg",
        glowa: "wiśnia, gorzki migdał", serce: "róża, lilia", baza: "wanilia bourbon" },
    ] },

  { nazwa: "Dior Hypnotic Poison Eau de Toilette", status: "wanna", zdjecie: "zdjecia/poison.jpeg",
    glowa: "gorzki migdał",
    serce: "jaśmin sambac",
    baza: "wanilia" },
      { nazwa: "Lancôme La Vie Est Belle Eau de Parfum", status: "wanna", zdjecie: "zdjecia/lavie.jpeg",
    glowa: "gruszka, czarna porzeczka",
    serce: "irys, jaśmin sambac, kwiat pomarańczy",
    baza: "paczula, tonka, wanilia, pralina",wersje: [
  w("La Vie Est Belle L'Elixir", "lvb-elixir", "malina", "liść fiołka", "masło kakaowe"),
  w("La Vie Est Belle Iris Absolu", "lvb-iris", "figa, czarna porzeczka", "róża, jaśmin", "irys, paczula"),
  w("La Vie Est Belle Vanille Nude", "lvb-vanille", "jaśmin", "wanilia bourbon", "białe piżmo, drzewo sandałowe"),
  w("La Vie Est Belle Intensément", "lvb-intens", "bergamotka", "jaśmin, róża, kwiat pomarańczy", "czerwony irys, wanilia"),
  w("La Vie Est Belle Rose Extraordinaire", "lvb-rose", "bergamotka, pomarańcza", "irys, mech", "róża"),
] },

  { nazwa: "Valentino Donna Born in Roma Eau de Parfum", status: "wanna", zdjecie: "zdjecia/borninroma.jpeg",
    glowa: "jaśmin sambac",
    serce: "kaszmeran",
    baza: "wanilia bourbon",wersje: [
  w("Born in Roma Intense", "bir-intense", "wanilia", "jaśmin", "benzoes"), // *
  w("Born in Roma Coral Fantasy", "bir-coral", "kiwi, pomarańcza", "róża, jaśmin", "piżmo, ambretta"),
  w("Born in Roma Green Stravaganza", "bir-green", "herbata lapsang", "jaśmin", "wanilia"),
  w("Born in Roma Yellow Dream", "bir-yellow", "cytryna, gruszka", "róża, jaśmin", "wanilia, piżmo"), // *
  w("Born in Roma Extradose", "bir-extradose", "rum", "jaśmin", "wanilia"),
] },

  { nazwa: "Giorgio Armani Sì Eau de Parfum", status: "wanna", zdjecie: "zdjecia/si.jpeg",
    glowa: "likier z czarnej porzeczki",
    serce: "róża majowa, frezja",
    baza: "paczula, mech dębowy",wersje: [
  w("Sì Intense", "si-intense", "nektar z czarnej porzeczki", "róża", "paczula, benzoes"),
  w("Sì Passione", "si-passione", "różowy pieprz, gruszka, czarna porzeczka", "róża, jaśmin, heliotrop", "wanilia, cedr"),
  w("Sì Passione Intense", "si-passione-intense", "gruszka", "jaśmin", "wanilia"),
  w("Sì Parfum", "si-parfum", "czarna porzeczka, szafran", "róża damasceńska", "wanilia, skóra, paczula"),
  w("Sì Fiori", "si-fiori", "czarna porzeczka, mandarynka", "neroli", "wanilia"), // *
] },

  { nazwa: "Maison Margiela By the Fireplace Eau de Toilette", status: "wanna", zdjecie: "zdjecia/fireplace.jpeg",
    glowa: "różowy pieprz, kwiat pomarańczy, olejek goździkowy",
    serce: "kasztan, drewno gwajakowe, olej kadowy",
    baza: "wanilia, balsam peruwiański, kaszmeran" },
    
    { ...w("Tom Ford Lost Cherry", "lostcherry", "czarna wiśnia, likier wiśniowy, gorzki migdał", "róża turecka, jaśmin sambac", "tonka, balsam peruwiański, drzewo sandałowe"),
    wersje: [
      w("Tom Ford Cherry Smoke", "cherrysmoke", "ciemna wiśnia, szafran", "osmantus", "cypriol, wędzone drewno"),
      w("Tom Ford Electric Cherry", "electriccherry", "wiśnia morello, imbir", "jaśmin sambac", "piżmo"),
    ] },

  { ...w("Viktor&Rolf Flowerbomb", "flowerbomb", "bergamotka, herbata", "jaśmin, orchidea, róża, frezja", "paczula"), // *
    wersje: [
      w("Flowerbomb Nectar", "fb-nectar", "kadzidło, jaśmin", "palo santo", "wanilia bourbon"),
      w("Flowerbomb Ruby Orchid", "fb-ruby", "brzoskwinia", "rubinowa orchidea", "wanilia"),
      w("Flowerbomb Tiger Lily", "fb-tiger", "mleczko kokosowe", "lilia tygrysia", "mango"),
      w("Flowerbomb Midnight", "fb-midnight", "granat, czarna porzeczka", "jaśmin", "wanilia, piżmo"), // * wycofany
    ] },

  { ...w("Mugler Angel Nova", "angelnova", "malina", "róża damasceńska", "drewno akigala"),
    wersje: [
      w("Mugler Angel Eau de Parfum", "angel", "bergamotka", "pralina", "paczula, wanilia"),
      w("Mugler Angel Eau de Toilette", "angel-edt", "piwonia", "pralina", "paczula"),
      w("Mugler Angel Elixir", "angel-elixir", "różowy pieprz", "kwiat pomarańczy, ylang-ylang, jaśmin", "wanilia, drzewo sandałowe, ambra"),
    ] },

  { ...w("Burberry Goddess", "goddess", "lawenda", "trio wanilii", ""),
    wersje: [
      w("Burberry Goddess Intense", "goddess-intense", "lawenda", "cztery wanilie", "paczula"),
      w("Burberry Goddess Parfum", "goddess-parfum", "lawenda, malina", "trio wanilii", "zamsz"),
      w("Burberry Goddess Amber Vanilla", "goddess-amber", "lawenda, syrop klonowy", "wanilia", "nuty ambrowe"),
    ] },

  { ...w("Parfums de Marly Delina", "delina", "liczi, rabarbar, bergamotka", "róża damasceńska, gałka muszkatołowa", "piżmo, kaszmeran, wetiwer"),
    wersje: [
      w("Delina Exclusif", "delina-exclusif", "gruszka, liczi, bergamotka", "róża damasceńska, kadzidło", "wanilia, piżmo, mech, tonka"),
      w("Delina La Rosée", "delina-rosee", "liczi, gruszka, bergamotka", "róża damasceńska, piwonia", "białe piżmo, wanilia, wetiwer"),
    ] },

  w("Phlur Missing Person", "missingperson", "piżmo, bergamotka, jaśmin", "cyklamen, neroli, kwiat pomarańczy", "drzewo sandałowe, jasne drewno, białe piżmo"),

    { ...w("Lancôme Idôle Eau de Parfum", "idole", "gruszka, bergamotka, różowy pieprz", "róża, jaśmin", "białe piżmo, wanilia, paczula, cedr"),
    wersje: [
      w("Idôle Eau de Toilette", "idole-edt", "zielona herbata, bergamotka", "róża damasceńska", "wanilia, cedr, paczula, piżmo"),
      w("Idôle Nectar", "idole-nectar", "róża", "popcorn, karmel", "wanilia bourbon"),
      w("Idôle L'Intense", "idole-intense", "mandarynka", "róża, jaśmin", "drzewo sandałowe, wanilia"),
      w("Idôle Power", "idole-power", "pomarosa", "róża damasceńska", "drzewo sandałowe"),
      w("Idôle Now", "idole-now", "", "", "wanilia bourbon"),
      w("Idôle Aura", "idole-aura", "", "", ""), // *
    ] },

  { ...w("Narciso Rodriguez For Her Eau de Parfum", "forher", "róża, brzoskwinia", "piżmo, ambra", "paczula, drzewo sandałowe"),
    wersje: [
      w("For Her Eau de Toilette", "forher-edt", "kwiat pomarańczy, osmantus, bergamotka", "piżmo, ambra", "wanilia, wetiwer, paczula"),
      w("For Her Forever", "forher-forever", "pąki plumerii, gardenia", "jaśmin, tuberoza, osmantus", "piżmo, paczula"),
      w("For Her Musc Noir", "forher-muscnoir", "śliwka", "heliotrop", "zamsz, piżmo"),
      w("For Her Musc Noir Rose", "forher-noirrose", "różowy pieprz", "róża, tuberoza", "piżmo, wanilia"), // *
      w("For Her Pure Musc", "forher-puremusc", "jaśmin", "piżmo", "kaszmeran"), // *
      w("For Her Fleur Musc", "forher-fleurmusc", "róża, różowy pieprz", "piżmo", "paczula, ambra"), // *
    ] },

  { ...w("JPG La Belle Eau de Parfum", "labelle", "bergamotka", "zielona gruszka", "wanilia"),
    wersje: [
      w("La Belle Flower Edition", "labelle-flower", "morela", "osmantus", "wanilia"),
      w("La Belle Le Parfum", "labelle-leparfum", "gruszka", "", "wanilia, tonka"), // *
      w("La Belle Paradise Garden", "labelle-paradise", "", "", ""), // *
    ] },

  { ...w("D&G Devotion Eau de Parfum", "devotion", "kandyzowane cytrusy", "kwiat pomarańczy, rum", "wanilia"),
    wersje: [
      w("D&G Devotion Intense", "devotion-intense", "kandyzowana pomarańcza", "kwiat pomarańczy", "wanilia"), // *
      w("D&G My Devotion Intense", "devotion-my", "kwiat gruszy", "piwonia", "wanilia"),
      w("D&G Your Devotion Intense", "devotion-your", "", "", ""), // *
    ] },

  { ...w("Chanel Coco Mademoiselle Eau de Parfum", "coco", "pomarańcza", "róża, jaśmin", "paczula, wetiwer"),
    wersje: [
      w("Coco Mademoiselle Eau de Toilette", "coco-edt", "pomarańcza", "jaśmin, róża", "paczula, wetiwer, wanilia, białe piżmo"),
      w("Coco Mademoiselle Intense", "coco-intense", "pomarańcza, bergamotka", "jaśmin, róża", "tonka, paczula"), // *
      w("Coco Mademoiselle Parfum", "coco-parfum", "pomarańcza, mandarynka", "jaśmin, róża majowa, irys", ""), // *
      w("Coco Mademoiselle L'Eau Privée", "coco-privee", "", "jaśmin, róża", "piżmo"),
      w("Coco Mademoiselle Crush Absolu", "coco-crush", "grejpfrut, liczi", "róża, jaśmin", "paczula, wanilia, wetiwer"),
    ] },
      w("Balmain Vanille Sculptée", "vanillesculptee", "różowy pieprz", "absolut waniliowy", "ambrofix"),

  w("Byredo Future Memories", "futurememories", "czarna porzeczka, aldehydy, galbanum", "masło irysowe, kwiat pomarańczy", "labdanum, wanilia, piżmo"),

  w("Estée Lauder Glimmer", "glimmer", "mus malinowy, kwiat pomarańczy, mandarynka", "makaronik różany, róża, wanilia, kaszmeran", "paczula, ambra, drzewo sandałowe, cedr, tonka"),
  ]; 
const kategorie = {
  tested: "previously tested",
  trying: "currently trying",
  safe: "safe bet",
  wanna: "wanna try",
};
