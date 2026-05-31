document.addEventListener("DOMContentLoaded", () => {

    const btnMenu = document.getElementById("btnMenu");
    const menuNavegacao = document.getElementById("menuNavegacao");

    btnMenu.addEventListener("click", () => {
        menuNavegacao.classList.toggle("ativo");
    });
    
    const form = document.getElementById("formContato");
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const contato = document.getElementById("contato");
    const tema = document.getElementById("tema");
    const mensagem = document.getElementById("mensagem");

    // Máscara dinâmica para o telefone de forma automática (00) 00000-0000
    contato.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 11) value = value.slice(0, 11);
        
        if (value.length > 6) {
            e.target.value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
        } else if (value.length > 2) {
            e.target.value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length > 0) {
            e.target.value = `(${value}`;
        }
    });

    // Função que exibe a mensagem de erro estilizada
    function definirErro(input, mensagem) {
        const campoGrupo = input.parentElement;
        const small = campoGrupo.querySelector(".msg-erro");
        campoGrupo.classList.add("erro");
        small.innerText = mensagem;
        small.style.display = "block";
    }

    // Função que limpa o erro quando o usuário corrige o campo
    function limparErro(input) {
        const campoGrupo = input.parentElement;
        const small = campoGrupo.querySelector(".msg-erro");
        campoGrupo.classList.remove("erro");
        small.style.display = "none";
    }

    // Escuta o envio do formulário
    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Impede o envio padrão para validar primeiro
        
        let formularioValido = true;

        // 1. Validação do Nome Completo
        if (nome.value.trim() === "") {
            definirErro(nome, "O nome completo é obrigatório.");
            formularioValido = false;
        } else if (nome.value.trim().split(" ").length < 2) {
            definirErro(nome, "Por favor, digite seu nome completo (Nome e Sobrenome).");
            formularioValido = false;
        } else {
            limparErro(nome);
        }

        // 2. Validação do E-mail por Expressão Regular (Regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === "") {
            definirErro(email, "O e-mail é obrigatório.");
            formularioValido = false;
        } else if (!emailRegex.test(email.value.trim())) {
            definirErro(email, "Insira um endereço de e-mail válido.");
            formularioValido = false;
        } else {
            limparErro(email);
        }

        // 3. Validação do Telefone
        if (contato.value.trim() === "") {
            definirErro(contato, "O número de contato é obrigatório.");
            formularioValido = false;
        } else if (contato.value.replace(/\D/g, "").length < 10) {
            definirErro(contato, "Insira um telefone válido com DDD.");
            formularioValido = false;
        } else {
            limparErro(contato);
        }

        // 4. Validação do Tema
        if (tema.value.trim() === "") {
            definirErro(tema, "Defina o tema do seu contato.");
            formularioValido = false;
        } else {
            limparErro(tema);
        }

        // 5. Validação da Mensagem
        if (mensagem.value.trim() === "") {
            definirErro(mensagem, "A mensagem não pode ficar vazia.");
            formularioValido = false;
        } else if (mensagem.value.trim().length < 10) {
            definirErro(mensagem, "Seja mais específico. Escreva pelo menos 10 caracteres.");
            formularioValido = false;
        } else {
            limparErro(mensagem);
        }

        // Se tudo estiver OK, executa o envio
        if (formularioValido) {
            const alertaSucesso = document.getElementById("alerta-sucesso");
            
            // Mostra a caixinha de sucesso estilizada
            alertaSucesso.style.display = "block";
            
            // Limpa os campos do formulário
            form.reset();

            // Opcional: Esconde a mensagem de sucesso depois de 5 segundos
            setTimeout(() => {
                alertaSucesso.style.display = "none";
            }, 5000);
        }
    });
});