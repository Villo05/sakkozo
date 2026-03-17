

export function megjelenit(ARTICLEELEM, adat={nev, nemzetiseg, gyozelmek_szama} ) {
    let sakkozok = 
        `
            <tr>
              <td>${adat.nev}</td>
              <td>${adat.nemzetiseg}</td>
              <td>${adat.gyozelmek_szama}</td>
            </tr>
        `
        
    ;
    ARTICLEELEM.innerHTML += sakkozok;

}