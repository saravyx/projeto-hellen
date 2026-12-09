const ZAP = "5521999999999";

const PROJECTS = [
  {
    id: 1,
    title: "Cozinha Integrada & Ilha",
    env: "Cozinhas",
    wood: "MDF Ultra + Lâmina de Nogueira",
    hardware: "Corrediças ocultas com amortecimento",
    time: "35 dias úteis",
    featured: true,
    img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    desc: "Armários superiores em nogueira natural e ilha central em laca acetinada."
  },
  {
    id: 2,
    title: "Painel Ripado em Freijó",
    env: "Salas",
    wood: "Lâmina Natural de Freijó",
    hardware: "Perfil LED 3000K e porta mimetizada",
    time: "28 dias úteis",
    featured: true,
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    desc: "Painel piso-teto com passagem oculta de cabos e rack suspenso."
  },
  {
    id: 3,
    title: "Mesa de Jantar Tauari Maciço",
    env: "Peças Autorais",
    wood: "Madeira Maciça de Tauari Certificada",
    hardware: "Encaixes estruturais tradicionais",
    time: "25 dias úteis",
    featured: true,
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80",
    desc: "Tampo maciço 2,60m x 1,10m com acabamento em óleo natural e cera."
  },
  {
    id: 4,
    title: "Closet Suíte Master",
    env: "Quartos",
    wood: "MDF Linho + Vidro Reflecta",
    hardware: "Gaveteiros com amortecimento e LED",
    time: "32 dias úteis",
    featured: false,
    img: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=80",
    desc: "Closet planejado piso-teto com iluminação interna automática."
  },
  {
    id: 5,
    title: "Sala de Reunião Executiva",
    env: "Escritórios",
    wood: "Lâmina de Carvalho + Aço Carbono",
    hardware: "Caixas de tomada embutidas",
    time: "30 dias úteis",
    featured: false,
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    desc: "Mesa corporativa para 10 lugares com conectividade integrada."
  }
];

function showPage(id, presetText = "") {
  document.querySelectorAll(".page").forEach(p => (p.hidden = true));
  document.getElementById(`page-${id}`).hidden = false;

  document.querySelectorAll(".nav a").forEach(a => {
    a.classList.toggle("active", a.dataset.page === id);
  });

  document.getElementById("navMenu").classList.remove("open");

  if (id === "contato" && presetText) {
    document.getElementById("desc").value = `Quero um projeto parecido com: ${presetText}. `;
  }

  window.scrollTo(0, 0);
}

function renderCards(list, targetId) {
  const box = document.getElementById(targetId);
  box.innerHTML = list.map(p => `
    <article class="card">
      <img class="project-img" src="${p.img}" alt="${p.title}" loading="lazy" />
      <span class="meta">${p.env}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <button class="btn btn-outline" onclick="openDetail(${p.id})">Ver detalhes</button>
    </article>
  `).join("");
}

function openDetail(id) {
  const p = PROJECTS.find(item => item.id === id);
  document.getElementById("detailBox").innerHTML = `
    <div class="grid-2">
      <img class="hero-img" src="${p.img}" alt="${p.title}" />
      <div class="card">
        <span class="tag">${p.env}</span>
        <h1>${p.title}</h1>
        <p>${p.desc}</p>
        <p><strong>Material:</strong> ${p.wood}</p>
        <p><strong>Ferragens:</strong> ${p.hardware}</p>
        <p><strong>Prazo:</strong> ${p.time}</p>
        <button class="btn btn-primary" onclick="showPage('contato', '${p.title}')">Quero um projeto parecido</button>
      </div>
    </div>
  `;
  showPage("detalhe");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCards(PROJECTS.filter(p => p.featured), "featuredList");
  renderCards(PROJECTS, "portfolioList");

  document.querySelectorAll("[data-page]").forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      showPage(el.dataset.page);
    });
  });

  document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => showPage(btn.dataset.goto));
  });

  document.querySelectorAll("[data-cat]").forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.dataset.cat;
      renderCards(PROJECTS.filter(p => p.env === cat), "portfolioList");
      showPage("projetos");
    });
  });

  document.querySelectorAll("#filterBar .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#filterBar .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const env = btn.dataset.env;
      renderCards(env === "Todos" ? PROJECTS : PROJECTS.filter(p => p.env === env), "portfolioList");
    });
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navMenu").classList.toggle("open");
  });

  document.getElementById("quoteForm").addEventListener("submit", e => {
    e.preventDefault();
    const fb = document.getElementById("feedback");
    fb.hidden = false;
    fb.textContent = "Solicitação enviada! Entraremos em contato em breve.";
  });

  document.getElementById("waBtn").addEventListener("click", () => {
    const name = document.getElementById("name").value || "Cliente";
    const city = document.getElementById("city").value || "Não informada";
    const env = document.getElementById("env").value || "Não informado";
    const desc = document.getElementById("desc").value || "";
    const msg = encodeURIComponent(`Olá, E.B.A Marcenaria!
Nome: ${name}
Cidade: ${city}
Ambiente: ${env}
Detalhes: ${desc}`);
    window.open(`https://wa.me/${ZAP}?text=${msg}`, "_blank", "noopener");
  });
});