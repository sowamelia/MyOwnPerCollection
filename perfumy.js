
const app = document.getElementById("app");

let sezon = "wszystkie";
let okazja = "dowolna";

function pasuje(wartosc, wybrane, ogolne) {
  return wybrane === ogolne || !wartosc || wartosc.includes(ogolne) || wartosc.includes(wybrane);
}
function zapas(img) {
  const koncowki = ["jpg", "webp", "png","afiv"];
  const i = Number(img.dataset.proba || 0);
  if (i >= koncowki.length) return;
  img.dataset.proba = i + 1;
  img.src = img.src.replace(/\.\w+$/, "." + koncowki[i]);
}
function opcje(lista, wybrane) {
  return lista.map(o => `<option ${o === wybrane ? "selected" : ""}>${o}</option>`).join("");
}

function wnetrze(p) {
  const nuty = [["głowy", "glowa", p.glowa], ["serca", "serce", p.serce], ["bazy", "baza", p.baza]]
    .filter(n => n[2])
    .map(n => `<p>Nuty ${n[0]}: <span class="${n[1]}">${n[2]}</span></p>`).join("");

  return `
    <img src="${p.zdjecie}" alt="${p.nazwa}" onerror="zapas(this)">    <div>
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

    const ranga = v => {
    const i = chceNajbardziej.indexOf(v.nazwa);
    return i === -1 ? 999 : i;
  };
  grupy.forEach(g => g.sort((a, b) => ranga(a) - ranga(b)));
  grupy.sort((a, b) => ranga(a[0]) - ranga(b[0]));
  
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