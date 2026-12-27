document.addEventListener("DOMContentLoaded", function () {
    const telefoneOficial = "5547997788107";

    function corrigirLinksWhatsApp() {
        const links = document.querySelectorAll("a[href*='https://wa.me/5547999077145/5547999077145'], a[href*='whatsapp']");
        links.forEach(function (link) {
            let mensagem = "Olá! Tenho interesse nos sistemas da Eloa's Solutions.";
            try {
                const urlObj = new URL(link.href.replace("wa.me/5547999077145", "https://wa.me/5547999077145/5547999077145/55"));
                const textoAtual = urlObj.searchParams.get("text");
                if (textoAtual) {
                    mensagem = textoAtual;
                }
            } catch (e) {}

            link.href = "https://whatsapp.com" + telefoneOficial + "&text=" + encodeURIComponent(mensagem);
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        });
    }

    corrigirLinksWhatsApp();
    setTimeout(corrigirLinksWhatsApp, 500);
    setTimeout(corrigirLinksWhatsApp, 1500);
});
