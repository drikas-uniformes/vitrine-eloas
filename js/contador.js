(function () {
  const NAMESPACE = "eloas-solutions-vitrine";
  const KEY = "visitas-totais";
  const STORAGE_LOCAL = "eloas_visitas_backup";

  function exibirNoPainel(total) {
    const painel = document.getElementById("painel-admin");
    if (!painel) return;

    let badge = document.getElementById("contador-visitas-real");
    if (!badge) {
      badge = document.createElement("div");
      badge.id = "contador-visitas-real";
      badge.style.cssText =
        "margin: 12px 0; padding: 10px 14px; background: #0f172a; border: 1px solid #38bdf8; border-radius: 8px; color: #e2e8f0; font-weight: bold; font-size: 0.98rem;";
      painel.appendChild(badge);
    }
    badge.innerHTML = `👁️ Total de Visitas Reais na Vitrine: <span style="color:#22c55e; font-size:1.15rem;">${total}</span>`;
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
      exibirNoPainel(total);
    } catch (e) {
      const atual = parseInt(localStorage.getItem(STORAGE_LOCAL) || "0", 10) + 1;
      localStorage.setItem(STORAGE_LOCAL, String(atual));
      exibirNoPainel(atual);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registrarVisitaGlobal);
  } else {
    registrarVisitaGlobal();
  }
})();
