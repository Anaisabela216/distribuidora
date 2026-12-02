// Base de dados padrão dos produtos
// Acresentar restante dos produtos
const produtos = [
    // Não Alcoólicas
    //    "Bebidas não alcoólicas": ["Coca-Cola", "Fanta", "Guaraná", "Kitubaína", "Guaraná Jesus", "Fanta Uva",
    //                           "Tônica", "Água com gás", "H2O", "Energético", "Suco Caixinha", "cerveja zero alcool"],
    { cat: "Bebidas Não Alcoólicas", nome: "Coca-Colca", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Fanta", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Fanta Uva", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Guarana", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Kitubaina", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Guarana Jesus", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Tônica", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },   
    { cat: "Bebidas Não Alcoólicas", nome: "água com Gás", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "H2O", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Energetico", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Suco de caixinha", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Cerveja zero alcool", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    // Alcoólicas
    //["Cerveja Pilsen Lata 473ml", "Cerveja Pilsen Garrafa 600ml", "Cerveja Long Neck Premium",
    //                       "Whisky Red Label / Passport", "Vodka Nacional / Importada", "Gin 750ml", "Cachaça 960ml",
    //                       "Vinho e Coquetel Ice", "Tequila 750ml", "Rum 1L"],
    { cat: "Bebidas Alcoólicas", nome: "Cerveja Pilsen 473ml", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
    { cat: "Bebidas Alcoólicas", nome: "Cerveja Garrafa 600ml", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Cerveja Long Neck Premium", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Alcoólicas", nome: "Whisky Red Label 1L", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
    { cat: "Bebidas Alcoólicas", nome: "Vodka Nacional", comprada: 0, sobra: 0, tagColor: "bg-red-100 text-red-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Gin 750ml", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Cachaça 960 ml", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Vinho e Coquetel ice", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: "Tequila 750 ml", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    { cat: "Bebidas Não Alcoólicas", nome: " Rum 1L", comprada: 0, sobra: 0, tagColor: "bg-amber-100 text-amber-800" },
    // Outros Itens
    //"Gelo em Saco (5kg/10kg)", "Carvão Vegetal (3kg/5kg)", "Copo Descartável (Caixa)",
      //               "Snacks e Petiscos", "Cigarros e Essências", "Guardanapos", "Palitos", "Caixinha de fósforo"],
    { cat: "Outros Itens", nome: "Gelo em Saco (5kg)", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
    { cat: "Outros Itens", nome: "Carvão Vegetal 5kg", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
    { cat: "Outros Itens", nome: "Copo Descartável (Cx)", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
        { cat: "Outros Itens", nome: "Petisco", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
            { cat: "Outros Itens", nome: "Cigarro e Essências", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
                { cat: "Outros Itens", nome: "Guardanapos", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
                    { cat: "Outros Itens", nome: "Caixinha de palito", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" },
                        { cat: "Outros Itens", nome: "Caixinha de fósforo", comprada: 0, sobra: 0, tagColor: "bg-blue-100 text-blue-800" }
];

let meuGrafico = null;
let categoriaAtiva = "Bebidas Não Alcoólicas";

// Inicialização da Página
document.addEventListener("DOMContentLoaded", () => {
    // Definir data de hoje no campo de entrada
    document.getElementById("dataEntrada").valueAsDate = new Date();

    document.querySelectorAll("[data-aba-categoria]").forEach((aba) => {
        aba.addEventListener("click", () => selecionarCategoria(aba.dataset.abaCategoria, aba));
    });

    renderizarTabela();
    selecionarCategoria(categoriaAtiva, document.getElementById("aba-nao-alcoolicas"));
    processarEstoque();
});

// Renderizar linhas da tabela no HTML
function renderizarTabela() {
    const tbody = document.getElementById("tabelaProdutos");
    tbody.innerHTML = "";

    produtos.forEach((prod, index) => {
        const row = document.createElement("tr");
        row.className = "hover:bg-slate-50 transition";
        row.dataset.categoria = prod.cat;
        row.hidden = prod.cat !== categoriaAtiva;

        row.innerHTML = `
            <td class="p-3">
                <div class="font-medium text-slate-800">${prod.nome}</div>
                <span class="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${prod.tagColor}">${prod.cat}</span>
            </td>
            <td class="p-3">
                <input type="number" id="compra_${index}" value="${prod.comprada}" min="0" onchange="calcularLinha(${index})" class="w-24 border border-slate-300 rounded px-2 py-1 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500">
            </td>
            <td class="p-3">
                <input type="number" id="sobra_${index}" value="${prod.sobra}" min="0" onchange="calcularLinha(${index})" class="w-24 border border-slate-300 rounded px-2 py-1 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500">
            </td>
            <td class="p-3 text-right font-bold text-emerald-600" id="previsao_${index}">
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
        aba.classList.toggle("bg-amber-500", selecionada);
        aba.classList.toggle("text-slate-900", selecionada);
        aba.classList.toggle("hover:bg-amber-600", selecionada);
        aba.classList.toggle("bg-slate-100", !selecionada);
        aba.classList.toggle("text-slate-700", !selecionada);
        aba.classList.toggle("hover:bg-slate-200", !selecionada);
    });

    document.getElementById("painelCategoria").setAttribute("aria-labelledby", abaSelecionada.id);
    document.querySelectorAll("#tabelaProdutos tr").forEach((linha) => {
        linha.hidden = linha.dataset.categoria !== categoria;
    });
}

// Recalcular valor individual de um item
function calcularLinha(index) {
    const compra = parseInt(document.getElementById(`compra_${index}`).value) || 0;
    const sobra = parseInt(document.getElementById(`sobra_${index}`).value) || 0;
    const previsao = compra - sobra;

    document.getElementById(`previsao_${index}`).innerText = `${previsao} cx`;
    processarEstoque();
}

// Processar totais acumulados e atualizar indicadores e gráfico
function processarEstoque() {
    let totalComprado = 0;
    let totalSobra = 0;
    let totalPrevisao = 0;

    let catTotais = {
        "Bebidas Não Alcoólicas": 0,
        "Bebidas Alcoólicas": 0,
        "Outros Itens": 0
    };

    produtos.forEach((prod, index) => {
        const compra = parseInt(document.getElementById(`compra_${index}`).value) || 0;
        const sobra = parseInt(document.getElementById(`sobra_${index}`).value) || 0;
        const previsao = compra - sobra;

        totalComprado += compra;
        totalSobra += sobra;
        totalPrevisao += previsao;

        if (catTotais.hasOwnProperty(prod.cat)) {
            catTotais[prod.cat] += compra;
        }
    });

    // Atualizar os cards KPI
    document.getElementById("kpiComprado").innerText = `${totalComprado.toLocaleString("pt-BR")} cx`;
    document.getElementById("kpiSobra").innerText = `${totalSobra.toLocaleString("pt-BR")} cx`;
    document.getElementById("kpiPrevisao").innerText = `${totalPrevisao.toLocaleString("pt-BR")} cx`;

    // Atualizar Gráfico
    atualizarGrafico(Object.keys(catTotais), Object.values(catTotais));
}

// Função para desenhar/atualizar o gráfico com Chart.js
function atualizarGrafico(labels, data) {
    const ctx = document.getElementById("graficoEstoque").getContext("2d");

    if (meuGrafico) {
        meuGrafico.destroy();
    }

    meuGrafico = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: ["#f59e0b", "#ef4444", "#3b82f6"],
                borderWidth: 2,
                borderColor: "#ffffff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}