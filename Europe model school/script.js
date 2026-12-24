// ===== HERO SLIDER =====
const slides = document.querySelectorAll('.slide');
let current = 0;
slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Photo ' + (i + 1));
  d.onclick = () => show(i);
  dots.append(d);
});
function show(n){
  current = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('on', i === current));
  [...dots.children].forEach((d, i) => d.classList.toggle('on', i === current));
}
show(0);
prev.onclick = () => show(current - 1);
next.onclick = () => show(current + 1);
setInterval(() => show(current + 1), 5500);

// ===== MOBILE MENU =====
toggle.onclick = () => menu.classList.toggle('open');
menu.onclick = () => menu.classList.remove('open');

// ===== GALLERY VIEWER =====
document.querySelectorAll('#grid button').forEach(b => b.onclick = () => {
  big.style.backgroundImage = b.style.getPropertyValue('--img');
  viewer.showModal();
});

// ===== COUNTING NUMBERS =====
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  io.unobserve(e.target);
  const end = +e.target.dataset.n; let v = 0;
  const t = setInterval(() => { v += Math.ceil(end / 40); if (v >= end) { v = end; clearInterval(t); } e.target.textContent = v; }, 30);
}));
document.querySelectorAll('[data-n]').forEach(el => io.observe(el));

// ===== CLASSES TABS =====
const CLASSES = [
  {n:1, age:'6+ years', focus:'Foundations', title:'Curious beginners', desc:'Children build a strong start in reading, counting and speaking through stories, songs and play.', subjects:['English phonics','Maths and counting','Environmental studies','Art and craft','Rhymes and stories','Games and yoga']},
  {n:2, age:'7+ years', focus:'Reading and writing', title:'Confident readers', desc:'Pupils begin reading short books alone and writing simple sentences with growing confidence.', subjects:['English reading','Addition and subtraction','Nature study','Hindi or regional language','Music','Physical education']},
  {n:3, age:'8+ years', focus:'Exploring', title:'Young explorers', desc:'Questions turn into small experiments, tables are mastered and computers are introduced.', subjects:['Science activities','Multiplication tables','Computer basics','English grammar','Social studies','Art and drama']},
  {n:4, age:'9+ years', focus:'Problem solving', title:'Thoughtful problem solvers', desc:'Teamwork and projects help children apply what they know to real problems.', subjects:['Fractions and measures','Science experiments','Coding blocks','Creative writing','Group projects','Sports']},
  {n:5, age:'10+ years', focus:'Leadership', title:'Little leaders', desc:'The senior class gains independence and speaking skills and gets ready for middle school.', subjects:['Advanced maths','Lab and science work','Public speaking','Research projects','Student council','Sports and music']}
];
const tabs = document.getElementById('clsTabs'), panel = document.getElementById('clsPanel');
CLASSES.forEach((c, i) => {
  const b = document.createElement('button');
  b.innerHTML = `<b>${c.n}</b><span>Class ${c.n}<small>Age ${c.age}</small></span>`;
  b.onclick = () => showClass(i);
  tabs.append(b);
});
function showClass(i){
  const c = CLASSES[i];
  [...tabs.children].forEach((b, j) => b.classList.toggle('on', i === j));
  panel.innerHTML = `<span class="big">${c.n}</span>
    <h3>Class ${c.n} <em>· ${c.title}</em></h3><p class="desc">${c.desc}</p>
    <div class="facts3"><div><span>AGE</span><b>${c.age}</b></div><div><span>STUDENTS PER CLASS</span><b>30</b></div><div><span>FOCUS</span><b>${c.focus}</b></div></div>
    <h4>WHAT CHILDREN LEARN</h4><ul class="subj">${c.subjects.map(s => `<li>${s}</li>`).join('')}</ul>
    <a class="btn" href="#admissions">Apply for Class ${c.n}</a>`;
}
showClass(0);
// ===== SWIPE ON THE HERO PHOTOS (phones) =====
let startX = 0;
const hero = document.querySelector('.hero');
hero.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, {passive:true});
hero.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
}, {passive:true});