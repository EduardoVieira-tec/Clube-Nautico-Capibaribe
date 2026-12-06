// Scroll reveal: os elementos aparecem suavemente conforme a rolagem.
(function () {
    var reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzirMovimento || !("IntersectionObserver" in window)) return;

    // O que deve aparecer ao rolar (o cabeçalho e o rodapé ficam fixos).
    var seletor = [
        "main h2",
        "main section > p",
        "main section > img",
        "main section > li",
        "main .linha-tempo li",
        "main .dados .dado",
        "main .historico-grid > *",
        "main #conquistas li",
        "main #conquistas ul > p",
        "main article",
        "main .apresentacao-texto",
        "main .foto-destaque",
        "main .descricao-secao",
        "main .sobre-grid > *",
        "main .historia-grid > *",
        "main .galeria-grid img"
    ].join(",");

    var alvos = document.querySelectorAll(seletor);
    if (!alvos.length) return;

    document.documentElement.classList.add("reveal-ativo");

    var observador = new IntersectionObserver(function (entradas, obs) {
        var ordem = 0;
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) return;
            // Atraso discreto entre itens que aparecem juntos (cards, galeria).
            entrada.target.style.setProperty("--reveal-delay", Math.min(ordem * 90, 360) + "ms");
            entrada.target.classList.add("visivel");
            obs.unobserve(entrada.target); // anima só uma vez
            ordem++;
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    alvos.forEach(function (el) {
        el.setAttribute("data-reveal", "");
        observador.observe(el);
    });
})();