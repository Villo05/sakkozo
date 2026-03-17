import { SAKKOZOKLISTA } from "./adatok.js";
import { megjelenit } from "./tablazatMegejelenit.js";


const szuloE = document.querySelector("tbody");

SAKKOZOKLISTA.forEach(adat => {
    megjelenit(szuloE, adat)
})
;

