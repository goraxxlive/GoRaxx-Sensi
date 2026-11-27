document.addEventListener("DOMContentLoaded", () => {
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".section-block");

  // Highlight active nav item on click and scroll
  function setActiveNav(id) {
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
    });
  }

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const targetId = item.getAttribute("href").slice(1);
      setActiveNav(targetId);
    });
  });

  window.addEventListener("scroll", () => {
    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 150) {
        currentId = sec.id;
      }
    });
    setActiveNav(currentId);
  });

  // Sensitivity Form Calculation
  const form = document.getElementById("sensi-form");
  const resultPanel = document.getElementById("result-panel");

  const gameEl = document.getElementById("game");
  const platformEl = document.getElementById("platform");
  const deviceNameEl = document.getElementById("device-name");
  const ramEl = document.getElementById("ram");
  const storageEl = document.getElementById("storage");
  const pointerEl = document.getElementById("pointer-speed");
  const dpiEl = document.getElementById("current-dpi");

  const resultMeta = document.getElementById("result-meta");
  const outGeneral = document.getElementById("out-general");
  const outReddot = document.getElementById("out-reddot");
  const out2x = document.getElementById("out-2x");
  const out4x = document.getElementById("out-4x");
  const outSniper = document.getElementById("out-sniper");
  const outFreelook = document.getElementById("out-freelook");
  const outFirebtn = document.getElementById("out-firebtn");
  const outRecDpi = document.getElementById("out-rec-dpi");

  function clamp(num, min = 1, max = 200) {
    return Math.max(min, Math.min(max, Math.round(num)));
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const game = gameEl.value;
      const platform = platformEl.value;
      const deviceName = deviceNameEl.value.trim() || "Custom Device";
      const ram = ramEl.value;
      const storage = storageEl.value;
      const pointer = pointerEl.value;
      const dpi = parseInt(dpiEl.value, 10) || 411;

      let base = 180;

      if (game === "Free Fire Max") base += 3;
      if (platform === "iPhone") base -= 2;

      if (ram === "4 GB") base += 10;
      else if (ram === "6 GB") base += 6;
      else if (ram === "12 GB" || ram === "16 GB+") base -= 4;

      if (pointer === "Slow") base += 5;
      else if (pointer === "Fast") base -= 5;

      if (dpi >= 550) base -= 8;
      else if (dpi >= 480) base -= 5;
      else if (dpi <= 360) base += 5;

      const general = clamp(base);
      const reddot = clamp(general - 8);
      const scope2x = clamp(general - 15);
      const scope4x = clamp(general - 22);
      const sniper = clamp(general - 70, 20, 180);
      const freelook = clamp(general - 30);

      const fireBtn =
        ram === "4 GB" ? "52%" : platform === "iPhone" ? "42%" : "47%";

      const recDpi =
        platform === "iPhone"
          ? "N/A (iPhone)"
          : `${Math.min(650, dpi + 30)} DPI`;

      resultMeta.textContent = `${game} • ${platform} • ${deviceName} • ${ram} / ${storage}`;
      outGeneral.textContent = general;
      outReddot.textContent = reddot;
      out2x.textContent = scope2x;
      out4x.textContent = scope4x;
      outSniper.textContent = sniper;
      outFreelook.textContent = freelook;
      outFirebtn.textContent = fireBtn;
      outRecDpi.textContent = recDpi;

      resultPanel.hidden = false;
      resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
});