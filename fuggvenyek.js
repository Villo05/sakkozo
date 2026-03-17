

export function rendezesek(lista){
    const thElem = document.querySelectorAll(".rendezes th")

    thElem[0] = document.addEventListener("click", function(){
        lista.sort(function (a,b){
            if(a.nev>b.nev){
                
            }
        })
    })

}