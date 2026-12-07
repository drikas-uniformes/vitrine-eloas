/* ==========================================================================
   BLINDAGEM DE ESTABILIDADE — VITRINE ELOA'S SOLUTIONS
   Protege vídeos dinâmicos, links do WhatsApp, armazenamento local e erros
   ========================================================================== */

(function () {
    "use strict";

    const WHATSAPP_OFICIAL = "5547997788107";

    // 1. Intercepta erros inesperados para nunca travar os botões ou filtros
    window.addEventListener("error", function (evento) {
        console.warn("[Blindagem] Erro interceptado com segurança:", evento.message);
    });

    window.addEventListener("unhandledrejection", function (evento) {
        console.warn("[Blindagem] Falha de rede interceptada:", evento.reason);
        evento.preventDefault();
    });

    // 2. Proteção para localStorage (evita falha em navegador anônimo do celular)
    window.salvarSeguro = function (chave, valor) {
        try {
            localStorage.setItem(chave, valor);
            return true;
        } catch (e) {
            return false;
        }
    };

    window.lerSeguro = function (chave, padrao = null) {
        try {
            const dado = localStorage.getItem(chave);
            return dado !== null ? dado : padrao;
        } catch (e) {
            return padrao;
        }
    };

    // 3. Blindagem dos vídeos (pausa os outros ao dar play e trata falhas)
    function blindarVideos() {
        const videos = document.querySelectorAll("video");

        videos.forEach(function (video) {
            if (video.dataset.monitorado === "1") return;
            video.dataset.monitorado = "1";

            video.setAttribute("playsinline", "true");
            video.setAttribute("preload", "metadata");

            video.addEventListener("play", function () {
                document.querySelectorAll("video").forEach(function (outro) {
                    if (outro !== video && !outro.paused) {
                        outro.pause();
                    }
                });
            });

            video.addEventListener("error", function () {
                if (video.dataset.erroTratado === "1") return;
                video.dataset.erroTratado = "1";

                const aviso = document.createElement("div");
                aviso.style.cssText =
                    "background:#0f172a;color:#93c5fd;border:1px solid #1e3a8a;" +
                    "padding:18px;border-radius:8px;text-align:center;font-size:14px;margin:8px 0;";
                aviso.innerHTML =
                    "🎬 <strong>Demonstração temporariamente indisponível.</strong><br>" +
                    "Clique no botão do WhatsApp abaixo para receber o vídeo direto.";

                if (video.parentNode) {
                    video.style.display = "none";
                    video.parentNode.insertBefore(aviso, video);
                }
            }, true);
        });
    }

    // 4. Blindagem dos links do WhatsApp (garante número oficial e evita erro)
    function blindarLinksWhatsApp() {
        const links = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]');

        links.forEach(function (link) {
            try {
                const url = new URL(link.href);
                const texto = url.searchParams.get("text") || "Olá! Tenho interesse nos sistemas da Eloa's Solutions.";
                link.href = "https://wa.me" + WHATSAPP_OFICIAL + "?text=" + encodeURIComponent(texto);
                link.setAttribute("target", "_blank");
                link.setAttribute("rel", "noopener noreferrer");
            } catch (e) {
                link.href = "https://wa.me" + WHATSAPP_OFICIAL;
            }
        });
    }

    function aplicarProtecoes() {
        blindarVideos();
        blindarLinksWhatsApp();
    }

    // 5. Observa mudanças na tela (quando o script.js desenha os 7 cards ou muda o filtro)
    function iniciarObservador() {
        aplicarProtecoes();

        const alvo = document.getElementById("vitrine") || document.body;
        if (alvo && typeof MutationObserver !== "undefined") {
            const observador = new MutationObserver(function () {
                aplicarProtecoes();
            });
            observador.observe(alvo, { childList: true, subtree: true });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarObservador);
    } else {
        iniciarObservador();
    }
})();
/* ==========================================================================
   BLINDAGEM DE ESTABILIDADE — VITRINE ELOA'S SOLUTIONS
   Protege vídeos dinâmicos, links do WhatsApp, armazenamento local e erros
   ========================================================================== */

(function () {
    "use strict";

    const WHATSAPP_OFICIAL = "5547997788107";

    // 1. Intercepta erros inesperados para nunca travar os botões ou filtros
    window.addEventListener("error", function (evento) {
        console.warn("[Blindagem] Erro interceptado com segurança:", evento.message);
    });

    window.addEventListener("unhandledrejection", function (evento) {
        console.warn("[Blindagem] Falha de rede interceptada:", evento.reason);
        evento.preventDefault();
    });

    // 2. Proteção para localStorage (evita falha em navegador anônimo do celular)
    window.salvarSeguro = function (chave, valor) {
        try {
            localStorage.setItem(chave, valor);
            return true;
        } catch (e) {
            return false;
        }
    };

    window.lerSeguro = function (chave, padrao = null) {
        try {
            const dado = localStorage.getItem(chave);
            return dado !== null ? dado : padrao;
        } catch (e) {
            return padrao;
        }
    };

    // 3. Blindagem dos vídeos (pausa os outros ao dar play e trata falhas)
    function blindarVideos() {
        const videos = document.querySelectorAll("video");

        videos.forEach(function (video) {
            if (video.dataset.monitorado === "1") return;
            video.dataset.monitorado = "1";

            video.setAttribute("playsinline", "true");
            video.setAttribute("preload", "metadata");

            video.addEventListener("play", function () {
                document.querySelectorAll("video").forEach(function (outro) {
                    if (outro !== video && !outro.paused) {
                        outro.pause();
                    }
                });
            });

            video.addEventListener("error", function () {
                if (video.dataset.erroTratado === "1") return;
                video.dataset.erroTratado = "1";

                const aviso = document.createElement("div");
                aviso.style.cssText =
                    "background:#0f172a;color:#93c5fd;border:1px solid #1e3a8a;" +
                    "padding:18px;border-radius:8px;text-align:center;font-size:14px;margin:8px 0;";
                aviso.innerHTML =
                    "🎬 <strong>Demonstração temporariamente indisponível.</strong><br>" +
                    "Clique no botão do WhatsApp abaixo para receber o vídeo direto.";

                if (video.parentNode) {
                    video.style.display = "none";
                    video.parentNode.insertBefore(aviso, video);
                }
            }, true);
        });
    }

    // 4. Blindagem dos links do WhatsApp (garante número oficial e evita erro)
    function blindarLinksWhatsApp() {
        const links = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]');

        links.forEach(function (link) {
            try {
                const url = new URL(link.href);
                const texto = url.searchParams.get("text") || "Olá! Tenho interesse nos sistemas da Eloa's Solutions.";
                link.href = "https://wa.me" + WHATSAPP_OFICIAL + "?text=" + encodeURIComponent(texto);
                link.setAttribute("target", "_blank");
                link.setAttribute("rel", "noopener noreferrer");
            } catch (e) {
                link.href = "https://wa.me" + WHATSAPP_OFICIAL;
            }
        });
    }

    function aplicarProtecoes() {
        blindarVideos();
        blindarLinksWhatsApp();
    }

    // 5. Observa mudanças na tela (quando o script.js desenha os 7 cards ou muda o filtro)
    function iniciarObservador() {
        aplicarProtecoes();

        const alvo = document.getElementById("vitrine") || document.body;
        if (alvo && typeof MutationObserver !== "undefined") {
            const observador = new MutationObserver(function () {
                aplicarProtecoes();
            });
            observador.observe(alvo, { childList: true, subtree: true });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarObservador);
    } else {
        iniciarObservador();
    }
})();
