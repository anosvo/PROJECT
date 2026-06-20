/**
 * TRAVELIN - Premium Travel Agency
 * Main JavaScript File
 * ================================
 * Handles: Navigation, Search Widget, Countdown Timer,
 * Testimonial Slider, Scroll Animations, Login Form Validation,
 * Toast Notifications, and Counter Animations.
 */

// ============================
// Global Authentication Redirect
// ============================
(function() {
  const currentUser = localStorage.getItem('travelin_currentUser');
  const path = window.location.pathname;
  const page = path.split('/').pop();

  // Redirect to index if accessing auth pages while already logged in
  if (currentUser && (page === 'login.html' || page === 'register.html')) {
    window.location.replace('index.html');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  // Destinations Data
  const destinations = [
    {
      id: 'bali-tour',
      title: 'Paradise Bali Tour 4D3N',
      location: 'Bali, Indonesia',
      image: 'images/bali.png',
      discount: '-30% OFF',
      rating: 4.8,
      reviews: 324,
      originalPrice: 5500000,
      currentPrice: 3850000,
      budgetRange: '3-5'
    },
    {
      id: 'raja-ampat-diving',
      title: 'Raja Ampat Diving 5D4N',
      location: 'Papua Barat, Indonesia',
      image: 'images/raja-ampat.png',
      discount: '-25% OFF',
      rating: 4.9,
      reviews: 189,
      originalPrice: 12000000,
      currentPrice: 9000000,
      budgetRange: '5-10'
    },
    {
      id: 'komodo-explorer',
      title: 'Komodo Explorer 3D2N',
      location: 'NTT, Indonesia',
      image: 'images/komodo.png',
      discount: '-20% OFF',
      rating: 4.7,
      reviews: 256,
      originalPrice: 7500000,
      currentPrice: 6000000,
      budgetRange: '5-10'
    },
    {
      id: 'labuan-bajo-adventure',
      title: 'Labuan Bajo Adventure 4D3N',
      location: 'Flores, Indonesia',
      image: 'images/labuan-bajo.png',
      discount: '-35% OFF',
      rating: 4.9,
      reviews: 412,
      originalPrice: 8200000,
      currentPrice: 5330000,
      budgetRange: '5-10'
    },
    {
      id: 'yogyakarta-cultural',
      title: 'Borobudur Cultural Heritage 3D2N',
      location: 'Yogyakarta, Indonesia',
      image: 'images/hero.png',
      discount: '-30% OFF',
      rating: 4.8,
      reviews: 154,
      originalPrice: 3000000,
      currentPrice: 2100000,
      budgetRange: '1-3'
    },
    {
      id: 'lombok-escape',
      title: 'Gili Exotic Escape 3D2N',
      location: 'Lombok, Indonesia',
      image: 'images/bali.png',
      discount: '-30% OFF',
      rating: 4.7,
      reviews: 98,
      originalPrice: 4500000,
      currentPrice: 3150000,
      budgetRange: '3-5'
    },
    {
      id: 'raja-ampat-luxury',
      title: 'Raja Ampat Luxury Cruising 7D6N',
      location: 'Papua Barat, Indonesia',
      image: 'images/raja-ampat.png',
      discount: '-25% OFF',
      rating: 5.0,
      reviews: 64,
      originalPrice: 20000000,
      currentPrice: 15000000,
      budgetRange: '10+'
    }
  ];
  // Initialize users if not exists
  if (!localStorage.getItem('travelin_users')) {
    const initialUsers = [{
      email: 'alanhafizhan06@gmail.com',
      password: '1234'
    }];
    localStorage.setItem('travelin_users', JSON.stringify(initialUsers));
  }

  // Check login state
  const currentUser = localStorage.getItem('travelin_currentUser');
  const authButtons = document.getElementById('authButtons');
  const userProfile = document.getElementById('userProfile');
  const userNameDisplay = document.getElementById('userNameDisplay');
  const btnLogout = document.getElementById('btnLogout');

  if (authButtons && userProfile) {
    if (currentUser) {
      authButtons.style.display = 'none';
      userProfile.style.display = 'flex';
      if (userNameDisplay) userNameDisplay.textContent = currentUser;
    } else {
      authButtons.style.display = 'flex';
      userProfile.style.display = 'none';
    }
  }

  if (btnLogout) {
    btnLogout.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('travelin_currentUser');
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = 'Berhasil logout!';
        toast.className = 'toast success show';
        setTimeout(() => toast.classList.remove('show'), 3500);
      }
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    });
  }

  // ============================
  // Utility: Toast Notification
  // ============================
  const toast = document.getElementById('toast');

  function showToast(message, type = 'info') {
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // ============================
  // Section 1: Header & Navigation
  // ============================
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll-based header styling
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Check on load

  // Mobile menu toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      // Animate hamburger to X
      const spans = menuToggle.querySelectorAll('span');
      if (navMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  // Active nav link on scroll
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id], footer[id]');
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink);

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
      // Close mobile menu
      if (navMenu && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  });

  // ============================
  // Formatting & Dynamic Rendering Helpers
  // ============================
  function formatRupiah(num) {
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function generateStars(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        starsHtml += '<i class="fas fa-star"></i>';
      } else if (i === fullStars && hasHalf) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
      } else {
        starsHtml += '<i class="far fa-star"></i>';
      }
    }
    return starsHtml;
  }

  const dealsGrid = document.getElementById('dealsGrid');

  function renderDeals(data) {
    if (!dealsGrid) return;
    dealsGrid.innerHTML = '';

    if (data.length === 0) {
      dealsGrid.innerHTML = `
        <div class="no-results reveal visible">
          <i class="fas fa-search-minus"></i>
          <h3>Destinasi Tidak Ditemukan</h3>
          <p>Maaf, tidak ada paket wisata yang cocok dengan kriteria pencarian Anda. Coba cari destinasi atau rentang budget lain!</p>
        </div>
      `;
      return;
    }

    data.forEach(deal => {
      const card = document.createElement('div');
      card.className = 'deal-card reveal visible';
      card.innerHTML = `
        <div class="deal-card-image">
          <img src="${deal.image}" alt="${deal.title}" loading="lazy">
          <span class="deal-badge">${deal.discount}</span>
          <button class="deal-wishlist" aria-label="Add to wishlist" data-id="${deal.id}"><i class="far fa-heart"></i></button>
        </div>
        <div class="deal-card-body">
          <div class="deal-location">
            <i class="fas fa-map-marker-alt"></i> ${deal.location}
          </div>
          <h3 class="deal-title">${deal.title}</h3>
          <div class="deal-rating">
            <div class="stars">
              ${generateStars(deal.rating)}
            </div>
            <span class="rating-score">${deal.rating}</span>
            <span class="rating-count">(${deal.reviews} ulasan)</span>
          </div>
          <div class="deal-footer">
            <div class="deal-price">
              <span class="price-original">${formatRupiah(deal.originalPrice)}</span>
              <span class="price-current">${formatRupiah(deal.currentPrice)} <span>/orang</span></span>
            </div>
            <a href="#" class="btn-detail" data-id="${deal.id}">
              Lihat Detail <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      `;
      dealsGrid.appendChild(card);
    });
  }

  function renderSkeletons(count = 4) {
    if (!dealsGrid) return;
    dealsGrid.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const skeleton = document.createElement('div');
      skeleton.className = 'deal-card skeleton';
      skeleton.innerHTML = `
        <div class="skeleton-image"></div>
        <div class="deal-card-body">
          <div class="skeleton-text skeleton-location"></div>
          <div class="skeleton-text skeleton-title"></div>
          <div class="skeleton-text skeleton-rating"></div>
          <div class="deal-footer">
            <div class="skeleton-text skeleton-price"></div>
            <div class="skeleton-btn"></div>
          </div>
        </div>
      `;
      dealsGrid.appendChild(skeleton);
    }
  }

  // Initial Load Render
  renderDeals(destinations.slice(0, 4));

  // Event Delegation for Deals Grid
  if (dealsGrid) {
    dealsGrid.addEventListener('click', (e) => {
      // Click on Booking Button
      const btnDetail = e.target.closest('.btn-detail');
      if (btnDetail) {
        e.preventDefault();
        const dealId = btnDetail.getAttribute('data-id');
        const deal = destinations.find(d => d.id === dealId);
        if (deal) {
          handleBooking(deal);
        }
        return;
      }

      // Click on Wishlist Button
      const btnWishlist = e.target.closest('.deal-wishlist');
      if (btnWishlist) {
        e.preventDefault();
        const icon = btnWishlist.querySelector('i');
        if (icon.classList.contains('far')) {
          icon.classList.remove('far');
          icon.classList.add('fas');
          btnWishlist.style.background = 'var(--color-error)';
          btnWishlist.style.color = 'var(--color-white)';
          showToast('Ditambahkan ke wishlist ❤️', 'success');
        } else {
          icon.classList.remove('fas');
          icon.classList.add('far');
          btnWishlist.style.background = 'rgba(255, 255, 255, 0.9)';
          btnWishlist.style.color = 'var(--color-gray-400)';
          showToast('Dihapus dari wishlist', 'info');
        }
        return;
      }
    });
  }

  // Temporary booking handler (will be expanded in modal task)
  function handleBooking(deal) {
    const currentUser = localStorage.getItem('travelin_currentUser');
    if (!currentUser) {
      showToast('Silakan login terlebih dahulu untuk melakukan pemesanan!', 'error');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);
      return;
    }
    showToast(`Membuka simulasi pembayaran untuk ${deal.title}...`, 'success');
    if (typeof openPaymentModal === 'function') {
      openPaymentModal(deal);
    }
  }

  // ============================
  // Section 2: Hero Search Widget
  // ============================
  const searchForm = document.getElementById('searchForm');

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const destination = document.getElementById('destination').value.trim();
      const budget = document.getElementById('budget').value;

      // Show skeleton state
      renderSkeletons(4);

      // Scroll to deals section smoothly
      const dealsSection = document.getElementById('deals');
      if (dealsSection) {
        const offsetTop = dealsSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }

      const btnSearch = document.getElementById('btnSearch');
      const originalText = btnSearch.innerHTML;
      btnSearch.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mencari...';
      btnSearch.disabled = true;

      setTimeout(() => {
        // Filter destinations
        const filtered = destinations.filter(deal => {
          const matchesDest = !destination || 
            deal.title.toLowerCase().includes(destination.toLowerCase()) || 
            deal.location.toLowerCase().includes(destination.toLowerCase());
          const matchesBudget = !budget || deal.budgetRange === budget;
          return matchesDest && matchesBudget;
        });

        renderDeals(filtered);

        btnSearch.innerHTML = originalText;
        btnSearch.disabled = false;
        
        if (filtered.length > 0) {
          showToast(`Ditemukan ${filtered.length} paket wisata yang cocok!`, 'success');
        } else {
          showToast('Tidak ada paket wisata yang cocok.', 'error');
        }
      }, 1200);
    });
  }

  // ============================
  // Hero Counter Animation
  // ============================
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  function animateCounters() {
    statNumbers.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current).toLocaleString('id-ID') + '+';
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString('id-ID') + '+';
        }
      };

      updateCounter();
    });
  }

  // Trigger counter animation when hero is visible
  const heroSection = document.getElementById('hero');
  if (heroSection && statNumbers.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counterObserver.observe(heroSection);
  }

  // ============================
  // Section 3: Countdown Timer
  // ============================
  const timerHours = document.getElementById('timerHours');
  const timerMinutes = document.getElementById('timerMinutes');
  const timerSeconds = document.getElementById('timerSeconds');

  if (timerHours && timerMinutes && timerSeconds) {
    // Set countdown to 12 hours from now
    let totalSeconds = 12 * 3600 + 45 * 60 + 30;

    function updateTimer() {
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      timerHours.textContent = String(hours).padStart(2, '0');
      timerMinutes.textContent = String(minutes).padStart(2, '0');
      timerSeconds.textContent = String(seconds).padStart(2, '0');

      if (totalSeconds > 0) {
        totalSeconds--;
      } else {
        // Reset timer
        totalSeconds = 24 * 3600;
      }
    }

    setInterval(updateTimer, 1000);
    updateTimer();
  }

  // ============================
  // Section 3: Wishlist Toggle (Delegated to Deals Grid delegation handler)
  // ============================

  // ============================
  // Section 5: Testimonial Slider
  // ============================
  const testimonialTrack = document.getElementById('testimonialTrack');
  const sliderPrev = document.getElementById('sliderPrev');
  const sliderNext = document.getElementById('sliderNext');
  const sliderDots = document.getElementById('sliderDots');

  if (testimonialTrack && sliderPrev && sliderNext && sliderDots) {
    let currentSlide = 0;
    let slidesPerView = 3;
    const totalCards = testimonialTrack.children.length;

    function updateSlidesPerView() {
      if (window.innerWidth <= 768) {
        slidesPerView = 1;
      } else if (window.innerWidth <= 1024) {
        slidesPerView = 2;
      } else {
        slidesPerView = 3;
      }
    }

    function getMaxSlide() {
      return Math.max(0, totalCards - slidesPerView);
    }

    function updateSlider() {
      updateSlidesPerView();
      const cardWidth = testimonialTrack.children[0].offsetWidth;
      const gap = 24; // var(--space-xl) = 2rem = ~32px
      const translateX = currentSlide * (cardWidth + gap);
      testimonialTrack.style.transform = `translateX(-${translateX}px)`;

      // Update dots
      const dots = sliderDots.querySelectorAll('.slider-dot');
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
      });
    }

    sliderNext.addEventListener('click', () => {
      currentSlide = currentSlide < getMaxSlide() ? currentSlide + 1 : 0;
      updateSlider();
    });

    sliderPrev.addEventListener('click', () => {
      currentSlide = currentSlide > 0 ? currentSlide - 1 : getMaxSlide();
      updateSlider();
    });

    // Dot navigation
    const dots = sliderDots.querySelectorAll('.slider-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        currentSlide = parseInt(dot.getAttribute('data-index'));
        updateSlider();
      });
    });

    // Auto-slide
    let autoSlide = setInterval(() => {
      currentSlide = currentSlide < getMaxSlide() ? currentSlide + 1 : 0;
      updateSlider();
    }, 5000);

    // Pause auto-slide on hover
    testimonialTrack.addEventListener('mouseenter', () => clearInterval(autoSlide));
    testimonialTrack.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => {
        currentSlide = currentSlide < getMaxSlide() ? currentSlide + 1 : 0;
        updateSlider();
      }, 5000);
    });

    window.addEventListener('resize', updateSlider);
    updateSlider();
  }

  // ============================
  // Scroll Reveal Animations
  // ============================
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger the animation
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ============================
  // Newsletter Subscription
  // ============================
  const btnNewsletter = document.getElementById('btnNewsletter');
  const newsletterEmail = document.getElementById('newsletterEmail');

  if (btnNewsletter && newsletterEmail) {
    btnNewsletter.addEventListener('click', () => {
      const email = newsletterEmail.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        showToast('Silakan masukkan email Anda!', 'error');
        return;
      }

      if (!emailRegex.test(email)) {
        showToast('Format email tidak valid!', 'error');
        return;
      }

      btnNewsletter.textContent = '...';
      btnNewsletter.disabled = true;

      setTimeout(() => {
        showToast('Berhasil berlangganan newsletter! 🎉', 'success');
        newsletterEmail.value = '';
        btnNewsletter.textContent = 'Subscribe';
        btnNewsletter.disabled = false;
      }, 1500);
    });
  }

  // ============================
  // Login Form Validation
  // ============================
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    const emailWrapper = document.getElementById('emailWrapper');
    const passwordWrapper = document.getElementById('passwordWrapper');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const togglePassword = document.getElementById('togglePassword');
    const btnSubmitLogin = document.getElementById('btnSubmitLogin');

    // Email regex validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Toggle password visibility
    if (togglePassword && loginPassword) {
      togglePassword.addEventListener('click', () => {
        const icon = togglePassword.querySelector('i');
        if (loginPassword.type === 'password') {
          loginPassword.type = 'text';
          icon.classList.remove('fa-eye');
          icon.classList.add('fa-eye-slash');
        } else {
          loginPassword.type = 'password';
          icon.classList.remove('fa-eye-slash');
          icon.classList.add('fa-eye');
        }
      });
    }

    // Real-time email validation
    if (loginEmail) {
      loginEmail.addEventListener('input', () => {
        const value = loginEmail.value.trim();
        if (value && !emailRegex.test(value)) {
          emailWrapper.classList.add('error');
          emailError.classList.add('visible');
        } else {
          emailWrapper.classList.remove('error');
          emailError.classList.remove('visible');
        }
      });

      loginEmail.addEventListener('blur', () => {
        const value = loginEmail.value.trim();
        if (value && !emailRegex.test(value)) {
          emailWrapper.classList.add('error');
          emailError.classList.add('visible');
        }
      });
    }

    // Form submission
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const email = loginEmail.value.trim();
      const password = loginPassword.value;

      // Validate email
      if (!email || !emailRegex.test(email)) {
        emailWrapper.classList.add('error');
        emailError.classList.add('visible');
        isValid = false;
      } else {
        emailWrapper.classList.remove('error');
        emailError.classList.remove('visible');
      }

      // Validate password
      if (!password) {
        passwordWrapper.classList.add('error');
        passwordError.classList.add('visible');
        isValid = false;
      } else {
        passwordWrapper.classList.remove('error');
        passwordError.classList.remove('visible');
      }

      if (!isValid) {
        showToast('Mohon perbaiki kesalahan pada form!', 'error');
        return;
      }

      // Check credentials
      const users = JSON.parse(localStorage.getItem('travelin_users')) || [];
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        showToast('Email atau password salah!', 'error');
        return;
      }

      // Lock button and show loading
      btnSubmitLogin.classList.add('loading');
      btnSubmitLogin.disabled = true;
      loginEmail.disabled = true;
      loginPassword.disabled = true;

      // Simulate authentication process
      setTimeout(() => {
        btnSubmitLogin.classList.remove('loading');
        btnSubmitLogin.disabled = false;
        loginEmail.disabled = false;
        loginPassword.disabled = false;

        localStorage.setItem('travelin_currentUser', email);
        showToast('Login berhasil! Mengalihkan ke halaman utama...', 'success');

        // Redirect after success
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      }, 1500);
    });

    // Clear error on password input
    if (loginPassword) {
      loginPassword.addEventListener('input', () => {
        if (loginPassword.value) {
          passwordWrapper.classList.remove('error');
          passwordError.classList.remove('visible');
        }
      });
    }

    // Forgot password link
    const forgotPasswordLink = document.getElementById('forgotPasswordLink');
    if (forgotPasswordLink) {
      forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Link reset password telah dikirim ke email Anda!', 'info');
      });
    }

    // Register link
    const registerLink = document.getElementById('registerLink');
    if (registerLink) {
      registerLink.addEventListener('click', (e) => {
        // e.preventDefault();
        // showToast('Halaman registrasi sedang dalam pengembangan.', 'info');
      });
    }
  }

  // ============================
  // Register Form Validation
  // ============================
  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    const registerEmail = document.getElementById('registerEmail');
    const registerPassword = document.getElementById('registerPassword');
    const regEmailWrapper = document.getElementById('regEmailWrapper');
    const regPasswordWrapper = document.getElementById('regPasswordWrapper');
    const regEmailError = document.getElementById('regEmailError');
    const regPasswordError = document.getElementById('regPasswordError');
    const regTogglePassword = document.getElementById('regTogglePassword');
    const btnSubmitRegister = document.getElementById('btnSubmitRegister');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (regTogglePassword && registerPassword) {
      regTogglePassword.addEventListener('click', () => {
        const icon = regTogglePassword.querySelector('i');
        if (registerPassword.type === 'password') {
          registerPassword.type = 'text';
          icon.classList.remove('fa-eye');
          icon.classList.add('fa-eye-slash');
        } else {
          registerPassword.type = 'password';
          icon.classList.remove('fa-eye-slash');
          icon.classList.add('fa-eye');
        }
      });
    }

    if (registerEmail) {
      registerEmail.addEventListener('input', () => {
        const value = registerEmail.value.trim();
        if (value && !emailRegex.test(value)) {
          regEmailWrapper.classList.add('error');
          regEmailError.classList.add('visible');
        } else {
          regEmailWrapper.classList.remove('error');
          regEmailError.classList.remove('visible');
        }
      });
    }

    if (registerPassword) {
      registerPassword.addEventListener('input', () => {
        if (registerPassword.value) {
          regPasswordWrapper.classList.remove('error');
          regPasswordError.classList.remove('visible');
        }
      });
    }

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const email = registerEmail.value.trim();
      const password = registerPassword.value;

      if (!email || !emailRegex.test(email)) {
        regEmailWrapper.classList.add('error');
        regEmailError.classList.add('visible');
        isValid = false;
      } else {
        regEmailWrapper.classList.remove('error');
        regEmailError.classList.remove('visible');
      }

      if (!password) {
        regPasswordWrapper.classList.add('error');
        regPasswordError.classList.add('visible');
        isValid = false;
      } else {
        regPasswordWrapper.classList.remove('error');
        regPasswordError.classList.remove('visible');
      }

      if (!isValid) {
        showToast('Mohon perbaiki kesalahan pada form!', 'error');
        return;
      }

      const users = JSON.parse(localStorage.getItem('travelin_users')) || [];
      const userExists = users.find(u => u.email === email);

      if (userExists) {
        showToast('Email sudah terdaftar!', 'error');
        return;
      }

      btnSubmitRegister.classList.add('loading');
      btnSubmitRegister.disabled = true;
      registerEmail.disabled = true;
      registerPassword.disabled = true;

      setTimeout(() => {
        btnSubmitRegister.classList.remove('loading');
        btnSubmitRegister.disabled = false;
        registerEmail.disabled = false;
        registerPassword.disabled = false;

        users.push({ email, password });
        localStorage.setItem('travelin_users', JSON.stringify(users));
        localStorage.setItem('travelin_currentUser', email);

        showToast('Registrasi berhasil! Mengalihkan ke halaman utama...', 'success');

        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      }, 1500);
    });
  }

  // ============================
  // Deal Detail Buttons (Delegated to Deals Grid delegation handler)
  // ============================

  // ============================
  // Hero Carousel Engine
  // ============================
  const slides = document.querySelectorAll('.carousel-slide');
  const heroDots = document.querySelectorAll('#heroCarouselDots .carousel-dot');
  let currentHeroSlide = 0;
  let heroCarouselInterval;

  function showHeroSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(slide => slide.classList.remove('active'));
    heroDots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    if (heroDots[index]) heroDots[index].classList.add('active');
    currentHeroSlide = index;
  }

  function nextHeroSlide() {
    let next = (currentHeroSlide + 1) % slides.length;
    showHeroSlide(next);
  }

  function startHeroCarousel() {
    heroCarouselInterval = setInterval(nextHeroSlide, 5000);
  }

  function stopHeroCarousel() {
    clearInterval(heroCarouselInterval);
  }

  if (slides.length > 0 && heroDots.length > 0) {
    heroDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        stopHeroCarousel();
        showHeroSlide(index);
        startHeroCarousel();
      });
    });

    startHeroCarousel();
  }

  // ============================
  // Parallax Hero Effect
  // ============================
  const slideImages = document.querySelectorAll('.carousel-slide img');
  if (slideImages.length > 0) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        slideImages.forEach(img => {
          img.style.transform = `translateY(${scrolled * 0.3}px) scale(1.1)`;
        });
      }
    });
  }

  // ============================
  // QRIS Payment Modal Engine
  // ============================
  const paymentModalOverlay = document.getElementById('paymentModalOverlay');
  const btnClosePaymentModal = document.getElementById('btnClosePaymentModal');
  const paymentScreenPending = document.getElementById('paymentScreenPending');
  const paymentScreenSuccess = document.getElementById('paymentScreenSuccess');
  const paymentDealTitle = document.getElementById('paymentDealTitle');
  const paymentDealPrice = document.getElementById('paymentDealPrice');
  const paymentQrImage = document.getElementById('paymentQrImage');
  const paymentTimerCountdown = document.getElementById('paymentTimerCountdown');
  const btnConfirmPayment = document.getElementById('btnConfirmPayment');
  const btnCancelPayment = document.getElementById('btnCancelPayment');
  const btnExitSuccess = document.getElementById('btnExitSuccess');

  const receiptTxId = document.getElementById('receiptTxId');
  const receiptDealTitle = document.getElementById('receiptDealTitle');
  const receiptAmount = document.getElementById('receiptAmount');

  let paymentTimerInterval;

  function openPaymentModal(deal) {
    if (!paymentModalOverlay) return;

    // Set content
    if (paymentDealTitle) paymentDealTitle.textContent = deal.title;
    if (paymentDealPrice) paymentDealPrice.textContent = formatRupiah(deal.currentPrice);
    
    // Set QR code dynamic URL using qrserver API
    if (paymentQrImage) {
      paymentQrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=1a1a2e&data=TRAVELIN-PAYMENT-${deal.id}-${deal.currentPrice}`;
    }

    // Toggle screen
    if (paymentScreenPending) paymentScreenPending.classList.add('active');
    if (paymentScreenSuccess) paymentScreenSuccess.classList.remove('active');

    // Reset and Start Timer (15 minutes)
    startPaymentTimer(900);

    // Show modal
    paymentModalOverlay.classList.add('show');
  }

  function closePaymentModal() {
    if (!paymentModalOverlay) return;
    clearInterval(paymentTimerInterval);
    paymentModalOverlay.classList.remove('show');
  }

  function startPaymentTimer(duration) {
    clearInterval(paymentTimerInterval);
    let timeRemaining = duration;

    function updateTimerDisplay() {
      const minutes = Math.floor(timeRemaining / 60);
      const seconds = timeRemaining % 60;
      if (paymentTimerCountdown) {
        paymentTimerCountdown.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }

      if (timeRemaining <= 0) {
        clearInterval(paymentTimerInterval);
        showToast('Waktu pembayaran habis. Transaksi dibatalkan.', 'error');
        closePaymentModal();
      } else {
        timeRemaining--;
      }
    }

    updateTimerDisplay();
    paymentTimerInterval = setInterval(updateTimerDisplay, 1000);
  }

  function simulatePaymentSuccess() {
    clearInterval(paymentTimerInterval);

    // Get current deal title & price
    const dealTitle = paymentDealTitle ? paymentDealTitle.textContent : 'Paket Wisata';
    const dealPrice = paymentDealPrice ? paymentDealPrice.textContent : 'Rp 0';

    // Generate random transaction ID
    const randomTxId = 'TRV-' + Math.floor(100000000 + Math.random() * 900000000);

    // Set receipt data
    if (receiptTxId) receiptTxId.textContent = randomTxId;
    if (receiptDealTitle) receiptDealTitle.textContent = dealTitle;
    if (receiptAmount) receiptAmount.textContent = dealPrice;

    // Toggle screens
    if (paymentScreenPending) paymentScreenPending.classList.remove('active');
    if (paymentScreenSuccess) paymentScreenSuccess.classList.add('active');

    showToast('Pembayaran berhasil diverifikasi! 🎉', 'success');
  }

  // Event Listeners for Modal
  if (btnClosePaymentModal) {
    btnClosePaymentModal.addEventListener('click', closePaymentModal);
  }

  if (btnCancelPayment) {
    btnCancelPayment.addEventListener('click', () => {
      closePaymentModal();
      showToast('Transaksi dibatalkan oleh pengguna.', 'info');
    });
  }

  if (btnConfirmPayment) {
    btnConfirmPayment.addEventListener('click', simulatePaymentSuccess);
  }

  if (btnExitSuccess) {
    btnExitSuccess.addEventListener('click', closePaymentModal);
  }

  // Close modal when clicking outside the card container
  if (paymentModalOverlay) {
    paymentModalOverlay.addEventListener('click', (e) => {
      if (e.target === paymentModalOverlay) {
        closePaymentModal();
      }
    });
  }
});
