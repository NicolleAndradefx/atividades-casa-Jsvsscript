//Lista de tarefas domésticas
 
let tarefas = ["Lavar louça", "Varrer a casa", "Passar pano no chão", "Tirar o lixo"];
 
for (let i = 0; i < tarefas.length; i++){
    console.log((i + 1) + "- " + tarefas[i]);
}
 
//Contagem regressiva para o alarme
 
for (let i = 5; i >= 1; i--){
    console.log(i);
}
console.log("Alarme!!");
 
//Contar moedas em um cofrinho
 
let moedas = 15;
let total = 0;
 
for (let i = 1; i <= moedas; i++){
    total = total + 1;
}
 
console.log("Quantidade de moedas: " + moedas);
console.log("Valor total: R$ " + total);
 