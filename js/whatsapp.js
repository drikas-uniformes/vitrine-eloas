document.addEventListener("DOMContentLoaded", function () {
    function arrumarBotoes() {
        var links = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], .btn-whatsapp, .whatsapp-float');
        links.forEach(function (el) {
            var msg = "Olá! Tenho interesse nos sistemas da Eloa's Solutions.";
            if (el.href && el.href.indexOf("text=") !== -1) {
                try {
                    var parte = el.href.split("text=")[1].split("&")[0];
                    if (parte) msg = decodeURIComponent(parte);
                } catch (e) {}
            }
            el.href = "https://api.whatsapp.com/send?phone=5547999077145&text=" + encodeURIComponent(msg);
            el.target = "_blank";
            el.rel = "noopener noreferrer";
        });
    }
    arrumarBotoes();
    setTimeout(arrumarBotoes, 1500);
});
