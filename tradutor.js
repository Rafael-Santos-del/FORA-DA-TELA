
const traducoes = {
    pt: {
        titulo: "Fale Conosco!",
        descricao: "Tem alguma dúvida ou quer fazer uma encomenda? Se sim, entre em contato!",
        nome: "Nome",
        email: "E-mail",
        assunto: "Assunto",
        mensagem: "Mensagem",
        encomenda: "Fazer encomenda",
        duvida: "Tirar uma dúvida",
        outros: "Outros assuntos",
        enviar: "Enviar mensagem",
        contatos: "Outras formas de contato",
        whatsapp: "📱 WhatsApp",
        pedido: "Faça sua encomenda!",
        instagram: "📸 Instagram",
        novidades: "Acompanhe nossas novidades.",
        horarios: "🕒 Horários",
        dias: "Segunda a sábado",
        localizacao: "📍 Localização",
        nomePlaceholder: "Seu nome",
        emailPlaceholder: "Seu e-mail",
        mensagemPlaceholder: "Digite sua mensagem..."
    },

    en: {
        titulo: "Contact Us!",
        descricao: "Do you have a question or want to place an order? Get in touch!",
        nome: "Name",
        email: "Email",
        assunto: "Subject",
        mensagem: "Message",
        encomenda: "Place an order",
        duvida: "Ask a question",
        outros: "Other subjects",
        enviar: "Send message",
        contatos: "Other ways to contact us",
        whatsapp: "📱 WhatsApp",
        pedido: "Place your order!",
        instagram: "📸 Instagram",
        novidades: "Follow our latest updates.",
        horarios: "🕒 Opening hours",
        dias: "Monday to Saturday",
        localizacao: "📍 Location",
        nomePlaceholder: "Your name",
        emailPlaceholder: "Your email",
        mensagemPlaceholder: "Type your message..."
    },

    es: {
        titulo: "¡Contáctanos!",
        descricao: "¿Tienes alguna pregunta o quieres hacer un pedido? ¡Ponte en contacto!",
        nome: "Nombre",
        email: "Correo electrónico",
        assunto: "Asunto",
        mensagem: "Mensaje",
        encomenda: "Hacer un pedido",
        duvida: "Hacer una pregunta",
        outros: "Otros asuntos",
        enviar: "Enviar mensaje",
        contatos: "Otras formas de contacto",
        whatsapp: "📱 WhatsApp",
        pedido: "¡Haz tu pedido!",
        instagram: "📸 Instagram",
        novidades: "Sigue nuestras novedades.",
        horarios: "🕒 Horarios",
        dias: "Lunes a sábado",
        localizacao: "📍 Ubicación",
        nomePlaceholder: "Tu nombre",
        emailPlaceholder: "Tu correo electrónico",
        mensagemPlaceholder: "Escribe tu mensaje..."
    }
};

function traduzirSite(idioma) {
    const t = traducoes[idioma];

    if (!t) return;

    const elementos = {
        titulo: ".contato h2",
        descricao: ".contato > p",
        nome: 'label[for="nome"]',
        email: 'label[for="email"]',
        assunto: 'label[for="assunto"]',
        mensagem: 'label[for="mensagem"]',
        encomenda: "#assunto option:nth-child(1)",
        duvida: "#assunto option:nth-child(2)",
        outros: "#assunto option:nth-child(3)",
        enviar: ".contato button",
        contatos: ".informacoes h2",
        whatsapp: ".card:nth-child(1) h3",
        pedido: ".card:nth-child(1) p:last-child",
        instagram: ".card:nth-child(2) h3",
        novidades: ".card:nth-child(2) p:last-child",
        horarios: ".card:nth-child(3) h3",
        dias: ".card:nth-child(3) p:first-of-type",
        localizacao: ".card:nth-child(4) h3"
    };

    for (const [chave, seletor] of Object.entries(elementos)) {
        const elemento = document.querySelector(seletor);

        if (elemento) {
            elemento.textContent = t[chave];
        }
    }

    // Traduzir os campos do formulário
    document.getElementById("nome").placeholder =
        t.nomePlaceholder;

    document.getElementById("email").placeholder =
        t.emailPlaceholder;

    document.getElementById("mensagem").placeholder =
        t.mensagemPlaceholder;

    // Atualizar o idioma da página
    document.documentElement.lang = idioma === "pt"
        ? "pt-BR" : idioma;
}
