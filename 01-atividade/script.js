// Calculadora de desconto em compras
 
let preco = 100;
let desconto = preco * 0.15;
let precoFinal = preco - desconto;
 
console.log("Preço Final: " + precoFinal )
 
 
//Conversor de temperatura
 
let celsius = 20
let fahrenheit = (celsius * 9/5) + 32;
console.log("Temperatura em Fahrenheit: " + fahrenheit)
 
 
//Sistemas de Login
 
let usuario = "admin"
let senha = "1234"
 
if(usuario === "admin" && senha === "1234"){
    console.log("Login realizado com sucesso");
}else{
    console.log("Ùsuario ou senha incorretos")
}
 
//Sistemas de notas de alunos
 
let nota1 = 10
let nota2 = 8
let nota3 = 6
 
let media = (nota1 + nota2 + nota3) / 3;
 
if(media >= 7){
    console.log("Aprovado");
}else if(media >= 5){
    console.log("Recuperação");
}else{
    console.log("Reprovado")
}
 