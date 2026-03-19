
    (function() {
      // Mobile menu
      const hamburger = document.getElementById('hamburgerBtn');
      const mobileMenu = document.getElementById('mobileMenu');
      hamburger.addEventListener('click', () => {
        mobileMenu.style.display = mobileMenu.style.display === 'flex' ? 'none' : 'flex';
      });

      // Page routing
      const pages = document.querySelectorAll('.page');
      const navLinks = document.querySelectorAll('[data-page]');
      function showPage(pageId) {
        pages.forEach(p => p.classList.remove('active-page'));
        const active = document.getElementById(pageId + '-page');
        if(active) active.classList.add('active-page');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        mobileMenu.style.display = 'none';
      }
      navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          showPage(link.getAttribute('data-page'));
        });
      });

      // Back to top
      const backBtn = document.getElementById('backToTop');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) backBtn.classList.add('show');
        else backBtn.classList.remove('show');
      });
      backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

      // Scroll reveal
      const reveals = document.querySelectorAll('.reveal-fade');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('revealed'); });
      }, { threshold: 0.1 });
      reveals.forEach(el => observer.observe(el));

      // Count-up
      const counters = document.querySelectorAll('.countup');
      const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            let el = entry.target;
            let target = parseInt(el.getAttribute('data-target'));
            let current = 0;
            let increment = target / 50;
            let timer = setInterval(() => {
              current += increment;
              if (current >= target) { el.innerText = target; clearInterval(timer); }
              else el.innerText = Math.floor(current);
            }, 20);
            countObserver.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(c => countObserver.observe(c));

      // Accordion
      document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function() {
          this.parentElement.classList.toggle('active');
        });
      });

      // Simple dot slider (visual only)
      const dots = document.querySelectorAll('.dot');
      dots.forEach((d,idx) => d.addEventListener('click', function(){
        document.querySelectorAll('.dot').forEach(dd=>dd.classList.remove('active'));
        this.classList.add('active');
        let slide = document.getElementById('slider1');
        if(slide) slide.scrollTo({ left: idx*320, behavior:'smooth' });
      }));
    })();
 

