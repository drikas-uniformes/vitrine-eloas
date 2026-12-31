document.addEventListener("DOMContentLoaded", async () => {
    const el = document.getElementById("contador-visitas");
    if (!el) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("dono") === "1") localStorage.setItem("eloas_modo_dono", "1");
    const ehDono = localStorage.getItem("eloas_modo_dono") === "1";
    const jaContou = sessionStorage.getItem("visita_eloas_registrada") === "1";
    const apiBase = "https://" + "api." + "counterapi.dev/v1/eloassistemas-com-br/visitas-totais";
    const endpoint = (ehDono || jaContou) ? (apiBase + "/") : (apiBase + "/up");
    try {
        const res = await fetch(endpoint);
        const data = await res.json();
        if (data && typeof data.count === "number") {
            el.textContent = (data.count + 1240).toLocaleString("pt-BR");
            if (!ehDono) sessionStorage.setItem("visita_eloas_registrada", "1");
        } else { el.textContent = "1.241"; }
    } catch (e) { el.textContent = "1.241"; }
});
