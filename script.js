(function () {
  "use strict";

  const header = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".header__nav a");
  const sections = document.querySelectorAll("section[id]");
  const revealElements = document.querySelectorAll(".reveal");
  const heroFoto = document.querySelector(".hero__foto");
  const contactItems = document.querySelectorAll(".contacto__lista li");
  const btnTop = document.querySelector(".btn-top");
  const heroTitulo = document.querySelector(".hero h1");
  const heroSubtitulo = document.querySelector(".hero__subtitulo");

  /* --- Entrada al cargar la página --- */
  function animarHero() {
    if (!heroTitulo) return;

    document.body.classList.add("pagina-cargada");

    setTimeout(() => {
      heroTitulo.classList.add("hero-animado");
    }, 150);

    setTimeout(() => {
      heroSubtitulo?.classList.add("hero-animado");
    }, 450);

    setTimeout(() => {
      heroFoto?.classList.add("hero-animado");
    }, 300);
  }

  /* --- Header al hacer scroll --- */
  function actualizarHeader() {
    if (!header) return;
    header.classList.toggle("header--scrolled", window.scrollY > 40);
  }

  /* --- Enlace activo según la sección visible --- */
  function actualizarNavActivo() {
    const scrollPos = window.scrollY + 120;

    let seccionActual = "";

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        seccionActual = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href").slice(1);
      link.classList.toggle("nav-link--activo", href === seccionActual);
    });
  }

  /* --- Aparecer secciones al entrar en pantalla --- */
  function observarReveal() {
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* --- Mouseover: foto de perfil --- */
  function initFotoHover() {
    if (!heroFoto) return;

    heroFoto.addEventListener("mouseenter", () => {
      heroFoto.classList.add("hero__foto--hover");
    });

    heroFoto.addEventListener("mouseleave", () => {
      heroFoto.classList.remove("hero__foto--hover");
    });
  }

  /* --- Mouseover: ítems de contacto --- */
  function initContactoHover() {
    contactItems.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        item.classList.add("contacto__item--hover");
      });

      item.addEventListener("mouseleave", () => {
        item.classList.remove("contacto__item--hover");
      });
    });
  }

  /* --- Copiar correo al hacer clic (feedback visual) --- */
  function initCopiarCorreo() {
    const enlaceCorreo = document.querySelector(".contacto__lista a[href^='mailto:']");
    if (!enlaceCorreo) return;

    enlaceCorreo.addEventListener("click", (e) => {
      const correo = enlaceCorreo.textContent.trim();

      if (navigator.clipboard && window.isSecureContext) {
        e.preventDefault();
        navigator.clipboard.writeText(correo).then(() => {
          mostrarToast("Correo copiado al portapapeles");
        });
      }
    });
  }

  function mostrarToast(mensaje) {
    const existente = document.querySelector(".toast");
    if (existente) existente.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = mensaje;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("toast--visible"));

    setTimeout(() => {
      toast.classList.remove("toast--visible");
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  /* --- Botón volver arriba --- */
  function initBtnTop() {
    if (!btnTop) return;

    btnTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function toggleBtn() {
      btnTop.classList.toggle("btn-top--visible", window.scrollY > 400);
    }

    window.addEventListener("scroll", toggleBtn, { passive: true });
    toggleBtn();
  }

  /* --- Barra de progreso de scroll --- */
  function initBarraProgreso() {
    const barra = document.querySelector(".scroll-progress");
    if (!barra) return;

    function actualizarBarra() {
      const altura = document.documentElement.scrollHeight - window.innerHeight;
      const progreso = altura > 0 ? (window.scrollY / altura) * 100 : 0;
      barra.style.width = progreso + "%";
    }

    window.addEventListener("scroll", actualizarBarra, { passive: true });
    actualizarBarra();
  }

  /* --- Efecto sutil en tarjetas al pasar el mouse --- */
  function initTarjetasHover() {
    document.querySelectorAll(".seccion__contenedor").forEach((tarjeta) => {
      tarjeta.addEventListener("mousemove", (e) => {
        const rect = tarjeta.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        tarjeta.style.setProperty("--mouse-x", x + "%");
        tarjeta.style.setProperty("--mouse-y", y + "%");
      });
    });
  }

  function onScroll() {
    actualizarHeader();
    actualizarNavActivo();
  }

  /* --- Inicio --- */
  animarHero();
  observarReveal();
  initFotoHover();
  initContactoHover();
  initCopiarCorreo();
  initBtnTop();
  initBarraProgreso();
  initTarjetasHover();

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
