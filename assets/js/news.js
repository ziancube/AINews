(function () {
  "use strict";

  var feeds = Array.prototype.slice.call(document.querySelectorAll("[data-feed]"));
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".seg-btn"));
  var search = document.getElementById("search");
  var counter = document.getElementById("visible-count");
  var current = "zh";

  function showLang(lang) {
    current = lang;
    feeds.forEach(function (feed) {
      var on = feed.getAttribute("data-feed") === lang;
      feed.hidden = !on;
      feed.style.display = on ? "" : "none";
    });
    buttons.forEach(function (button) {
      button.classList.toggle("is-on", button.getAttribute("data-lang") === lang);
    });
    applyFilter();
  }

  function cardsOf(lang) {
    return feeds
      .filter(function (feed) { return feed.getAttribute("data-feed") === lang; })
      .reduce(function (acc, feed) {
        return acc.concat(Array.prototype.slice.call(feed.querySelectorAll(".card")));
      }, []);
  }

  function applyFilter() {
    var query = (search && search.value || "").trim().toLowerCase();
    var cards = cardsOf(current);
    var visible = 0;
    cards.forEach(function (card) {
      var haystack = (card.getAttribute("data-search") || "").toLowerCase();
      var match = !query || haystack.indexOf(query) !== -1;
      card.hidden = !match;
      if (match) { visible += 1; }
    });
    if (counter) { counter.textContent = visible + " 条可见"; }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      showLang(button.getAttribute("data-lang"));
    });
  });

  if (search) {
    search.addEventListener("input", applyFilter);
    search.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { search.value = ""; applyFilter(); }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && document.activeElement !== search && search) {
      event.preventDefault();
      search.focus();
    }
  });

  showLang("zh");
})();
