// status: "tested", "trying", "safe" albo "wanna"
// ilosc (opcjonalnie): "mało", "średnio", "dużo"
const perfumy = [
  { nazwa: "Przykład 1", status: "trying", ilosc: "mało", opis: "Twój opis", zdjecie: "zdjecia/1.jpeg" },
  { nazwa: "Przykład 2", status: "trying", ilosc: "dużo", opis: "Twój opis", zdjecie: "zdjecia/2.jpeg" },
  { nazwa: "Przykład 3", status: "safe", opis: "Twój opis", zdjecie: "zdjecia/3.jpeg" },
{ nazwa: "My Way Eau de Parfum", status: "tested", zdjecie: "zdjecia/myway.jpeg",
  opis: "Giorgio Armani. Bergamotka, kwiat pomarańczy, tuberoza, jaśmin, wanilia, cedr, białe piżmo.<br><br>Moja opinia: Nie czułam za bardzo zapachu, trzymały się krótko." },
];

const kategorie = {
  tested: "previously tested",
  trying: "currently trying",
  safe: "safe bet",
  wanna: "wanna try",
};

const app = document.getElementById("app");

function pokaz() {
  const k = location.hash.slice(1);
  window.scrollTo(0, 0);

  if (!kategorie[k]) {
    app.innerHTML = `<nav>`+
      Object.entries(kategorie).map(([id, nazwa]) =>
        `<a href="#${id}" style="background-image:linear-gradient(#0006,#0006),url('zdjecia/${id}.jpeg')">${nazwa}</a>`
      ).join("") + `</nav>`;
    return;
  }

  const lista = perfumy.filter(p => p.status === k);
  app.innerHTML = `<a class="wroc" href="#">Wróć</a><h1>${kategorie[k]}</h1>` +
    (lista.map(p => `
      <section>
        <img src="${p.zdjecie}" alt="${p.nazwa}">
        <div>
          <h2>${p.nazwa}</h2>
          <p>${p.opis}</p>
          ${p.ilosc ? `<p>Zostało: ${p.ilosc}</p>` : ""}
        </div>
      </section>`).join("") || "<p>Jeszcze nic tu nie ma.</p>");
}

window.addEventListener("hashchange", pokaz);
pokaz();