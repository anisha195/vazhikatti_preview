// Load the shared header and footer, then run code that depends on them
(function () {
  function load(id, file) {
    var el = document.getElementById(id);
    if (!el) return Promise.resolve();
    return fetch(file)
      .then(function (r) { return r.text(); })
      .then(function (html) { el.innerHTML = html; });
  }

  Promise.all([
    load('site-header', 'partials/header.html'),
    load('site-footer', 'partials/footer.html')
  ]).then(function () {
    // Highlight the link for the current page
    var page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('#site-header .nav-link').forEach(function (a) {
      if (a.getAttribute('href') === page) a.classList.add('active');
    });

    // Header shadow on scroll (runs only after the header exists)
    var header = document.querySelector('.vz-header');
    if (header) {
      window.addEventListener('scroll', function () {
        header.classList.toggle('is-scrolled', window.scrollY > 10);
      }, { passive: true });
    }
  });
})();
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
// FAQs: show the answer for the clicked question.
// On phones and tablets the answer box moves under the tapped question.
(function () {
  var questions = document.querySelectorAll('.vz-faq-q');
  var answerBox = document.querySelector('.vz-faq-answer');
  var layout = document.querySelector('.vz-faq-layout');
  if (!questions.length || !answerBox || !layout) return;

  var mobile = window.matchMedia('(max-width: 991.98px)');

  function placeBox(btn) {
    if (mobile.matches) {
      btn.insertAdjacentElement('afterend', answerBox);
    } else {
      layout.appendChild(answerBox);
    }
  }

  questions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-faq');

      questions.forEach(function (q) { q.classList.remove('is-active'); });
      document.querySelectorAll('.vz-faq-panel').forEach(function (p) {
        p.classList.remove('is-active');
      });

      btn.classList.add('is-active');
      document.getElementById(targetId).classList.add('is-active');
      placeBox(btn);
    });
  });

  // Put the box in the right place on load and when the screen is resized
  var active = document.querySelector('.vz-faq-q.is-active');
  if (active) placeBox(active);

  mobile.addEventListener('change', function () {
    var current = document.querySelector('.vz-faq-q.is-active');
    if (current) placeBox(current);
  });
})();
// FAQs: questions appear line by line as the user scrolls
(function () {
  document.documentElement.classList.add('vz-js');

  var items = document.querySelectorAll('.vz-faq-q');
  if (!items.length) return;

  function reveal() {
    var vh = window.innerHeight;
    var batch = 0;

    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      if (el.classList.contains('is-visible')) continue;

      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.9 && rect.bottom > 0) {
        // Stagger questions that appear together
        el.style.transitionDelay = (batch * 0.12) + 's';
        el.classList.add('is-visible');
        batch++;

        // Clear the delay after it runs, so hover and click respond instantly
        (function (node) {
          setTimeout(function () { node.style.transitionDelay = ''; }, 1000);
        })(el);
      }
    }

    if (!document.querySelector('.vz-faq-q:not(.is-visible)')) {
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('resize', reveal);
    }
  }

  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('resize', reveal);
  reveal();
})();
// Why Vazhikatti: frame tilts toward the cursor (desktop only)
(function () {
  var wraps = document.querySelectorAll('.vz-why-img-wrap');
  if (!wraps.length) return;

  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduce) return;

  wraps.forEach(function (wrap) {
    wrap.addEventListener('mousemove', function (e) {
      var rect = wrap.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;   // 0 to 1
      var y = (e.clientY - rect.top) / rect.height;   // 0 to 1

      var rotateY = (x - 0.5) * 14;   // left and right tilt
      var rotateX = (0.5 - y) * 14;   // up and down tilt

      wrap.style.transform =
        'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
    });

    wrap.addEventListener('mouseleave', function () {
      wrap.style.transform = '';
    });
  });
})();
// Key Elements: reveal each zig-zag item as it scrolls into view
(function () {
  var items = document.querySelectorAll('.vz-zig-item');
  if (!items.length) return;

  function reveal() {
    var vh = window.innerHeight;
    for (var i = 0; i < items.length; i++) {
      var rect = items[i].getBoundingClientRect();
      if (rect.top < vh * 0.88 && rect.bottom > 0) {
        items[i].classList.add('is-visible');
      }
    }
    if (!document.querySelector('.vz-zig-item:not(.is-visible)')) {
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('resize', reveal);
    }
  }

  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('resize', reveal);
  reveal();
})();