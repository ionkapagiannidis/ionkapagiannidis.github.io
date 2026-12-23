// Mobile menu toggle and footer year.
(function () {
  var header = document.querySelector('.site-header');
  var btn = document.querySelector('.menu-btn');
  if (header && btn) {
    btn.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

// Print everything, including the parts that open on click
addEventListener("beforeprint", () => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
