document.addEventListener("DOMContentLoaded", function () {
  const navbarCollapse = document.getElementById("navbarSupportedContent");

  window.addEventListener("scroll", function () {
    if (navbarCollapse.classList.contains("show")) {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
      bsCollapse.hide();
    }
  });
});


/* ========================================
   CAREGIVER WEBSITE - INTERACTIVE SCRIPTS
   Scroll animations and user interactions
   ======================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

  /* ====================
     1. SMOOTH SCROLL TO ANCHORS
     Smooth scrolling for all anchor links
     ==================== */
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

  smoothScrollLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // Skip if href is just "#"
      if (href === '#' || href === '#!') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        // Calculate offset for fixed navbar
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
          navbarCollapse.classList.remove('show');
        }
      }
    });
  });


  /* ====================
     2. NAVBAR SCROLL EFFECT
     Add shadow and background on scroll
     ==================== */
  const navbar = document.querySelector('.navbar');
  let lastScrollTop = 0;

  window.addEventListener('scroll', function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add shadow when scrolled
    if (scrollTop > 50) {
      navbar.classList.add('shadow-lg');
      navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
      navbar.classList.remove('shadow-lg');
      navbar.style.backgroundColor = 'rgba(255, 255, 255, 1)';
    }

    lastScrollTop = scrollTop;
  });


  /* ====================
     3. INTERSECTION OBSERVER
     Animate elements when they come into view
     ==================== */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optional: stop observing after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with 'reveal' class
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(element => {
    observer.observe(element);
  });


  /* ====================
     4. COUNTER ANIMATION
     Animate numbers counting up
     ==================== */
  function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target + '+';
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current) + '+';
      }
    }, 16);
  }

  // Find all stat counters and animate them when visible
  const statCounters = document.querySelectorAll('.stat-counter');
  if (statCounters.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const target = parseInt(entry.target.dataset.count);
          animateCounter(entry.target, target);
        }
      });
    }, { threshold: 0.5 });

    statCounters.forEach(counter => statsObserver.observe(counter));
  }


  /* ====================
     5. FORM VALIDATION
     Enhanced form validation with animations
     ==================== */
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      // Check if form is valid
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();

        // Add shake animation to invalid inputs
        const invalidInputs = form.querySelectorAll(':invalid');
        invalidInputs.forEach(input => {
          input.style.animation = 'shake 0.5s';
          setTimeout(() => {
            input.style.animation = '';
          }, 500);
        });
      } else {
        // If newsletter form, show success message
        if (form.classList.contains('newsletter-form')) {
          e.preventDefault();
          showSuccessMessage('Thank you for subscribing!');
          form.reset();
        }
      }

      form.classList.add('was-validated');
    });

    // Remove validation class on input
    form.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('input', function () {
        if (this.checkValidity()) {
          this.classList.remove('is-invalid');
          this.classList.add('is-valid');
        } else {
          this.classList.remove('is-valid');
        }
      });
    });
  });

  // Shake animation for invalid inputs
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-10px); }
      75% { transform: translateX(10px); }
    }
  `;
  document.head.appendChild(style);


  /* ====================
     6. SUCCESS MESSAGE
     Show success notification
     ==================== */
  function showSuccessMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    alert.style.zIndex = '9999';
    alert.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alert);

    // Auto dismiss after 3 seconds
    setTimeout(() => {
      alert.classList.remove('show');
      setTimeout(() => alert.remove(), 150);
    }, 3000);
  }


  /* ====================
     7. LAZY LOADING IMAGES
     Load images as they come into view
     ==================== */
  const lazyImages = document.querySelectorAll('img[data-src]');

  if (lazyImages.length > 0) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  }


  /* ====================
     8. BACK TO TOP BUTTON
     Show/hide back to top button
     ==================== */
  // Create back to top button
  const backToTop = document.createElement('button');
  backToTop.innerHTML = '↑';
  backToTop.className = 'btn btn-primary position-fixed bottom-0 end-0 m-4 rounded-circle';
  backToTop.style.width = '50px';
  backToTop.style.height = '50px';
  backToTop.style.display = 'none';
  backToTop.style.zIndex = '1000';
  backToTop.setAttribute('aria-label', 'Back to top');

  document.body.appendChild(backToTop);

  // Show/hide based on scroll position
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTop.style.display = 'block';
      backToTop.style.animation = 'fadeIn 0.3s';
    } else {
      backToTop.style.display = 'none';
    }
  });

  // Scroll to top on click
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  /* ====================
     9. ACCORDION SMOOTH TRANSITION
     Enhance Bootstrap accordion
     ==================== */
  const accordionButtons = document.querySelectorAll('.accordion-button');

  accordionButtons.forEach(button => {
    button.addEventListener('click', function () {
      // Add smooth scroll to accordion item
      setTimeout(() => {
        const targetId = this.getAttribute('data-bs-target');
        const target = document.querySelector(targetId);
        if (target && target.classList.contains('show')) {
          const navbarHeight = document.querySelector('.navbar').offsetHeight;
          const targetPosition = this.offsetTop - navbarHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }, 350); // Match Bootstrap collapse transition time
    });
  });


  /* ====================
     10. CARD TILT EFFECT
     3D tilt effect on hover (optional)
     ==================== */
  const tiltCards = document.querySelectorAll('.feature-card, .service-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });


  /* ====================
     11. NAVBAR MOBILE MENU
     Close menu when clicking outside
     ==================== */
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');

  if (navbarToggler && navbarCollapse) {
    document.addEventListener('click', function (e) {
      const isClickInsideNav = navbar.contains(e.target);
      const isNavOpen = navbarCollapse.classList.contains('show');

      if (!isClickInsideNav && isNavOpen) {
        navbarToggler.click();
      }
    });
  }


  /* ====================
     12. PRELOADER (Optional)
     Show loading animation
     ==================== */
  // Uncomment to enable preloader
  /*
  const preloader = document.createElement('div');
  preloader.className = 'preloader';
  preloader.innerHTML = '<div class="spinner"></div>';
  document.body.appendChild(preloader);
  
  window.addEventListener('load', () => {
    preloader.style.opacity = '0';
    setTimeout(() => preloader.remove(), 300);
  });
  */


  /* ====================
     13. PERFORMANCE OPTIMIZATION
     Debounce scroll events
     ==================== */
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Use debounced scroll for better performance
  const debouncedScroll = debounce(() => {
    // Add any scroll-dependent functions here
  }, 10);

  window.addEventListener('scroll', debouncedScroll);


  console.log('🏥 Caregiver website loaded successfully!');
});


/* ====================
   14. UTILITY FUNCTIONS
   Reusable helper functions
   ==================== */

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Get scroll percentage
function getScrollPercentage() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  return (scrollTop / scrollHeight) * 100;
}




// Find all newsletter forms
// document.querySelectorAll('.newsletter-form').forEach(form => {
//   form.addEventListener('submit', async function (e) {
//     e.preventDefault();

//     const email = this.querySelector('input[type="email"]').value;

//     try {
//       const response = await fetch(`${API_URL}/newsletter/subscribe/`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ email: email })
//       });

//       const data = await response.json();

//       if (data.success) {
//         alert(data.message);
//         this.reset();
//       }
//     } catch (error) {
//       alert('Error subscribing. Please try again.');
//     }
//   });
// });

// Find all newsletter forms
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const API_URL = 'http://127.0.0.1:8000/api'; // ADD THIS LINE
    
    const email = this.querySelector('input[type="email"]').value;
    
    try {
      const response = await fetch(`${API_URL}/newsletter/subscribe/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email })
      });
      
      const data = await response.json();
      
      if (data.success) {
        showModal('Success!', data.message, 'success');
        this.reset();
      }
    } catch (error) {
      showModal('Error', 'Error subscribing. Please try again.', 'error');
    }
  });
});

// ADD THIS FUNCTION at the end of script.js
function showModal(title, message, type) {
  let modal = document.getElementById('newsletterModal');
  
  if (!modal) {
    const modalHTML = `
      <div class="modal fade" id="newsletterModal" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header" id="newsletterModalHeader">
              <h5 class="modal-title" id="newsletterModalTitle"></h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="newsletterModalBody"></div>
            <div class="modal-footer">
              <button type="button" class="btn btn-primary" data-bs-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    modal = document.getElementById('newsletterModal');
  }
  
  const modalHeader = document.getElementById('newsletterModalHeader');
  const modalTitle = document.getElementById('newsletterModalTitle');
  const modalBody = document.getElementById('newsletterModalBody');
  
  modalTitle.textContent = title;
  modalBody.textContent = message;
  
  if (type === 'success') {
    modalHeader.className = 'modal-header bg-success text-white';
  } else if (type === 'error') {
    modalHeader.className = 'modal-header bg-danger text-white';
  }
  
  const bsModal = new bootstrap.Modal(modal);
  bsModal.show();
}


// 🔍 Search Functionality
// Add global search:
async function searchSite(query) {
  try {
    const response = await fetch(`${API_URL}/search/?q=${query}`);
    const results = await response.json();

    console.log('Blog posts:', results.blog_posts);
    console.log('Services:', results.services);

    // Display results in your UI
    displaySearchResults(results);
  } catch (error) {
    console.error('Search error:', error);
  }
}

// Add search form
document.getElementById('search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const query = document.getElementById('search-input').value;
  searchSite(query);
});


// ⚠️ Error Handling
// Always include error handling:
async function apiCall() {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    // Show user-friendly error message
    showErrorMessage('Something went wrong. Please try again.');
    return null;
  }
}

function showErrorMessage(message) {
  const alert = document.createElement('div');
  alert.className = 'alert alert-danger';
  alert.textContent = message;
  document.body.prepend(alert);
  
  setTimeout(() => alert.remove(), 5000);
}