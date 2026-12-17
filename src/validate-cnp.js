// Validare CNP pe straturi pentru formulare românești și API-uri
// Valorile de test trebuie să fie sintetice și folosite doar pentru
// testare și demo și educație. Validarea formatului nu dovedește
// identitatea unei persoane și nu dovedește emiterea oficială.

const cheieControl = "279146358279";

const coduriJudetAcceptate = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
  41, 42, 43, 44, 45, 46, 51, 52, 70
];

function secolDinPrimaCifra(primaCifra) {
  if (primaCifra === 1 || primaCifra === 2) {
    return 1900;
  }
  if (primaCifra === 3 || primaCifra === 4) {
    return 1800;
  }
  if (primaCifra === 5 || primaCifra === 6) {
    return 2000;
  }
  return 0;
}

function esteDataReala(an, luna, zi) {
  if (luna < 1 || luna > 12) {
    return false;
  }
  if (zi < 1 || zi > 31) {
    return false;
  }
  const data = new Date(Date.UTC(an, luna - 1, zi));
  if (data.getUTCFullYear() !== an) {
    return false;
  }
  if (data.getUTCMonth() !== luna - 1) {
    return false;
  }
  if (data.getUTCDate() !== zi) {
    return false;
  }
  return true;
}

function areCifraDeControlValida(valoare) {
  let suma = 0;
  for (let index = 0; index < 12; index += 1) {
    const cifra = Number(valoare[index]);
    const greutate = Number(cheieControl[index]);
    suma += cifra * greutate;
  }
  const rest = suma % 11;
  let asteptat = rest;
  if (rest === 10) {
    asteptat = 1;
  }
  return Number(valoare[12]) === asteptat;
}

function validateCnp(valoare) {
  if (typeof valoare !== "string") {
    return false;
  }
  const cnp = valoare.trim();
  if (!/^[1-8]\d{12}$/.test(cnp)) {
    return false;
  }
  const primaCifra = Number(cnp[0]);
  const parteAn = Number(cnp.slice(1, 3));
  const luna = Number(cnp.slice(3, 5));
  const zi = Number(cnp.slice(5, 7));
  const secol = secolDinPrimaCifra(primaCifra);
  if (secol > 0) {
    const an = secol + parteAn;
    if (!esteDataReala(an, luna, zi)) {
      return false;
    }
  }
  if (secol === 0) {
    if (luna < 1 || luna > 12) {
      return false;
    }
    if (zi < 1 || zi > 31) {
      return false;
    }
  }
  const codJudet = Number(cnp.slice(7, 9));
  if (!coduriJudetAcceptate.includes(codJudet)) {
    return false;
  }
  return areCifraDeControlValida(cnp);
}

module.exports = validateCnp;
module.exports.validateCnp = validateCnp;
