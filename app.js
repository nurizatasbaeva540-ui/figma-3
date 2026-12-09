// 1. БАРДЫК ЖАРКЫРАГАН КНОПКАЛАРГА МЫШКАНЫН КООРДИНАТЫ БОЮНЧА НУР ЧАЧЫРАТУУ

document.querySelectorAll('.btn-glow').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        button.style.background = `radial-gradient(circle at ${x}px ${y}px, #FFD000, #FF6B00)`;
    });

    button.addEventListener('mouseleave', () => {
        button.style.background = 'linear-gradient(90deg, #FF9900 0%, #FF6B00 100%)';
    });
});

// 2. 4-СҮРӨТТӨГҮ КАРДАРЛАРДЫН ПИКИРЛЕРИН АЛМАШТЫРУУ (СЛАЙДЕР)
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const dots = document.querySelectorAll('.dot');
let currentSlide = 1;

function updateDots(index) {
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) dots[index].classList.add('active');
}

nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % dots.length;
    updateDots(currentSlide);
});

prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + dots.length) % dots.length;
    updateDots(currentSlide);
});

// 3. 5-СҮРӨТТӨГҮ "НАПИШИТЕ НАМ" ФОРМАСЫН ЖӨНӨТҮҮ
const feedbackForm = document.getElementById('feedbackForm');
feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();                         // Баракчаны кайра жүктөөдөн сактайт
    alert('Спасибо! Ваше сообщение успешно отправлено директору гостиницы.');
    feedbackForm.reset();                      // Форманы тазалайт
});

// 4. "ЗАКАЗАТЬ ЗВОНОК" ЖАНА "ПОДРОБНЕЕ" КНОПКАЛАРЫН БАСКАНДА ИШТЕШИ
document.querySelectorAll('.modal-trigger, .apt-card button').forEach(btn => {
    btn.addEventListener('click', () => {
        // 5-сүрөттөгү формага жылмакай алып барат
        document.getElementById('feedbackForm').scrollIntoView({ behavior: 'smooth' });
    });
});