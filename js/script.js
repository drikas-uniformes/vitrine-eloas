// Número configurado: +55 47 99778-8107
const numeroWhatsApp = "5547997788107";

// Sua senha pessoal (sem nenhuma dica na tela)
const senhaAdmin = "207798";

let modoAdminAtivo = false;

const sistemasPadrao = [
    {
        nome: "Sistema de Gestão & PDV - Loja de Roupas",
        categoria: "comercio",
        categoriaNome: "Comércio",
        descricao: "Sistema completo para Loja de Roupas em Dark Blue: PDV com leitor de código de barras, QR Code PIX na tela, cupom fiscal/térmico, etiquetas EAN-13, grade Masculino/Feminino, trocas com vale-crédito, comissão de vendedores e backup USB.",
        preco: "R$ 220,00 (Licença Única)",
        video: "videos/video_demonstracao_loja.mp4"
    },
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

let sistemas = (typeof sistemasSalvosNoArquivo !== "undefined" && Array.isArray(sistemasSalvosNoArquivo) && sistemasSalvosNoArquivo.length > 0)
    ? sistemasSalvosNoArquivo
    : sistemasPadrao;

function salvarDadosNoArquivo() {
    return fetch("/salvar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sistemas)
    });
}

function montarLinkWhats(textoMensagem) {
    const msgCodificada = encodeURIComponent(textoMensagem);
    return "https://wa.me" + numeroWhatsApp + "?text=" + msgCodificada;
}

const btnFlutuante = document.getElementById("whats-flutuante");
if (btnFlutuante) {
    btnFlutuante.href = montarLinkWhats("Olá! Vi a vitrine da Eloa's Solutions e gostaria de falar com você.");
}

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
                    '<video controls preload="metadata" playsinline>' +
                        '<source src="' + item.video + '" type="video/mp4">' +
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

function preencherNomePeloArquivo() {
    const input = document.getElementById("input-arquivo-video");
    const campoNome = document.getElementById("novo-nome");
    if (input.files && input.files[0]) {
        const nomeLimpo = input.files[0].name
            .replace(/\.mp4$/i, "")
            .replace(/[_-]+/g, " ");
        campoNome.value = nomeLimpo;
    }
}

function abrirAdmin() {
    const senhaDigitada = prompt("Área Restrita — Digite sua senha:");
    if (senhaDigitada === senhaAdmin) {
        modoAdminAtivo = true;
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

async function adicionarSistema(event) {
    event.preventDefault();

    const inputArquivo = document.getElementById("input-arquivo-video");
    if (!inputArquivo.files || !inputArquivo.files[0]) {
        alert("Selecione um arquivo de vídeo (.mp4) do seu computador!");
        return;
    }

    const arquivo = inputArquivo.files[0];
    const nome = document.getElementById("novo-nome").value;
    const selectCat = document.getElementById("nova-categoria");
    const categoria = selectCat.value;
    const categoriaNome = selectCat.options[selectCat.selectedIndex].text;
    const preco = document.getElementById("novo-preco").value;
    const descricao = document.getElementById("nova-descricao").value;

    const btn = document.getElementById("btn-submit-vitrine");
    btn.disabled = true;
    btn.textContent = "⏳ Enviando vídeo e publicando no site... Aguarde...";

    try {
        const nomeSeguro = arquivo.name.replace(/\s+/g, "_");
        const respUpload = await fetch("/upload_video?nome=" + encodeURIComponent(nomeSeguro), {
            method: "POST",
            body: arquivo
        });

        if (!respUpload.ok) {
            throw new Error("Abra a vitrine pelo arquivo 'atualizar_e_rodar.py' no PyCharm para fazer upload!");
        }

        const novoItem = {
            nome: nome,
            categoria: categoria,
            categoriaNome: categoriaNome,
            descricao: descricao,
            preco: preco,
            video: "videos/" + nomeSeguro
        };

        sistemas.unshift(novoItem);
        await salvarDadosNoArquivo();
        renderizarVitrine(sistemas);
        document.getElementById("form-sistema").reset();
        alert("✅ Vídeo enviado e publicado! Em 20 segundos já estará no ar em vitrine-eloas.vercel.app!");
    } catch (erro) {
        alert("⚠️ " + erro.message);
    } finally {
        btn.disabled = false;
        btn.textContent = "+ Enviar Vídeo, Salvar e Publicar na Vitrine Online";
    }
}

function editarSistema(indice) {
    const novoPreco = prompt("Digite o novo preço para '" + sistemas[indice].nome + "':", sistemas[indice].preco);
    if (novoPreco !== null && novoPreco.trim() !== "") {
        sistemas[indice].preco = novoPreco.trim();
        salvarDadosNoArquivo();
        renderizarVitrine(sistemas);
    }
}

function removerSistema(indice) {
    if (confirm("Deseja realmente excluir '" + sistemas[indice].nome + "' da vitrine?")) {
        sistemas.splice(indice, 1);
        salvarDadosNoArquivo();
        renderizarVitrine(sistemas);
    }
}

renderizarVitrine(sistemas);
