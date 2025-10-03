function armazenarValor(){

    //armaenza o valor que o usuário digitou no input na variável userInput
    var userInput = document.getElementById('userInput').value;

    //exibe o valor armazenado na variável userInput
    console.log("o valor da variável é: " + userInput);

    //atualizado o conteudo 
    document.getElementById("valorInserido").innerText = "Parabéns! Você clicou no botão! E o valor digitado é: " + userInput;
}