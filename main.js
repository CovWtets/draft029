// Navigation: oben durchsichtig, beim Scrollen weiß
const nav = document.getElementById('nav'), burger = document.getElementById('burger'), menu = document.getElementById('menu');
const navPruefen = () => nav.classList.toggle('fest', scrollY > 60 || menu.classList.contains('open'));
addEventListener('scroll', navPruefen, { passive: true });
navPruefen();

// Mobilmenü
const menuSetzen = offen => {
  menu.classList.toggle('open', offen);
  burger.setAttribute('aria-expanded', offen);
  burger.setAttribute('aria-label', offen ? 'Close menu' : 'Open menu');
  navPruefen();
};
burger.addEventListener('click', () => menuSetzen(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menuSetzen(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') menuSetzen(false); });

// Leistungen: Bild rechts wechselt mit der Zeile (Maus oder Tastatur)
const bilder = document.querySelectorAll('.sv-bild img');
document.querySelectorAll('.sv-liste li').forEach((li, i) => {
  const zeigen = () => {
    document.querySelectorAll('.sv-liste li').forEach(x => x.classList.toggle('an', x === li));
    bilder.forEach((b, j) => b.classList.toggle('an', j === i));
  };
  li.addEventListener('mouseenter', zeigen);
  li.addEventListener('focusin', zeigen);
});
