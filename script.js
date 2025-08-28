// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const loadingLogo = document.getElementById('loadingLogo');
const header = document.getElementById('header');
const mainContent = document.getElementById('mainContent');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const galleryModal = document.getElementById('galleryModal');
const contactForm = document.getElementById('contactForm');
const particlesContainer = document.getElementById('particles');

// Loading Animation
window.addEventListener('load', () => {
  // Start fade out immediately
  loadingScreen.classList.add('fade-out');
  
  // Hide loading screen after fade animation completes
  setTimeout(() => {
    loadingScreen.style.display = 'none';
    header.classList.add('show');
    mainContent.classList.add('show');
    createParticles();
    initSlideButton(); // Initialize slide button
  }, 800);
});

// Smooth Scrolling
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Phone Call Function
function makeCall(phoneNumber) {
  window.location.href = `tel:${phoneNumber}`;
}

// WhatsApp Function
function openWhatsApp() {
  window.open('https://wa.me/919351699923', '_blank');
}

// Slide Button Functionality
function initSlideButton() {
  const slideButton = document.getElementById('slideButton');
  const slideThumb = document.getElementById('slideThumb');
  
  if (!slideButton || !slideThumb) return;
  
  let isDragging = false;
  let startX = 0;
  let startLeft = 0;
  let threshold = 200; // Distance to slide to complete
  
  // Touch events for mobile
  slideThumb.addEventListener('touchstart', handleTouchStart, { passive: false });
  slideThumb.addEventListener('touchmove', handleTouchMove, { passive: false });
  slideThumb.addEventListener('touchend', handleTouchEnd, { passive: false });
  
  // Mouse events for desktop
  slideThumb.addEventListener('mousedown', handleMouseDown);
  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);
  
  function handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    startX = touch.clientX;
    startLeft = parseInt(slideThumb.style.left) || 5;
    isDragging = true;
    slideThumb.classList.add('sliding');
  }
  
  function handleTouchMove(e) {
    e.preventDefault();
    if (!isDragging) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - startX;
    const newLeft = Math.max(5, Math.min(startLeft + deltaX, slideButton.offsetWidth - 55));
    
    slideThumb.style.left = newLeft + 'px';
    
    // Check if completed
    if (newLeft >= threshold) {
      completeSlide();
    }
  }
  
  function handleTouchEnd(e) {
    e.preventDefault();
    if (!isDragging) return;
    
    isDragging = false;
    slideThumb.classList.remove('sliding');
    
    const currentLeft = parseInt(slideThumb.style.left) || 5;
    if (currentLeft < threshold) {
      // Reset to start position
      slideThumb.style.left = '5px';
    }
  }
  
  function handleMouseDown(e) {
    e.preventDefault();
    startX = e.clientX;
    startLeft = parseInt(slideThumb.style.left) || 5;
    isDragging = true;
    slideThumb.classList.add('sliding');
  }
  
  function handleMouseMove(e) {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX;
    const newLeft = Math.max(5, Math.min(startLeft + deltaX, slideButton.offsetWidth - 55));
    
    slideThumb.style.left = newLeft + 'px';
    
    // Check if completed
    if (newLeft >= threshold) {
      completeSlide();
    }
  }
  
  function handleMouseUp(e) {
    if (!isDragging) return;
    
    isDragging = false;
    slideThumb.classList.remove('sliding');
    
    const currentLeft = parseInt(slideThumb.style.left) || 5;
    if (currentLeft < threshold) {
      // Reset to start position
      slideThumb.style.left = '5px';
    }
  }
  
  function completeSlide() {
    slideButton.classList.add('completed');
    slideThumb.style.left = (slideButton.offsetWidth - 55) + 'px';
    
    // Open WhatsApp after a short delay
    setTimeout(() => {
      openWhatsApp();
      // Reset after opening WhatsApp
      setTimeout(() => {
        slideButton.classList.remove('completed');
        slideThumb.style.left = '5px';
      }, 2000);
    }, 500);
  }
  
  // Reset button on page refresh
  slideThumb.style.left = '5px';
}

// Mobile Navigation
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Gallery Modal Functions
function openGalleryModal() {
  galleryModal.classList.add('show');
  galleryModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  // Show all hidden masterpiece items when modal opens
  const hiddenItems = document.querySelectorAll('.hidden-masterpiece');
  hiddenItems.forEach(item => {
    item.style.display = 'block';
  });
}

function closeGalleryModal() {
  galleryModal.classList.remove('show');
  setTimeout(() => {
    galleryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Hide all hidden masterpiece items when modal closes
    const hiddenItems = document.querySelectorAll('.hidden-masterpiece');
    hiddenItems.forEach(item => {
      item.style.display = 'none';
    });
  }, 300);
}

// Close modal when clicking outside
galleryModal.addEventListener('click', (e) => {
  if (e.target === galleryModal) {
    closeGalleryModal();
  }
});

// Escape key to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && galleryModal.classList.contains('show')) {
    closeGalleryModal();
  }
});

// Particles Animation
function createParticles() {
  const particleCount = 50;
  
  for (let i = 0; i < particleCount; i++) {
    createParticle();
  }
}

function createParticle() {
  const particle = document.createElement('div');
  particle.className = 'particle';
  
  // Random position
  particle.style.left = Math.random() * 100 + '%';
  particle.style.top = Math.random() * 100 + '%';
  
  // Random animation delay
  particle.style.animationDelay = Math.random() * 6 + 's';
  particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
  
  particlesContainer.appendChild(particle);
}

// Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
    }
  });
}, observerOptions);

// Observe elements for scroll animations
window.addEventListener('load', () => {
  const elementsToAnimate = document.querySelectorAll('.service-card, .masterpiece-item, .about-content, .contact-content');
  
  elementsToAnimate.forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
});

// Header scroll effect
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 100) {
    header.style.background = 'rgba(26, 26, 26, 0.98)';
    header.style.backdropFilter = 'blur(15px)';
  } else {
    header.style.background = 'rgba(26, 26, 26, 0.95)';
    header.style.backdropFilter = 'blur(10px)';
  }
  
  lastScrollTop = scrollTop;
});

// Contact Form Handling
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  // Simple form validation
  if (!data.name || !data.email || !data.phone) {
    alert('Please fill in all required fields.');
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    alert('Please enter a valid email address.');
    return;
  }
  
  // Phone validation
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
    alert('Please enter a valid phone number.');
    return;
  }
  
  // Simulate form submission
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 2000);
});

// Smooth reveal animations for sections
const revealSections = document.querySelectorAll('section');
const revealSection = function(entries, observer) {
  const [entry] = entries;
  
  if (!entry.isIntersecting) return;
  
  entry.target.style.opacity = '1';
  entry.target.style.transform = 'translateY(0)';
  observer.unobserve(entry.target);
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

revealSections.forEach(function(section) {
  section.style.opacity = '0';
  section.style.transform = 'translateY(50px)';
  section.style.transition = 'all 0.8s ease-out';
  sectionObserver.observe(section);
});

// Masterpiece Image Hover Effects
document.querySelectorAll('.masterpiece-image').forEach(img => {
  img.addEventListener('mouseenter', () => {
    img.style.transform = 'scale(1.1)';
  });
  
  img.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1)';
  });
});

// Modal Gallery Image Click
document.querySelectorAll('.modal-gallery-image').forEach(img => {
  img.addEventListener('click', () => {
    // Create full-size image viewer
    const viewer = document.createElement('div');
    viewer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.95);
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    `;
    
    const fullImg = document.createElement('img');
    fullImg.src = img.src;
    fullImg.style.cssText = `
      max-width: 90%;
      max-height: 90%;
      object-fit: contain;
      border-radius: 10px;
    `;
    
    viewer.appendChild(fullImg);
    document.body.appendChild(viewer);
    
    viewer.addEventListener('click', () => {
      document.body.removeChild(viewer);
    });
  });
});

// Service Card Hover Effects
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});



// Active navigation link highlighting
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});

// Button ripple effect
function createRipple(event) {
  const button = event.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
  circle.classList.add('ripple');
  
  const ripple = button.getElementsByClassName('ripple')[0];
  if (ripple) {
    ripple.remove();
  }
  
  button.appendChild(circle);
}

// Add ripple effect to buttons
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline').forEach(btn => {
  btn.addEventListener('click', createRipple);
});

// Add CSS for ripple effect
const rippleCSS = `
  .btn-primary, .btn-secondary, .btn-outline {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.3);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;

const style = document.createElement('style');
style.textContent = rippleCSS;
document.head.appendChild(style);

// Preload images for better performance
const imageUrls = [
  'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
  'https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop&crop=faces',
  'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
];

imageUrls.forEach(url => {
  const img = new Image();
  img.src = url;
});

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  console.log('Royal Beauty Parlour website loaded successfully!');
});