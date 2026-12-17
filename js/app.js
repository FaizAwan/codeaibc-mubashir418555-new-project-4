// Share page demo — all data is browser-only (localStorage for view count / auth).
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- Toast ---------- */
  var toast = $("#toast");
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }

  /* ---------- Tabs ---------- */
  var tabs = document.querySelectorAll(".tab");
  var panes = document.querySelectorAll(".preview-pane");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      panes.forEach(function (p) {
        var active = p.dataset.pane === tab.dataset.tab;
        p.classList.toggle("active", active);
        p.hidden = !active;
      });
    });
  });

  /* ---------- View counter (localStorage) ---------- */
  var viewCountEl = $("#viewCount");
  try {
    var views = parseInt(localStorage.getItem("share_views") || "127", 10) + 1;
    localStorage.setItem("share_views", String(views));
    viewCountEl.textContent = String(views);
  } catch (e) {
    viewCountEl.textContent = "128"; // storage unavailable
  }

  /* ---------- Actions ---------- */
  $("#downloadBtn").addEventListener("click", function () {
    showToast("Demo mode: no real file is available to download.");
  });

  $("#copyBtn").addEventListener("click", function () {
    var url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        function () { showToast("Link copied to clipboard."); },
        function () { showToast("Could not copy link."); }
      );
    } else {
      showToast("Copy not supported in this browser.");
    }
  });

  $("#reportBtn").addEventListener("click", function () {
    showToast("Thanks. This demo does not send reports, but the button works.");
  });

  $("#learnMoreBtn").addEventListener("click", function () {
    showToast("User-generated content is not reviewed before sharing.");
  });

  /* ---------- Auth modal (simulated with localStorage) ---------- */
  var modal = $("#authModal");
  var authStatus = $("#authStatus");
  var emailInput = $("#email");
  var emailError = $("#emailError");

  function openModal() {
    modal.hidden = false;
    authStatus.textContent = "";
    emailError.hidden = true;
    emailInput.focus();
  }
  function closeModal() { modal.hidden = true; }

  $("#loginBtn").addEventListener("click", openModal);
  $("#signupBtn").addEventListener("click", openModal);
  $("#authClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  $("#authForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var value = emailInput.value.trim();
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!valid) {
      emailError.hidden = false;
      emailInput.focus();
      return;
    }
    emailError.hidden = true;
    try {
      localStorage.setItem("share_user", value);
    } catch (err) { /* non-fatal in demo */ }
    authStatus.textContent = "Signed in as " + value + " (demo only — no real account).";
    emailInput.value = "";
    setTimeout(closeModal, 1400);
  });

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();