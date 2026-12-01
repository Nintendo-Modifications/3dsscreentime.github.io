(() => {
  const dialog = document.getElementById("pair-dialog");
  const form = document.getElementById("pair-form");
  const codeInput = document.getElementById("pair-code");
  const modelSelect = document.getElementById("model-choice");
  const deviceName = document.getElementById("device-name");
  const deviceStatus = document.getElementById("device-status");
  const toast = document.getElementById("toast");
  const reminderToggle = document.getElementById("reminder-toggle");
  const date = document.getElementById("today-date");
  let toastTimer;

  const modelLabels = {
    new3ds: "New Nintendo 3DS",
    new3dsxl: "New Nintendo 3DS XL"
  };

  function announce(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function setModel(model) {
    const xl = model === "new3dsxl";
    document.body.classList.toggle("density-xl", xl);
    deviceName.textContent = modelLabels[model] || modelLabels.new3dsxl;
    modelSelect.value = model;
    try { localStorage.setItem("screentime-model", model); } catch (_) {}
  }

  function openPairing() {
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      window.setTimeout(() => codeInput.focus(), 120);
    } else {
      announce("Pairing preview is best viewed in a modern browser.");
    }
  }

  document.querySelectorAll(".pair-trigger").forEach(button => {
    button.addEventListener("click", openPairing);
  });

  try {
    const savedModel = localStorage.getItem("screentime-model");
    if (savedModel && modelLabels[savedModel]) setModel(savedModel);
  } catch (_) {}

  modelSelect.addEventListener("change", () => setModel(modelSelect.value));

  codeInput.addEventListener("input", () => {
    codeInput.value = codeInput.value.replace(/[^0-9]/g, "").slice(0, 8);
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const code = codeInput.value.trim();
    if (code.length < 6) {
      codeInput.setCustomValidity("Enter the pairing number shown on your 3DS.");
      codeInput.reportValidity();
      codeInput.addEventListener("input", () => codeInput.setCustomValidity(""), { once: true });
      return;
    }
    deviceStatus.textContent = "Preview · not connected";
    dialog.close();
    codeInput.value = "";
    announce("Demo saved. Live 3DS pairing and sync are not connected yet.");
  });

  document.querySelectorAll(".dialog-close").forEach(button => {
    button.addEventListener("click", () => dialog.close());
  });

  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  reminderToggle.addEventListener("click", () => {
    const enabled = reminderToggle.getAttribute("aria-checked") !== "true";
    reminderToggle.setAttribute("aria-checked", String(enabled));
    reminderToggle.classList.toggle("on", enabled);
    announce(enabled ? "Gentle reminders are on in this preview." : "Gentle reminders are off in this preview.");
  });

  document.getElementById("break-button").addEventListener("click", () => {
    announce("Break planning will be available when device sync is connected.");
  });

  document.getElementById("edit-limits").addEventListener("click", () => {
    announce("Limit editing is coming in a future step.");
  });

  document.getElementById("notifications-button").addEventListener("click", () => {
    announce("You’re all caught up.");
  });

  document.querySelector(".profile-button").addEventListener("click", () => {
    announce("Family settings will be added in a future step.");
  });

  document.querySelector(".avatar-small").addEventListener("click", () => {
    announce("Family settings will be added in a future step.");
  });

  document.getElementById("week-select").addEventListener("click", () => {
    announce("This chart currently shows sample activity.");
  });

  const formatter = new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" });
  date.textContent = formatter.format(new Date());\n  const welcomeDate = document.getElementById("welcome-date");\n  if (welcomeDate) welcomeDate.textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase();

  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
  const sections = ["today", "activity", "limits", "devices"].map(id => document.getElementById(id)).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + visible.target.id);
      });
    }, { rootMargin: "-18% 0px -65% 0px", threshold: [0, .2, .5] });
    sections.forEach(section => observer.observe(section));
  }
})();
