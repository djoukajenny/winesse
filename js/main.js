/* ============================================
   JAVASCRIPT CENTRALISÉ - WINESSE
   Toutes les fonctionnalités JS du site
   ============================================ */

// ===== CONFIGURATION =====
const CONFIG = {
  // Breakpoints (doivent correspondre à ceux du thème)
  breakpoints: {
    sm: 576,
    md: 768,
    lg: 992,
    xl: 1200,
    xxl: 1400
  },
  
  // Animation
  animationDuration: 300,
  
  // Scroll
  scrollOffset: 80
};

// ===== UTILITAIRES =====
const Utils = {
  // Détecter la taille d'écran
  getBreakpoint() {
    const width = window.innerWidth;
    if (width >= CONFIG.breakpoints.xxl) return 'xxl';
    if (width >= CONFIG.breakpoints.xl) return 'xl';
    if (width >= CONFIG.breakpoints.lg) return 'lg';
    if (width >= CONFIG.breakpoints.md) return 'md';
    if (width >= CONFIG.breakpoints.sm) return 'sm';
    return 'xs';
  },
  
  // Vérifier si mobile
  isMobile() {
    return window.innerWidth < CONFIG.breakpoints.md;
  },
  
  // Smooth scroll
  smoothScrollTo(element, offset = CONFIG.scrollOffset) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  },
  
  // Debounce function
  debounce(func, wait) {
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
};

// ===== NAVIGATION =====
const Navigation = {
  init() {
    this.handleNavbarScroll();
    this.handleActiveLinks();
    this.handleSmoothScroll();
    this.handleMobileMenu();
  },
  
  // Navbar scroll effect
  handleNavbarScroll() {
    const navbar = document.querySelector('.navbar-winesse');
    if (!navbar) return;
    
    let lastScroll = 0;
    const scrollHandler = Utils.debounce(() => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        navbar.classList.add('scrolled');
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
      } else {
        navbar.classList.remove('scrolled');
        navbar.style.boxShadow = 'none';
      }
      
      lastScroll = currentScroll;
    }, 10);
    
    window.addEventListener('scroll', scrollHandler);
  },
  
  // Gérer les liens actifs
  handleActiveLinks() {
    const navLinks = document.querySelectorAll('.navbar-winesse .nav-link');
    const currentPath = window.location.pathname;
    
    navLinks.forEach(link => {
      const linkPath = new URL(link.href).pathname;
      if (linkPath === currentPath || 
          (currentPath === '/' && linkPath.includes('index'))) {
        link.classList.add('active');
      }
    });
  },
  
  // Smooth scroll pour les ancres
  handleSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          Utils.smoothScrollTo(target);
          
          // Fermer le menu mobile si ouvert
          const navbarCollapse = document.querySelector('.navbar-collapse');
          if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
          }
        }
      });
    });
  },
  
  // Gérer le menu mobile
  handleMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
      // Fermer le menu quand on clique sur un lien
      const navLinks = navbarCollapse.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          if (Utils.isMobile()) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
          }
        });
      });
    }
  }
};

// ===== ANIMATIONS AU SCROLL =====
const ScrollAnimations = {
  init() {
    this.observeElements();
  },
  
  observeElements() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observer les éléments avec la classe animate-on-scroll
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }
};

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialiser tous les modules
  Navigation.init();
  ScrollAnimations.init();
  
  // Log pour debug (à retirer en production)
  console.log('WINESSE - Site initialisé');
  console.log('Breakpoint actuel:', Utils.getBreakpoint());
});

// ===== EXPORTS (pour utilisation dans d'autres fichiers si nécessaire) =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Utils, Navigation, ScrollAnimations, CONFIG };
}
