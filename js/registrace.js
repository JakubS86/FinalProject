/* 
  File: registrace.js
  Author: Jakub Šmucr
  Description: Validace registračního formuláře – kontrola shody hesla a potvrzovacího hesla.
  Last update: 2025-09-04
*/

// Reference na pole pro heslo a potvrzení hesla
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

/**
 * Funkce kontroluje, zda se heslo a potvrzovací heslo shodují.
 * Podle výsledku přidává nebo odebírá CSS třídy pro vizuální zpětnou vazbu.
 */
function validatePasswords() {
  // Nejprve odstraníme všechny stavy (error/success)
  password.classList.remove("input-error", "input-success");
  confirmPassword.classList.remove("input-error", "input-success");

  // Pokud obě pole nejsou vyplněná → neděláme nic
  if (!password.value && !confirmPassword.value) return;

  // Pokud se hesla shodují → zelený rámeček (success)
  if (password.value === confirmPassword.value) {
    password.classList.add("input-success");
    confirmPassword.classList.add("input-success");
  }
  // Pokud se neshodují → červený rámeček (error)
  else {
    password.classList.add("input-error");
    confirmPassword.classList.add("input-error");
  }
}

// Kontrola probíhá během psaní do polí
password.addEventListener("input", validatePasswords);
confirmPassword.addEventListener("input", validatePasswords);

/**
 * Při odeslání formuláře:
 * - pokud hesla nesouhlasí, odeslání se zastaví (preventDefault)
 * - a provede se validace, aby se zobrazila vizuální chyba
 */
document
  .getElementById("registrationForm")
  .addEventListener("submit", function (e) {
    if (password.value !== confirmPassword.value) {
      e.preventDefault();
      validatePasswords();
    }
  });
