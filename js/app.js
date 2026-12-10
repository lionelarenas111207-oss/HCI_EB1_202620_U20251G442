document.addEventListener("DOMContentLoaded", () => {
  // 1. Persistencia de tamaño de texto y alto contraste entre páginas
  let fontScale = parseFloat(localStorage.getItem("eh_font_scale")) || 1;
  let highContrast = localStorage.getItem("eh_high_contrast") === "true";

  const applyAccessibility = () => {
    document.documentElement.style.setProperty("--font-scale", `${fontScale}rem`);
    document.body.classList.toggle("high-contrast", highContrast);
    const btnContrast = document.getElementById("btn-contrast");
    if (btnContrast) {
      btnContrast.setAttribute("aria-pressed", String(highContrast));
    }
  };
  applyAccessibility();

  const btnInc = document.getElementById("btn-font-inc");
  const btnDec = document.getElementById("btn-font-dec");
  const btnContrast = document.getElementById("btn-contrast");

  if (btnInc) {
    btnInc.addEventListener("click", () => {
      fontScale = Math.min(1.3, +(fontScale + 0.1).toFixed(2));
      localStorage.setItem("eh_font_scale", fontScale);
      applyAccessibility();
    });
  }

  if (btnDec) {
    btnDec.addEventListener("click", () => {
      fontScale = Math.max(0.9, +(fontScale - 0.1).toFixed(2));
      localStorage.setItem("eh_font_scale", fontScale);
      applyAccessibility();
    });
  }

  if (btnContrast) {
    btnContrast.addEventListener("click", () => {
      highContrast = !highContrast;
      localStorage.setItem("eh_high_contrast", highContrast);
      applyAccessibility();
    });
  }

  // 2. Pantalla 1: Registro visible y motivo de sugerencia IA
  const estadoViaje = document.getElementById("estado-registro-viaje");
  document.querySelectorAll(".btn-registrar-viaje").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (estadoViaje) {
        estadoViaje.innerHTML = `<strong>Datos registrados correctamente:</strong> Se guardó «${btn.dataset.viaje}» para hoy.`;
      }
    });
  });

  document.querySelectorAll(".btn-motivo-ia, .btn-toggle-habito").forEach((btn) => {
    btn.addEventListener("click", () => {
      const detalle = btn.closest(".card").querySelector(".detalle-oculto");
      if (detalle) {
        const nextHidden = !detalle.hidden;
        detalle.hidden = nextHidden;
        btn.setAttribute("aria-expanded", String(!nextHidden));
      }
    });
  });

  // 3. Pantalla 2: Filtros de hábitos y autonomía para agregar metas
  const filtroPresupuesto = document.getElementById("filtro-presupuesto");
  const filtroTiempo = document.getElementById("filtro-tiempo");
  const filtroImpacto = document.getElementById("filtro-impacto");
  const resumenHabitos = document.getElementById("resumen-habitos");

  const filtrarHabitos = () => {
    const items = document.querySelectorAll(".habito-item");
    if (!items.length) return;
    const pVal = filtroPresupuesto.value;
    const tVal = filtroTiempo.value;
    const iVal = filtroImpacto.value;
    let visibles = 0;

    items.forEach((card) => {
      let ok = true;
      if (pVal === "ahorro" && card.dataset.presupuesto !== "ahorro") ok = false;
      if (tVal === "rapido" && card.dataset.tiempo !== "rapido") ok = false;
      if (iVal === "alto" && card.dataset.impacto !== "alto") ok = false;
      card.hidden = !ok;
      if (ok) visibles++;
    });

    if (resumenHabitos) {
      resumenHabitos.textContent = `Mostrando ${visibles} hábito(s) compatible(s).`;
    }
  };

  [filtroPresupuesto, filtroTiempo, filtroImpacto].forEach((sel) => {
    if (sel) sel.addEventListener("change", filtrarHabitos);
  });

  const metasSeleccionadas = new Set();
  const estadoMetas = document.getElementById("estado-metas");
  document.querySelectorAll(".btn-agregar-meta").forEach((btn) => {
    btn.addEventListener("click", () => {
      metasSeleccionadas.add(btn.dataset.meta);
      btn.textContent = "Agregada ✓";
      if (estadoMetas) {
        estadoMetas.innerHTML = `<strong>Metas activas (${metasSeleccionadas.size}):</strong> ${Array.from(metasSeleccionadas).join(", ")}.`;
      }
    });
  });

  // 4. Pantalla 3: Glosario, guardado de pasos y transparencia de privacidad
  const togglePanel = (btnId, boxId) => {
    const btn = document.getElementById(btnId);
    const box = document.getElementById(boxId);
    if (btn && box) {
      btn.addEventListener("click", () => {
        const nextHidden = !box.hidden;
        box.hidden = nextHidden;
        btn.setAttribute("aria-expanded", String(!nextHidden));
      });
    }
  };

  togglePanel("btn-glosario-eco", "texto-glosario-eco");
  togglePanel("btn-acceso-datos", "texto-acceso-datos");

  const btnGuardarPasos = document.getElementById("btn-guardar-pasos");
  const confirmacionPasos = document.getElementById("confirmacion-pasos");
  if (btnGuardarPasos && confirmacionPasos) {
    btnGuardarPasos.addEventListener("click", () => {
      const marcadas = document.querySelectorAll(".checklist-simple input:checked").length;
      confirmacionPasos.innerHTML = `<strong>Guardado ok:</strong> Registraste ${marcadas} de 3 pasos en tu consulta.`;
    });
  }
});
