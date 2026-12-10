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
// Stats background: moves up and down with the page scroll (parallax)
(function () {
  var section = document.getElementById('stats');
  var bg = section ? section.querySelector('.vz-stats-bg') : null;
  if (!bg) return;

  function move() {
    var rect = section.getBoundingClientRect();
    var vh = window.innerHeight;

    // Skip work when the section is off screen
    if (rect.bottom < 0 || rect.top > vh) return;

    // -1 when the section is at the top of the screen, 1 at the bottom
    var progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
    bg.style.transform = 'translate3d(0,' + (progress * 60) + 'px,0)';
  }

  window.addEventListener('scroll', move, { passive: true });
  window.addEventListener('resize', move);
  move();
})();
// Patient Care: slide each text block in from the right when it scrolls into view
(function () {
  document.documentElement.classList.add('vz-js');

  var blocks = document.querySelectorAll('.vz-care-body');
  if (!blocks.length) return;

  function reveal() {
    var vh = window.innerHeight;
    var remaining = 0;

    for (var i = 0; i < blocks.length; i++) {
      var el = blocks[i];
      if (el.classList.contains('is-visible')) continue;

      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.85 && rect.bottom > 0) {
        el.classList.add('is-visible');
      } else {
        remaining++;
      }
    }

    // Stop listening once every block has appeared
    if (remaining === 0) {
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('resize', reveal);
    }
  }

  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('resize', reveal);
  reveal();
})();
// Testimonials: slide one card at a time, auto-advance, pause on hover
(function () {
  var slider = document.querySelector('.vz-testi-slider');
  if (!slider) return;

  var track = slider.querySelector('.vz-testi-track');
  var total = track.children.length;
  var index = 0;
  var timer = null;

  function go(i) {
    index = (i + total) % total;
    track.style.transform = 'translateX(-' + index * 100 + '%)';
  }

  function start() {
    timer = setInterval(function () { go(index + 1); }, 3000);
  }

  function restart() {
    clearInterval(timer);
    start();
  }

  document.querySelector('.vz-testi-prev').addEventListener('click', function () {
    go(index - 1);
    restart();
  });

  document.querySelector('.vz-testi-next').addEventListener('click', function () {
    go(index + 1);
    restart();
  });

  slider.addEventListener('mouseenter', function () { clearInterval(timer); });
  slider.addEventListener('mouseleave', start);

  start();
})();