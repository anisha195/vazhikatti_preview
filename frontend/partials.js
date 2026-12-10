// Shared header and footer. Edit them here only; every page loads them.
var VZ_HEADER = `
<div class="vz-topbar d-none d-lg-block">
  <div class="container d-flex justify-content-between align-items-center">
    <div class="vz-top-contact">
      <span><i class="bi bi-geo-alt-fill"></i>Nehru Street, Behind Fun Republic Mall, Avinashi Road, Peelamedu, Coimbatore – 641 004</span>
    </div>
    <div class="vz-top-contact">
      <span><i class="bi bi-telephone-fill"></i>+91 89408 00500</span>
      <span><i class="bi bi-envelope-fill"></i>vazhikatti@gmail.com</span>
    </div>
  </div>
</div>

<header class="vz-header">
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand" href="index.html">
        <img src="img/nav.png" alt="Vazhikatti Mental Health Centre" class="vz-logo">
      </a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#vzMenu" aria-controls="vzMenu" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="vzMenu">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="about.html">About Us</a></li>
          <li class="nav-item"><a class="nav-link" href="index.html#testimonials">Our Team</a></li>
          <li class="nav-item"><a class="nav-link" href="index.html#patient-care">Patient Care</a></li>
          <li class="nav-item"><a class="nav-link" href="index.html#clinics">Special Clinics</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Blog</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Internship</a></li>
          <li class="nav-item"><a class="nav-link" href="#">MRC Psychiatry</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Careers</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Second Opinion</a></li>
        </ul>
      </div>
    </div>
  </nav>
</header>
`;

var VZ_FOOTER = `
<footer class="vz-footer">
  <div class="container">
    <div class="row g-5">

      <div class="col-lg-4">
        <img src="img/nav.png" alt="Vazhikatti Mental Health Centre" class="vz-footer-logo">
        <p class="vz-footer-desc">Vazhikatti Mental Health Centre &amp; Research Institute is a government-licensed psychiatric hospital in Coimbatore, providing emergency, acute and de-addiction care.</p>

        <h3 class="vz-footer-head">Contact</h3>
        <ul class="vz-footer-list">
          <li><i class="bi bi-telephone-fill"></i>+91 89408 00500</li>
          <li><i class="bi bi-telephone-fill"></i>+91 89409 00500</li>
          <li><i class="bi bi-telephone-fill"></i>+91 98422 53053</li>
          <li><i class="bi bi-telephone-fill"></i>+91 75075 50050</li>
        </ul>

        <h3 class="vz-footer-head">Email</h3>
        <ul class="vz-footer-list">
          <li><a href="mailto:vazhikatti@gmail.com"><i class="bi bi-envelope-fill"></i>vazhikatti@gmail.com</a></li>
        </ul>

        <h3 class="vz-footer-head">Social Media</h3>
        <div class="vz-social">
          <a href="https://www.facebook.com/vazhikattimentalhealthcentre" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
          <a href="https://x.com/VazhikattiMHC" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
          <a href="https://www.instagram.com/vazhikattimentalhealthcentre/" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
          <a href="https://www.youtube.com/channel/UCfJoP7MwKmmPJo9HEleUmCA" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
        </div>
      </div>

      <div class="col-lg-4">
        <h3 class="vz-footer-head">Quick Links</h3>
        <ul class="vz-footer-list vz-footer-cols">
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="index.html#patient-care">Patient Care</a></li>
          <li><a href="index.html#clinics">Special Clinics</a></li>
          <li><a href="index.html#testimonials">Testimonials</a></li>
          <li><a href="index.html#faqs">FAQs</a></li>
          <li><a href="index.html#gallery">Gallery</a></li>
          <li><a href="#">Careers</a></li>
        </ul>

        <div class="row g-0">
          <div class="col-6">
            <h3 class="vz-footer-head">Legal</h3>
            <ul class="vz-footer-list">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
            </ul>
          </div>
          <div class="col-6">
            <h3 class="vz-footer-head">Cookies</h3>
            <ul class="vz-footer-list">
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">Cookie Settings</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <h3 class="vz-footer-head">Map</h3>
        <iframe
          class="vz-map"
          src="https://maps.google.com/maps?q=Vazhikatti+Mental+Health+Centre+Peelamedu+Coimbatore&amp;t=&amp;z=15&amp;ie=UTF8&amp;output=embed"
          loading="lazy"
          title="Vazhikatti location on map"></iframe>

        <h3 class="vz-footer-head">Address</h3>
        <p class="vz-footer-desc mt-0">
          <i class="bi bi-geo-alt-fill"></i>Nehru Street, Behind Fun Republic Mall, Avinashi Road, Peelamedu, Coimbatore – 641 004, Tamil Nadu, South India.
        </p>
      </div>

    </div>
  </div>

  <div class="vz-footer-bottom">
    <p class="mb-0">© 2026 Vazhikatti Mental Health Centre &amp; Research Institute. All rights reserved.</p>
  </div>
</footer>
`;

// Insert the header and footer into the placeholders on each page
document.getElementById('site-header').innerHTML = VZ_HEADER;
document.getElementById('site-footer').innerHTML = VZ_FOOTER;
