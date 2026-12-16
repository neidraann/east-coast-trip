/* Builds the student cards (index.html) and a student's own page (student.html)
   from students.js. Runs before the kit's modules so their hover and motion layers
   see the finished markup. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var QUESTIONS = window.BIO_QUESTIONS || {};
  var ALL = (window.STUDENTS || []).filter(function (s) { return s && s.approved && s.id && s.firstName; });

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function hasLink(s) { return /^https:\/\//i.test(s.donateUrl || ""); }
  var IMG = "assets/img/photo-";
  var STOPS = {
    statue:   { name: "the Statue of Liberty",  img: "f12052584" },
    brooklyn: { name: "the Brooklyn Bridge",    img: "f4450232" },
    airspace: { name: "the Air and Space Museum", img: "f138374542" },
    lincoln:  { name: "the Lincoln Memorial",   img: "f40514872" },
    capitol:  { name: "the U.S. Capitol",       img: "f17772530" },
    hershey:  { name: "Hersheypark",            img: "f134654203" },
    liberty:  { name: "Independence Hall",      img: "f81644782" },
    central:  { name: "Central Park",           img: "f155456362" }
  };
  var STOP_KEYS = Object.keys(STOPS).slice(0, 4);
  function stopOf(s) {
    if (STOPS[s.stop]) return STOPS[s.stop];
    var h = 0;
    for (var i = 0; i < s.id.length; i++) h = (h * 31 + s.id.charCodeAt(i)) >>> 0;
    return STOPS[STOP_KEYS[h % STOP_KEYS.length]];
  }
  function picture(s, eager) {
    if (s.photo) return '<img src="' + esc(s.photo) + '" alt="' + esc(s.firstName) + '"' + (eager ? "" : ' loading="lazy"') + ' data-source="client" data-subject="student">';
    var st = stopOf(s), base = IMG + st.img;
    return '<img src="' + base + '-960.jpg" srcset="' + base + '-500.jpg 500w, ' + base + '-960.jpg 960w" sizes="(max-width: 639px) 100vw, 50vw" alt="' +
      esc(st.name.replace(/^the /, "The ")) + '"' + (eager ? "" : ' loading="lazy"') + ">";
  }
  function excitedFor(s) {
    if (s.photo) return "";
    return '<p class="t-label stop-line">Can’t wait for ' + esc(stopOf(s).name) + "</p>";
  }
  function profileUrl(s) { return "student.html?s=" + encodeURIComponent(s.id); }
  function donate(s, cls) {
    if (!hasLink(s)) return '<span class="btn ' + cls + '" aria-disabled="true">Donation link coming</span>';
    return '<a class="btn ' + cls + '" href="' + esc(s.donateUrl) + '" target="_blank" rel="noopener">Donate to ' + esc(s.firstName) + "</a>";
  }
  // A new order on every page load, so no student is always first.
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function preview() {
    if (!SITE.showPreviewBanner) return;
    document.querySelectorAll("[data-preview]").forEach(function (el) { el.hidden = false; });
  }

  /* ---------- home ---------- */
  var grid = document.getElementById("grid");
  if (grid) {
    preview();
    var section = document.getElementById("students");
    var n = ALL.length;
    var span = n <= 2 ? "span-6" : n === 3 ? "span-4" : "span-3";
    section.setAttribute("data-count", String(Math.min(n, 4)));
    if (n > 4) section.style.setProperty("--h", "2");
    if (n > 1) section.style.setProperty("--hm", "2");
    grid.innerHTML = n ? shuffle(ALL).map(function (s) {
      return '<article class="tile ' + span + '">' +
        '<a class="tile__media" href="' + profileUrl(s) + '" aria-label="Read ' + esc(s.firstName) + '’s story">' + picture(s) + "</a>" +
        '<div class="tile__head"><h3>' + esc(s.firstName) + "</h3></div>" + excitedFor(s) +
        (s.tagline ? "<p>" + esc(s.tagline) + "</p>" : "") +
        '<div class="btn-row">' + donate(s, "btn--secondary") +
          '<a class="link" href="' + profileUrl(s) + '">Read ' + esc(s.firstName) + "’s story</a></div>" +
      "</article>";
    }).join("") : '<p class="span-6">Student pages go up as families approve them.</p>';
  }

  /* ---------- a student's page ---------- */
  var profile = document.getElementById("profile");
  if (profile) {
    preview();
    var id = (new URLSearchParams(location.search).get("s") || "").toLowerCase();
    var s = ALL.filter(function (x) { return x.id === id; })[0];
    var answers = document.getElementById("answers");
    if (!s) {
      document.title = "Student page not found: East Coast Trip Fund";
      profile.innerHTML = '<div class="span-6 stack-4"><h1 id="profile-h">That student page isn’t up</h1>' +
        '<p class="t-lead">It may not be approved yet. All the students who are taking part are on the home page.</p>' +
        '<div class="btn-row"><a class="btn btn--primary" href="index.html#students">See the students</a></div></div>';
      if (answers) answers.remove();
      return;
    }
    document.title = "Support " + s.firstName + ": East Coast Trip Fund";
    var lead = s.tagline ? '<p class="t-lead">' + esc(s.tagline) + "</p>" : "";
    profile.innerHTML =
      '<div class="span-6 stack-5">' +
        '<p class="t-label muted">' + esc(SITE.tripName || "East Coast Trip") + " · " + esc(SITE.tripYear || "") + "</p>" +
        '<h1 id="profile-h">' + esc(s.firstName) + "</h1>" + excitedFor(s) + lead +
        '<div class="btn-row">' + donate(s, "btn--primary") +
          '<button class="btn btn--secondary" type="button" id="share">Share this page</button></div>' +
        '<p class="t-small muted" id="share-msg" role="status"></p>' +
        '<p class="t-small muted">The Donate button opens ' + esc(s.firstName) + "’s page on the trip organizer’s site, where the money goes straight into " +
          esc(s.firstName) + "’s trip account. That page shows " + esc(s.firstName) + "’s full name.</p>" +
      "</div>" +
      '<div class="tile span-6 start-7"><div class="tile__media">' + picture(s, true) + "</div></div>";

    var bio = s.bio || {};
    var qa = Object.keys(QUESTIONS).filter(function (k) { return bio[k]; });
    if (answers) {
      if (!qa.length) answers.remove();
      else {
        answers.querySelector("h2").textContent = "In " + s.firstName + "’s words";
        answers.querySelector(".faq").innerHTML = qa.map(function (k) {
          return '<div class="faq__item"><h3>' + esc(QUESTIONS[k]) + "</h3><p>" + esc(bio[k]) + "</p></div>";
        }).join("");
      }
    }

    document.getElementById("share").addEventListener("click", function () {
      var msg = document.getElementById("share-msg");
      var url = location.href;
      if (navigator.share) {
        navigator.share({ title: "Help " + s.firstName + " get to the East Coast", url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () { msg.textContent = "Link copied. Paste it into a text or an email."; },
          function () { msg.textContent = url; });
      } else { msg.textContent = url; }
    });
  }
})();
