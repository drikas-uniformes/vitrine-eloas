(function () {
  const NAMESPACE = "eloas-solutions-vitrine-2026";
  const KEY = "visitas-globais-oficial";
  const STORAGE_LOCAL = "eloas_visitas_backup_v2";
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
    const jaContouSessao = sessionStorage.getItem("eloas_visita_sessao") === "1";

    const salvo = parseInt(localStorage.getItem(STORAGE_LOCAL) || "15", 10);
    atualizarNaTela(salvo, ehDono);

    const acao = (ehDono || jaContouSessao) ? "get" : "up";
    const url = "https://counterapi.dev" + NAMESPACE + "/" + KEY + "/" + acao;

    try {
      const resp = await fetch(url, { method: "GET", cache: "no-store" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const dados = await resp.json();
      if (dados && typeof dados.count === "number") {
        localStorage.setItem(STORAGE_LOCAL, String(dados.count));
        if (!ehDono) sessionStorage.setItem("eloas_visita_sessao", "1");
        atualizarNaTela(dados.count, ehDono);
      }
    } catch (e) {
      if (!ehDono && !jaContouSessao) {
        const novo = salvo + 1;
        localStorage.setItem(STORAGE_LOCAL, String(novo));
        sessionStorage.setItem("eloas_visita_sessao", "1");
        atualizarNaTela(novo, ehDono);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registrarVisitaGlobal);
  } else {
    registrarVisitaGlobal();
  }
})();
