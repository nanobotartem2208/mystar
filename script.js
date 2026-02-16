(function() {
    // ---------- ЗВЕЗДОПАД (canvas) ----------
    const canvas = document.getElementById('nightSky');
    const ctx = canvas.getContext('2d');
    let width, height;
    let stars = [];
    const STAR_COUNT = 120; // количество падающих звёзд

    function initCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        // Создаём звёзды
        stars = [];
        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height * 0.3, // начинаются выше середины
                length: 5 + Math.random() * 15,   // длина хвоста
                speed: 2 + Math.random() * 5,      // скорость падения
                opacity: 0.3 + Math.random() * 0.5,
                size: 1 + Math.random() * 2         // толщина
            });
        }
    }

    function drawStars() {
        ctx.clearRect(0, 0, width, height);
        
        // Рисуем тёмный градиент (уже есть фон через CSS, но можно перекрыть)
        // Чтобы градиент был и в канвасе, зальём фоном
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, '#0b0b2b');
        gradient.addColorStop(1, '#1a1a3a');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Рисуем статичные звёзды (мелкие точки)
        ctx.fillStyle = 'white';
        for (let i = 0; i < 300; i++) {
            if (i % 2 === 0) continue; // часть уже будет падающими
            const x = (i * 131) % width;
            const y = (i * 237) % height;
            ctx.globalAlpha = 0.5 + Math.random() * 0.3;
            ctx.beginPath();
            ctx.arc(x, y, 1 + Math.random() * 1.5, 0, Math.PI * 2);
            ctx.fill();
        }

        // Рисуем падающие звёзды
        ctx.globalAlpha = 1;
        for (let s of stars) {
            // Хвост (линия)
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 200, ${s.opacity})`;
            ctx.lineWidth = s.size;
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x - s.length * 1.5, s.y + s.length); // хвост вниз-влево (эффект падения)
            ctx.stroke();

            // Головка звезды
            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 255, 210, ${s.opacity + 0.2})`;
            ctx.arc(s.x, s.y, s.size * 1.5, 0, Math.PI * 2);
            ctx.fill();

            // Движение
            s.x -= s.speed * 0.8;  // смещение влево
            s.y += s.speed;        // падение вниз

            // Сброс, если улетела за пределы
            if (s.y > height + 50 || s.x < -50) {
                s.x = Math.random() * width;
                s.y = Math.random() * height * 0.2;
                s.opacity = 0.3 + Math.random() * 0.5;
                s.length = 5 + Math.random() * 20;
            }
        }

        requestAnimationFrame(drawStars);
    }

    // Обновление размера при изменении окна
    window.addEventListener('resize', () => {
        initCanvas();
    });

    initCanvas();
    drawStars();

    // ---------- КНОПКА И СЕРДЕЧКИ (как было) ----------
    const surpriseBtn = document.getElementById('surpriseBtn');
    const extraMessage = document.getElementById('extraMessage');

    surpriseBtn.addEventListener('click', function() {
        extraMessage.classList.remove('hidden');
        extraMessage.style.animation = 'fadeInUp 0.8s forwards';
        surpriseBtn.textContent = 'я тебя люблю!❤️';
        surpriseBtn.disabled = true;
        surpriseBtn.style.opacity = '0.6';
        surpriseBtn.style.cursor = 'default';

        for (let i = 0; i < 6; i++) {
            setTimeout(() => createFloatingHeart(), i * 150);
        }
    });

    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = window.innerHeight - 20 + 'px';
        heart.style.fontSize = (20 + Math.random() * 30) + 'px';
        heart.style.opacity = '0.9';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = `floatUp ${3 + Math.random() * 3}s linear forwards`;
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }

    // Добавляем ключевые кадры для floatUp, если их ещё нет
    if (!document.querySelector('#floatUpStyle')) {
        const style = document.createElement('style');
        style.id = 'floatUpStyle';
        style.innerHTML = `
            @keyframes floatUp {
                0% { transform: translateY(0) scale(1); opacity: 0.9; }
                100% { transform: translateY(-100vh) scale(1.2); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
})();