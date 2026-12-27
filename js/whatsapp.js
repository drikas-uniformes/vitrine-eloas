document.addEventListener("DOMContentLoaded", function () {
    var destino = "https://wa.me/5547999077145";
    function arrumarBotoes() {
        document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], .btn-whatsapp, .whatsapp-float').forEach(function (el) {
            var msg = "Olá! Tenho interesse nos sistemas da Eloa's Solutions.";
            if (el.href && el.href.indexOf("text=") !== -1) {
                try {
                    var parte = el.href.split("text=")[1].split("&")[0];
                    if (parte) msg = decodeURIComponent(parte);
                } catch (e) {}
            }
            el.href = destino + "?text=" + encodeURIComponent(msg);
            el.target = "_blank";
            el.rel = "noopener noreferrer";
        });
    }
    arrumarBotoes();
    setTimeout(arrumarBotoes, 1500);
});
