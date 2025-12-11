//Филатова Юля, ИСП-422р

const creditAmountSlider = document.getElementById('credit-amount');
const loanTermSlider = document.getElementById('loan-term');
const creditAmountValue = document.getElementById('credit-amount-value');
const loanTermValue = document.getElementById('loan-term-value');
const monthlyPaymentDisplay = document.getElementById('monthly-payment');

// Функция для форматирования чисел
const formatNumber = (number) => {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

// Функция для обновления отображаемых значений ползунков
const updateSliderValues = () => {
    const creditAmount = parseInt(creditAmountSlider.value);
    const loanTerm = parseInt(loanTermSlider.value);

    creditAmountValue.textContent = `${formatNumber(creditAmount)} ₽`;
    loanTermValue.textContent = `${loanTerm} мес`;
};

const calculateMonthlyPayment = () => {
    const creditAmount = parseInt(creditAmountSlider.value);
    const loanTerm = parseInt(loanTermSlider.value);
    const interestRate = 0.049; // 4.9% annual interest rate

    // Monthly interest rate
    const monthlyRate = interestRate / 12;

    // Monthly payment calculation (annuity formula)
    const monthlyPayment = (creditAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerm)) /
        (Math.pow(1 + monthlyRate, loanTerm) - 1);

    // Format the monthly payment
    const formattedPayment = formatNumber(Math.round(monthlyPayment));
    monthlyPaymentDisplay.textContent = `${formattedPayment} ₽`;
};

// Функция для обновления цвета ползунков
function updateRangeColor(range, valueDisplay, isCurrency = true) {
    const value = (range.value - range.min) / (range.max - range.min) * 100;

    // Обновляем градиент (исправлен цвет - убрал лишние f)
    range.style.background = `linear-gradient(to right, #FFE02E 0%, #FFE02E ${value}%, #ffffff ${value}%, #ffffff 100%)`;

    // Обновляем отображение значения
    if (isCurrency) {
        valueDisplay.textContent = parseInt(range.value).toLocaleString('ru-RU') + ' ₽';
    } else {
        valueDisplay.textContent = parseInt(range.value) + ' мес';
    }
}


creditAmountSlider.addEventListener('input', () => {
    updateSliderValues();
    calculateMonthlyPayment();
    updateRangeColor(creditAmountSlider, creditAmountValue, true);
});

loanTermSlider.addEventListener('input', () => {
    updateSliderValues();
    calculateMonthlyPayment();
    updateRangeColor(loanTermSlider, loanTermValue, false);
});

// инициализация
updateSliderValues();
calculateMonthlyPayment();
updateRangeColor(creditAmountSlider, creditAmountValue, true);
updateRangeColor(loanTermSlider, loanTermValue, false);



/*-------------------------Кнопка вверх----------------------------*/

const btnUp = {
    el: document.querySelector('.btn-up'),
    show() {
        // удалим у кнопки класс btn-up_hide
        this.el.classList.remove('btn-up_hide');
    },
    hide() {
        // добавим к кнопке класс btn-up_hide
        this.el.classList.add('btn-up_hide');
    },
    addEventListener() {
        // при прокрутке содержимого страницы
        window.addEventListener('scroll', () => {
            // определяем величину прокрутки
            const scrollY = window.scrollY || document.documentElement.scrollTop;
            // если страница прокручена больше чем на 400px, то делаем кнопку видимой, иначе скрываем
            scrollY > 400 ? this.show() : this.hide();
        });
        // при нажатии на кнопку .btn-up
        document.querySelector('.btn-up').onclick = () => {
            // переместим в начало страницы
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
            });
        }
    }
}
btnUp.addEventListener();

//
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentNode;
        const isActive = item.classList.contains('active');

        // Закрываем все вопросы
        document.querySelectorAll('.faq_item').forEach(item => {
            item.classList.remove('active');
        });

        // Если кликнули на неактивный вопрос - открываем его
        if (!isActive) {
            item.classList.add('active');
        }
    });
});


// Мобильное меню
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenu = document.getElementById('mobileMenu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-menu .nav-link');

// Открытие мобильного меню
mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Закрытие мобильного меню
mobileMenuClose?.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
});

// Закрытие меню при клике на ссылку
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Закрытие меню при клике вне его области
mobileMenu?.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Адаптивная инициализация
function initResponsiveFeatures() {
    // Проверяем мобильное устройство
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Добавляем классы для мобильных устройств
        document.body.classList.add('mobile-device');
        
        // Улучшаем touch-события
        document.querySelectorAll('button, .menu-item, .nav-link').forEach(element => {
            element.style.minHeight = '44px';
            element.style.minWidth = '44px';
        });
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    initResponsiveFeatures();
    
    // Обновляем при изменении размера окна
    window.addEventListener('resize', initResponsiveFeatures);
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
});
