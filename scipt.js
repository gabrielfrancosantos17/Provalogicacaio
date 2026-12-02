let integrantesG1 = 0;
let integrantesG2 = 0;
let integrantesG3 = 0;
let integrantesG4 = 0;



let mostrar = document.getElementById('texto q muda');
function butao() {
let max = 4;
let aleatorio = Math.floor(Math.random() * max) + 1;

    if (aleatorio == 1){
    integrantesG1++;}

    else if (aleatorio == 2){
    integrantesG2++;}

    else if (aleatorio == 3){
    integrantesG3++;}

    else if (aleatorio == 4){
    integrantesG4++;  }
    mostrar.innerHTML = `<p> O grupo 1 tem: ${integrantesG1} </p>
    <p> O grupo 2 tem: ${integrantesG2} </p>
     <p> O grupo 3 tem: ${integrantesG3} </p>
     <p> O grupo 4 tem: ${integrantesG4} </p>`    


    if (integrantesG1 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 1 é o vencedor! </p>`
    }  
    if (integrantesG2 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 2 é o vencedor! </p>`
    }

     if (integrantesG3 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 3 é o vencedor! </p>`
    }
      if (integrantesG4 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 4 é o vencedor! </p>`
    }
}

