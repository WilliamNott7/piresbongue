
document.addEventListener('DOMContentLoaded', function() {
  // Animação de contagem dos números
  function animateNumbers() {
      const counters = document.querySelectorAll('.proof-number');
      const speed = 200;
      
      counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const count = +counter.innerText;
          const increment = target / speed;
          
          if (count < target) {
              counter.innerText = Math.ceil(count + increment);
              setTimeout(() => animateNumbers(), 1);
          } else {
              counter.innerText = target + '+';
          }
      });
  }
  
  // Observador de interseção
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              setTimeout(animateNumbers, 500);
          }
      });
  });
  
  observer.observe(document.querySelector('.social-proof-section'));
  
  // Animações de entrada suave
  function animateOnScroll() {
      const elements = document.querySelectorAll('.proof-card, .testimonial-card');
      
      elements.forEach((element, index) => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;
          
          if (elementTop < window.innerHeight - elementVisible) {
              element.style.animation = `countUp 0.6s ease forwards ${index * 0.1}s`;
          }
      });
  }
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll();
  });
  








 const text = "José Pires Madaleno Bongue Natural do Huambo, nascido a 05/06/1985. Licenciado em Gestão de Empresas e Mestrando em Direito Económico Jurídico pela Universidade Lusíadas de Angola. É empreendedor, funcionário público e atual Chefe do Departamento da Juventude e Desportos no Gabinete Provincial da Cultura, Turismo, Juventude e Desportos, nomeado por despacho do Governador Provincial. Experiência Académica e Profissional: - Ensino médio em Ciências Económicas e Jurídicas – Lobito - Licenciatura em Gestão de Empresas - Mestrado em Direito Económico Jurídico em curso - Diversas formações técnicas em liderança, comunicação institucional, direito fiscal, informática, e transporte de matérias perigosas - Fluente em inglês básico (formação pela Nancy School - Carta de condução profissional - Membro ativo da IECA, com atuação pastoral na Canata Destaques Profissionais:- Especialista em liderança juvenil e eventos - Experiência em oratória e atuação como Mestre de Cerimônias - Engajado em projetos sociais e institucionais voltados à juventude e desporto";
  let i = 0;
  function typing() {
    if (i < text.length) {
      document.getElementById("typewriter").innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 100);
    }
  }
  typing();


