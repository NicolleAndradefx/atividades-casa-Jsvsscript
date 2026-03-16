//Classificação de temperatura
 
let temperatura = 21
 
if(temperatura <15){
    console.log("frio");
}else if(temperatura >= 15 && temperatura <= 25){
    console.log("Agradavel");
}else if(temperatura >= 26 && temperatura <= 35){
    console.log("Quente");
}else{
    console.log("Muito quente");
}
 
//Verificação de maioridade
 
let maioridade = 18;
let idade = 17;
 
if( 18 >= 17){
    console.log("Maior de idade")
}else{
    console.log("Menor de idade")
}
 
//Cáuculo de salário com aumento
 
let salario = 3000;
let novoSalario;
 
if(salario <= 2000){
    novoSalario = salario * 1.10; //adicionei o numero 1, porque estava dando numero infinito
}else if(salario <= 5000){
    novoSalario = salario * 1.07
}else{
    novoSalario = salario * 1.05
}
 
console.log("Novo salário: R$ " + novoSalario)
 