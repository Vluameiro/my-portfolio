// script.js - interatividade e animações simples

document.addEventListener('DOMContentLoaded', () => {
  // preencher ano
  document.getElementById('year').textContent = new Date().getFullYear();

  // skill bars animation ao scroll
  function animateSkills() {
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
      const score = bar.dataset.score || 70;
      const rect = bar.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        const span = bar.querySelector('span');
        span.style.width = score + '%';
      }
    });
  }
  animateSkills();
  window.addEventListener('scroll', animateSkills, {passive:true});

  // Mobile menu toggle (simples)
  const menuBtn = document.getElementById('menu-btn');
  menuBtn && menuBtn.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    if (nav.style.display === 'flex') {
      nav.style.display = '';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.right = '20px';
      nav.style.top = '64px';
      nav.style.background = 'rgba(2,6,23,0.9)';
      nav.style.padding = '10px';
      nav.style.borderRadius = '10px';
    }
  });

  // Form handling — envia por mailto ou simula envio
  window.handleContact = function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const status = document.getElementById('form-status');

    if(!name || !email || !message){
      status.textContent = 'Por favor preencha todos os campos.';
      return;
    }

    // abre o cliente de email por padrão com mailto (alternativa simples)
    const subject = encodeURIComponent(`Contacto do Portfólio — ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:valdimiro.luameiro@hotmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'A abrir cliente de email...';
  };

  // Tema (claro/escuro) simples
  const toggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme');
  if(currentTheme === 'light') document.documentElement.style.setProperty('--bg1','#f6f8fb'), document.documentElement.style.setProperty('--bg2','#eef2f6'), document.documentElement.style.setProperty('--text','#071124'), document.documentElement.style.setProperty('--card','rgba(0,0,0,0.04)');

  toggle && toggle.addEventListener('click', () => {
    const theme = localStorage.getItem('theme');
    if(theme === 'light'){
      localStorage.removeItem('theme');
      location.reload();
    } else {
      localStorage.setItem('theme','light');
      location.reload();
    }
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Carousel functionality
  let currentSlide = 0;
  const track = document.querySelector('.carousel-track');
  const items = document.querySelectorAll('.carousel-item');
  const dotsContainer = document.querySelector('.carousel-dots');
  
  if(track && items.length > 0){
    // Create dots
    items.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.className = 'carousel-dot';
      if(index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.carousel-dot');

    function updateCarousel(){
      const itemWidth = items[0].offsetWidth;
      const gap = 20;
      const offset = -(currentSlide * (itemWidth + gap));
      track.style.transform = `translateX(${offset}px)`;
      
      // Update dots
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
      });
    }

    function goToSlide(index){
      const maxSlides = getMaxSlides();
      currentSlide = Math.max(0, Math.min(index, maxSlides - 1));
      updateCarousel();
    }

    function getMaxSlides(){
      const containerWidth = document.querySelector('.carousel-wrapper').offsetWidth;
      const itemWidth = items[0].offsetWidth + 20; // include gap
      const visibleItems = Math.floor(containerWidth / itemWidth);
      return Math.max(1, items.length - visibleItems + 1);
    }

    window.moveCarousel = function(direction){
      const maxSlides = getMaxSlides();
      currentSlide += direction;
      
      if(currentSlide < 0) currentSlide = maxSlides - 1;
      if(currentSlide >= maxSlides) currentSlide = 0;
      
      updateCarousel();
    };

    // Update on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        currentSlide = 0;
        updateCarousel();
      }, 250);
    });

    // Auto-play (optional)
    let autoplayInterval = setInterval(() => {
      moveCarousel(1);
    }, 5000);

    // Pause autoplay on hover
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    carouselContainer.addEventListener('mouseleave', () => {
      autoplayInterval = setInterval(() => moveCarousel(1), 5000);
    });
  }

});
