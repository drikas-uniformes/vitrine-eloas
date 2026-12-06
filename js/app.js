const numeroWhatsApp = "5547997788107";

const sistemas = [
    {
        nome: "Assistência Técnica Games & Ordem de Serviço",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Controle completo de OS para assistência de consoles, controles e PC gamer. Cadastro de clientes, status do reparo, garantia e impressão de recibos.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/assistencia-games.mp4"
    },
        {
        nome: "Sistema de Gestão & PDV - Loja de Roupas",
        categoria: "comercio",
        categoriaNome: "Comércio",
        descricao: "Sistema completo para Loja de Roupas em Dark Blue: PDV com leitor de código de barras, QR Code PIX na tela, cupom fiscal/térmico, etiquetas EAN-13, grade Masculino/Feminino, trocas com vale-crédito, comissão de vendedores e backup USB.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/video_demonstracao_loja.mp4"
    },

    {
        nome: "Gestão Eclesiástica - Eloa's Soluções",
        categoria: "igreja",
        categoriaNome: "Igrejas",
        descricao: "Sistema completo para administração de igrejas: cadastro de membros, controle financeiro (dízimos e ofertas), emissão de carteirinhas e relatórios.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/gestao-eclesiastica.mp4"
    },
    {
        nome: "Sistema Ordem de Serviço (OS)",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Sistema ágil para emissão e controle de Ordens de Serviço, cadastro de clientes, orçamentos e histórico de atendimentos.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/OS.mp4"
    },
    {
        nome: "AgendaPro - Salão & Barbearia",
        categoria: "agendamento",
        categoriaNome: "Agendamentos",
        descricao: "Sistema completo para salões de beleza e barbearias. Agendamento de horários, controle de profissionais, comissões e caixa diário.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/Salao_Barbearia.mp4"
    },
    {
        nome: "Sistema Elétrico & Serviços Técnicos",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Gestão completa para eletricistas e empresas de manutenção elétrica: orçamentos, materiais, clientes e ordens de serviço.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/Sistema_Eletrico.mp4"
    },
    {
        nome: "Pro Pintura - Gestão & Orçamentos",
        categoria: "comercio",
        categoriaNome: "Serviços & Comércio",
        descricao: "Sistema especializado para pintores e empresas de pintura: cálculo de metragem, orçamento de materiais, cronograma e recibos.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/Apresentacao_Pro_Pintura.mp4"
    },
      {
    nome: "Sistema de Cosméticos & Perfumaria",
    categoria: "comercio",
    categoriaNome: "Comércio",
    descricao: "Controle completo de vendas, estoque de produtos, clientes e relatórios financeiros para lojas de cosméticos.",
    preco: "R$ 220,00 (Licença Única)",
    video: "videos/sistema-Cosmeticos.mp4.mp4"
  }

];
function montarLinkWhats(texto) {
    return "https://wa.me" + numeroWhatsApp + "?text=" + encodeURIComponent(texto);
}

document.getElementById("whats-flutuante").href = montarLinkWhats("Olá! Vi a vitrine da Eloa's Solutions e gostaria de falar com você.");

function renderizarVitrine(lista) {
    const vitrine = document.getElementById("vitrine");
    vitrine.innerHTML = "";

    for (let i = 0; i < lista.length; i++) {
        const item = lista[i];
        const linkWhats = montarLinkWhats("Olá! Tenho interesse no sistema " + item.nome + " (" + item.preco + ") da Eloa's Solutions.");

        vitrine.innerHTML +=
            '<div class="sistema-card">' +
                '<div class="video-container">' +
                    '<video controls preload="metadata" playsinline>' +
                        '<source src="' + item.video + '" type="video/mp4">' +
                    '</video>' +
                '</div>' +
                '<div class="sistema-info">' +
                    '<span class="tag-categoria">' + item.categoriaNome + '</span>' +
                    '<h2>' + item.nome + '</h2>' +
                    '<p>' + item.descricao + '</p>' +
                    '<span class="preco">' + item.preco + '</span>' +
                    '<a href="' + linkWhats + '" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">Tratar direto comigo no WhatsApp</a>' +
                '</div>' +
            '</div>';
    }
}
function filtrar(categoria, botaoClicado) {
    document.querySelectorAll(".btn-filtro").forEach(function(btn) {
        btn.classList.remove("ativo");
    });
    botaoClicado.classList.add("ativo");

    if (categoria === "todos") {
        renderizarVitrine(sistemas);
    } else {
        const filtrados = sistemas.filter(function(item) {
            return item.categoria === categoria;
        });
        renderizarVitrine(filtrados);
    }
}

const btnAdmin = document.querySelector(".btn-admin-link");
if (btnAdmin) btnAdmin.style.display = "none";

renderizarVitrine(sistemas);
