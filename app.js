const portfolio = {
    "tema": {
        "corPrimaria": "#2563eb",
        "corFundo": "#0f172a",
        "corCard": "#1e293b",
        "corTexto": "#f8fafc"
    },
    "perfil": {
        "nome": "Paulo Eduardo Ciriaco dos Santos",
        "cargo": "Estudante de Tecnologia | Desenvolvedor(a)",
        "resumo": "Apaixonado por resolver problemas com código, aprender novas tecnologias e construir projetos práticos.",
        "foto": "./assets/images.jpg",
        "links": [
            {
                "rotulo": "GitHub",
                "url": "https://github.com/paulo-ciriaco"
            },
            {
                "rotulo": "LinkedIn",
                "url": "https://linkedin.com"
            }
        ]
    },
    "secoes": [
        {
            "id": "sobre",
            "titulo": "Sobre mim",
            "tipo": "texto",
            "conteudo": "Sou estudante de tecnologia em transição para o desenvolvimento web, com foco na criação de interfaces limpas, responsivas e funcionais. Atualmente dedico-me a consolidar a minha base em HTML, CSS e JavaScript, aplicando conceitos de lógica de programação e consumo de APIs em projetos práticos. Procuro a minha primeira oportunidade na área para contribuir com soluções eficientes, aprender com equipas experientes e evoluir continuamente como programador."
        },
        {
            "id": "habilidades",
            "titulo": "Habilidades",
            "tipo": "lista",
            "itens": [
                "HTML & CSS",
                "JavaScript",
                "Git & GitHub",
                "Lógica de Programação"
            ]
        },
        {
            "id": "projetos",
            "titulo": "Projetos",
            "tipo": "cards",
            "itens": [
                {
                    "titulo": "Landing Page Responsiva",
                    "descricao": "Página web desenvolvida com foco em semântica HTML5, estilização moderna com CSS3 (Flexbox/Grid) e adaptação total para dispositivos móveis.",
                    "tags": [
                        "HTML",
                        "CSS"
                    ],
                    "link": "https://github.com"
                },
                {
                    "titulo": "Consulta de Clima / Buscador de CEP",
                    "descricao": "Aplicação interativa que consome uma API externa em tempo real para exibir dados dinâmicos no ecrã, utilizando manipulação do DOM e tratamento de erros em JavaScript.",
                    "tags": [
                        "JavaScript",
                        "API"
                    ],
                    "link": "#"
                }
            ]
        }
    ]
}

async function carregarPortfolio() {
  const heroEl = document.getElementById("topo");
  const navEl = document.getElementById("navegacao");
  const mainEl = document.getElementById("conteudo");

  aplicarTema(portfolio.tema);
  renderizarPerfil(portfolio.perfil, heroEl);
  renderizarSecoes(portfolio.secoes || [], navEl, mainEl);
}

function aplicarTema(tema = {}) {
  const root = document.documentElement;
  if (tema.corPrimaria) root.style.setProperty("--cor-primaria", tema.corPrimaria);
  if (tema.corFundo) root.style.setProperty("--cor-fundo", tema.corFundo);
  if (tema.corCard) root.style.setProperty("--cor-card", tema.corCard);
  if (tema.corTexto) root.style.setProperty("--cor-texto", tema.corTexto);
}

function renderizarPerfil(perfil = {}, container) {
  document.title = perfil.nome ? `${perfil.nome} | Portfólio` : "Portfólio";

  const linksHtml = (perfil.links || [])
    .map(
      (link) =>
        `<a class="btn" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.rotulo}</a>`
    )
    .join("");

  container.innerHTML = `
    ${perfil.foto ? `<img class="avatar" src="${perfil.foto}" alt="Foto de ${perfil.nome || "perfil"}" />` : ""}
    <div class="hero-info">
      <h1>${perfil.nome || "Seu Nome"}</h1>
      <p class="cargo">${perfil.cargo || ""}</p>
      <p>${perfil.resumo || ""}</p>
      <div class="links">${linksHtml}</div>
    </div>
  `;
}

function renderizarSecoes(secoes, navEl, mainEl) {
  navEl.innerHTML = secoes
    .map((secao) => `<a href="#${secao.id}">${secao.titulo}</a>`)
    .join("");

  mainEl.innerHTML = secoes
    .map((secao) => {
      let corpoHtml = "";

      if (secao.tipo === "texto") {
        corpoHtml = `<div class="card-box"><p>${secao.conteudo || ""}</p></div>`;
      } else if (secao.tipo === "lista") {
        const itens = (secao.itens || [])
          .map((item) => `<li class="tag">${item}</li>`)
          .join("");
        corpoHtml = `<ul class="lista-tags">${itens}</ul>`;
      } else if (secao.tipo === "cards") {
        const cards = (secao.itens || [])
          .map((item) => {
            const tags = (item.tags || [])
              .map((tag) => `<span class="tag">${tag}</span>`)
              .join("");
            return `
              <article class="projeto-card">
                <h3>${item.titulo || "Sem título"}</h3>
                <p>${item.descricao || ""}</p>
                <div class="lista-tags">${tags}</div>
                ${item.link ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer">Ver mais →</a>` : ""}
              </article>
            `;
          })
          .join("");
        corpoHtml = `<div class="grid-cards">${cards}</div>`;
      } else {
        corpoHtml = `<div class="card-box"><p>Tipo de seção "${secao.tipo}" ainda não suportado.</p></div>`;
      }

      return `
        <section id="${secao.id}" class="secao">
          <h2>${secao.titulo}</h2>
          ${corpoHtml}
        </section>
      `;
    })
    .join("");
}

carregarPortfolio();