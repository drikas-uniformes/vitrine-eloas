// Módulo exclusivo de atendimento WhatsApp Business - Eloa's Solutions
(function () {
    const MEU_WHATSAPP = "5547997788107";

    function corrigirTodosOsBotoesWhatsApp() {
        const links = document.querySelectorAll('a.btn-whatsapp, a#whats-flutuante, a[href*="whatsapp"], a[href*="https://wa.me/5547999077145/5547999077145"]');

        links.forEach(function (link) {
            const card = link.closest(".sistema-card");
            let mensagem = "Olá! Vi a vitrine da Eloa's Solutions e gostaria de atendimento.";

            if (card) {
                const titulo = card.querySelector("h2") ? card.querySelector("h2").innerText.trim() : "";
                const preco = card.querySelector(".preco") ? card.querySelector(".preco").innerText.trim() : "";
                if (titulo) {
                    mensagem = "Olá! Tenho interesse no sistema " + titulo + " (" + preco + ") da Eloa's Solutions.";
                }
            }

            link.href = "https://whatsapp.com" + MEU_WHATSAPP + "&text=" + encodeURIComponent(mensagem);
            link.target = "_blank";
        });
    }

    window.addEventListener("load", corrigirTodosOsBotoesWhatsApp);
    setInterval(corrigirTodosOsBotoesWhatsApp, 800);
})();
