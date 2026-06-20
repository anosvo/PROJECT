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

  // Redirect to login if accessing index without login
  if (!currentUser && (page === '' || page === 'index.html')) {
    window.location.replace('login.html');
  }

  // Redirect to index if accessing auth pages while already logged in
  if (currentUser && (page === 'login.html' || page === 'register.html')) {
    window.location.replace('index.html');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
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
  // Section 2: Hero Search Widget
  // ============================
  const searchForm = document.getElementById('searchForm');

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const destination = document.getElementById('destination').value.trim();
      const departDate = document.getElementById('departDate').value;
      const budget = document.getElementById('budget').value;

      if (!destination) {
        showToast('Silakan masukkan destinasi tujuan Anda!', 'error');
        document.getElementById('destination').focus();
        return;
      }

      showToast(`Mencari paket wisata ke "${destination}"...`, 'info');

      // Simulate search with animation
      const btnSearch = document.getElementById('btnSearch');
      btnSearch.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mencari...';
      btnSearch.disabled = true;

      setTimeout(() => {
        btnSearch.innerHTML = '<i class="fas fa-search"></i> Cari';
        btnSearch.disabled = false;
        showToast(`Ditemukan 12 paket wisata ke ${destination}!`, 'success');
      }, 2000);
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
  // Section 3: Wishlist Toggle
  // ============================
  const wishlistButtons = document.querySelectorAll('.deal-wishlist');

  wishlistButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.background = 'var(--color-error)';
        btn.style.color = 'var(--color-white)';
        showToast('Ditambahkan ke wishlist ❤️', 'success');
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.background = 'rgba(255, 255, 255, 0.9)';
        btn.style.color = 'var(--color-gray-400)';
        showToast('Dihapus dari wishlist', 'info');
      }
    });
  });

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
  // Deal Detail Buttons
  // ============================
  const detailButtons = document.querySelectorAll('.btn-detail');
  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Halaman detail paket sedang dalam pengembangan.', 'info');
    });
  });

  // ============================
  // Parallax Hero Effect
  // ============================
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.1)`;
      }
    });
  }
});
