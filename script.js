
document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const modal = document.getElementById("contactModal");
  const contactForm = document.getElementById("contactForm");
  const progress = document.getElementById("pageProgress");

  // CURRENT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MOBILE NAVIGATION
  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

  }


  // OPEN CONTACT MODAL
  function openModal() {

    if (!modal) return;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    setTimeout(() => {
      document.getElementById("fullName")?.focus();
    }, 250);

  }


  // CLOSE CONTACT MODAL
  function closeModal() {

    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

  }


  document.querySelectorAll(".open-contact").forEach(button => {
    button.addEventListener("click", openModal);
  });


  document.querySelectorAll("[data-close-modal]").forEach(button => {
    button.addEventListener("click", closeModal);
  });


  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeModal();
    }

  });


  // PHONE INPUT: ALLOW ONLY 10 DIGITS
  const phoneInput = document.getElementById("phone");

  if (phoneInput) {

    phoneInput.addEventListener("input", () => {

      phoneInput.value = phoneInput.value
        .replace(/\D/g, "")
        .slice(0, 10);

      phoneInput.setCustomValidity("");

      if (
        phoneInput.value.length > 0 &&
        !/^[6-9]/.test(phoneInput.value)
      ) {
        phoneInput.setCustomValidity(
          "Indian mobile numbers should begin with 6, 7, 8 or 9."
        );
      }

    });

  }


  // EMAIL AND PHONE VALIDATION + OPEN EMAIL APPLICATION
  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      const status = document.getElementById("formStatus");

      if (!contactForm.reportValidity()) {
        return;
      }

      const data = new FormData(contactForm);

      const name = data.get("name").trim();
      const email = data.get("email").trim();
      const phone = data.get("phone").trim();
      const interest = data.get("interest");
      const message = data.get("message").trim();

      if (!/^[6-9][0-9]{9}$/.test(phone)) {

        phoneInput.setCustomValidity(
          "Enter a valid 10-digit Indian mobile number."
        );

        phoneInput.reportValidity();

        return;
      }

      phoneInput.setCustomValidity("");

      // IMPORTANT:
      // Replace this with the confirmed official ParaRobo email.
      const businessEmail = "info@pararobo.in";

      const subject = encodeURIComponent(
        "ParaRobo Website Enquiry - " + interest
      );

      const body = encodeURIComponent(
        "Hello ParaRobo,\n\n" +
        "I would like to connect with you.\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: +91 " + phone + "\n" +
        "Interested in: " + interest + "\n\n" +
        "Message:\n" + message + "\n\n" +
        "Sent through the ParaRobo website."
      );

      if (status) {
        status.textContent =
          "Opening your email application. Please review and send your message.";
      }

      window.location.href =
        "mailto:" + businessEmail +
        "?subject=" + subject +
        "&body=" + body;

    });

  }


  // REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach((element, index) => {

      element.style.transitionDelay =
        `${(index % 4) * 80}ms`;

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // SCROLL PROGRESS
  function updateScrollProgress() {

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const amount = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    if (progress) {
      progress.style.width = amount + "%";
    }

  }

  window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
  );

  updateScrollProgress();


  // FAQ ICON
  document.querySelectorAll(".faq-list details").forEach(item => {

    item.addEventListener("toggle", () => {

      const icon = item.querySelector("summary span");

      if (icon) {
        icon.textContent = item.open ? "−" : "+";
      }

    });

  });


  // WHATSAPP
  // Replace the placeholder with the official WhatsApp number.
  const whatsappButton = document.getElementById("whatsappButton");

  if (whatsappButton) {

    const officialWhatsAppNumber = "";

    if (officialWhatsAppNumber) {

      whatsappButton.href =
        "https://wa.me/" + officialWhatsAppNumber;

      whatsappButton.target = "_blank";
      whatsappButton.rel = "noopener noreferrer";

    } else {

      whatsappButton.addEventListener("click", event => {

        event.preventDefault();

        alert(
          "The official ParaRobo WhatsApp number needs to be added before this button can connect."
        );

      });

    }

  }

});
