(function () {
  "use strict";

  var section = document.querySelector(".service-section");
  if (!section) return;

  var heading = section.querySelector(".service-intro .sec-title");
  var cards = Array.prototype.slice.call(section.querySelectorAll(".service-list > li"));
  var desktop = window.matchMedia("(min-width: 1001px)");
  var lastScrollY = window.scrollY;
  var frame = 0;

  if (!heading || !cards.length) return;

  function clearCurrent() {
    cards.forEach(function (card) {
      card.classList.remove("is-current");
    });
  }

  function updateCurrent() {
    frame = 0;
    var scrollY = window.scrollY;
    var direction = scrollY >= lastScrollY ? 1 : -1;
    lastScrollY = scrollY;

    if (!desktop.matches) {
      clearCurrent();
      return;
    }

    var sectionBounds = section.getBoundingClientRect();
    var headingY = heading.getBoundingClientRect().top;
    if (sectionBounds.top > headingY || sectionBounds.bottom < headingY) {
      clearCurrent();
      return;
    }
    var activationY = headingY + 40;

    var current = cards[0];
    if (direction > 0) {
      cards.forEach(function (card) {
        if (card.querySelector("h3").getBoundingClientRect().top <= activationY) {
          current = card;
        }
      });
    } else {
      current = cards[cards.length - 1];
      for (var index = 0; index < cards.length; index += 1) {
        if (cards[index].querySelector("h3").getBoundingClientRect().top >= activationY) {
          current = cards[index];
          break;
        }
      }
    }

    cards.forEach(function (card) {
      card.classList.toggle("is-current", card === current);
    });
  }

  function scheduleUpdate() {
    if (!frame) frame = window.requestAnimationFrame(updateCurrent);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  if (desktop.addEventListener) {
    desktop.addEventListener("change", scheduleUpdate);
  } else {
    desktop.addListener(scheduleUpdate);
  }
  scheduleUpdate();
})();
