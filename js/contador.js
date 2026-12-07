(function () {
    const CHAVE_DONO = "eloas_admin_ignorar_visita";
    const CHAVE_CACHE = "eloas_ultimo_total_visitas";
    const NAMESPACE = "vitrine_eloas_solutions_sc";
    const KEY_CONTADOR = "acessos_v1";

    const params = new URLSearchParams(window.location.search);
    if (params.get("admin") === "1" || params.get("dono") === "1") {
        localStorage.setItem(CHAVE_DONO, "sim");
    }

    const abrirAdminOriginal = window.abrirAdmin;
    window.abrirAdmin = function () {
        localStorage.setItem(CHAVE_DONO, "sim");
        if (typeof abrirAdminOriginal === "function") abrirAdminOriginal();
    };

    function exibirNoRodape(total, ehDono) {
        const rodape = document.querySelector("footer");
        if (!rodape) return;

        let caixa = document.getElementById("contador-visitas-eloas");
        if (!caixa) {
            caixa = document.createElement("p");
            caixa.id = "contador-visitas-eloas";
            caixa.style.marginTop = "12px";
            caixa.style.marginBottom = "8px";
            caixa.style.fontSize = "0.95rem";
            caixa.style.color = "#cbd5e1";

            const btnAdmin = rodape.querySelector(".btn-admin-link");
            if (btnAdmin) rodape.insertBefore(caixa, btnAdmin);
            else rodape.appendChild(caixa);
        }

        const etiquetaDono = ehDono
            ? " <span style='color:#38bdf8; font-size:0.82rem;'>(Seu acesso não foi contado)</span>"
            : "";

        caixa.innerHTML = "👁️ Visitas na vitrine: <strong style='color:#22c55e;'>" + total + "</strong>" + etiquetaDono;
    }

    async function iniciarContador() {
        const ehDono = localStorage.getItem(CHAVE_DONO) === "sim";
        const jaContouSessao = sessionStorage.getItem("eloas_sessao_ok") === "sim";

        // Mostra na hora o valor em cache para nunca ficar invisível no rodapé
        const valorInicial = parseInt(localStorage.getItem(CHAVE_CACHE) || "0", 10);
        exibirNoRodape(valorInicial, ehDono);

        const acao = (ehDono || jaContouSessao) ? "" : "/up";
        const url = "https://api.counterapi.dev/v1/" + NAMESPACE + "/" + KEY_CONTADOR + acao;

        try {
            const resp = await fetch(url, { cache: "no-store" });
            const dados = await resp.json();
            if (dados && typeof dados.count === "number") {
                localStorage.setItem(CHAVE_CACHE, String(dados.count));
                if (!ehDono) sessionStorage.setItem("eloas_sessao_ok", "sim");
                exibirNoRodape(dados.count, ehDono);
            }
        } catch (e) {
            if (!ehDono && !jaContouSessao) {
                const novo = valorInicial + 1;
                localStorage.setItem(CHAVE_CACHE, String(novo));
                sessionStorage.setItem("eloas_sessao_ok", "sim");
                exibirNoRodape(novo, ehDono);
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarContador);
    } else {
        iniciarContador();
    }
})();
