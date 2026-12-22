const perfumy = [
  { nazwa: "Przykład 1", status: "mam", ilosc: "mało", zdjecie: "" },
  { nazwa: "Przykład 2", status: "mam", ilosc: "średnio", zdjecie: "" },
  { nazwa: "Przykład 3", status: "mam", ilosc: "dużo", zdjecie: "" },
  { nazwa: "Przykład 4", status: "miałam", zdjecie: "" },
  { nazwa: "Przykład 5", status: "chcę", zdjecie: "" },
];

const polka = document.getElementById("polka");
const ilosci = { "mało": "malo", "średnio": "srednio", "dużo": "duzo" };

function pokaz(status) {
  polka.replaceChildren();

  for (const p of perfumy) {
    if (status !== "wszystkie" && p.status !== status) continue;

    const karta = document.createElement("article");
    if (p.status === "mam") karta.className = ilosci[p.ilosc] || "";
    else karta.className = p.status === "chcę" ? "chce" : "mialam";

    const obraz = document.createElement(p.zdjecie ? "img" : "div");
    if (p.zdjecie) {
      obraz.src = p.zdjecie;
      obraz.alt = p.nazwa;
    } else {
      obraz.className = "brak";
    }

    const nazwa = document.createElement("h2");
    nazwa.textContent = p.nazwa;

    karta.appendChild(obraz);
    karta.appendChild(nazwa);
    polka.appendChild(karta);
  }
}

document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("nav button").forEach(x => x.setAttribute("aria-pressed", x === b));
  pokaz(b.dataset.status);
}));

pokaz("wszystkie");