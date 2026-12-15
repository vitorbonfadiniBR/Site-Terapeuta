
// Selecionar formulário
const form = document.getElementById("contactForm");

// Selecionar mensagem
const formMessage = document.getElementById("formMessage");

// Evento de envio
form.addEventListener("submit", function(event) {

    // Impedir atualização da página
    event.preventDefault();

    // Capturar informações
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Validar campos
    if (!name || !email || !message) {
        formMessage.textContent = "Preencha todos os campos.";
        return;
    }

    // Exibir confirmação
    formMessage.textContent =
        `Obrigado, ${name}! Seus dados foram preenchidos.`;

    // Limpar formulário
    form.reset();

});
