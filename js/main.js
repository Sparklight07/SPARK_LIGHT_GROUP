document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false");
  }));

  // Reveal elements as they enter the viewport.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
    });
  }, {threshold: .12});
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  // Product category filters.
  const cards = [...document.querySelectorAll(".product-card")];
  document.querySelectorAll(".filter-btn").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    cards.forEach(card => card.classList.toggle("hide", filter !== "all" && card.dataset.category !== filter));
  }));

  // Product detail modal.
  const modal = document.getElementById("productModal");
  const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  cards.forEach(card => {
    const open = () => {
      const p = window.SLG_PRODUCTS[card.dataset.product];
      document.getElementById("modalImage").src = p.image;
      document.getElementById("modalImage").alt = p.name;
      document.getElementById("modalTitle").textContent = p.name;
      document.getElementById("modalDescription").textContent = p.description;
      const list = document.getElementById("modalSpecs"); list.innerHTML = "";
      p.details.forEach(detail => { const li = document.createElement("li"); li.textContent = detail; list.appendChild(li); });
      document.getElementById("modalWhatsapp").href = "https://wa.me/918817701138?text=" + encodeURIComponent("Hello Spark Light Group, I want details and a quotation for " + p.name + ".");
      modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    };
    card.addEventListener("click", open);
  });
  modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  // Enquiry form creates a pre-filled WhatsApp message; no data is stored.
  document.getElementById("enquiryForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const category = document.getElementById("category").value;
    const message = document.getElementById("message").value.trim();
    const body = `Hello Spark Light Group,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACategory: ${encodeURIComponent(category)}%0ARequirement: ${encodeURIComponent(message)}`;
    window.open("https://wa.me/918817701138?text=" + body, "_blank", "noopener");
  });

  // Subtle cursor-follow glow on desktop.
  const glow = document.querySelector(".cursor-glow");
  if (window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("mousemove", e => {
      glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
    }, {passive:true});
  } else { glow.style.display = "none"; }

  // Slight image/card tilt on pointer devices.
  if (window.matchMedia("(pointer:fine) and (min-width: 900px)").matches) {
    document.querySelectorAll(".product-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
        card.style.transform = `translateY(-7px) rotateX(${-y*3}deg) rotateY(${x*3}deg)`;
      });
      card.addEventListener("mouseleave", () => card.style.transform = "");
    });
  }
  document.getElementById("year").textContent = new Date().getFullYear();
});