/* 
  File: filmy.js
  Author: Jakub Šmucr
  Description: Logika pro načítání a filtrování filmů pomocí API TVMaze. 
               Vykresluje filmy do gridu a přidává interaktivní efekty.
  Last update: 2025-09-04
*/

// Reference na elementy
const filmGrid = document.getElementById("filmGrid");
const filterSelect = document.getElementById("filmFilter");

/**
 * Asynchronní funkce pro načtení filmů podle dotazu (query).
 * - volá API TVMaze
 * - vykreslí výsledky do gridu
 * - zpracuje prázdné výsledky
 */
async function loadFilms(query) {
  filmGrid.innerHTML = "Načítám...";

  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${query}`
    );
    const data = await response.json();

    filmGrid.innerHTML = "";

    // Pokud API nic nevrátilo
    if (data.length === 0) {
      filmGrid.innerHTML = "<p>Žádné výsledky.</p>";
      return;
    }

    // Pro každý nalezený film
    data.forEach((item) => {
      const show = item.show;

      // Vytvoření IMG prvku
      const img = document.createElement("img");
      img.src =
        show.image?.medium ||
        "https://via.placeholder.com/160x230?text=No+Image"; // fallback obrázek
      img.alt = show.name;

      // Přidání obrázku do gridu
      filmGrid.appendChild(img);
    });
  } catch (error) {
    // Pokud dojde k chybě (např. problém s API)
    filmGrid.innerHTML = "<p>Nepodařilo se načíst filmy.</p>";
    console.error("Chyba při načítání filmů:", error);
  }
}

/**
 * Event listener na dropdown filtr:
 * při změně hodnoty se načtou filmy podle vybraného query.
 */
filterSelect.addEventListener("change", () => {
  loadFilms(filterSelect.value);
});

// Načti výchozí filmy (první možnost v selectu)
loadFilms(filterSelect.value);
