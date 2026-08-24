const formulario = document.getElementById("formulario");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");

const erronome = document.getElementById("erronome");
const erroemail = document.getElementById("erroemail");
const erromensagem = document.getElementById("erromensagem");

const mensagemsucesso = document.getElementById("mensagemsucesso")


const formatoemail = /^[^\s@]+@[^\s@]+\.com$/;//Define o formato que o email deve ser colacado para fazer a validação
const botaotema = document.getElementById("botaotema");


//Alterna entre o tema claro e tema escuro
botaotema.addEventListener("click", function(){

    document.body.classList.toggle("tema-escuro");

    //Alterna o ícone do botão de acordo com o tema atual
    if (document.body.classList.contains("tema-escuro")){
        botaotema.textContent = "☀️";
    
    }else{
        botaotema.textContent = "🌙";
    }
});

//Verifica o email enquanto o usuário digita, e remove o erro se ele estiver certo
email.addEventListener("input", function(){

    if (formatoemail.test(email.value.trim())) {
        erroemail.textContent = "";
    }
});

//Valida os campos antes de permitir o envio do formulário
formulario.addEventListener("submit", function(event){

    //Impede a página de fazer reloud ao ser enviado
    event.preventDefault();

    //Limpa os campos antes de começar uma nova validação
    erronome.textContent = "";
    erroemail.textContent = "";
    erromensagem.textContent = "";

    //Começa considerado o fomulário válido
    //Se algum compo estiver incorreto o valor passa para false
    let formulariovalido = true;

if (nome.value.trim() == ""){
    erronome.textContent = "Digite seu nome.";
    formulariovalido = false;

}

if (email.value.trim() == ""){
    erroemail.textContent = "Digite seu email.";
    formulariovalido = false;

}else if (!formatoemail.test(email.value.trim())){
    erroemail.textContent = "Digite um email válido.";
    formulariovalido = false;
}

if (mensagem.value.trim() == ""){
    erromensagem.textContent = "Digite sua mensagem.";
    formulariovalido = false;

}

//Só continua se todos os campos forem validados
if (formulariovalido){

    const botao = formulario.querySelector(".botao5");

    botao.textContent = "Enviando...";
    botao.disabled = true;

    mensagemsucesso.style.display = "none";

    //Simula o envio da mensagem antes de mostrar a confirmação
    setTimeout(function(){

        mensagemsucesso.style.display = "block";

        formulario.reset();

        botao.textContent = "Enviar mensagem";
        botao.disabled = false;

        //Esconde a mensagem de sucesso após 2 segundos 
        setTimeout(function(){
            mensagemsucesso.style.display = "none"
        },2000);
    },3000);

}

});

