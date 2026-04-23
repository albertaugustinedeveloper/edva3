/* ================================================
   EDVA – Premium Education Consultancy
   JavaScript – Core Interactions
   ================================================ */

'use strict';

// ---- Sticky Header ----
const header = document.getElementById('site-header');
const scrollThreshold = 60;

function updateHeader() {
  if (window.scrollY > scrollThreshold) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader(); // Init

// ---- Mobile Navigation ----
const hamburger = document.getElementById('hamburger-btn');
const mainNav = document.getElementById('main-nav');

if (hamburger && mainNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = mainNav.style.display === 'flex';
    
    if (isOpen) {
      mainNav.style.display = 'none';
      document.body.style.overflow = '';
    } else {
      mainNav.style.display = 'flex';
      mainNav.style.flexDirection = 'column';
      mainNav.style.position = 'absolute';
      mainNav.style.top = '100%';
      mainNav.style.left = '0';
      mainNav.style.width = '100%';
      mainNav.style.background = '#fff';
      mainNav.style.padding = '20px';
      mainNav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      document.body.style.overflow = 'hidden';
    }
  });

  // Close nav on link click
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        mainNav.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  });
}

// ---- Smooth Scroll ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = header.offsetHeight + 20;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Search Button Action ----
const searchBtn = document.getElementById('search-btn');
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const coursesSection = document.getElementById('courses');
    if (coursesSection) {
      const offset = header.offsetHeight + 20;
      const top = coursesSection.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
}

// ---- Form Submission ----
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Sending...';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.innerText = 'Request Sent Successfully';
      btn.style.background = '#10B981'; // Success green
      
      setTimeout(() => {
        contactForm.reset();
        btn.innerText = originalText;
        btn.disabled = false;
        btn.style.background = '';
      }, 3000);
    }, 1500);
  });
}

// ---- Testimonial Manual Scroll & Snap ----
const testiViewport = document.querySelector('.testi-viewport');
const prevBtn = document.getElementById('prev-testi');
const nextBtn = document.getElementById('next-testi');

if (testiViewport && prevBtn && nextBtn) {
  // Manual Navigation (Step-based)
  const getStepSize = () => {
    const firstCard = testiViewport.querySelector('.testi-card');
    if (!firstCard) return 350;
    const width = firstCard.offsetWidth;
    const gap = 24; // Gap from CSS
    return width + gap;
  };

  nextBtn.addEventListener('click', () => {
    testiViewport.scrollBy({ left: getStepSize(), behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    testiViewport.scrollBy({ left: -getStepSize(), behavior: 'smooth' });
  });

  // Mouse Drag Scroll for Desktop
  let isDown = false;
  let startX;
  let scrollLeft;

  testiViewport.addEventListener('mousedown', (e) => {
    isDown = true;
    testiViewport.classList.add('active');
    startX = e.pageX - testiViewport.offsetLeft;
    scrollLeft = testiViewport.scrollLeft;
  });

  testiViewport.addEventListener('mouseleave', () => {
    isDown = false;
    testiViewport.classList.remove('active');
  });

  testiViewport.addEventListener('mouseup', () => {
    isDown = false;
    testiViewport.classList.remove('active');
  });

  testiViewport.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - testiViewport.offsetLeft;
    const walk = (x - startX) * 2; // Scroll faster
    testiViewport.scrollLeft = scrollLeft - walk;
  });
}

// ---- FAQ Accordion ----
const faqItems = document.querySelectorAll('.faq-item');

if (faqItems.length > 0) {
  // Init default open state
  const defaultOpen = document.querySelector('.faq-item.active');
  if (defaultOpen) {
    const answer = defaultOpen.querySelector('.faq-answer');
    if (answer && !answer.classList.contains('empty')) {
      answer.style.maxHeight = answer.scrollHeight + 40 + "px";
    }
  }

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all items
      faqItems.forEach(faq => {
        faq.classList.remove('active');
        const answer = faq.querySelector('.faq-answer');
        if (answer) {
          answer.style.maxHeight = null;
        }
      });
      
      // Open clicked item if it wasn't already open
      if (!isActive) {
        item.classList.add('active');
        const answer = item.querySelector('.faq-answer');
        if (answer && !answer.classList.contains('empty')) {
          answer.style.maxHeight = answer.scrollHeight + 40 + "px";
        }
      }
    });
  });
}
