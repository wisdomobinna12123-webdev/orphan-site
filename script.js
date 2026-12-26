const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));
navLinks.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('show'))
);

const amountButtons = document.querySelectorAll('#amounts button');
amountButtons.forEach(button => {
  button.addEventListener('click', () => {
    amountButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});

document.getElementById('donateBtn').addEventListener('click', () => {
  const amount = document.querySelector('#amounts .active').textContent;
  alert(`Thank you so much for donating ${amount} to Hope Haven.`);
});

document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    if (!img.dataset.fallback) {
      img.dataset.fallback = 'true';
      img.src = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80';
    }
  });
});

// Scroll animations
const animatedItems = document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-zoom');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

animatedItems.forEach(item => observer.observe(item));
