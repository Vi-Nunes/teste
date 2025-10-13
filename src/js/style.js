// Jogo da adivinhação

// let palpite;

// do{
//     const sorteio=Math.floor(Math.random()*10)+1
//     palpite = parseInt(prompt("Escolha um número entre 1 e 10"))
//     if (palpite !== sorteio){
//         alert("Você perdeu R$100")
//     }    
// }while(palpite !== sorteio)
//     alert(`Parabéns, você arcertou o número ${palpite}`)

//Jogo com nome

let palpiteNome;
const nomes =["Thor " , "Capitão " , "Aranha " , "Viuva " , "Arqueiro " , "Hulk"];
const sorteioNomes = nomes[Math.floor(Math.random()* nomes.length)];

do{
    palpiteNome=prompt(`Adivinhe um nome da lista: ${nomes.join(",")}`)
}while(palpiteNome!==sorteioNomes)
    alert(`Parabéns, você acertou. O nome era ${palpiteNome}`)