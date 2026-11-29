/* Navigation behaviour: no libraries needed.
   1. "Greedy" menu: links that do not fit on one line move into a drop-down.
   2. The link of the section currently on screen is highlighted. */
(function () {
  "use strict";

  var nav = document.querySelector(".greedy-nav");
  if (!nav) return;
  var visible = nav.querySelector(".visible-links");
  var hidden = nav.querySelector(".hidden-links");
  var toggle = nav.querySelector(".nav-toggle");
  var count = toggle.querySelector(".count");
  var items = Array.prototype.slice.call(visible.querySelectorAll("li"));

  function layout() {
    // Put every item back, then move items from the end until the rest fit.
    items.forEach(function (li) { visible.appendChild(li); });
    nav.classList.remove("has-hidden");
    var moved = 0;
    while (visible.scrollWidth > visible.clientWidth + 1 && visible.children.length > 1) {
      nav.classList.add("has-hidden");
      hidden.insertBefore(visible.lastElementChild, hidden.firstChild);
      moved++;
    }
    count.textContent = moved ? String(moved) : "";
    if (!moved) closeMenu();
  }

  function closeMenu() {
    hidden.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = hidden.hidden;
    hidden.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target)) closeMenu();
  });
  hidden.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  var timer;
  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(layout, 100);
  });
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  // Highlight the current section.
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);

  function setActive() {
    var offset = 120;
    var current = sections[0];
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top - offset <= 0) current = s;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    links.forEach(function (a) {
      var on = current && a.getAttribute("href") === "#" + current.id && !a.parentNode.classList.contains("nav-home");
      a.classList.toggle("is-active", on);
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
})();
