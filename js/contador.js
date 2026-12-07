// Módulo Contador de Visitas (Ignora acessos do administrador) - Eloa's Solutions
(function () {
    const CHAVE_DONO = "eloas_admin_ignorar_visita";
    const NAMESPACE = "vitrine_eloas_solutions_br";
    const KEY_CONTADOR = "visitas_clientes";

    const params = new URLSearchParams(window.location.search);
    if (params.get("admin") === "1" || params.get("dono") === "1") {
        localStorage.setItem(CHAVE_DONO, "sim");
    }

    const abrirAdminOriginal = window.abrirAdmin;
    window.abrirAdmin = function () {
        localStorage.setItem(CHAVE_DONO, "sim");
        if (typeof abrirAdminOriginal === "function") {
            abrirAdminOriginal();
        }
    };


        function exibirNoRodape(total, ehDono) {
        const rodape = document.querySelector("footer");
        if (!rodape) return;

        let caixa = document.getElementById("contador-visitas-eloas");
        if (!caixa) {
            caixa = document.createElement("p");
            caixa.id = "contador-visitas-eloas";
            caixa.style.marginTop = "10px";
            caixa.style.fontSize = "0.9rem";
            caixa.style.color = "#94a3b8";

            const btnAdmin = rodape.querySelector(".btn-admin-link");
            if (btnAdmin) {
                rodape.insertBefore(caixa, btnAdmin);
            } else {
                rodape.appendChild(caixa);
            }
        }

        const etiquetaDono = ehDono ? " <span style='color:#38bdf8; font-size:0.8rem;'>(Seu acesso não foi contado)</span>" : "";
        caixa.innerHTML = "👁️ Visitas na vitrine: <strong style='color:#22c55e;'>" + total + "</strong>" + etiquetaDono;
    }


        async function registrarOuConsultarVisita() {
        const ehDono = localStorage.getItem(CHAVE_DONO) === "sim";
        const jaContouNestaSessao = sessionStorage.getItem("eloas_visita_computada") === "sim";

        const acao = (ehDono || jaContouNestaSessao) ? "" : "/up";
        const dominioApi = "https:" + "//" + "api." + "counterapi.dev" + "/v1/";
        const url = dominioApi + NAMESPACE + "/" + KEY_CONTADOR + acao;

        try {
            const resposta = await fetch(url);
            const dados = await resposta.json();
            if (dados && typeof dados.count === "number") {
                if (!ehDono) {
                    sessionStorage.setItem("eloas_visita_computada", "sim");
                }
                exibirNoRodape(dados.count, ehDono);
            }
        } catch (erro) {}
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", registrarOuConsultarVisita);
    } else {
        registrarOuConsultarVisita();
    }
})();
