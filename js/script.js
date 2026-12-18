const articles = [
  {
    id: 11,
    title: 'UNIALFA recebe Fanta Truck Halloween na Unidade Perimetral',
    category: 'unialfa',
    tag: 'UniAlfa',
    time: '23 set. 2026',
    excerpt: 'A experiência interativa Fábrica Assombrada Fanta está prevista para 13 e 14 de outubro, das 17h às 22h.',
    content: 'Segundo a UniAlfa, o Fanta Truck ficará na Unidade Perimetral nos dias 13 e 14 de outubro, das 17h às 22h. A atividade inclui um desafio temático em grupos de até quatro pessoas, espaço para fotos e brindes sujeitos à disponibilidade. A estrutura também prevê acesso para pessoas com deficiência.',
    author: 'Redação Alfa News',
    sourceUrl: 'https://www.unialfa.com.br/unialfa-recebe-fanta-truck-halloween-2026-com-experiencia-interativa-na-unidade-perimetral/'
  },
  {
    id: 12,
    title: 'Professor da UniAlfa participa de programa de desenvolvimento do CRA-SP',
    category: 'unialfa',
    tag: 'UniAlfa',
    time: '23 set. 2026',
    excerpt: 'Luiz Calado colaborou na estruturação de uma iniciativa de formação continuada para profissionais de Administração.',
    content: 'O professor Luiz Calado, do Mestrado Profissional em Administração da UniAlfa, atuou como consultor no desenvolvimento de um programa do Conselho Regional de Administração de São Paulo. A iniciativa foi estruturada em trilhas de formação e microcertificações e, conforme a instituição, é gratuita para profissionais registrados no CRA-SP.',
    author: 'Redação Alfa News',
    sourceUrl: 'https://www.unialfa.com.br/professor-da-unialfa-atua-como-consultor-em-programa-de-desenvolvimento-profissional-do-cra-sp/'
  },
  {
    id: 13,
    title: 'Psicologia promove oficina online de escrita criativa em 26 de setembro',
    category: 'unialfa',
    tag: 'UniAlfa',
    time: '22 set. 2026',
    excerpt: 'Atividade do Projeto Acolhimento 2026/2 está marcada para sábado, às 14h, e vale horas complementares.',
    content: 'O curso de Psicologia da UniAlfa anunciou a Oficina de Escrita Criativa: Psicologia, subjetividade e diversidade para sábado, 26 de setembro, às 14h, em formato online. Conduzida por Lígia Carvalho Libâneo, a atividade propõe explorar a escrita como recurso de expressão e mediação estética e vale horas complementares.',
    author: 'Redação Alfa News',
    sourceUrl: 'https://www.unialfa.com.br/curso-de-psicologia-realiza-oficina-de-escrita-criativa-psicologia-subjetividade-e-diversidade/'
  },
  {
    id: 1,
    title: 'Nova lei acelera investimentos em energia limpa no país',
    category: 'economia',
    tag: 'Economia',
    time: 'Há 1h',
    excerpt: 'Especialistas dizem que a medida pode reduzir custos e atrair empresas de tecnologia para o setor.',
    content: 'A nova lei de incentivo à energia renovável foi aprovada com foco em parques solares e eólicas. Governos locais destacam que a mudança deve criar empregos e reduzir custos em longo prazo. Analistas apontam que o setor se fortalece com a demanda de empresas que buscam sustentabilidade e eficiência operacional.',
    author: 'Redação',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    title: 'Cidade registra crescimento recorde de turistas no fim de semana',
    category: 'brasil',
    tag: 'Brasil',
    time: 'Há 2h',
    excerpt: 'Hotéis e restaurantes tiveram alta após evento cultural e shows de grande porte.',
    content: 'A cidade recebeu milhares de visitantes durante o fim de semana, com ocupação acima da média em hotéis e uma forte movimentação em restaurantes e pontos turísticos. A prefeitura informou que a região também teve aumento na arrecadação de serviços e transporte.',
    author: 'Reportagem local'
  },
  {
    id: 3,
    title: 'Startup lança relógio inteligente com IA para saúde pessoal',
    category: 'tecnologia',
    tag: 'Tecnologia',
    time: 'Há 3h',
    excerpt: 'Novo dispositivo analisa rotina e orienta hábitos melhorando foco e qualidade de sono.',
    content: 'A nova startup apresentou um relógio que usa inteligência artificial para indicar padrões de sono, nível de estresse e sugestões de rotina. Especialistas comemoram a integração de saúde digital com uso prático e intuitivo no dia a dia dos usuários.',
    author: 'Tecnologia em foco'
  },
  {
    id: 4,
    title: 'Seleção se prepara para confronto decisivo na próxima rodada',
    category: 'esportes',
    tag: 'Esportes',
    time: 'Há 4h',
    excerpt: 'Treinador anuncia time titular com mudanças para dar mais velocidade ao ataque.',
    content: 'A seleção segue intensa preparação para o próximo confronto e promete intensificar a marcação alta no meio campo. Técnicos e atletas reforçam a importância de manter o foco no jogo e nas exigências do adversário, que é considerado um dos mais fortes da competição.',
    author: 'Caderno esportivo',
    image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    title: 'Líderes mundiais se reunem para discutir mercado de energia',
    category: 'mundo',
    tag: 'Mundo',
    time: 'Há 5h',
    excerpt: 'Debates incluem preços globais, fornecimento e acesso a tecnologias limpas.',
    content: 'Os países participantes discutem a necessidade de ampliar investimentos em infraestrutura energética para garantir estabilidade e segurança dos mercados internacionais. A agenda também inclui propostas para ampliar a cooperação em inovação e logística para recursos renováveis.',
    author: 'Mundo em revisão'
  },
  {
    id: 6,
    title: 'Mercado financeiro reage com alta após anúncio de novos cortes',
    category: 'economia',
    tag: 'Economia',
    time: 'Há 6h',
    excerpt: 'Analistas acreditam que a medida deve melhorar liquidez para pequenas empresas.',
    content: 'As bolsas reagiram positivamente ao pacote de estímulo anunciado por autoridades. A expectativa é de melhora no fluxo de caixa e maior previsibilidade para setores que dependem de crédito e investimentos de curto prazo.',
    author: 'Mercado em alta',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 10,
    title: 'Debate sobre reforma tributária ganha força no Congresso',
    category: 'politica',
    tag: 'Política',
    time: 'Há 7h',
    excerpt: 'Líderes partidários reforçam discussão sobre impacto para famílias e empresas.',
    content: 'A proposta de reforma tributária voltou a ser debatida no Congresso com foco nos impactos para consumo, serviços e investimentos produtivos. Parlamentares divergentes apontam ganhos de simplificação, mas afirmam que ajustes na proposta continuam necessários para reduzir desigualdades e evitar impactos no bolso da população.',
    author: 'Política em análise',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    title: 'Escolas municipais ampliam uso de IA em sala de aula',
    category: 'tecnologia',
    tag: 'Tecnologia',
    time: 'Há 7h',
    excerpt: 'Projetos piloto mostram ganhos em produtividade e atenção dos alunos.',
    content: 'Educadores e gestores relatam que ferramentas de inteligência artificial ajudam a personalizar a aprendizagem e economizar tempo em tarefas repetitivas. A iniciativa ainda é avaliada em instituições públicas, mas já chama atenção por sua potencialidade no campo educacional.',
    author: 'Educação digital'
  },
  {
    id: 8,
    title: 'Equipe local conquista campeonato regional em clima emocionante',
    category: 'esportes',
    tag: 'Esportes',
    time: 'Há 8h',
    excerpt: 'Grande festa popular marcou a vitória em decisão de última partida.',
    content: 'A equipe local venceu em jogo disputado, com virada no segundo tempo e torcida presente em grande número. O título gera expectativa para a próxima temporada e fortalece a identidade do clube junto à comunidade.',
    author: 'Arena local'
  },
  {
    id: 9,
    title: 'Novo corredor de ônibus melhora deslocamento na capital',
    category: 'brasil',
    tag: 'Brasil',
    time: 'Há 9h',
    excerpt: 'Especialistas avaliam que a medida pode reduzir tempo de viagem em até 30%.',
    content: 'O novo corredor de ônibus foi inaugurado e passa a operar com faixas exclusivas para facilitar o transporte público. Cidades e moradores celebram a melhoria na mobilidade urbana, especialmente nas regiões com maior fluxo diário.',
    author: 'Mobilidade urbana'
  }
];

const featuredArticles = [
  {
    title: 'Rota de inovação atrai startups para região sul',
    category: 'Tecnologia',
    time: 'Há 45 min',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Mercado imobiliário aquece com nova linha de crédito',
    category: 'Economia',
    time: 'Há 1h',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Eventos esportivos impulsionam faturamento local',
    category: 'Esportes',
    time: 'Há 2h',
    image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80'
  }
];

const categoryLabels = {
  all: 'Todas as notícias',
  brasil: 'Brasil',
  mundo: 'Mundo',
  economia: 'Economia',
  politica: 'Política',
  tecnologia: 'Tecnologia',
  esportes: 'Esportes',
  unialfa: 'UniAlfa'
};

const newsGrid = document.getElementById('news-grid');
const featuredGrid = document.getElementById('featured-grid');
const searchInput = document.getElementById('search-input');
const categorySelect = document.getElementById('category-select');
const filterButtons = document.querySelectorAll('.nav-btn[data-filter]');
const primaryButton = document.querySelector('.primary-btn');
const readLatest = document.getElementById('read-latest');
const modal = document.getElementById('article-modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalTag = document.getElementById('modal-tag');
const closeModal = document.getElementById('close-modal');
const commentsStorageKey = 'noticias-agora-comentarios';

function getStoredComments() {
  try {
    const storedComments = JSON.parse(localStorage.getItem(commentsStorageKey) || '{}');
    return storedComments && typeof storedComments === 'object' && !Array.isArray(storedComments) ? storedComments : {};
  } catch {
    return {};
  }
}

function renderComments(articleId) {
  const commentsList = document.getElementById('comments-list');
  const commentsCount = document.getElementById('comments-count');
  if (!commentsList || !commentsCount) return;

  const comments = getStoredComments()[articleId] || [];
  commentsCount.textContent = `${comments.length} ${comments.length === 1 ? 'comentário' : 'comentários'}`;
  commentsList.replaceChildren();

  if (!comments.length) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'comments-empty';
    emptyMessage.textContent = 'Ainda não há comentários. Seja a primeira pessoa a comentar.';
    commentsList.append(emptyMessage);
    return;
  }

  comments.forEach((comment) => {
    const item = document.createElement('article');
    const header = document.createElement('div');
    const author = document.createElement('strong');
    const date = document.createElement('time');
    const text = document.createElement('p');
    const createdAt = new Date(comment.createdAt);

    item.className = 'comment-item';
    header.className = 'comment-meta';
    author.textContent = comment.name || 'Leitor(a)';
    date.dateTime = comment.createdAt;
    date.textContent = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(createdAt);
    text.textContent = comment.text;
    header.append(author, date);
    item.append(header, text);
    commentsList.append(item);
  });
}

function renderFeaturedCards() {
  if (!featuredGrid) return;

  featuredGrid.innerHTML = featuredArticles
    .map(
      (article) => `
        <article class="feature-card">
          <div class="feature-visual" style="background-image: linear-gradient(rgba(15,23,42,0.1), rgba(15,23,42,0.2)), url('${article.image}');"></div>
          <span class="small-tag">${article.category}</span>
          <h4>${article.title}</h4>
          <p>Atualização importante na área com impacto direto para a rotina das pessoas e para os negócios.</p>
          <div class="meta">
            <span>${article.category}</span>
            <span>${article.time}</span>
          </div>
        </article>
      `
    )
    .join('');
}

function getFilteredArticles(filter = 'all', query = '') {
  return articles.filter((article) => {
    const matchesCategory = filter === 'all' || article.category === filter;
    const lowerQuery = query.trim().toLowerCase();
    const matchesSearch = !lowerQuery || article.title.toLowerCase().includes(lowerQuery) || article.excerpt.toLowerCase().includes(lowerQuery) || article.tag.toLowerCase().includes(lowerQuery);
    return matchesCategory && matchesSearch;
  });
}

function renderArticles(filter = 'all', query = '') {
  if (!newsGrid) return;

  const filteredArticles = getFilteredArticles(filter, query);

  if (!filteredArticles.length) {
    newsGrid.innerHTML = '<article class="news-card"><h4>Nenhuma notícia encontrada.</h4><p class="card-text">Tente outra palavra-chave ou escolha outra categoria.</p></article>';
    return;
  }

  newsGrid.innerHTML = filteredArticles
    .map(
      (article) => `
        <article class="news-card">
          <div class="news-thumb" style="background-image: linear-gradient(rgba(15,23,42,0.15), rgba(15,23,42,0.3)), url('${article.image || 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80'}');">${article.tag}</div>
          <div class="meta">
            <span>${article.tag}</span>
            <span>${article.time}</span>
          </div>
          <h4>${article.title}</h4>
          <p class="card-text">${article.excerpt}</p>
          <div class="card-actions">
            <a href="noticia.html?id=${article.id}" class="article-link">Leia mais</a>
          </div>
        </article>
      `
    )
    .join('');

  const articleLinks = document.querySelectorAll('.article-link');
  articleLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const article = articles.find((item) => item.id === Number(new URL(link.href).searchParams.get('id')));
      if (!article) return;

      if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
        event.preventDefault();
        modalTitle.textContent = article.title;
        modalTag.textContent = article.tag;
        modalText.textContent = article.content;
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
      }
    });
  });
}

function setActiveButton(selectedFilter) {
  if (!filterButtons) return;

  filterButtons.forEach((button) => {
    const buttonFilter = button.dataset.filter;
    button.classList.toggle('active', buttonFilter === selectedFilter);
  });
}

function setupHomePage() {
  if (!filterButtons.length || !primaryButton || !readLatest) return;

  let activeFilter = 'all';

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      if (categorySelect) categorySelect.value = activeFilter;
      setActiveButton(activeFilter);
      renderArticles(activeFilter, searchInput ? searchInput.value : '');

      if (button.classList.contains('nav-btn') && activeFilter !== 'all') {
        window.location.href = `categoria.html?categoria=${activeFilter}`;
      }
    });
  });

  primaryButton.addEventListener('click', () => {
    const featuredSection = document.querySelector('.feature-strip');
    window.scrollTo({ top: featuredSection.offsetTop - 100, behavior: 'smooth' });
  });

  readLatest.addEventListener('click', () => {
    activeFilter = 'all';
    if (categorySelect) categorySelect.value = 'all';
    if (searchInput) searchInput.value = '';
    setActiveButton(activeFilter);
    renderArticles(activeFilter, '');
    window.scrollTo({ top: document.querySelector('.news-section').offsetTop - 60, behavior: 'smooth' });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      renderArticles(activeFilter, event.target.value);
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', (event) => {
      activeFilter = event.target.value;
      setActiveButton('all');
      renderArticles(activeFilter, searchInput ? searchInput.value : '');
    });
  }

  if (modal && closeModal) {
    closeModal.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden', 'true');
    });

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  renderFeaturedCards();
  renderArticles();
}

function setCurrentCategoryLink(category) {
  document.querySelectorAll('.main-nav a[href*="categoria="]').forEach((link) => {
    const linkCategory = new URL(link.href).searchParams.get('categoria');
    link.classList.toggle('active', linkCategory === category);
  });
}

function renderCategoryPage() {
  const category = new URLSearchParams(window.location.search).get('categoria') || 'all';
  const container = document.getElementById('category-grid');
  const titleEl = document.getElementById('category-title');
  const description = document.getElementById('category-description');

  if (!container || !titleEl) return;

  setCurrentCategoryLink(category);
  const filtered = category === 'all' ? articles : articles.filter((article) => article.category === category);
  titleEl.textContent = category === 'all' ? 'Todas as notícias' : categoryLabels[category] || 'Categoria';
  description.textContent = category === 'all'
    ? 'Veja o panorama completo das principais matérias e reportagens do dia.'
    : `Acompanhe as principais notícias de ${categoryLabels[category] || 'nossa categoria'} em um só lugar.`;

  container.innerHTML = filtered
    .map(
      (article) => `
        <article class="news-card">
          <div class="news-thumb" style="background-image: linear-gradient(rgba(15,23,42,0.15), rgba(15,23,42,0.3)), url('${article.image || 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80'}');">${article.tag}</div>
          <div class="meta">
            <span>${article.tag}</span>
            <span>${article.time}</span>
          </div>
          <h4>${article.title}</h4>
          <p class="card-text">${article.excerpt}</p>
          <div class="card-actions">
            <a href="noticia.html?id=${article.id}" class="article-link">Leia mais</a>
          </div>
        </article>
      `
    )
    .join('');
}

function renderArticlePage() {
  const id = Number(new URLSearchParams(window.location.search).get('id'));
  const article = articles.find((item) => item.id === id);
  const contentEl = document.getElementById('article-content');
  const titleEl = document.getElementById('article-title');
  const tagEl = document.getElementById('article-tag');

  if (!article || !contentEl || !titleEl || !tagEl) return;

  setCurrentCategoryLink(article.category);
  titleEl.textContent = article.title;
  tagEl.textContent = article.tag;
  contentEl.innerHTML = `
    <p class="article-meta">Por ${article.author} • ${article.time}</p>
    <p>${article.content}</p>
    <p>${article.content}</p>
    ${article.sourceUrl ? `<p class="article-source">Fonte: <a href="${article.sourceUrl}" target="_blank" rel="noopener noreferrer">site oficial da UniAlfa</a></p>` : ''}
  `;

  renderComments(article.id);
  document.getElementById('comment-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('comment-name');
    const textInput = document.getElementById('comment-text');
    const commentText = textInput.value.trim();
    if (!commentText) return;

    const allComments = getStoredComments();
    const articleComments = allComments[article.id] || [];
    articleComments.push({
      name: nameInput.value.trim() || 'Leitor(a)',
      text: commentText,
      createdAt: new Date().toISOString()
    });
    allComments[article.id] = articleComments;
    localStorage.setItem(commentsStorageKey, JSON.stringify(allComments));
    event.currentTarget.reset();
    renderComments(article.id);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'home') {
    setupHomePage();
  }

  if (document.body.dataset.page === 'category') {
    renderCategoryPage();
  }

  if (document.body.dataset.page === 'article') {
    renderArticlePage();
  }
});
