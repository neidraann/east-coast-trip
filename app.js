(function () {
  "use strict";

  var SITE = window.SITE || {};
  var QUESTIONS = window.BIO_QUESTIONS || {};
  var ALL = (window.STUDENTS || []).filter(function (s) { return s && s.approved && s.id && s.firstName; });

  var COLORS = ["#1d2d50", "#c8443a", "#2f6f6a", "#8a5a2b", "#5a4a8a", "#3b6ea5"];

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    return /^https:\/\//i.test(url || "") ? url : "#";
  }

  function colorFor(id) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return COLORS[h % COLORS.length];
  }

  function avatar(s) {
    if (s.photo) {
      return '<div class="avatar"><img src="' + esc(s.photo) + '" alt="Photo of ' + esc(s.firstName) + '" loading="lazy"></div>';
    }
    return '<div class="avatar" style="background:' + colorFor(s.id) + '" aria-hidden="true">' + esc(s.firstName.charAt(0).toUpperCase()) + "</div>";
  }

  function profileUrl(s) { return "student.html?s=" + encodeURIComponent(s.id); }

  function donateBtn(s, extraClass, label) {
    if (safeUrl(s.donateUrl) === "#") {
      return '<span class="btn btn-give btn-soon ' + (extraClass || "") + '" aria-disabled="true">Coming soon</span>';
    }
    return '<a class="btn btn-give ' + (extraClass || "") + '" href="' + esc(safeUrl(s.donateUrl)) +
      '" target="_blank" rel="noopener" aria-label="Donate to ' + esc(s.firstName) + ' (opens the trip donation site)">' +
      esc(label || "Donate to " + s.firstName) + "</a>";
  }

  // Fisher-Yates shuffle so the order is different on every visit and
  // no one student is always first.
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fillSiteText() {
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var key = el.getAttribute("data-site");
      if (SITE[key]) el.textContent = SITE[key];
    });
    if (SITE.showPreviewBanner) {
      var b = document.createElement("div");
      b.className = "preview-banner";
      b.textContent = "Preview: this site is still being set up. Student stories are coming soon.";
      document.body.insertBefore(b, document.body.firstChild);
    }
  }

  /* ---------------- home page ---------------- */
  function renderHome() {
    var gridEl = document.getElementById("grid");
    var countEl = document.getElementById("count");
    if (!gridEl) return;

    if (!ALL.length) {
      gridEl.innerHTML = '<div class="empty">Student pages are coming soon. Check back shortly!</div>';
      return;
    }

    // New random order on every page load, so no student is always first.
    var order = shuffle(ALL);
    countEl.textContent = (ALL.length === 1 ? "1 student" : ALL.length + " students");

    gridEl.innerHTML = order.map(function (s) {
      return '<article class="card">' +
        '<div class="card-top">' + avatar(s) + "<h3>" + esc(s.firstName) + "</h3></div>" +
        "<p>" + esc(s.tagline || "") + "</p>" +
        '<div class="actions">' +
          '<a class="btn btn-ghost btn-small" href="' + profileUrl(s) + '" aria-label="Read ' + esc(s.firstName) + '’s story">Their story</a>' +
          donateBtn(s, "btn-small", "Donate") +
        "</div>" +
      "</article>";
    }).join("");
  }

  /* ---------------- student page ---------------- */
  function renderStudent() {
    var el = document.getElementById("profile");
    if (!el) return;

    var id = new URLSearchParams(location.search).get("s") || "";
    var s = ALL.filter(function (x) { return x.id === id.toLowerCase(); })[0];

    if (!s) {
      document.title = "Student not found";
      el.innerHTML = '<div class="empty" style="margin-top:32px">We couldn’t find that student page. ' +
        '<a href="index.html">See all students</a>.</div>';
      return;
    }

    document.title = "Support " + s.firstName + " · " + (SITE.tripName || "Trip");

    var bio = s.bio || {};
    var qa = Object.keys(QUESTIONS).filter(function (k) { return bio[k]; }).map(function (k) {
      return "<dt>" + esc(QUESTIONS[k]) + "</dt><dd" + (k === "thanks" ? ' class="thanks"' : "") + ">" + esc(bio[k]) + "</dd>";
    }).join("");

    var giveNote = "You’ll go to the trip’s donation page, where the money goes straight into " +
      esc(s.firstName) + "’s trip account. That page shows " + esc(s.firstName) +
      "’s full name.";

    el.innerHTML =
      '<div class="profile-head">' + avatar(s) +
        "<div>" +
          '<span class="eyebrow">' + esc(SITE.tripName || "") + " · " + esc(SITE.tripYear || "") + "</span>" +
          "<h1>" + esc(s.firstName) + "</h1>" +
          (s.tagline ? '<p class="tag">' + esc(s.tagline) + "</p>" : "") +
          '<div class="actions">' + donateBtn(s) + "</div>" +
        "</div>" +
      "</div>" +
      (qa ? '<dl class="qa">' + qa + "</dl>" : "") +
      '<div class="give-box">' +
        '<h3>Help ' + esc(s.firstName) + " get there</h3>" +
        '<div class="actions">' + donateBtn(s) +
          '<button class="btn btn-ghost" type="button" id="share">Share ' + esc(s.firstName) + "’s page</button>" +
        "</div>" +
        '<p class="share-msg" id="share-msg" role="status"></p>' +
        "<p>" + giveNote + "</p>" +
      "</div>";

    document.getElementById("share").addEventListener("click", function () {
      var url = location.href;
      var msg = document.getElementById("share-msg");
      var data = { title: "Help " + s.firstName + " get to the " + (SITE.tripName || "trip"), url: url };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          msg.textContent = "Link copied. Paste it in a text or email to share.";
        }, function () { msg.textContent = url; });
      } else {
        msg.textContent = url;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    fillSiteText();
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
    renderHome();
    renderStudent();
  });
})();
