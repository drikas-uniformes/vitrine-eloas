document.addEventListener("DOMContentLoaded", function () {
    function corrigirLinksWhatsApp() {
        document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"], .btn-whatsapp, .whatsapp-float').forEach(function (link) {
            let mensagem = "Olá! Tenho interesse nos sistemas da Eloa's Solutions.";
            try {
                const urlObj = new URL(link.href);
                const textoAtual = urlObj.searchParams.get("text");
                if (textoAtual) {
                    mensagem = textoAtual;
                }
            } catch (e) {}
            link.href = "https://wa.me/5547999077145?text=" + encodeURIComponent(mensagem);
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        });
    }
    corrigirLinksWhatsApp();
    setTimeout(corrigirLinksWhatsApp, 1000);
});
