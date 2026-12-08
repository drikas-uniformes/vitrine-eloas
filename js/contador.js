(function () {
  const NAMESPACE = "eloas-solutions-vitrine";
  const KEY = "visitas-totais";
  const STORAGE_LOCAL = "eloas_visitas_backup";

  function atualizarNaTela(total) {
    // 1. Mostra no rodapé logo acima do botão Gerenciar Vitrine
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

    // 2. Mostra também dentro do Painel Admin
    const painel = document.getElementById("painel-admin");
    if (painel) {
      let badgeAdmin = document.getElementById("contador-visitas-real");
      if (!badgeAdmin) {
        badgeAdmin = document.createElement("div");
        badgeAdmin.id = "contador-visitas-real";
        badgeAdmin.style.cssText =
          "margin: 12px 0; padding: 10px 14px; background: #0f172a; border: 1px solid #38bdf8; border-radius: 8px; color: #e2e8f0; font-weight: bold; font-size: 0.98rem;";
        painel.appendChild(badgeAdmin);
      }
      badgeAdmin.innerHTML = `👁️ Total de Visitas Reais na Vitrine: <span style="color:#22c55e; font-size:1.15rem;">${total}</span>`;
    }
  }

  async function registrarVisitaGlobal() {
    try {
      const resp = await fetch(`https://counterapi.dev{NAMESPACE}/${KEY}/up`, {
        cache: "no-store"
      });
      if (!resp.ok) throw new Error("Falha na API");
      const dados = await resp.json();
      const total = dados.count || 1;
      localStorage.setItem(STORAGE_LOCAL, String(total));
      atualizarNaTela(total);
    } catch (e) {
      const atual = parseInt(localStorage.getItem(STORAGE_LOCAL) || "0", 10) + 1;
      localStorage.setItem(STORAGE_LOCAL, String(atual));
      atualizarNaTela(atual);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registrarVisitaGlobal);
  } else {
    registrarVisitaGlobal();
  }
})();
