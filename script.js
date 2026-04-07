// Mobile navigation toggle
const menuToggle = document.querySelector(".menu-toggle");
const navShell = document.querySelector(".nav-shell");

if (menuToggle && navShell) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navShell.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navShell.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navShell.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// FAQ accordion interaction
document.querySelectorAll(".faq-item").forEach((item) => {
  const button = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  button.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("active");
      faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      faq.querySelector(".faq-answer").style.maxHeight = "0px";
    });

    if (!isActive) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

// Team carousel controls and mobile card reveal
const teamScroller = document.querySelector("#team-scroller");
const teamCards = document.querySelectorAll(".team-card");
const teamNavButtons = document.querySelectorAll("[data-team-nav]");

if (teamScroller) {
  teamNavButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.teamNav === "next" ? 1 : -1;
      const scrollAmount = teamScroller.clientWidth * 0.82 * direction;
      teamScroller.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
  });

  teamCards.forEach((card) => {
    const toggleCard = () => {
      if (window.matchMedia("(hover: none)").matches) {
        const isActive = card.classList.contains("is-active");

        teamCards.forEach((item) => item.classList.remove("is-active"));

        if (!isActive) {
          card.classList.add("is-active");
        }
      }
    };

    card.addEventListener("click", toggleCard);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleCard();
      }
    });
  });
}

// Subtle reveal animation on scroll
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));
