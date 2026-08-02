

const button = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

button.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const path = document.querySelector("#firulete");
  const firu = document.querySelector(".firu");
  const proyectos = document.querySelector("#proyectos");

  if (!path || !firu || !proyectos) return;

  const largo = path.getTotalLength();

  path.style.strokeDasharray = `${largo}`;
  path.style.strokeDashoffset = `${largo}`;

  function animarFirulete() {
    const inicio =
  firu.getBoundingClientRect().top +
  window.scrollY -
  window.innerHeight * 0.7;

    const finalProyectos =
      proyectos.getBoundingClientRect().bottom +
      window.scrollY;

    /*
      Termina cuando la parte inferior de proyectos
      llega a la parte inferior de la pantalla.
    */
    const final = finalProyectos - window.innerHeight;

    let progreso =
      (window.scrollY - inicio) /
      (final - inicio);

    progreso = Math.max(0, Math.min(1, progreso));

    path.style.strokeDashoffset =
      largo * (1 - progreso);
  }

  window.addEventListener("scroll", animarFirulete, {
    passive: true
  });

  window.addEventListener("resize", animarFirulete);

  animarFirulete();
});


document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");
  const video = document.querySelector("#heroVideo");

  if (!hero || !video) return;

  let duracion = 0;
  let framePendiente = false;

  video.addEventListener("loadedmetadata", () => {
    duracion = video.duration;
    video.pause();
    actualizarVideo();
  });

  function actualizarVideo() {
    if (!duracion) return;

    const rect = hero.getBoundingClientRect();
    const recorrido = hero.offsetHeight - window.innerHeight;

    let progreso = -rect.top / recorrido;
    progreso = Math.max(0, Math.min(1, progreso));

    const nuevoTiempo = progreso * duracion;

    /*
      Solo actualiza si la diferencia es suficiente.
      Evita pedir cambios mínimos todo el tiempo.
    */
    if (Math.abs(video.currentTime - nuevoTiempo) > 0.03) {
      video.currentTime = nuevoTiempo;
    }

    framePendiente = false;
  }

  function alHacerScroll() {
    if (!framePendiente) {
      requestAnimationFrame(actualizarVideo);
      framePendiente = true;
    }
  }

  window.addEventListener("scroll", alHacerScroll, {
    passive: true
  });

  window.addEventListener("resize", actualizarVideo);

  actualizarVideo();
});

const card=document.querySelector(".video-card");
const video=document.querySelector("#manifestoVideo");
if(card&&video){
  card.addEventListener("click",()=>{
    if(video.paused){video.play();card.classList.add("playing")}
    else{video.pause();card.classList.remove("playing")}
  });
  video.addEventListener("ended",()=>card.classList.remove("playing"));
}