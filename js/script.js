// Número configurado: +55 47 99778-8107
const numeroWhatsApp = "5547997788107";

// Senha para abrir o painel de edição/cadastro na tela
const senhaAdmin = "1234";

let modoAdminAtivo = false;

const sistemasPadrao = [
    {
        nome: "Assistência Técnica Games & Ordem de Serviço",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Controle completo de OS para assistência de consoles, controles e PC gamer. Cadastro de clientes, status do reparo, garantia e impressão de recibos.",
        preco: "R$ 189,00 (Licença Única)",
        video: "videos/assistencia-games.mp4"
    },
    {
        nome: "Gestão Eclesiástica - Eloa's Soluções",
        categoria: "igreja",
        categoriaNome: "Igrejas",
        descricao: "Sistema completo para administração de igrejas: cadastro de membros, controle financeiro (dízimos e ofertas), emissão de carteirinhas e relatórios.",
        preco: "R$ 199,00 (Licença Única)",
        video: "videos/gestao-eclesiastica.mp4"
    },
    {
        nome: "Sistema Ordem de Serviço (OS)",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Sistema ágil para emissão e controle de Ordens de Serviço, cadastro de clientes, orçamentos e histórico de atendimentos.",
        preco: "R$ 169,00 (Licença Única)",
        video: "videos/OS.mp4"
    },
    {
        nome: "AgendaPro - Salão & Barbearia",
        categoria: "agendamento",
        categoriaNome: "Agendamentos",
        descricao: "Sistema completo para salões de beleza e barbearias. Agendamento de horários, controle de profissionais, comissões e caixa diário.",
        preco: "R$ 169,00 (Licença Única)",
        video: "videos/Salao_Barbearia.mp4"
    },
    {
        nome: "Sistema Elétrico & Serviços Técnicos",
        categoria: "os",
        categoriaNome: "Ordem de Serviço",
        descricao: "Gestão completa para eletricistas e empresas de manutenção elétrica: orçamentos, materiais, clientes e ordens de serviço.",
        preco: "R$ 179,00 (Licença Única)",
        video: "videos/Sistema_Eletrico.mp4"
    },
    {
        nome: "Pro Pintura - Gestão & Orçamentos",
        categoria: "comercio",
        categoriaNome: "Serviços & Comércio",
        descricao: "Sistema especializado para pintores e empresas de pintura: cálculo de metragem, orçamento de materiais, cronograma e recibos.",
        preco: "R$ 179,00 (Licença Única)",
        video: "videos/Apresentacao_Pro_Pintura.mp4"
    }
];

// Usa o arquivo salvo pelo Python se existir; senão usa o padrão
let sistemas = (typeof sistemasSalvosNoArquivo !== "undefined" && Array.isArray(sistemasSalvosNoArquivo))
    ? sistemasSalvosNoArquivo
    : sistemasPadrao;

function salvarDadosNoArquivo() {
    fetch("/salvar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sistemas)
    }).catch(function(erro) {
        console.log("Aviso ao salvar no servidor local:", erro);
    });
}

// Link universal oficial do WhatsApp (funciona no PC e no Celular sem erro de domínio)
function montarLinkWhats(textoMensagem) {
    const msgCodificada = encodeURIComponent(textoMensagem);
    return "https://whatsapp.com" + numeroWhatsApp + "&text=" + msgCodificada;
}

// Configura o botão flutuante do WhatsApp
const btnFlutuante = document.getElementById("whats-flutuante");
btnFlutuante.href = montarLinkWhats("Olá! Vi a vitrine da Eloa's Solutions e gostaria de falar com você.");

const vitrine = document.getElementById("vitrine");

function renderizarVitrine(lista) {
    vitrine.innerHTML = "";

    for (let i = 0; i < lista.length; i++) {
        const item = lista[i];
        const linkWhats = montarLinkWhats("Olá! Tenho interesse no sistema " + item.nome + " (" + item.preco + ") da Eloa's Solutions.");

        let botoesAdmin = "";
        if (modoAdminAtivo) {
            botoesAdmin =
                '<div style="display:flex; gap:8px; margin-top:12px; border-top:1px solid #334155; padding-top:10px;">' +
                    '<button onclick="editarSistema(' + i + ')" style="flex:1; background:#f59e0b; color:#000; border:none; padding:10px; border-radius:6px; font-weight:bold; cursor:pointer;">✏️ Editar Preço</button>' +
                    '<button onclick="removerSistema(' + i + ')" class="btn-excluir" style="flex:1; margin-top:0; padding:10px;">🗑️ Excluir</button>' +
                '</div>';
        }

        vitrine.innerHTML +=
            '<div class="sistema-card">' +
                '<div class="video-container">' +
                    '<span class="video-placeholder">⚠️ Arquivo não encontrado: ' + item.video + '</span>' +
                    '<video controls preload="metadata" playsinline>' +
                        '<source src="' + item.video + '" type="video/mp4" onerror="this.parentElement.style.display=\'none\'">' +
                    '</video>' +
                '</div>' +
                '<div class="sistema-info">' +
                    '<span class="tag-categoria">' + item.categoriaNome + '</span>' +
                    '<h2>' + item.nome + '</h2>' +
                    '<p>' + item.descricao + '</p>' +
                    '<span class="preco">' + item.preco + '</span>' +
                    '<a href="' + linkWhats + '" target="_blank" class="btn-whatsapp">Tratar direto comigo no WhatsApp</a>' +
                    botoesAdmin +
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

function carregarSelectVideos() {
    const select = document.getElementById("select-video-pasta");
    select.innerHTML = '<option value="">-- Selecione um vídeo da pasta --</option>';

    if (typeof videosDaPasta !== "undefined" && Array.isArray(videosDaPasta)) {
        videosDaPasta.forEach(function(arquivo) {
            const option = document.createElement("option");
            option.value = arquivo;
            option.textContent = arquivo;
            select.appendChild(option);
        });
    }
}

function preencherNomePeloVideo() {
    const arquivo = document.getElementById("select-video-pasta").value;
    const campoNome = document.getElementById("novo-nome");
    if (arquivo) {
        const nomeLimpo = arquivo
            .replace(/\.mp4$/i, "")
            .replace(/[_-]+/g, " ");
        campoNome.value = nomeLimpo;
    } else {
        campoNome.value = "";
    }
}

function abrirAdmin() {
    const senhaDigitada = prompt("Digite a senha de administrador (padrão: 1234):");
    if (senhaDigitada === senhaAdmin) {
        modoAdminAtivo = true;
        carregarSelectVideos();
        document.getElementById("painel-admin").classList.remove("oculto");
        window.scrollTo({ top: 0, behavior: "smooth" });
        renderizarVitrine(sistemas);
    } else if (senhaDigitada !== null) {
        alert("Senha incorreta!");
    }
}

function fecharAdmin() {
    modoAdminAtivo = false;
    document.getElementById("painel-admin").classList.add("oculto");
    renderizarVitrine(sistemas);
}

function adicionarSistema(event) {
    event.preventDefault();

    const arquivoSelecionado = document.getElementById("select-video-pasta").value;
    if (!arquivoSelecionado) {
        alert("Selecione um vídeo da lista!");
        return;
    }

    const nome = document.getElementById("novo-nome").value;
    const selectCat = document.getElementById("nova-categoria");
    const categoria = selectCat.value;
    const categoriaNome = selectCat.options[selectCat.selectedIndex].text;
    const preco = document.getElementById("novo-preco").value;
    const descricao = document.getElementById("nova-descricao").value;
    const caminhoVideo = "videos/" + arquivoSelecionado;

    const novoItem = {
        nome: nome,
        categoria: categoria,
        categoriaNome: categoriaNome,
        descricao: descricao,
        preco: preco,
        video: caminhoVideo
    };

    sistemas.unshift(novoItem);
    salvarDadosNoArquivo();

    document.getElementById("form-sistema").reset();
    renderizarVitrine(sistemas);
    alert("Sistema adicionado e salvo!");
}

function editarSistema(index) {
    const item = sistemas[index];
    const novoPreco = prompt("Digite o novo preço para '" + item.nome + "':", item.preco);
    if (novoPreco === null) return;

    const novoNome = prompt("Nome do sistema:", item.nome);
    if (novoNome === null) return;

    const novaDescricao = prompt("Descrição do sistema:", item.descricao);
    if (novaDescricao === null) return;

    sistemas[index].preco = novoPreco;
    sistemas[index].nome = novoNome;
    sistemas[index].descricao = novaDescricao;

    salvarDadosNoArquivo();
    renderizarVitrine(sistemas);
    alert("Preço e informações atualizados!");
}

function removerSistema(index) {
    if (confirm("Tem certeza que deseja excluir '" + sistemas[index].nome + "' da vitrine?")) {
        sistemas.splice(index, 1);
        salvarDadosNoArquivo();
        renderizarVitrine(sistemas);
    }
}

renderizarVitrine(sistemas);
