(function () {
  "use strict";

  const CHAVES = {
    residuos: "agroResgate.residuosSelecionados",
    processos: "agroResgate.processosDisponiveis",
    resultados: "agroResgate.resultadosCalculados",
    pontuacao: "agroResgate.pontuacaoSustentavel",
    classificacao: "agroResgate.classificacao"
  };

  const residuos = [
    { id: "bovine", icon: "🐄", name: "Esterco bovino", desc: "Rico em matéria orgânica, ideal para biodigestão e geração de biogás.", potential: "Alto potencial energético", color: "#8B5E3C", bg: "#FFF3E0" },
    { id: "swine", icon: "🐖", name: "Esterco suíno", desc: "Alta concentração de nutrientes, excelente para biodigestores compactos.", potential: "Muito alto potencial", color: "#C2185B", bg: "#FCE4EC" },
    { id: "harvest", icon: "🌽", name: "Restos de colheita", desc: "Palha, sabugo e folhagens que podem ser compostados ou usados como biomassa.", potential: "Médio potencial", color: "#F57F17", bg: "#FFFDE7" },
    { id: "straw", icon: "🌾", name: "Palha", desc: "Biomassa seca útil para cobertura do solo, compostagem e energia térmica.", potential: "Alto potencial de biomassa", color: "#D4A017", bg: "#FFF8E1" },
    { id: "fruits", icon: "🍊", name: "Cascas de frutas", desc: "Resíduos de beneficiamento com matéria orgânica fermentável.", potential: "Alto potencial de compostagem", color: "#E65100", bg: "#FBE9E7" },
    { id: "vegetal", icon: "🥦", name: "Resíduos vegetais", desc: "Folhas, galhos e aparas de vegetação com múltiplas aplicações circulares.", potential: "Médio-alto potencial", color: "#388E3C", bg: "#E8F5E9" },
    { id: "food", icon: "🍽️", name: "Restos alimentares", desc: "Sobras de processamento e refeitórios com alto poder de biodigestão.", potential: "Muito alto potencial", color: "#0277BD", bg: "#E1F5FE" },
    { id: "other", icon: "♻️", name: "Outros resíduos orgânicos", desc: "Misturas orgânicas diversas com potencial de reaproveitamento.", potential: "Variável", color: "#4A148C", bg: "#EDE7F6" }
  ];

  const fluxos = {
    bovine: [{ icon: "🐄", label: "Esterco bovino", desc: "Resíduo bruto coletado", color: "#8B5E3C" }, { icon: "⚗️", label: "Biodigestor", desc: "Digestão anaeróbia", color: "#2D6A4F" }, { icon: "🔥", label: "Biogás", desc: "Metano para uso energético", color: "#FF6B35" }, { icon: "⚡", label: "Energia elétrica", desc: "Geração na propriedade", color: "#FFD166" }],
    swine: [{ icon: "🐖", label: "Esterco suíno", desc: "Alto teor de nitrogênio", color: "#C2185B" }, { icon: "⚗️", label: "Biodigestor", desc: "Biodigestão eficiente", color: "#2D6A4F" }, { icon: "🌿", label: "Biofertilizante", desc: "Digestato rico em nutrientes", color: "#52B788" }, { icon: "🌱", label: "Melhoria do solo", desc: "Mais fertilidade e produtividade", color: "#1B4332" }],
    harvest: [{ icon: "🌽", label: "Restos de colheita", desc: "Sabugo, palha e folhagem", color: "#F57F17" }, { icon: "🔄", label: "Compostagem", desc: "Bioestabilização controlada", color: "#2D6A4F" }, { icon: "🌿", label: "Composto orgânico", desc: "Húmus rico em nutrientes", color: "#52B788" }, { icon: "🏡", label: "Benefício ambiental", desc: "Solo vivo e produtivo", color: "#1B4332" }],
    straw: [{ icon: "🌾", label: "Palha", desc: "Biomassa seca", color: "#D4A017" }, { icon: "🔥", label: "Pirólise ou compostagem", desc: "Conversão adequada", color: "#FF6B35" }, { icon: "⚡", label: "Energia térmica", desc: "Aquecimento e cogeração", color: "#FFD166" }, { icon: "♻️", label: "Cobertura do solo", desc: "Proteção e ciclagem", color: "#1B4332" }],
    fruits: [{ icon: "🍊", label: "Cascas de frutas", desc: "Resíduo do beneficiamento", color: "#E65100" }, { icon: "🧫", label: "Fermentação", desc: "Bioconversão úmida", color: "#2D6A4F" }, { icon: "🔥", label: "Biogás", desc: "Energia a partir da fração orgânica", color: "#FF6B35" }, { icon: "🌿", label: "Biofertilizante líquido", desc: "Aplicação na lavoura", color: "#52B788" }],
    vegetal: [{ icon: "🥦", label: "Resíduos vegetais", desc: "Galhos, folhas e aparas", color: "#388E3C" }, { icon: "🔄", label: "Trituração e compostagem", desc: "Redução e estabilização", color: "#2D6A4F" }, { icon: "🌿", label: "Composto orgânico", desc: "Matéria orgânica estabilizada", color: "#52B788" }, { icon: "🌾", label: "Cobertura do solo", desc: "Mulching e erosão reduzida", color: "#1B4332" }],
    food: [{ icon: "🍽️", label: "Restos alimentares", desc: "Sobras orgânicas úmidas", color: "#0277BD" }, { icon: "⚗️", label: "Biodigestor compacto", desc: "Alta densidade energética", color: "#2D6A4F" }, { icon: "🔥", label: "Biogás premium", desc: "Maior rendimento por tonelada", color: "#FF6B35" }, { icon: "💧", label: "Biofertilizante líquido", desc: "Fertirrigação eficiente", color: "#0277BD" }],
    other: [{ icon: "♻️", label: "Resíduos orgânicos", desc: "Mistura orgânica diversa", color: "#4A148C" }, { icon: "🔬", label: "Análise e triagem", desc: "Caracterização do resíduo", color: "#2D6A4F" }, { icon: "⚙️", label: "Processamento adequado", desc: "Tecnologia selecionada", color: "#52B788" }, { icon: "🌱", label: "Produto de valor", desc: "Energia ou fertilizante", color: "#1B4332" }]
  };

  const multiplicadores = {
    bovine: { residueReduced: 18, energyKwh: 320, fertilizerKg: 85, economyBRL: 1800, co2Avoided: 420 },
    swine: { residueReduced: 14, energyKwh: 280, fertilizerKg: 110, economyBRL: 1500, co2Avoided: 350 },
    harvest: { residueReduced: 22, energyKwh: 120, fertilizerKg: 200, economyBRL: 900, co2Avoided: 180 },
    straw: { residueReduced: 16, energyKwh: 190, fertilizerKg: 40, economyBRL: 750, co2Avoided: 220 },
    fruits: { residueReduced: 10, energyKwh: 210, fertilizerKg: 75, economyBRL: 1100, co2Avoided: 260 },
    vegetal: { residueReduced: 12, energyKwh: 80, fertilizerKg: 160, economyBRL: 600, co2Avoided: 140 },
    food: { residueReduced: 8, energyKwh: 350, fertilizerKg: 60, economyBRL: 1600, co2Avoided: 380 },
    other: { residueReduced: 6, energyKwh: 90, fertilizerKg: 50, economyBRL: 500, co2Avoided: 120 }
  };

  function salvarDados(chave, valor) { localStorage.setItem(chave, JSON.stringify(valor)); }
  function recuperarDados(chave, valorPadrao = null) {
    const dados = localStorage.getItem(chave);
    try { return dados ? JSON.parse(dados) : valorPadrao; } catch (erro) { console.error(`Erro ao recuperar ${chave}:`, erro); return valorPadrao; }
  }
  function removerDados() { Object.values(CHAVES).forEach((chave) => localStorage.removeItem(chave)); }
  function porId(id) { return document.getElementById(id); }
  function nomeResiduo(id) { const item = residuos.find((residuo) => residuo.id === id); return item ? item.name : id; }
  function formato(valor) { return Number(valor).toLocaleString("pt-BR"); }

  function classificar(pontuacao) {
    if (pontuacao >= 80) return { label: "Excelente", color: "#52B788", badge: "OURO" };
    if (pontuacao >= 60) return { label: "Bom", color: "#95D5B2", badge: "PRATA" };
    if (pontuacao >= 40) return { label: "Regular", color: "#FFD166", badge: "BRONZE" };
    return { label: "Precisa melhorar", color: "#FF6B35", badge: "INICIANTE" };
  }

  function calcularResultados(selecionados) {
    const totais = selecionados.reduce((acc, id) => {
      const item = multiplicadores[id];
      if (!item) return acc;
      acc.residueReduced += item.residueReduced;
      acc.energyKwh += item.energyKwh;
      acc.fertilizerKg += item.fertilizerKg;
      acc.economyBRL += item.economyBRL;
      acc.co2Avoided += item.co2Avoided;
      return acc;
    }, { residueReduced: 0, energyKwh: 0, fertilizerKg: 0, economyBRL: 0, co2Avoided: 0 });
    const maximos = Object.values(multiplicadores).reduce((acc, item) => {
      acc.residueReduced += item.residueReduced;
      acc.energyKwh += item.energyKwh;
      acc.fertilizerKg += item.fertilizerKg;
      acc.economyBRL += item.economyBRL;
      acc.co2Avoided += item.co2Avoided;
      return acc;
    }, { residueReduced: 0, energyKwh: 0, fertilizerKg: 0, economyBRL: 0, co2Avoided: 0 });
    const pontuacao = Math.min(100, Math.round((selecionados.length / residuos.length) * 60 + (totais.energyKwh / maximos.energyKwh) * 25 + (totais.co2Avoided / maximos.co2Avoided) * 15));
    const classificacao = classificar(pontuacao);
    const resultados = { totais, maximos, pontuacao, classificacao };
    salvarDados(CHAVES.resultados, resultados);
    salvarDados(CHAVES.pontuacao, pontuacao);
    salvarDados(CHAVES.classificacao, classificacao);
    return resultados;
  }

  function configurarMenu() {
    const botao = document.querySelector(".menu-button");
    const menu = document.querySelector(".main-nav");
    if (!botao || !menu) return;
    botao.addEventListener("click", () => {
      const aberto = menu.classList.toggle("open");
      botao.setAttribute("aria-expanded", String(aberto));
    });
  }

  function iniciarSelecao() {
    const grade = porId("residueGrid");
    const botao = porId("viewPossibilities");
    const resumo = porId("selectionSummary");
    if (!grade || !botao || !resumo) return;
    let selecionados = recuperarDados(CHAVES.residuos, []);

    function renderizar() {
      grade.innerHTML = residuos.map((residuo) => {
        const ativo = selecionados.includes(residuo.id);
        return `<button class="residue-card" type="button" data-residue="${residuo.id}" aria-pressed="${ativo}" style="--residue-bg:${residuo.bg};--residue-color:${residuo.color}">
          <span class="residue-top"><span class="residue-icon" aria-hidden="true">${residuo.icon}</span><span class="check-mark" aria-hidden="true">✓</span></span>
          <h3>${residuo.name}</h3><p>${residuo.desc}</p><span class="potential">${residuo.potential}</span>
        </button>`;
      }).join("");
      botao.disabled = selecionados.length === 0;
      resumo.hidden = selecionados.length === 0;
      resumo.innerHTML = selecionados.length ? `<strong>${selecionados.length} resíduo${selecionados.length > 1 ? "s" : ""} selecionado${selecionados.length > 1 ? "s" : ""}</strong><span>${selecionados.map(nomeResiduo).join(" · ")}</span>` : "";
      salvarDados(CHAVES.residuos, selecionados);
      salvarDados(CHAVES.processos, selecionados.map((id) => ({ id, etapas: fluxos[id] || [] })));
    }

    grade.addEventListener("click", (evento) => {
      const card = evento.target.closest("[data-residue]");
      if (!card) return;
      const id = card.dataset.residue;
      selecionados = selecionados.includes(id) ? selecionados.filter((item) => item !== id) : [...selecionados, id];
      renderizar();
    });

    botao.addEventListener("click", () => {
      if (selecionados.length === 0) return;
      salvarDados(CHAVES.residuos, selecionados);
      window.location.href = "transformacao.html";
    });
    renderizar();
  }

  function iniciarTransformacao() {
    const container = porId("flowContainer");
    const resumo = porId("flowSummary");
    if (!container || !resumo) return;
    const selecionados = recuperarDados(CHAVES.residuos, []);
    if (!selecionados.length) { window.location.href = "residuos.html"; return; }
    resumo.innerHTML = `<div><small>RESÍDUOS SELECIONADOS</small><strong>${selecionados.length} tipo${selecionados.length > 1 ? "s" : ""} com potencial identificado</strong></div><span>${selecionados.map(nomeResiduo).join(" · ")}</span>`;
    container.innerHTML = selecionados.map((id) => {
      const etapas = fluxos[id] || [];
      const ultimo = etapas[etapas.length - 1];
      return `<article class="flow-card"><h2>${nomeResiduo(id)}</h2><div class="flow-steps">${etapas.map((etapa, indice) => `<div class="flow-step" style="--flow-color:${etapa.color}"><span class="flow-icon" aria-hidden="true">${etapa.icon}</span><div><h3>${etapa.label}</h3><p>${etapa.desc}</p></div></div>${indice < etapas.length - 1 ? `<div class="flow-arrow">↓ TRANSFORMA</div>` : ""}`).join("")}</div><div class="result-badge"><small>RESULTADO FINAL</small><strong>${ultimo.label}</strong></div></article>`;
    }).join("");
    salvarDados(CHAVES.processos, selecionados.map((id) => ({ id, etapas: fluxos[id] || [] })));
  }

  function iniciarImpacto() {
    const painel = porId("impactDashboard");
    if (!painel) return;
    const selecionados = recuperarDados(CHAVES.residuos, []);
    if (!selecionados.length) { window.location.href = "residuos.html"; return; }
    const { totais, maximos, pontuacao, classificacao } = calcularResultados(selecionados);
    const linhas = [
      ["Resíduos reaproveitados", totais.residueReduced, maximos.residueReduced, "t/ano"],
      ["Potencial de energia gerada", totais.energyKwh, maximos.energyKwh, "kWh/mês"],
      ["Biofertilizante produzido", totais.fertilizerKg, maximos.fertilizerKg, "kg/mês"],
      ["Redução de descarte inadequado", totais.co2Avoided, maximos.co2Avoided, "kg CO₂/ano"]
    ];
    painel.innerHTML = `<section class="score-panel"><div><p>ÍNDICE AGRO RESGATE</p><div class="score-circle" style="--score:${pontuacao};--score-color:${classificacao.color}"><div><strong>${pontuacao}</strong><span>/ 100</span></div></div><h2 style="color:${classificacao.color}">${classificacao.label}</h2></div><div class="metric-grid"><article class="metric-card"><span>♻</span><strong data-count="${totais.residueReduced}">0</strong><small>t/ano reaproveitadas</small></article><article class="metric-card"><span>⚡</span><strong data-count="${totais.energyKwh}">0</strong><small>kWh/mês de energia</small></article><article class="metric-card"><span>🌿</span><strong data-count="${totais.fertilizerKg}">0</strong><small>kg/mês de biofertilizante</small></article><article class="metric-card"><span>💰</span><strong data-count="${totais.economyBRL}" data-prefix="R$ ">0</strong><small>economia potencial/mês</small></article></div></section><section class="dashboard-row"><article class="dashboard-card"><h2>Potencial vs. máximo possível</h2>${linhas.map(([label, valor, max, unidade]) => { const pct = Math.round((valor / max) * 100); return `<div class="progress-line"><header><span>${label}</span><span>${formato(valor)} ${unidade} (${pct}%)</span></header><div class="bar"><span style="width:${pct}%"></span></div></div>`; }).join("")}</article><article class="dashboard-card"><h2>Recursos gerados</h2><div class="benefit-grid"><div class="benefit-card"><span>🌳</span><strong>${formato(Math.round(totais.co2Avoided / 22))}</strong><small>árvores equivalentes/ano</small></div><div class="benefit-card"><span>💧</span><strong>${formato(Math.round(totais.fertilizerKg * 3.2))}</strong><small>litros de água economizados/mês</small></div><div class="benefit-card"><span>⛽</span><strong>${formato(Math.round(totais.energyKwh * .28))}</strong><small>litros de combustível evitados/mês</small></div><div class="benefit-card"><span>🌍</span><strong>${formato(totais.co2Avoided)}</strong><small>kg de CO₂ evitados/ano</small></div></div></article></section>`;
    animarContadores();
  }

  function animarContadores() {
    document.querySelectorAll("[data-count]").forEach((elemento) => {
      const alvo = Number(elemento.dataset.count || 0);
      const prefixo = elemento.dataset.prefix || "";
      const inicio = performance.now();
      function passo(agora) {
        const progresso = Math.min((agora - inicio) / 1000, 1);
        const valor = Math.round(alvo * (1 - Math.pow(1 - progresso, 3)));
        elemento.textContent = `${prefixo}${formato(valor)}`;
        if (progresso < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    });
  }

  function iniciarCertificado() {
    const certificado = porId("certificate");
    if (!certificado) return;
    const selecionados = recuperarDados(CHAVES.residuos, []);
    if (!selecionados.length) { window.location.href = "residuos.html"; return; }
    const dados = recuperarDados(CHAVES.resultados) || calcularResultados(selecionados);
    const { totais, pontuacao, classificacao } = dados;
    const processos = recuperarDados(CHAVES.processos, selecionados.map((id) => ({ id, etapas: fluxos[id] || [] })));
    const recursos = [...new Set(processos.flatMap((processo) => processo.etapas.slice(-2).map((etapa) => etapa.label)))];
    const hoje = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
    certificado.style.setProperty("--score", pontuacao);
    certificado.style.setProperty("--score-color", classificacao.color);
    certificado.innerHTML = `<div class="cert-head"><div><div class="brand compact"><span class="brand-icon">AR</span><span>Agro<span>Resgate</span></span></div><p>CERTIFICADO OFICIAL</p><h2>Produtor Sustentável</h2><span>Emitido em ${hoje}</span></div><div class="seal"><div><strong>${pontuacao}/100</strong><span>${classificacao.badge}</span></div></div></div><div class="cert-body"><div class="card-grid cert-metrics"><article class="benefit-card"><span>♻</span><strong>${totais.residueReduced} t/ano</strong><small>Resíduos selecionados e reaproveitados</small></article><article class="benefit-card"><span>⚡</span><strong>${formato(totais.energyKwh)} kWh/mês</strong><small>Energia potencial gerada</small></article><article class="benefit-card"><span>🌿</span><strong>${totais.fertilizerKg} kg/mês</strong><small>Biofertilizante produzido</small></article><article class="benefit-card"><span>💰</span><strong>R$ ${formato(totais.economyBRL)}/mês</strong><small>Economia potencial</small></article></div><div class="cert-box"><h3>Resíduos selecionados</h3><div class="cert-chip-list">${selecionados.map((id) => `<span class="cert-chip">✓ ${nomeResiduo(id)}</span>`).join("")}</div></div><div class="cert-box"><h3>Recursos gerados</h3><p>${recursos.join(" · ")}</p></div><div class="cert-box"><h3>Benefícios ambientais</h3><p>Redução de descarte inadequado, menor emissão de gases de efeito estufa, melhoria da fertilidade do solo, reaproveitamento de nutrientes e fortalecimento da economia circular rural.</p></div><div class="cert-box"><h3>Classificação: ${classificacao.label}</h3><p>${mensagemClassificacao(pontuacao)}</p></div></div><footer class="cert-footer"><span><strong>Tema:</strong> Agro Forte, futuro sustentável: equilíbrio entre produção e meio ambiente.</span><span>Agro Resgate · ${hoje}</span></footer>`;

    const imprimir = porId("printCertificate");
    const refazer = porId("restartSimulation");
    if (imprimir) imprimir.addEventListener("click", () => window.print());
    if (refazer) refazer.addEventListener("click", () => { removerDados(); window.location.href = "residuos.html"; });
  }

  function mensagemClassificacao(pontuacao) {
    if (pontuacao >= 80) return "Sua propriedade demonstra excelência em práticas de economia circular e sustentabilidade no agronegócio.";
    if (pontuacao >= 60) return "Sua propriedade apresenta boas práticas sustentáveis e pode ampliar resultados com mais processos de reaproveitamento.";
    if (pontuacao >= 40) return "Sua propriedade está no caminho certo. Novos resíduos e tecnologias podem elevar bastante o impacto.";
    return "Há grande potencial de melhoria. Começar por compostagem e biodigestão já cria benefícios ambientais e econômicos.";
  }

  document.addEventListener("DOMContentLoaded", () => {
    configurarMenu();
    const pagina = document.body.dataset.page;
    if (pagina === "residuos") iniciarSelecao();
    if (pagina === "transformacao") iniciarTransformacao();
    if (pagina === "impacto") iniciarImpacto();
    if (pagina === "certificado") iniciarCertificado();
  });
})();
