// Dois Lados da Agulha - Scripts

// Configuração do site
const config = {
  framesQtd: 150,
  framesExtensao: 'webp',
  whatsapp: {
    geral: 'https://wa.me/5511999998888',
    erik: 'https://wa.me/5511993073593',
    pablo: 'https://wa.me/5511940079264'
  },
  emailFormulario: 'agendar@doisladosdaagulha.com'
};

// Detectar tamanho de tela para frames
function getFrameConfig() {
  const width = window.innerWidth;
  return {
    width: width,
    height: width < 768 ? 960 : 1920,
    extensao: config.framesExtensao || 'webp'
  };
}

// Revelar seções ao rolar
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.revelar').forEach(el => {
  observer.observe(el);
});

// Atualizar ano no rodapé
document.querySelectorAll('[data-ano]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Formulário
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const statusEl = form.querySelector('.form-status');

    // Validar campos obrigatórios
    const nome = formData.get('nome');
    const email = formData.get('email');
    const telefone = formData.get('telefone');
    const mensagem = formData.get('mensagem');

    if (!nome || !email || !telefone || !mensagem) {
      showFormStatus(statusEl, 'Por favor, preencha todos os campos obrigatórios.', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showFormStatus(statusEl, 'Por favor, insira um e-mail válido.', 'error');
      return;
    }

    // Mostrar estado de carregamento
    const btn = form.querySelector('button[type="submit"]');
    const btnText = btn.textContent;
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    // Enviar para FormSubmit.co (freemium, sem cadastro)
    const formSubmitUrl = `https://formsubmit.co/${config.emailFormulario}`;

    fetch(formSubmitUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData)
    })
    .then(() => {
      showFormStatus(statusEl, 'Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
      form.reset();
    })
    .catch(() => {
      showFormStatus(statusEl, 'Erro ao enviar. Tente novamente ou envie direto pelo WhatsApp.', 'error');
    })
    .finally(() => {
      btn.textContent = btnText;
      btn.disabled = false;
    });
  });
}

function showFormStatus(element, message, type) {
  element.textContent = message;
  element.className = `form-status campo--inteiro ${type}`;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Scroll suave para o vídeo
const cineSection = document.getElementById('inicio');
const momentos = document.querySelectorAll('.momento');

if (cineSection) {
  const cinematicHeight = 420; // Valor definido no CSS

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    const sectionTop = cineSection.offsetTop;
    const sectionHeight = windowHeight * (cinematicHeight / 100);

    const scrollProgress = Math.min(Math.max((scrollY - sectionTop) / (sectionHeight - windowHeight), 0), 1);

    // Controlar visibilidade dos momentos
    momentos.forEach(momento => {
      const start = parseFloat(momento.dataset.de) || 0;
      const end = parseFloat(momento.dataset.ate) || 1;

      if (scrollProgress >= start && scrollProgress <= end) {
        momento.classList.add('visible');
      } else {
        momento.classList.remove('visible');
      }
    });
  });
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  // Ajustar altura da seção cinemática
  const cine = document.querySelector('.cine');
  if (cine) {
    const altura = getComputedStyle(cine).getPropertyValue('--altura');
    if (altura) {
      cine.style.minHeight = altura;
    }
  }

  // Abas de portfolio
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('ativo'));
      btn.classList.add('ativo');

      const tabId = btn.dataset.tab;
      document.querySelectorAll('.galeria-container').forEach(c => c.classList.remove('aberto'));
      document.getElementById(`galeria-${tabId}`).classList.add('aberto');
    });
  });

  // Abas de cuidados
  const cuidadoTabBtns = document.querySelectorAll('.cuidado-tab-btn');
  cuidadoTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cuidadoTabBtns.forEach(b => b.classList.remove('ativo'));
      btn.classList.add('ativo');

      const tabId = btn.dataset.tab;
      document.querySelectorAll('.cuidados-aba').forEach(c => c.classList.remove('aberta'));
      document.getElementById(`cuidados-${tabId}`).classList.add('aberta');
    });
  });

  // Animação suave ao abrir menu
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.style.transition = 'opacity 0.3s';
  }
});
