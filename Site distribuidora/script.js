const CHAVE_SESSAO = "distribuidora_sessao_v1";
const CHAVE_TEMA = "distribuidora_tema_v1";
const CHAVE_CONFIG = "distribuidora_config_v1";

const produtos = [
  // Bebidas Não Alcoólicas
  { cat: "Bebidas Não Alcoólicas", nome: "Coca-Cola", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Fanta", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Fanta Uva", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Guaraná", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Kitubaína", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Guaraná Jesus", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Tônica", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Água com Gás", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "H2O", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Energético", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Suco de Caixinha", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
  { cat: "Bebidas Não Alcoólicas", nome: "Cerveja Zero Álcool", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },

  // Bebidas Alcoólicas
  { cat: "Bebidas Alcoólicas", nome: "Cerveja Pilsen 473ml", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Cerveja Garrafa 600ml", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Cerveja Long Neck Premium", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Whisky Red Label 1L", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Vodka Nacional", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Gin 750ml", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Cachaça 960ml", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Vinho e Coquetel Ice", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Tequila 750ml", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
  { cat: "Bebidas Alcoólicas", nome: "Rum 1L", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },

  // Outros Itens
  { cat: "Outros Itens", nome: "Gelo em Saco (5kg)", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
  { cat: "Outros Itens", nome: "Carvão Vegetal 5kg", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
  { cat: "Outros Itens", nome: "Copo Descartável (Cx)", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
  { cat: "Outros Itens", nome: "Petisco", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
  { cat: "Outros Itens", nome: "Cigarro e Essências", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
  { cat: "Outros Itens", nome: "Guardanapos", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
  { cat: "Outros Itens", nome: "Caixinha de Palito", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
  { cat: "Outros Itens", nome: "Caixinha de Fósforo", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" }
];

let meuGrafico = null;
let categoriaAtiva = "Bebidas Não Alcoólicas";

document.addEventListener("DOMContentLoaded", () => {
  const temaSalvo = localStorage.getItem(CHAVE_TEMA) || "light";
  aplicarTema(temaSalvo, false);

  carregarUsuarioSessao();
  carregarConfiguracoes();

  const campoData = document.getElementById("dataEntrada");
  if (campoData) {
    campoData.valueAsDate = new Date();
  }

  document.querySelectorAll("[data-aba-categoria]").forEach((aba) => {
    aba.addEventListener("click", () => selecionarCategoria(aba.dataset.abaCategoria, aba));
  });

  renderizarTabela();
  selecionarCategoria(categoriaAtiva, document.getElementById("aba-nao-alcoolicas"));
  processarEstoque();
});

function carregarUsuarioSessao() {
  const raw = localStorage.getItem(CHAVE_SESSAO);
  const sessao = raw ? JSON.parse(raw) : {
    nome: "Gestor Padrão",
    cargo: "Administrador",
    email: "admin@distribuidora.com",
    loginEm: new Date().toISOString()
  };

  const subtitulo = document.getElementById("subtituloUsuario");
  if (subtitulo) {
    subtitulo.textContent = `Usuário: ${sessao.nome} (${sessao.cargo})`;
  }

  const nomeEl = document.getElementById("perfilNome");
  const cargoEl = document.getElementById("perfilCargo");
  const emailEl = document.getElementById("perfilEmail");
  const loginEl = document.getElementById("perfilUltimoLogin");

  if (nomeEl) nomeEl.textContent = sessao.nome;
  if (cargoEl) cargoEl.textContent = sessao.cargo;
  if (emailEl) emailEl.textContent = sessao.email;
  if (loginEl && sessao.loginEm) {
    const dataFormatada = new Date(sessao.loginEm).toLocaleString("pt-BR");
    loginEl.innerHTML = `<strong>Último acesso:</strong> ${dataFormatada}`;
  }
}

function deslogar() {
  localStorage.removeItem(CHAVE_SESSAO);
  window.location.href = "login.html";
}

function aplicarTema(tema, atualizarGraficoFlag = true) {
  const isDark = tema === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  localStorage.setItem(CHAVE_TEMA, isDark ? "dark" : "light");

  const statusTexto = document.getElementById("statusTemaTexto");
  if (statusTexto) {
    statusTexto.textContent = isDark ? "Modo Escuro ativado" : "Modo Claro ativado";
  }

  const btnClaro = document.getElementById("btnModoClaro");
  const btnEscuro = document.getElementById("btnModoEscuro");
  if (btnClaro && btnEscuro) {
    btnClaro.classList.toggle("ring-2", !isDark);
    btnClaro.classList.toggle("ring-amber-500", !isDark);
    btnEscuro.classList.toggle("ring-2", isDark);
    btnEscuro.classList.toggle("ring-indigo-400", isDark);
  }

  if (atualizarGraficoFlag) {
    processarEstoque();
  }
}

function carregarConfiguracoes() {
  const padrao = {
    nomeDistribuidora: "Distribuidora de Bebidas — Painel de Controle",
    limiteSobra: 20
  };
  const cfg = { ...padrao, ...JSON.parse(localStorage.getItem(CHAVE_CONFIG) || "{}") };

  const inputNome = document.getElementById("cfgNomeDistribuidora");
  const inputLimite = document.getElementById("cfgLimiteSobra");
  if (inputNome) inputNome.value = cfg.nomeDistribuidora;
  if (inputLimite) inputLimite.value = cfg.limiteSobra;

  aplicarConfiguracoesNaTela(cfg);
}

function salvarConfiguracoes(event) {
  event.preventDefault();
  const nomeDistribuidora = document.getElementById("cfgNomeDistribuidora").value.trim() || "Distribuidora de Bebidas — Painel de Controle";
  const limiteSobra = Math.min(80, Math.max(1, parseInt(document.getElementById("cfgLimiteSobra").value, 10) || 20));

  const cfg = { nomeDistribuidora, limiteSobra };
  localStorage.setItem(CHAVE_CONFIG, JSON.stringify(cfg));
  aplicarConfiguracoesNaTela(cfg);

  const msg = document.getElementById("msgConfigSalva");
  if (msg) {
    msg.textContent = "Configurações salvas com sucesso!";
    setTimeout(() => { msg.textContent = ""; }, 3000);
  }
}

function aplicarConfiguracoesNaTela(cfg) {
  const titulo = document.getElementById("tituloDistribuidora");
  if (titulo) titulo.textContent = cfg.nomeDistribuidora;

  const dica = document.getElementById("textoDicaGestao");
  if (dica) {
    dica.textContent = `O volume ideal de sobra em galpão não deve ultrapassar ${cfg.limiteSobra}% do volume total de compras da distribuidora.`;
  }
}

function alternarSecao(secao) {
  const isEstoque = secao === "estoque";
  document.getElementById("secaoEstoque").classList.toggle("hidden", !isEstoque);
  document.getElementById("secaoPerfil").classList.toggle("hidden", isEstoque);

  const navEstoque = document.getElementById("navEstoque");
  const navPerfil = document.getElementById("navPerfil");

  navEstoque.setAttribute("aria-selected", isEstoque);
  navPerfil.setAttribute("aria-selected", !isEstoque);

  navEstoque.className = isEstoque
    ? "px-3 py-1.5 rounded-md text-sm font-semibold bg-amber-500 text-slate-900 transition"
    : "px-3 py-1.5 rounded-md text-sm font-semibold text-slate-300 hover:text-white transition";

  navPerfil.className = !isEstoque
    ? "px-3 py-1.5 rounded-md text-sm font-semibold bg-amber-500 text-slate-900 transition"
    : "px-3 py-1.5 rounded-md text-sm font-semibold text-slate-300 hover:text-white transition";
}

function renderizarTabela() {
  const tbody = document.getElementById("tabelaProdutos");
  tbody.innerHTML = "";

  produtos.forEach((prod, index) => {
    const row = document.createElement("tr");
    row.className = "hover:bg-slate-50 dark:hover:bg-slate-800/60 transition";
    row.dataset.categoria = prod.cat;
    row.hidden = prod.cat !== categoriaAtiva;

    row.innerHTML = `
      <td class="p-3">
        <div class="font-medium text-slate-800 dark:text-slate-100">${prod.nome}</div>
        <span class="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${prod.tagColor}">${prod.cat}</span>
      </td>
      <td class="p-3">
        <input type="number" id="compra_${index}" value="${prod.comprada}" min="0" onchange="calcularLinha(${index})" class="w-24 border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500" />
      </td>
      <td class="p-3">
        <input type="number" id="sobra_${index}" value="${prod.sobra}" min="0" onchange="calcularLinha(${index})" class="w-24 border border-slate-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500" />
      </td>
      <td class="p-3 text-right font-bold text-emerald-600 dark:text-emerald-400" id="previsao_${index}">
        ${prod.comprada - prod.sobra} cx
      </td>
    `;
    tbody.appendChild(row);
  });
}

function selecionarCategoria(categoria, abaSelecionada) {
  categoriaAtiva = categoria;

  document.querySelectorAll("[data-aba-categoria]").forEach((aba) => {
    const selecionada = aba === abaSelecionada;
    aba.setAttribute("aria-selected", selecionada);
    aba.className = selecionada
      ? "rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-600"
      : "rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 transition hover:bg-slate-200 dark:hover:bg-slate-700";
  });

  document.getElementById("painelCategoria").setAttribute("aria-labelledby", abaSelecionada.id);
  document.querySelectorAll("#tabelaProdutos tr").forEach((linha) => {
    linha.hidden = linha.dataset.categoria !== categoria;
  });
}

function calcularLinha(index) {
  const compra = parseInt(document.getElementById(`compra_${index}`).value, 10) || 0;
  const sobra = parseInt(document.getElementById(`sobra_${index}`).value, 10) || 0;
  const previsao = compra - sobra;

  document.getElementById(`previsao_${index}`).innerText = `${previsao} cx`;
  processarEstoque();
}

function processarEstoque() {
  let totalComprado = 0;
  let totalSobra = 0;
  let totalPrevisao = 0;

  const catTotais = {
    "Bebidas Não Alcoólicas": 0,
    "Bebidas Alcoólicas": 0,
    "Outros Itens": 0
  };

  produtos.forEach((prod, index) => {
    const compra = parseInt(document.getElementById(`compra_${index}`).value, 10) || 0;
    const sobra = parseInt(document.getElementById(`sobra_${index}`).value, 10) || 0;
    const previsao = compra - sobra;

    totalComprado += compra;
    totalSobra += sobra;
    totalPrevisao += previsao;

    if (Object.prototype.hasOwnProperty.call(catTotais, prod.cat)) {
      catTotais[prod.cat] += compra;
    }
  });

  document.getElementById("kpiComprado").innerText = `${totalComprado.toLocaleString("pt-BR")} cx`;
  document.getElementById("kpiSobra").innerText = `${totalSobra.toLocaleString("pt-BR")} cx`;
  document.getElementById("kpiPrevisao").innerText = `${totalPrevisao.toLocaleString("pt-BR")} cx`;

  atualizarGrafico(Object.keys(catTotais), Object.values(catTotais));
}

function atualizarGrafico(labels, data) {
  const canvas = document.getElementById("graficoEstoque");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const isDark = document.documentElement.classList.contains("dark");

  if (meuGrafico) {
    meuGrafico.destroy();
  }

  meuGrafico = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: ["#f59e0b", "#ef4444", "#3b82f6"],
        borderWidth: 2,
        borderColor: isDark ? "#0f172a" : "#ffffff"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: isDark ? "#e2e8f0" : "#334155"
          }
        }
      }
    }
  });
}