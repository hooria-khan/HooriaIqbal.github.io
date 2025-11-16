// Typed animation (style A — a single line typing)
const typedEl = document.getElementById('typed');
const fullText = "AI Student | Python & C++ Developer | Machine Learning Enthusiast";
let idx = 0;
let back = false;

function typeStep() {
  if (!typedEl) return;
  if (idx <= fullText.length && !back) {
    typedEl.textContent = fullText.slice(0, idx);
    idx++;
    setTimeout(typeStep, 45);
  } else {
    // hold then delete slowly once typed (optional subtle loop)
    setTimeout(() => {
      back = true;
      deleteStep();
    }, 900);
  }
}
function deleteStep() {
  if (!typedEl) return;
  if (idx >= 0 && back) {
    typedEl.textContent = fullText.slice(0, idx);
    idx--;
    setTimeout(deleteStep, 20);
  } else {
    back = false;
    setTimeout(typeStep, 400);
  }
}

document.getElementById('year').textContent = new Date().getFullYear();
window.addEventListener('DOMContentLoaded', () => {
  typeStep();
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  })
});
