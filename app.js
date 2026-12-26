/* Akal LM Portal — Filter, Tabs, Copy, Theme Toggle, and Live HF Download Counter */
(function () {
  "use strict";

  /* 1. Light / Dark theme toggle */
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("akal_theme", next); } catch (e) {}
    });
  }

  /* 2. Model catalog filter */
  var filterButtons = document.querySelectorAll(".filter-pill[data-filter]");
  var cards = document.querySelectorAll("#model-grid .model-card[data-cat]");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      cards.forEach(function (card) {
        card.hidden = target !== "all" && card.getAttribute("data-cat") !== target;
      });
    });
  });

  /* 3. Quickstart tabs */
  var tabs = document.querySelectorAll(".tab-btn[role='tab']");
  var panels = document.querySelectorAll(".code-panel[role='tabpanel']");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var panelId = tab.getAttribute("aria-controls");
      tabs.forEach(function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      panels.forEach(function (p) {
        p.hidden = p.id !== panelId;
      });
    });
  });

  /* 4. Copy command */
  var copyButtons = document.querySelectorAll(".copy-btn[data-copy]");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var codeEl = document.getElementById(btn.getAttribute("data-copy"));
      if (!codeEl || !navigator.clipboard) return;
      navigator.clipboard.writeText(codeEl.textContent || "").then(function () {
        var prev = btn.textContent;
        btn.textContent = "Tersalin!";
        window.setTimeout(function () {
          btn.textContent = prev;
        }, 1600);
      });
    });
  });

  /* 5. Live total Hugging Face all-time downloads (graceful fallback to static verified number) */
  var totalEl = document.querySelector("[data-hf-total]");
  if (totalEl && window.fetch) {
    fetch("https://huggingface.co/api/models?author=akal-lm&limit=50&expand[]=downloadsAllTime&expand[]=downloads")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (items) {
        if (!Array.isArray(items) || !items.length) return;
        var sum = items.reduce(function (acc, m) {
          return acc + (Number(m.downloadsAllTime != null ? m.downloadsAllTime : m.downloads) || 0);
        }, 0);
        if (sum > 0) {
          totalEl.textContent = sum.toLocaleString("id-ID") + "+";
        }
      })
      .catch(function () {});
  }
})();
