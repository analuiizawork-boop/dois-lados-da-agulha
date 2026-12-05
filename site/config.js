// Configuração do site Dois Lados da Agulha
// Copie este arquivo para config.js no mesmo diretório do index.html

const siteConfig = {
  // Números de WhatsApp
  whatsapp: {
    geral: {
      numero: "5511999998888",
      mensagem: "Olá! Conheci o site Dois Lados da Agulha e gostaria de mais informações sobre agendamento e valores. Obrigado!"
    },
    erik: {
      numero: "5511993073593",
      mensagem: "Olá! Quero saber mais sobre piercings e modificações."
    },
    pablo: {
      numero: "5511940079264",
      mensagem: "Olá! Quero conversar sobre minha tatuagem."
    }
  },

  // E-mail para formulário
  email: "agendar@doisladosdaagulha.com",

  // Configuração de frames (vídeo de abertura)
  frames: {
    qtd: 120,
    alturaDesktop: 1920,
    alturaMobile: 960,
    extensao: "webp"
  },

  // Cores da paleta
  cores: {
    fundo: "#121212",
    texto: "#f2f2f2",
    roxo: "#7B2CBF",
    vermelho: "#E63946",
    verde: "#2F9372"
  },

  // Links das redes sociais
  redesSociais: {
    instagram: "https://instagram.com/doisladosdaagulha",
    tiktok: "https://tiktok.com/@doisladosdaagulha"
  }
};

// Se siteConfig já estiver definido, mescla as configurações
if (typeof window.siteConfig !== 'undefined') {
  Object.assign(siteConfig, window.siteConfig);
}
