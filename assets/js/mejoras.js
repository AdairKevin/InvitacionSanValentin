/* Aparición suave al bajar. Solo agrega movimiento: sin este archivo todo se ve igual. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observador = new IntersectionObserver((entradas) =>
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      observador.unobserve(e.target);
      e.target.animate([{ opacity: 0, translate: "0 24px" }, {}], { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    })
  );
  document.querySelectorAll(".pre-info > *, .contador, .calendario-evento > *, .info > *, .padres-padrinos > *, .separadorInfo, .cronograma-titulo, .cronograma-frase, .evento, .detalles > *").forEach((el) => observador.observe(el));
})();
