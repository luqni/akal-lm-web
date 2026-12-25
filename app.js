/* Akal LM Portal — Progressive enhancement for model filter, quickstart tabs, and copy */
(function () {
  "use strict";

  /* 1. Model catalog category filter */
  var filterButtons = document.querySelectorAll(".toggle-btn[data-filter]");
  var rows = document.querySelectorAll("#model-tbody tr[data-cat]");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      rows.forEach(function (row) {
        var cat = row.getAttribute("data-cat");
        row.hidden = target !== "all" && cat !== target;
      });
    });
  });

  /* 2. Quickstart accessible tab switcher */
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

  /* 3. Copy command to clipboard */
  var copyButtons = document.querySelectorAll(".copy-btn[data-copy]");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var codeEl = document.getElementById(btn.getAttribute("data-copy"));
      if (!codeEl || !navigator.clipboard) return;
      var text = codeEl.textContent || "";
      navigator.clipboard.writeText(text).then(function () {
        var prev = btn.textContent;
        btn.textContent = "Tersalin";
        window.setTimeout(function () {
          btn.textContent = prev;
        }, 1600);
      });
    });
  });
})();
