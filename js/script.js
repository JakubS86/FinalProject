/* 
  File: script.js
  Author: Jakub Šmucr
  Description: Skript pro zobrazení a funkčnost tlačítka "Zpět nahoru".
  Last update: 2025-09-04
*/

/**
 * Funkce sleduje scrollování stránky a podle pozice
 * zobrazuje nebo skrývá tlačítko "Zpět nahoru".
 */
window.onscroll = function () {
  const btn = document.getElementById("scrollToTopBtn");
  if (document.documentElement.scrollTop > 250) {
    // Pokud uživatel odscrolluje více než 250px → zobraz tlačítko
    btn.style.display = "block";
  } else {
    // Jinak tlačítko skryj
    btn.style.display = "none";
  }
};

/**
 * Po kliknutí na tlačítko "Zpět nahoru"
 * se stránka plynule posune na začátek.
 */
document
  .getElementById("scrollToTopBtn")
  .addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // plynulé scrollování
    });
  });
