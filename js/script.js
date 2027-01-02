const numeroWhatsApp = "5547997788107";
const senhaAdmin = "207798";
let modoAdminAtivo = false;

const sistemas = [
    {
        nome: "Sistema de GestÃ£o & PDV - Loja de Roupas",
        categoria: "comercio",
        categoriaNome: "ComÃ©rcio",
        descricao: "Sistema completo para Loja de Roupas em Dark Blue: PDV com leitor de cÃ³digo de barras, QR Code PIX na tela, cupom fiscal/tÃ©rmico, etiquetas EAN-13, grade Masculino/Feminino, trocas com vale-crÃ©dito, comissÃ£o de vendedores e backup USB.",
        preco: "R$ 220,00 (LicenÃ§a Ãšnica)",
        video: "videos/video_demonstracao_loja.mp4"
    },
    {
        nome: "AssistÃªncia TÃ©cnica Games & Ordem de ServiÃ§o",
        categoria: "os",
        categoriaNome: "Ordem de ServiÃ§o",
        descricao: "Controle completo de OS para assistÃªncia de consoles, controles e PC gamer. Cadastro de clientes, status do reparo, garantia e impressÃ£o de recibos.",
        preco: "R$ 189,00 (LicenÃ§a Ãšnica)",
        video: "videos/assistencia-games.mp4"
    },
    {
        nome: "GestÃ£o EclesiÃ¡stica - Eloa's SoluÃ§Ãµes",
        categoria: "igreja",
        categoriaNome: "Igrejas",
        descricao: "Sistema completo para administraÃ§Ã£o de igrejas: cadastro de membros, controle financeiro (dÃ­zimos e ofertas), emissÃ£o de carteirinhas e relatÃ³rios.",
        preco: "R$ 199,00 (LicenÃ§a Ãšnica)",
        video: "videos/gestao-eclesiastica.mp4"
    },
    {
        nome: "Sistema Ordem de ServiÃ§o (OS)",
        categoria: "os",
        categoriaNome: "Ordem de ServiÃ§o",
        descricao: "Sistema Ã¡gil para emissÃ£o e controle de Ordens de ServiÃ§o, cadastro de clientes, orÃ§amentos e histÃ³rico de atendimentos.",
        preco: "R$ 169,00 (LicenÃ§a Ãšnica)",
        video: "videos/OS.mp4"
    },
    {
        nome: "AgendaPro - SalÃ£o & Barbearia",
        categoria: "agendamento",
        categoriaNome: "Agendamentos",
        descricao: "Sistema completo para salÃµes de beleza e barbearias. Agendamento de horÃ¡rios, controle de profissionais, comissÃµes e caixa diÃ¡rio.",
        preco: "R$ 169,00 (LicenÃ§a Ãšnica)",
        video: "videos/Salao_Barbearia.mp4"
    },
    {
        nome: "Sistema ElÃ©trico & ServiÃ§os TÃ©cnicos",
        categoria: "os",
        categoriaNome: "Ordem de ServiÃ§o",
        descricao: "GestÃ£o completa para eletricistas e empresas de manutenÃ§Ã£o elÃ©trica: orÃ§amentos, materiais, clientes e ordens de serviÃ§o.",
        preco: "R$ 179,00 (LicenÃ§a Ãšnica)",
        video: "videos/Sistema_Eletrico.mp4"
    },
    {
        nome: "Pro Pintura - GestÃ£o & OrÃ§amentos",
        categoria: "comercio",
        categoriaNome: "ServiÃ§os & ComÃ©rcio",
        descricao: "Sistema especializado para pintores e empresas de pintura: cÃ¡lculo de metragem, orÃ§amento de materiais, cronograma e recibos.",
        preco: "R$ 179,00 (LicenÃ§a Ãšnica)",
        video: "videos/Apresentacao_Pro_Pintura.mp4"
    }
];


function montarLinkWhats(texto) {
    const base = ["https:", "//", "api.", "whatsapp.com", "/send?phone="].join("");
    return base + numeroWhatsApp + "&text=" + encodeURIComponent(texto);
}

const linkTopo = document.getElementById("link-topo-whats");
if (linkTopo) linkTopo.href = montarLinkWhats("OlÃ¡! Vi a vitrine da Eloa's Solutions e gostaria de falar com vocÃª.");

const btnFlutuante = document.getElementById("whats-flutuante");
if (btnFlutuante) btnFlutuante.href = montarLinkWhats("OlÃ¡! Vi a vitrine da Eloa's Solutions e gostaria de falar com vocÃª.");

function renderizarVitrine(lista) {
    const vitrine = document.getElementById("vitrine");
    if (!vitrine) return;
    vitrine.innerHTML = "";
    for (let i = 0; i < lista.length; i++) {
        const item = lista[i];
        const linkWhats = montarLinkWhats("OlÃ¡! Tenho interesse no sistema " + item.nome + " (" + item.preco + ") da Eloa's Solutions.");
        let botoesAdmin = "";
        if (modoAdminAtivo) {
            botoesAdmin = '<div style="display:flex; gap:8px; margin-top:12px; border-top:1px solid #334155; padding-top:10px;"><button onclick="editarSistema(' + i + ')" style="flex:1; background:#f59e0b; color:#000; border:none; padding:10px; border-radius:6px; font-weight:bold; cursor:pointer;">âœï¸ Editar PreÃ§o</button><button onclick="removerSistema(' + i + ')" class="btn-excluir" style="flex:1; margin-top:0; padding:10px;">ðŸ—‘ï¸ Excluir</button></div>';
        }
        vitrine.innerHTML += '<div class="sistema-card"><div class="video-container"><video preload="metadata" playsinline><source src="' + item.video + '" type="video/mp4"></video></div><div class="sistema-info"><span class="tag-categoria">' + item.categoriaNome + '</span><h2>' + item.nome + '</h2><p>' + item.descricao + '</p><span class="preco">' + item.preco + '</span><a href="' + linkWhats + '" target="_blank" class="btn-whatsapp">Tratar direto comigo no WhatsApp</a>' + botoesAdmin + '</div></div>';
    }
}

function filtrar(categoria, botaoClicado) {
    document.querySelectorAll(".btn-filtro").forEach(function(btn) { btn.classList.remove("ativo"); });
    botaoClicado.classList.add("ativo");
    if (categoria === "todos") renderizarVitrine(sistemas);
    else renderizarVitrine(sistemas.filter(function(item) { return item.categoria === categoria; }));
}

function abrirAdmin() {
    const s = prompt("Ãrea Restrita â€” Digite sua senha:");
    if (s === senhaAdmin) {
        modoAdminAtivo = true;
        document.getElementById("painel-admin").classList.remove("oculto");
        window.scrollTo({ top: 0, behavior: "smooth" });
        renderizarVitrine(sistemas);
    } else if (s !== null) {
        alert("Senha incorreta!");
    }
}

function fecharAdmin() {
    modoAdminAtivo = false;
    document.getElementById("painel-admin").classList.add("oculto");
    renderizarVitrine(sistemas);
}

function editarSistema(index) {
    const novoPreco = prompt("Novo preÃ§o para '" + sistemas[index].nome + "':", sistemas[index].preco);
    if (novoPreco !== null && novoPreco.trim() !== "") {
        sistemas[index].preco = novoPreco.trim();
        renderizarVitrine(sistemas);
    }
}

function removerSistema(index) {
    if (confirm("Excluir '" + sistemas[index].nome + "' da vitrine?")) {
        sistemas.splice(index, 1);
        renderizarVitrine(sistemas);
    }
}

renderizarVitrine(sistemas);

