// status: "tested", "trying", "safe" albo "wanna"
// ilosc (opcjonalnie): "mało", "średnio", "dużo"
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
    baza: "białe piżmo, wanilia" },

  { nazwa: "YSL Black Opium Eau de Parfum", status: "wanna", zdjecie: "zdjecia/blackopium.jpeg",
    glowa: "gruszka, mandarynka",
    serce: "wanilia, kwiat pomarańczy, białe kwiaty",
    baza: "czarna kawa, cedr, białe piżmo, paczula" },

  { nazwa: "Kayali Vanilla 28", status: "wanna", zdjecie: "zdjecia/vanilla28.jpeg",
    glowa: "orchidea waniliowa, jaśmin",
    serce: "wanilia, tonka",
    baza: "brązowy cukier, nuty ambrowo-drzewne, piżmo, paczula" },

  { nazwa: "Gucci Bloom Eau de Parfum", status: "wanna", zdjecie: "zdjecia/bloom.jpeg",
    serce: "tuberoza, pąki jaśminu, wiciokrzew indyjski" },

  { nazwa: "Guerlain Mon Guerlain Eau de Parfum", status: "wanna", zdjecie: "zdjecia/monguerlain.jpeg",
    glowa: "lawenda, bergamotka",
    serce: "irys, jaśmin sambac",
    baza: "wanilia tahitańska, drzewo sandałowe, kumaryna" }, 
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
    baza: "paczula, tonka, wanilia, pralina" },

  { nazwa: "Valentino Donna Born in Roma Eau de Parfum", status: "wanna", zdjecie: "zdjecia/borninroma.jpeg",
    glowa: "jaśmin sambac",
    serce: "kaszmeran",
    baza: "wanilia bourbon" },

  { nazwa: "Giorgio Armani Sì Eau de Parfum", status: "wanna", zdjecie: "zdjecia/si.jpeg",
    glowa: "likier z czarnej porzeczki",
    serce: "róża majowa, frezja",
    baza: "paczula, mech dębowy" },

  { nazwa: "Maison Margiela By the Fireplace Eau de Toilette", status: "wanna", zdjecie: "zdjecia/fireplace.jpeg",
    glowa: "różowy pieprz, kwiat pomarańczy, olejek goździkowy",
    serce: "kasztan, drewno gwajakowe, olej kadowy",
    baza: "wanilia, balsam peruwiański, kaszmeran" },
  

  ]; 
const kategorie = {
  tested: "previously tested",
  trying: "currently trying",
  safe: "safe bet",
  wanna: "wanna try",
};

const app = document.getElementById("app");

let sezon = "wszystkie";
let okazja = "dowolna";

function pasuje(wartosc, wybrane, ogolne) {
  return wybrane === ogolne || !wartosc || wartosc.includes(ogolne) || wartosc.includes(wybrane);
}

function opcje(lista, wybrane) {
  return lista.map(o => `<option ${o === wybrane ? "selected" : ""}>${o}</option>`).join("");
}

function wnetrze(p) {
  const nuty = [["głowy", "glowa", p.glowa], ["serca", "serce", p.serce], ["bazy", "baza", p.baza]]
    .filter(n => n[2])
    .map(n => `<p>Nuty ${n[0]}: <span class="${n[1]}">${n[2]}</span></p>`).join("");

  return `
    <img src="${p.zdjecie}" alt="${p.nazwa}">
    <div>
      <h2>${p.nazwa}</h2>
      ${p.ocena ? `<p class="gwiazdki">${"★".repeat(p.ocena)}${"☆".repeat(5 - p.ocena)}</p>` : ""}
      ${p.ponownie ? `<p><span class="plakietka ${p.ponownie}">Kupiłabym ponownie: ${p.ponownie}</span></p>` : ""}
      ${nuty}
      <p>${p.opis || ""}</p>
      ${p.ilosc ? `<p>Zostało: ${p.ilosc}</p>` : ""}
    </div>`;
}
function karta(all) {
  if (all.length === 1) return `<section>${wnetrze(all[0])}</section>`;
  return `<section class="slider">
    <div class="tor">${all.map(v => `<div class="slajd">${wnetrze(v)}</div>`).join("")}</div>
    <div class="nawigacja">
      <button onclick="przewin(this,-1)">‹</button>
      <span class="licznik">1 / ${all.length}</span>
      <button onclick="przewin(this,1)">›</button>
    </div>
  </section>`;
}

function lista(k) {
  const grupy = perfumy.map(p =>
    [p, ...(p.wersje || [])].filter(v => (v.status || p.status) === k &&
      pasuje(v.sezon, sezon, "wszystkie") && pasuje(v.okazja, okazja, "dowolna"))
  ).filter(g => g.length);

  document.getElementById("lista").innerHTML =
    grupy.map(karta).join("") || "<p>Brak perfum dla tego wyboru.</p>";

  const obserwator = new IntersectionObserver(wpisy => wpisy.forEach(w => {
    if (w.isIntersecting) {
      w.target.classList.add("widoczny");
      obserwator.unobserve(w.target);
    }
  }), { threshold: 0.15 });
  document.querySelectorAll("#lista section").forEach(s => obserwator.observe(s));

  document.querySelectorAll(".tor").forEach(t => t.onscroll = () => {
    t.parentElement.querySelector(".licznik").textContent =
      `${Math.round(t.scrollLeft / t.clientWidth) + 1} / ${t.children.length}`;
  });
}

function przewin(b, kierunek) {
  const t = b.closest("section").querySelector(".tor");
  t.scrollBy({ left: kierunek * t.clientWidth, behavior: "smooth" });
}



function pokaz() {
  const k = location.hash.slice(1);
  window.scrollTo(0, 0);

  if (!kategorie[k]) {
    app.innerHTML = `<nav>` + Object.entries(kategorie).map(([id, nazwa]) =>
      `<a href="#${id}" style="background-image:linear-gradient(#0006,#0006),url('zdjecia/${id}.jpeg')">${nazwa}</a>`
    ).join("") + `</nav>`;
    return;
  }

  sezon = "wszystkie";
  okazja = "dowolna";
  app.innerHTML = `<a class="wroc" href="#">Wróć</a><h1>${kategorie[k]}</h1>
    <label>Sezon <select id="sezon">${opcje(["wszystkie", "wiosna", "lato", "jesień", "zima"], sezon)}</select></label>
    <label>Okazja <select id="okazja">${opcje(["dowolna", "na co dzień", "wieczorowe"], okazja)}</select></label>
    <div id="lista"></div>`;

  document.getElementById("sezon").onchange = e => { sezon = e.target.value; lista(k); };
  document.getElementById("okazja").onchange = e => { okazja = e.target.value; lista(k); };
      if (k === "wanna") document.querySelectorAll("label").forEach(l => l.remove());
  lista(k);
}

window.addEventListener("hashchange", pokaz);
pokaz();