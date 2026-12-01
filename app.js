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
  const dailyLimitSelect = document.getElementById("daily-limit");
  const usageTime = document.getElementById("usage-time");
  const heroDescription = document.getElementById("hero-description");
  const heroRemaining = document.getElementById("hero-remaining");
  const dailyPercent = document.getElementById("daily-percent");
  const progressRing = document.getElementById("daily-progress-ring");
  const remainingValue = document.getElementById("remaining-value");
  const remainingCopy = document.getElementById("remaining-copy");
  const allowanceProgress = document.getElementById("allowance-progress");
  const sampleUsageMinutes = 222;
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

  function formatMinutes(total) {
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    if (!hours) return minutes + "m";
    return hours + "h" + (minutes ? " " + minutes + "m" : "");
  }

  function updateDailyLimit(rawValue) {
    const options = [180, 240, 300, 360, 480];
    const parsed = Number(rawValue);
    const limit = options.includes(parsed) ? parsed : 300;
    const remaining = Math.max(0, limit - sampleUsageMinutes);
    const percent = Math.min(100, Math.round((sampleUsageMinutes / limit) * 100));
    const hours = limit / 60;
    const limitLabel = hours + " hour" + (hours === 1 ? "" : "s");

    dailyLimitSelect.value = String(limit);
    usageTime.textContent = formatMinutes(sampleUsageMinutes);
    heroDescription.textContent = "of a " + limitLabel + " daily limit";
    heroRemaining.textContent = remaining > 0
      ? "You have " + formatMinutes(remaining) + " left today"
      : "Today’s selected limit has been reached";
    remainingValue.textContent = formatMinutes(remaining);
    remainingCopy.textContent = remaining > 0
      ? "That’s your remaining playtime for today."
      : "Sample playtime has reached this daily limit.";
    dailyPercent.innerHTML = percent + "<span>%</span>";
    progressRing.style.setProperty("--progress", percent + "%");
    progressRing.setAttribute("aria-label", percent + " percent of daily limit used");
    progressRing.setAttribute("aria-valuenow", String(percent));
    allowanceProgress.setAttribute("aria-valuenow", String(percent));
    allowanceProgress.setAttribute("aria-valuetext", percent + " percent used");
    allowanceProgress.querySelector("span").style.width = percent + "%";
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

  try {
    const savedLimit = localStorage.getItem("screentime-daily-limit");
    if (savedLimit && [180, 240, 300, 360, 480].includes(Number(savedLimit))) {
      dailyLimitSelect.value = savedLimit;
    }
  } catch (_) {}
  updateDailyLimit(dailyLimitSelect.value);

  dailyLimitSelect.addEventListener("change", () => {
    updateDailyLimit(dailyLimitSelect.value);
    try { localStorage.setItem("screentime-daily-limit", dailyLimitSelect.value); } catch (_) {}
    const hours = Number(dailyLimitSelect.value) / 60;
    announce("Daily limit set to " + hours + " hours in this preview.");
  });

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
  date.textContent = formatter.format(new Date());
  const welcomeDate = document.getElementById("welcome-date");
  if (welcomeDate) welcomeDate.textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase();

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
