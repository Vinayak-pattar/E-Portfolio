document.addEventListener('DOMContentLoaded', () => {
  // --- Typewriter Effect ---
  const typewriterText = document.getElementById('typewriter-text');
  const phrases = [
    'Exploring Problem Solving',
    'Aspiring Software Engineer',
    'C/C++ & Python Developer',
    'Tech Enthusiast & Learner'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      // Backspacing
      typewriterText.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40; // delete faster
    } else {
      // Typing
      typewriterText.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // standard speed
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at complete phrase
      isDeleting = true;
      typingSpeed = 2000; // wait 2s before deleting
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 500; // brief pause before next phrase
    }

    setTimeout(type, typingSpeed);
  }

  // Start typewriter
  if (typewriterText) {
    type();
  }


  // --- Header Scrolled Background Change ---
  const header = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // --- Mobile Menu Toggle ---
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Toggle icon representation
      const icon = mobileMenuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (icon) {
          icon.className = 'fa-solid fa-bars';
        }
      });
    });
  }


  // --- Scroll Spy: Active Navigation Links ---
  const sections = document.querySelectorAll('section');

  function scrollSpy() {
    const scrollPos = window.scrollY || document.documentElement.scrollTop;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // offset for navbar height
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', scrollSpy);
  // Initial call to set active link based on load position
  scrollSpy();


  // --- Contact Form Mock Submission & Toast ---
  const contactForm = document.getElementById('portfolio-contact-form');
  const submitToast = document.getElementById('submit-toast');

  if (contactForm && submitToast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page reload

      // Simulate form submission process
      const submitBtn = document.getElementById('btn-submit');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';
      submitBtn.disabled = true;

      // Fake network request
      setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Show Success Toast
        submitToast.classList.add('show');

        // Clear Form inputs
        contactForm.reset();

        // Hide Toast after 4 seconds
        setTimeout(() => {
          submitToast.classList.remove('show');
        }, 4000);
      }, 1500);
    });
  }
});
