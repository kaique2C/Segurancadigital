'use strict';

const scams = [
  {icon:'💸',title:'Golpe do falso Pix',description:'O golpista envia um comprovante falso ou inventa uma urgência para convencer você a fazer um Pix.',prevention:'Confira o dinheiro no extrato do seu banco. Comprovante enviado por alguém não prova que o valor caiu.',detail:'Nunca devolva um Pix para uma chave indicada por uma pessoa desconhecida. Se receber um valor inesperado, fale com seu banco pelos canais oficiais e peça orientação. Antes de transferir, confira nome e dados de quem vai receber.'},
  {icon:'🏦',title:'Falso funcionário do banco',description:'Alguém finge trabalhar no banco e diz que existe um problema na sua conta ou no seu cartão.',prevention:'Banco não precisa da sua senha ou do código de segurança. Desligue e procure o canal oficial.',detail:'Não instale aplicativos indicados por quem ligou e não permita acesso remoto ao celular. Encerre a ligação e use o telefone que aparece no cartão ou no aplicativo oficial do banco.'},
  {icon:'📱',title:'WhatsApp clonado',description:'Uma pessoa tenta conseguir seu código de confirmação para entrar na sua conta ou se passa por um conhecido pedindo dinheiro.',prevention:'Nunca compartilhe códigos. Confirme pedidos de dinheiro por uma ligação para a pessoa.',detail:'Ative a confirmação em duas etapas no WhatsApp. Se perder o acesso, tente registrar novamente seu número no aplicativo e avise seus contatos por outro meio.'},
  {icon:'🎁',title:'Prêmio falso',description:'Uma mensagem diz que você ganhou um prêmio, mas pede pagamento, dados ou clique em um link para liberar o valor.',prevention:'Desconfie de prêmio que exige pagamento antecipado. Confira a promoção no site oficial.',detail:'Não informe CPF, dados bancários ou códigos para receber um prêmio inesperado. Procure a empresa por um canal que você mesmo encontrou, nunca pelo link recebido.'},
  {icon:'🛒',title:'Compras pela internet',description:'Sites ou perfis falsos anunciam produtos muito baratos e desaparecem depois de receber o pagamento.',prevention:'Pesquise a loja, confira o endereço do site e desconfie de preços muito abaixo do normal.',detail:'Confira CNPJ, formas de contato, reputação e política de troca. Prefira meios de pagamento que ofereçam proteção. Não faça pagamentos para contas de pessoas sem relação clara com a loja.'},
  {icon:'🧾',title:'Falso boleto',description:'O boleto é adulterado ou enviado por um golpista, fazendo o pagamento ir para outra pessoa.',prevention:'Antes de confirmar, confira o nome do beneficiário e os dados exibidos pelo banco.',detail:'Emita boletos diretamente no site ou aplicativo oficial da empresa. Se o beneficiário mostrado na tela não for o esperado, não pague e entre em contato com a empresa.'},
  {icon:'📦',title:'Link de rastreamento falso',description:'Uma mensagem sobre uma encomenda pede uma taxa ou seus dados por meio de um link suspeito.',prevention:'Consulte a encomenda digitando o endereço oficial da transportadora no navegador.',detail:'Não pague taxas por links recebidos inesperadamente. Verifique o código de rastreio no site ou aplicativo oficial da loja ou transportadora.'},
  {icon:'☎️',title:'Falsa central de atendimento',description:'Uma ligação ou mensagem imita uma central conhecida e pede dados para supostamente resolver um problema.',prevention:'Encerre o contato e ligue para o número oficial que você já conhece.',detail:'Não confie apenas no número que aparece na tela: ele pode ser falsificado. Não siga instruções para compartilhar tela, instalar aplicativos ou transferir dinheiro para uma conta “segura”.'}
];

const tips = [
  {icon:'🔑',title:'Crie senhas fortes',text:'Use senhas longas, diferentes para cada serviço e difíceis de adivinhar.',action:'Não use data de nascimento ou sequências como 123456.'},
  {icon:'🔗',title:'Confira os links',text:'Observe o endereço antes de abrir. Letras trocadas e nomes estranhos podem indicar fraude.',action:'Na dúvida, não clique. Digite o endereço oficial no navegador.'},
  {icon:'💬',title:'Proteja o WhatsApp',text:'Ative a confirmação em duas etapas e proteja o acesso ao celular.',action:'Nunca envie códigos de confirmação para outra pessoa.'},
  {icon:'🛍️',title:'Compre com cuidado',text:'Pesquise a loja, leia avaliações e confira os dados de pagamento.',action:'Desconfie de ofertas boas demais para ser verdade.'},
  {icon:'📰',title:'Cheque notícias',text:'Leia além do título e procure a mesma informação em fontes confiáveis.',action:'Não compartilhe mensagens alarmantes sem verificar.'},
  {icon:'🪪',title:'Cuide dos seus dados',text:'Compartilhe CPF, endereço e documentos somente quando necessário.',action:'Pergunte por que os dados são pedidos e como serão usados.'},
  {icon:'💠',title:'Use o Pix com atenção',text:'Confira o nome de quem recebe e o valor antes de confirmar.',action:'Não faça transferências por pressão ou ameaça.'},
  {icon:'🏷️',title:'Desconfie de promoções',text:'Promoções falsas usam urgência, prêmios e descontos exagerados.',action:'Entre no site oficial da empresa para confirmar.'}
];

const questions = [
  {q:'Você recebeu uma mensagem dizendo que ganhou R$ 2.000,00 via Pix e precisa clicar em um link para receber. O que deve fazer?',options:['Clicar imediatamente.','Compartilhar a mensagem com amigos.','Não clicar e verificar a promoção pelos canais oficiais.'],correct:2,explain:'Isso mesmo! Prêmios inesperados com links podem ser golpes. Confira sempre nos canais oficiais e não informe seus dados.'},
  {q:'Uma pessoa que diz ser do banco pede sua senha para cancelar uma compra suspeita. O que fazer?',options:['Informar a senha para resolver logo.','Desligar e entrar em contato com o banco por um canal oficial.','Enviar uma foto do cartão.'],correct:1,explain:'Perfeito! Não compartilhe senha, código ou dados do cartão. Procure o banco por um canal oficial que você mesmo encontrou.'},
  {q:'Um familiar manda mensagem de um número novo pedindo dinheiro com urgência. Qual é a atitude mais segura?',options:['Transferir para ajudar rapidamente.','Pedir o CPF por mensagem.','Ligar para o familiar no número que você já conhece e confirmar.'],correct:2,explain:'Muito bem! Golpistas podem se passar por familiares. Confirme o pedido por uma ligação ou outro contato conhecido.'},
  {q:'Antes de pagar um boleto, o que é importante conferir?',options:['Somente o valor.','O nome do beneficiário e os dados exibidos pelo banco.','A cor do documento.'],correct:1,explain:'Correto! Confira quem vai receber o pagamento. Se os dados forem diferentes do esperado, não pague antes de confirmar.'},
  {q:'Você clicou em um link suspeito e informou dados bancários. O que deve fazer?',options:['Esperar para ver se acontece algo.','Apagar a mensagem e não contar a ninguém.','Contatar imediatamente o banco por canal oficial e proteger suas contas.'],correct:2,explain:'Muito bem! Agir rapidamente ajuda. Contate o banco, altere credenciais comprometidas e procure apoio de alguém de confiança.'}
];

const laws = {
  lgpd:{title:'LGPD — proteção dos seus dados',html:'<p>A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) estabelece regras para o tratamento de dados pessoais por organizações públicas e privadas.</p><ul><li>Você pode pedir confirmação de que seus dados são tratados e solicitar acesso a eles.</li><li>Pode pedir correção de dados incompletos, inexatos ou desatualizados.</li><li>Pode solicitar anonimização, bloqueio ou eliminação nas hipóteses previstas na lei.</li><li>Pode revogar consentimento quando o tratamento se basear nessa hipótese.</li></ul><p>Esses direitos têm condições e exceções legais. <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noopener noreferrer">Leia a lei no site do Planalto ↗</a>.</p>'},
  marco:{title:'Marco Civil da Internet',html:'<p>A Lei nº 12.965/2014 estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil.</p><ul><li>Reconhece a proteção da privacidade e dos dados pessoais.</li><li>Trata da liberdade de expressão e da proteção da comunicação.</li><li>Estabelece princípios para a utilização da internet no país.</li></ul><p><a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm" target="_blank" rel="noopener noreferrer">Leia o texto oficial no site do Planalto ↗</a>.</p>'},
  cdc:{title:'Código de Defesa do Consumidor',html:'<p>O Código de Defesa do Consumidor (Lei nº 8.078/1990) também protege quem compra pela internet.</p><p>O artigo 49 prevê, em determinadas contratações feitas fora do estabelecimento comercial — como pela internet —, o direito de desistir do contrato no prazo de sete dias, contado da assinatura ou do recebimento do produto ou serviço, conforme o caso. A aplicação depende das circunstâncias legais.</p><p><a href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" target="_blank" rel="noopener noreferrer">Leia o texto oficial no site do Planalto ↗</a>.</p>'}
};

const scamGrid = document.getElementById('scamGrid');
const tipsGrid = document.getElementById('tipsGrid');
const infoModal = document.getElementById('infoModal');
const emergencyModal = document.getElementById('emergencyModal');
let lastFocusedElement = null;
let toastTimer = null;

function renderCards() {
  scamGrid.innerHTML = scams.map((item, index) => `
    <article class="card">
      <div class="card-icon" aria-hidden="true">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <p class="card-prevention"><strong>Como se proteger:</strong> ${item.prevention}</p>
      <button class="text-button" data-scam="${index}">Saiba como se proteger →</button>
    </article>`).join('');

  tipsGrid.innerHTML = tips.map(item => `
    <article class="tip-card">
      <div class="card-icon" aria-hidden="true">${item.icon}</div>
      <h3>${item.title}</h3><p>${item.text}</p><p class="tip-action">${item.action}</p>
    </article>`).join('');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function openModal(modal) {
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  const dialog = modal.querySelector('[role="dialog"]');
  dialog.focus();
  const closeButton = modal.querySelector('[data-close-modal]');
  if (closeButton) closeButton.focus();
}

function closeModal(modal) {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (!document.querySelector('.modal-backdrop:not([hidden])')) document.body.classList.remove('modal-open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
}

function showInfo(title, html) {
  document.getElementById('infoTitle').textContent = title;
  document.getElementById('infoContent').innerHTML = html;
  openModal(infoModal);
}

function openEmergency() { openModal(emergencyModal); }

document.addEventListener('click', event => {
  const emergencyTrigger = event.target.closest('[data-open-emergency]');
  if (emergencyTrigger) openEmergency();

  const closeTrigger = event.target.closest('[data-close-modal]');
  if (closeTrigger) closeModal(closeTrigger.closest('.modal-backdrop'));

  const scamButton = event.target.closest('[data-scam]');
  if (scamButton) {
    const scam = scams[Number(scamButton.dataset.scam)];
    if (scam) showInfo(scam.title, `<p>${scam.detail}</p><p><strong>Orientação:</strong> Se já compartilhou dados ou fez um pagamento, procure imediatamente o banco ou serviço envolvido por canais oficiais.</p>`);
  }

  const lawButton = event.target.closest('[data-law]');
  if (lawButton && laws[lawButton.dataset.law]) showInfo(laws[lawButton.dataset.law].title, laws[lawButton.dataset.law].html);

  if (event.target.classList.contains('modal-backdrop')) closeModal(event.target);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
  }
  const activeModal = document.querySelector('.modal-backdrop:not([hidden])');
  if (event.key === 'Tab' && activeModal) {
    const focusable = [...activeModal.querySelectorAll('button:not([disabled]),a[href],[tabindex="0"]')];
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

document.getElementById('moreHelp').addEventListener('click', () => {
  closeModal(emergencyModal);
  document.getElementById('canais').scrollIntoView({behavior:'smooth'});
  showToast('Veja os canais oficiais de ajuda nesta seção.');
});

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  menuToggle.textContent = isOpen ? '✕' : '☰';
});
mainNav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    menuToggle.textContent = '☰';
  }
});

const accessPanel = document.getElementById('accessPanel');
const accessOpen = document.getElementById('accessOpen');
function toggleAccess(open) {
  accessPanel.hidden = !open;
  accessOpen.setAttribute('aria-expanded', String(open));
  if (open) accessPanel.querySelector('button')?.focus();
}
accessOpen.addEventListener('click', () => toggleAccess(accessPanel.hidden));
document.getElementById('accessClose').addEventListener('click', () => { toggleAccess(false); accessOpen.focus(); });

let fontScale = 1;
function applyFontScale() {
  document.documentElement.style.setProperty('--base-font', `${18 * fontScale}px`);
  document.querySelectorAll('.hero h1,.section-heading h2,.quiz-intro h2').forEach(el => {
    el.style.zoom = String(fontScale);
  });
}
document.getElementById('fontUp').addEventListener('click', () => { fontScale = Math.min(1.3, +(fontScale + .1).toFixed(2)); applyFontScale(); });
document.getElementById('fontDown').addEventListener('click', () => { fontScale = Math.max(.85, +(fontScale - .1).toFixed(2)); applyFontScale(); });

document.getElementById('contrastToggle').addEventListener('click', event => {
  const enabled = document.body.classList.toggle('high-contrast');
  event.currentTarget.setAttribute('aria-pressed', String(enabled));
});
document.getElementById('focusToggle').addEventListener('click', event => {
  const enabled = document.body.classList.toggle('focus-highlight');
  event.currentTarget.setAttribute('aria-pressed', String(enabled));
});
document.getElementById('resetAccess').addEventListener('click', () => {
  fontScale = 1; applyFontScale();
  document.body.classList.remove('high-contrast','focus-highlight');
  document.getElementById('contrastToggle').setAttribute('aria-pressed','false');
  document.getElementById('focusToggle').setAttribute('aria-pressed','false');
  stopSpeech();
  showToast('A aparência original foi restaurada.');
});

let speechUtterance = null;
function getSpeechText() {
  const main = document.querySelector('main');
  return [...main.querySelectorAll('h1,h2,h3,p,li')].map(el => el.innerText.trim()).filter(Boolean).join('. ');
}
function startSpeech() {
  if (!('speechSynthesis' in window)) { document.getElementById('speechStatus').textContent = 'Seu navegador não oferece leitura em voz alta.'; return; }
  window.speechSynthesis.cancel();
  speechUtterance = new SpeechSynthesisUtterance(getSpeechText());
  speechUtterance.lang = 'pt-BR';
  const voices = window.speechSynthesis.getVoices();
  const ptVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('pt-br')) || voices.find(voice => voice.lang.toLowerCase().startsWith('pt'));
  if (ptVoice) speechUtterance.voice = ptVoice;
  speechUtterance.rate = 0.92;
  speechUtterance.onend = () => { document.getElementById('speechStatus').textContent = 'Leitura concluída.'; };
  window.speechSynthesis.speak(speechUtterance);
  document.getElementById('speechStatus').textContent = 'Leitura em andamento.';
}
function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  document.getElementById('speechStatus').textContent = 'Leitura interrompida.';
}
document.getElementById('readStart').addEventListener('click', startSpeech);
document.getElementById('readPause').addEventListener('click', () => {
  if ('speechSynthesis' in window && window.speechSynthesis.speaking) { window.speechSynthesis.pause(); document.getElementById('speechStatus').textContent = 'Leitura pausada.'; }
});
document.getElementById('readResume').addEventListener('click', () => {
  if ('speechSynthesis' in window && window.speechSynthesis.paused) { window.speechSynthesis.resume(); document.getElementById('speechStatus').textContent = 'Leitura em andamento.'; }
});
document.getElementById('readStop').addEventListener('click', stopSpeech);

let currentQuestion = 0;
let score = 0;
let answered = false;
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizNext = document.getElementById('quizNext');
function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;
  document.getElementById('quizProgress').textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
  document.getElementById('progressFill').style.width = `${(currentQuestion / questions.length) * 100}%`;
  quizQuestion.textContent = item.q;
  document.getElementById('quizFeedback').hidden = true;
  quizNext.disabled = true;
  quizNext.textContent = currentQuestion === questions.length - 1 ? 'Ver resultado' : 'Próxima pergunta';
  quizOptions.innerHTML = item.options.map((option, index) => `<button class="quiz-option" data-answer="${index}"><span class="letter">${String.fromCharCode(65 + index)}</span><span>${option}</span></button>`).join('');
}
quizOptions.addEventListener('click', event => {
  const button = event.target.closest('[data-answer]');
  if (!button || answered) return;
  answered = true;
  const chosen = Number(button.dataset.answer);
  const item = questions[currentQuestion];
  const correct = chosen === item.correct;
  if (correct) score++;
  [...quizOptions.querySelectorAll('button')].forEach((option, index) => {
    option.disabled = true;
    if (index === item.correct) option.classList.add('correct');
    if (index === chosen && !correct) option.classList.add('incorrect');
  });
  const feedback = document.getElementById('quizFeedback');
  feedback.innerHTML = `<strong>${correct ? 'Muito bem! Resposta correta.' : 'Tudo bem! Vamos aprender juntos.'}</strong><br>${item.explain}`;
  feedback.hidden = false;
  quizNext.disabled = false;
});
quizNext.addEventListener('click', () => {
  if (!answered) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    document.getElementById('progressFill').style.width = '100%';
    document.getElementById('quizProgress').textContent = 'Teste concluído';
    quizQuestion.hidden = true;
    quizOptions.hidden = true;
    document.getElementById('quizFeedback').hidden = true;
    quizNext.hidden = true;
    const result = document.getElementById('quizResult');
    result.hidden = false;
    const message = score === 5 ? 'Excelente! Você está muito atento aos sinais de golpes.' : score >= 3 ? 'Muito bem! Você já aprendeu cuidados importantes. Continue praticando.' : 'Cada pergunta é uma oportunidade de aprender. Revise as dicas e tente novamente!';
    result.innerHTML = `<h3>Você acertou ${score} de ${questions.length} perguntas!</h3><p>${message}</p><button class="button button-primary" id="quizRestart">Refazer o teste</button>`;
    document.getElementById('quizRestart').addEventListener('click', resetQuiz);
  }
});
function resetQuiz() {
  currentQuestion = 0; score = 0;
  quizQuestion.hidden = false; quizOptions.hidden = false; quizNext.hidden = false;
  document.getElementById('quizResult').hidden = true;
  renderQuestion();
}

const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500), {passive:true});
backTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
document.getElementById('currentYear').textContent = new Date().getFullYear();

renderCards();
renderQuestion();
