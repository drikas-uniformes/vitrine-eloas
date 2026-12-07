const numeroWhatsApp = "5547997788107";
const senhaAdmin = "1234";
let modoAdminAtivo = false;
let sistemas = [];
let videosDaPasta = [];

function montarLinkWhats(textoMensagem) {
    const msgCodificada = encodeURIComponent(textoMensagem);
    const ehCelular = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (ehCelular) {
        return "https://wa.me" + msgCodificada;
    }
    return "https://whatsapp.com" + msgCodificada;
}

document.getElementById("whats-flutuante").href = montarLinkWhats("Olá! Vi a vitrine da Eloa's Solutions e gostaria de falar com você.");

async function carregarTudoDoServidor() {
    const resposta = await fetch("/api/dados?t=" + Date.now());
    const pacote = await resposta.json();
    sistemas = pacote.sistemas;
    videosDaPasta = pacote.videos;
    renderizarVitrine(sistemas);
}

async function salvarNoServidor() {
    await fetch("/api/salvar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sistemas)
    });
    await carregarTudoDoServidor();
}

function renderizarVitrine(lista) {
    const vitrine = document.getElementById("vitrine");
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
    videosDaPasta.forEach(function(arquivo) {
        const option = document.createElement("option");
        option.value = arquivo;
        option.textContent = arquivo;
        select.appendChild(option);
    });
}

function preencherNomePeloVideo() {
    const arquivo = document.getElementById("select-video-pasta").value;
    const campoNome = document.getElementById("novo-nome");
    if (arquivo) {
        campoNome.value = arquivo.replace(/\.mp4$/i, "").replace(/[_-]+/g, " ");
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

async function adicionarSistema(event) {
    event.preventDefault();
    const arquivoSelecionado = document.getElementById("select-video-pasta").value;
    if (!arquivoSelecionado) {
        alert("Selecione um vídeo da lista!");
        return;
    }

    const selectCat = document.getElementById("nova-categoria");
    const novoItem = {
        nome: document.getElementById("novo-nome").value,
        categoria: selectCat.value,
        categoriaNome: selectCat.options[selectCat.selectedIndex].text,
        descricao: document.getElementById("nova-descricao").value,
        preco: document.getElementById("novo-preco").value,
        video: "videos/" + arquivoSelecionado
    };

    sistemas.unshift(novoItem);
    await salvarNoServidor();
    document.getElementById("form-sistema").reset();
    alert("Sistema adicionado e salvo!");
}

async function editarSistema(index) {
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

    await salvarNoServidor();
    alert("Preço atualizado e salvo!");
}

async function removerSistema(index) {
    if (confirm("Tem certeza que deseja excluir '" + sistemas[index].nome + "' da vitrine?")) {
        sistemas.splice(index, 1);
        await salvarNoServidor();
    }
}

carregarTudoDoServidor();
