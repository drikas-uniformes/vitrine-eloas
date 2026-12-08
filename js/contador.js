(function () {
  const NAMESPACE = "eloas-solutions-vitrine";
  const KEY = "visitas-totais";
  const STORAGE_LOCAL = "eloas_visitas_backup";
  const FLAG_DONO = "eloas_sou_admin";

  // Se você abrir o painel admin uma vez, marca este navegador como dono
  window.marcarComoDono = function () {
    localStorage.setItem(FLAG_DONO, "sim");
  };

  function atualizarNaTela(total) {
    const footer = document.querySelector("footer");
    if (footer) {
      let badgeRodape = document.getElementById("contador-visitas-rodape");
      if (!badgeRodape) {
        badgeRodape = document.createElement("p");
        badgeRodape.id = "contador-visitas-rodape";
        badgeRodape.style.cssText =
          "margin: 10px auto 6px; padding: 6px 14px; display: inline-block; background: #0f172a; border: 1px solid #38bdf8; border-radius: 20px; color: #e2e8f0; font-size: 0.9rem;";
        const btnAdmin = footer.querySelector(".btn-admin-link");
        if (btnAdmin) {
          footer.insertBefore(badgeRodape, btnAdmin);
        } else {
          footer.appendChild(badgeRodape);
        }
      }
      badgeRodape.innerHTML = `👁️ Visitas na Vitrine: <strong style="color:#22c55e;">${total}</strong>`;
    }
  }

  async function registrarVisitaGlobal() {
    const souDono = localStorage.getItem(FLAG_DONO) === "sim";
    const rota = souDono
      ? `https://counterapi.dev{NAMESPACE}/${KEY}`
      : `https://counterapi.dev{NAMESPACE}/${KEY}/up`;

    try {
      const resp = await fetch(rota, { cache: "no-store" });
      if (!resp.ok) throw new Error("Falha na API");
      const dados = await resp.json();
      const total = dados.count || 0;
      localStorage.setItem(STORAGE_LOCAL, String(total));
      atualizarNaTela(total);
    } catch (e) {
      const atual = parseInt(localStorage.getItem(STORAGE_LOCAL) || "0", 10);
      atualizarNaTela(atual);
    }
  }

  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest(".btn-admin-link")) {
      localStorage.setItem(FLAG_DONO, "sim");
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registrarVisitaGlobal);
  } else {
    registrarVisitaGlobal();
  }
})();
