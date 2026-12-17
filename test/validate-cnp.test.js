// Teste simple cu valori sintetice create doar pentru testare
// Rulare cu Node prin comanda node test/validate-cnp.test.js

const assert = require("assert");
const validateCnp = require("../src/validate-cnp.js");

const cazuri = [
  ["1850315123455", true, "exemplu sintetic valid ca format"],
  ["2751108019878", true, "al doilea exemplu sintetic valid ca format"],
  ["1850315120021", true, "regula restului zece la cifra de control"],
  ["1850315123456", false, "cifră de control greșită"],
  ["1851315123455", false, "lună imposibilă"],
  ["1850231123455", false, "zi imposibilă în februarie"],
  ["1850315993455", false, "cod de județ necunoscut"],
  ["185031512345", false, "lungime greșită"]
];

let trecute = 0;
for (const caz of cazuri) {
  const valoare = caz[0];
  const asteptat = caz[1];
  const descriere = caz[2];
  assert.strictEqual(validateCnp(valoare), asteptat, descriere);
  trecute += 1;
  console.log("Trecut - " + descriere);
}

console.log("Toate cele " + trecute + " cazuri sintetice au trecut.");
