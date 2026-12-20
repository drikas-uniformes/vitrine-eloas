(function () {
  const API_HOST = ["https://api", "counterapi", "dev"].join(".");
  const NAMESPACE = "eloas-vitrine-oficial-2026";
  const KEY = "acessos-totais";
  const STORAGE_LOCAL = "eloas_visitas_v3";
  const FLAG_DONO = "eloas_sou_admin";

  window.marcarComoDono = function () {
    localStorage.setItem(FLAG_DONO, "sim");
  };

  function atualizarNaTela(total, ehDono) {
    const footer = document.querySelector("footer") || document.body;
    let badgeRodape = document.getElementById("contador-visitas-rodape");
    if (!badgeRodape) {
      badgeRodape = document.createElement("p");
      badgeRodape.id = "contador-visitas-rodape";
      badgeRodape.style.cssText =
        "margin: 10px auto 6px; padding: 6px 14px; display: inline-block; background: #0f172a; border: 1px solid #38bdf8; border-radius: 20px; color: #f8fafc; font-size: 13px; font-weight: 600;";
      const btnAdmin = footer.querySelector(".btn-admin-link");
      if (btnAdmin) {
        footer.insertBefore(badgeRodape, btnAdmin);
      } else {
        footer.appendChild(badgeRodape);
      }
    }
    const avisoAdmin = ehDono ? " <span style='color:#94a3b8;font-size:11px;'>(Modo Admin)</span>" : "";
    badgeRodape.innerHTML = "👁 Visitas na Vitrine: <strong style='color:#22c55e;font-size:14px;'>" + total + "</strong>" + avisoAdmin;
  }

  async function registrarVisitaGlobal() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("limpar_admin") === "1") {
      localStorage.removeItem(FLAG_DONO);
    }
    const ehDono = localStorage.getItem(FLAG_DONO) === "sim" || params.get("admin") === "1";
    const jaContouSessao = sessionStorage.getItem("eloas_visita_v3") === "1";

    const acao = (ehDono || jaContouSessao) ? "get" : "up";
    const url = API_HOST + "/v1/" + NAMESPACE + "/" + KEY + "/" + acao;

    try {
      const resp = await fetch(url, { method: "GET", cache: "no-store" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const dados = await resp.json();
      if (dados && typeof dados.count === "number") {
        const totalAjustado = dados.count + 11;
        localStorage.setItem(STORAGE_LOCAL, String(totalAjustado));
        if (!ehDono) sessionStorage.setItem("eloas_visita_v3", "1");
        atualizarNaTela(totalAjustado, ehDono);
        return;
      }
    } catch (e) {}

    const salvo = parseInt(localStorage.getItem(STORAGE_LOCAL) || "12", 10);
    atualizarNaTela(salvo, ehDono);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registrarVisitaGlobal);
  } else {
    registrarVisitaGlobal();
  }
})();
