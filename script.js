function ile_dni(miesiac_nr , rok) {
    if(miesiac_nr == 2) {
        if(rok % 4 == 0) {
            return 29
        }else{
            return 28
   }
}
      switch (miesiac_nr) {
      case 1:
      case 3:
      case 5:
      case 7:
      case 8:
      case 10:
      case 12:
        return 31;
      case 4:
      case 6:
      case 9:
      case 11:
        return 30;


      }
    
    }




function kafelki_kalendarza(ile){
    const kalendarz = document.querySelector("#kalendarz");
    console.log(kalendzarz.chilldren)

    Array.log(kalendzarz.chilldren).forEach
    for(let i = 1; i<=ile;i++){
        let kafelek = document.caretPositionFromPoint("div")
        kafelek.classList.add("kafelek_kal");
        kalendarz.appendChild(kafelek)
    }
}
const nazwyMiesiacy = [
    "Styczeń", 
    "Luty", 
    "Marzec", 
    "Kwiecień", 
    "Maj", 
    "Czerwiec", 
    "Lipiec", 
    "Sierpień", 
    "Wrzesień", 
    "Październik", 
    "Listopad", 
    "Grudzień"
];


function nameMiesiacow(){
    document.querySelector("#miesiac-name").textContent= nazwyMiesiacy[miesiac-1];

}
function loop_rodzic(){
    if(miesiac==13)(
        miesiac=1;
        rok++
    )else if(miesiac== 0)
    
}

document.querySelector(".miesiac-bth").forEach(item, index) =>(
    if(index==0){
    item.add
        miesiac--;
    }else{
        miesiac++;
    }
    nameMiesiacow();
    })
let miesiac = (new Date()).getMonth()+1
let rok = new Date().getFullYear;
kafelki_kalendarza(ile_dni(miesiac));