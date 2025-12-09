gsap.registerPlugin(SplitText); 
gsap.registerPlugin(ScrollTrigger);

gsap.from(".titulo, .btn-inicio", {
  x: -100, // Inicia da esquerda
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".conteiner-inicio",
    scrub: false,
    markers: false 
  }
});

gsap.from(".imagem-inicio", {
  x: 100, // Inicia da direita
  opacity: 0, 
  duration: 1.2,
  ease: "power2.out"
});


gsap.from(".segunda-img, .segundo-btn", {
  x: -100, // Inicia da esquerda
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".conteiner-inicio",
    start: "top 80%",
    end: "bottom 50%",
    scrub: true,
    markers: false 
  }
});



let split = SplitText.create(".primeiro-paragrafo", {
  type: "words"
});

gsap.from(split.words, {
  y: 100,
  autoAlpha: 0, 
  stagger: 0.05
});


let split2 = SplitText.create(".segundo-paragrafo", {
  type: "words"
});

gsap.from(split2.words, {
  y: 100,
  autoAlpha: 0, 
  stagger: 0.02,
  scrollTrigger: {
    trigger: ".conteiner-inicio",
    start: "top 10%",
    end: "bottom 90%",
    scrub: true,
    markers: false 
  }
});