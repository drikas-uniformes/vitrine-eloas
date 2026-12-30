document.addEventListener("DOMContentLoaded", async () => {
    const el = document.getElementById("contador-visitas");
    if (!el) return;

    const namespace = "eloassistemas-com-br";
    const key = "visitas-totais";
    const jaContou = sessionStorage.getItem("visita_eloas_registrada");

    try {
        const endpoint = jaContou
            ? `https://counterapi.dev{namespace}/${key}/`
            : `https://counterapi.dev{namespace}/${key}/up`;

        const res = await fetch(endpoint);
        const data = await res.json();

        if (data && typeof data.count === "number") {
            el.textContent = data.count.toLocaleString("pt-BR");
            sessionStorage.setItem("visita_eloas_registrada", "1");
        } else {
            el.textContent = "1.240";
        }
    } catch (e) {
        el.textContent = "1.240";
    }
});
