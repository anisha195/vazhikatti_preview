// Header shadow on scroll
$(function () {
  $(window).on('scroll', function () {
    $('.vz-header').toggleClass('is-scrolled', $(this).scrollTop() > 10);
  });
});
// Stats: reveal items and count up once when the section is on screen
(function () {
  document.documentElement.classList.add('vz-js');

  var section = document.getElementById('stats');
  if (!section) return;

  var items = section.querySelectorAll('.vz-stat-item');
  var counters = section.querySelectorAll('.vz-count');
  var started = false;

  function animate(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var duration = 2000;
    var begin = null;

    el.textContent = '0';

    function frame(now) {
      if (begin === null) begin = now;
      var t = Math.min((now - begin) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);

      el.textContent = Math.round(eased * target).toLocaleString('en-IN');

      if (t < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  function checkVisible() {
    if (started) return;

    var rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
      started = true;

      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
      counters.forEach(animate);

      window.removeEventListener('scroll', checkVisible);
      window.removeEventListener('resize', checkVisible);
    }
  }

  window.addEventListener('scroll', checkVisible);
  window.addEventListener('resize', checkVisible);
  checkVisible();
})();