
// load-components.js
// load-components.js
// Loads navbar and footer, and handles dropdown and search bar interactions

document.addEventListener('DOMContentLoaded', function() {
  // Load Navbar
  fetch('/navbar.html')
    .then(res => res.text())
    .then(html => {
      document.getElementById('navbar').innerHTML = html;
      // After navbar is loaded, add search bar logic (not overlay)
      const searchBtn = document.querySelector('.navbar-search');
      const searchBar = document.getElementById('searchBar');
      const closeBtn = document.getElementById('searchBarClose');
      const navbar = document.getElementById('navbarMain');
      if (searchBtn && searchBar && closeBtn && navbar) {
        searchBtn.addEventListener('click', function() {
          searchBar.classList.add('active');
          navbar.classList.add('search-active');
          setTimeout(() => {
            searchBar.querySelector('input').focus();
          }, 300);
        });
        closeBtn.addEventListener('click', function() {
          searchBar.classList.remove('active');
          navbar.classList.remove('search-active');
        });
        document.addEventListener('keydown', function(e) {
          if (e.key === 'Escape') {
            searchBar.classList.remove('active');
            navbar.classList.remove('search-active');
          }
        });
      }

      // Active menu logic (moved from navbar.html)
      const menuLinks = document.querySelectorAll('.navbar-menu li a');
      const currentPath = window.location.pathname.replace(/\/index\.html$/, '/');
      // Highlight current page on load
      menuLinks.forEach(link => {
        link.classList.remove('active');
        let linkPath = link.getAttribute('href');
        // Normalize trailing slash
        let normalizedLink = linkPath.replace(/\/index\.html$/, '/');
        if (
          normalizedLink === currentPath ||
          (normalizedLink !== '/' && currentPath.startsWith(normalizedLink))
        ) {
          link.classList.add('active');
        }
      });
      // On click, set active for clicked link only
      menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          menuLinks.forEach(l => l.classList.remove('active'));
          this.classList.add('active');
        });
      });

      // Navbar shrink on scroll logic for all pages
      function handleNavbarShrink() {
        if (!navbar) return;
        if (window.scrollY > 50) {
          navbar.classList.add('navbar-shrink');
        } else {
          navbar.classList.remove('navbar-shrink');
        }
      }
      window.addEventListener('scroll', handleNavbarShrink);
      // Run once on load
      handleNavbarShrink();
    });
  // Load Footer
  fetch('/footer.html')
    .then(res => res.text())
    .then(html => {
      document.getElementById('footer').innerHTML = html;
    });
});

// Setup navbar dropdowns, responsive menu, and search bar toggle
function setupNavbarInteractions() {
  // Dropdown menu for desktop and mobile
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(drop => {
    // Desktop hover
    drop.addEventListener('mouseenter', function() {
      this.classList.add('open');
    });
    drop.addEventListener('mouseleave', function() {
      this.classList.remove('open');
    });
    // Mobile click
    drop.querySelector('.dropbtn').addEventListener('click', function(e) {
      e.preventDefault();
      drop.classList.toggle('open');
    });
  });
  // Responsive navbar toggle
  const toggle = document.querySelector('.navbar-toggle');
  const links = document.querySelector('.navbar-links');
  if (toggle && links) {
    toggle.addEventListener('click', function() {
      links.classList.toggle('open');
    });
  }
  // Search bar toggle
  const searchToggle = document.getElementById('search-toggle');
  const searchBar = document.getElementById('search-bar');
  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', function() {
      if (searchBar.style.display === 'none' || searchBar.style.display === '') {
        searchBar.style.display = 'inline-block';
        searchBar.focus();
      } else {
        searchBar.style.display = 'none';
      }
    });
  }
}

fetch('/footer.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('footer').innerHTML = html;
  });
