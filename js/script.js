// 1. Alteração dinâmica na página inicial (Evento: click)
const btnDestaque = document.getElementById("btn-destaque");
const msgPromocao = document.getElementById("msg-promocao");

if (btnDestaque) {
    btnDestaque.addEventListener("click", function() {
        msgPromocao.textContent = "Promoção ativa: 15% de desconto em Remap Stage 1 esta semana!";
        msgPromocao.style.color = "#00ff00";
    });
}

// 2. Funcionalidade do cenário: Simulador de Orçamento (Evento: click)
const botoesAdicionar = document.querySelectorAll(".btn-add");
const listaCarrinho = document.getElementById("lista-carrinho");
const totalPrecoEl = document.getElementById("total-preco");
const btnLimpar = document.getElementById("btn-limpar");

let total = 0;

if (botoesAdicionar.length > 0) {
    botoesAdicionar.forEach(function(botao) {
        botao.addEventListener("click", function() {
            const nome = botao.getAttribute("data-nome");
            const preco = Number(botao.getAttribute("data-preco"));

            // Cria um item na lista do orçamento
            const item = document.createElement("li");
            item.textContent = nome + " - " + preco + " MZN";
            listaCarrinho.appendChild(item);

            // Soma ao total
            total += preco;
            totalPrecoEl.textContent = total;
        });
    });

    btnLimpar.addEventListener("click", function() {
        listaCarrinho.innerHTML = "";
        total = 0;
        totalPrecoEl.textContent = total;
    });
}

// 3. Validação do formulário e envio (Eventos: submit, input e click)
const form = document.getElementById("form-contacto");
const erroForm = document.getElementById("erro-form");
const campoTelefone = document.getElementById("telefone");
const btnEmail = document.getElementById("btn-email");

// Função simples para validar os campos (evita repetir código)
function validarFormulario() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = campoTelefone.value.trim();
    const servico = document.getElementById("servico").value;
    const data = document.getElementById("data").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || telefone === "" || servico === "" || data === "" || mensagem === "") {
        erroForm.textContent = "Por favor, preencha todos os campos obrigatórios.";
        return null;
    }
    if (!email.includes("@") || !email.includes(".")) {
        erroForm.textContent = "Por favor, insira um e-mail válido.";
        return null;
    }
    if (telefone.length !== 9 || isNaN(telefone)) {
        erroForm.textContent = "O telefone deve ter exatamente 9 dígitos numéricos.";
        return null;
    }

    erroForm.textContent = ""; // Limpa erros se estiver tudo certo
    return { nome, email, telefone, servico, data, mensagem };
}

if (form) {
    // Evento 'input': valida o telefone em tempo real
    campoTelefone.addEventListener("input", function() {
        if (campoTelefone.value.length !== 9) {
            campoTelefone.style.borderColor = "#ff4444";
        } else {
            campoTelefone.style.borderColor = "#00ff00";
        }
    });

    // Evento 'submit': envia para o WhatsApp
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Impede o envio padrão para abrir o WhatsApp com os dados
        const dados = validarFormulario();

        if (dados) {
            const texto = `Olá ET Performance! Novo pedido:\nNome: ${dados.nome}\nTelefone: ${dados.telefone}\nServiço: ${dados.servico}\nData: ${dados.data}\nMensagem: ${dados.mensagem}`;
            const urlWhatsApp = "https://wa.me/258877473761?text=" + encodeURIComponent(texto);
            window.open(urlWhatsApp, "_blank");
        }
    });

    // Evento 'click': envia para o E-mail
    btnEmail.addEventListener("click", function() {
        const dados = validarFormulario();

        if (dados) {
            const assunto = "Novo Pedido - " + dados.servico;
            const corpo = `Nome: ${dados.nome}\nTelefone: ${dados.telefone}\nE-mail: ${dados.email}\nData: ${dados.data}\nMensagem: ${dados.mensagem}`;
            window.location.href = `mailto:etperformance01@gmail.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
        }
    });
}
