// === ДАНІ КОНТАКТІВ ===
const OWNER_INFO = {
    name: 'Мартин Ілля Анатолійович',
    phone: '+380958238510',
    email: 'illyamartyn099@gmail.com'
};

// === ЕЛЕМЕНТИ ФОРМИ ===
const checkInInput = document.getElementById('checkIn');
const checkOutInput = document.getElementById('checkOut');
const contactBtn = document.getElementById('contactBtn');
const bookingForm = document.getElementById('bookingForm');
const modal = document.getElementById('contactModal');
const closeBtn = document.querySelector('.close');

// === ВСТАНОВЛЕННЯ МІНІМАЛЬНОЇ ДАТИ ===
function setMinDate() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];
    checkInInput.min = minDate;
    checkOutInput.min = minDate;
}

// === ФУНКЦІЯ КОНТАКТУ З ВЛАСНИКОМ ===
function contactOwner() {
    // Перевіряємо заповнення форми
    if (!bookingForm.checkValidity()) {
        alert('❌ Будь ласка, заповніть усі поля форми');
        return;
    }

    const guestName = document.getElementById('guestName').value;
    const guestEmail = document.getElementById('guestEmail').value;
    const guestPhone = document.getElementById('guestPhone').value;
    const checkInDate = checkInInput.value;
    const checkOutDate = checkOutInput.value;
    const guestCount = document.getElementById('guests').value;
    const notes = document.getElementById('notes').value;

    // Форматуємо дати
    const checkInFormatted = checkInDate ? new Date(checkInDate).toLocaleDateString('uk-UA') : 'не вказана';
    const checkOutFormatted = checkOutDate ? new Date(checkOutDate).toLocaleDateString('uk-UA') : 'не вказана';

    // Обчислюємо кількість днів та вартість
    let duration = 'не вказана';
    let priceInfo = '';

    if (checkInDate && checkOutDate) {
        const checkInDateObj = new Date(checkInDate);
        const checkOutDateObj = new Date(checkOutDate);
        const diffTime = checkOutDateObj - checkInDateObj;
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (days > 0) {
            duration = `${days} днів`;

            if (days >= 1 && days <= 5) {
                const totalPrice = days * 5500;
                priceInfo = `<p><strong>Вартість:</strong> ${days} днів × 5 500 ₴ = <span style="color: #d4af37; font-weight: bold;">${totalPrice.toLocaleString('uk-UA')} ₴</span></p>`;
            } else if (days > 5 && days <= 15) {
                const totalPrice = days * 4500;
                priceInfo = `<p><strong>Вартість:</strong> ${days} днів × 4 500 ₴ = <span style="color: #d4af37; font-weight: bold;">${totalPrice.toLocaleString('uk-UA')} ₴</span></p>`;
            } else if (days > 15 && days <= 90) {
                const months = Math.ceil(days / 30);
                const totalPrice = months * 45000;
                priceInfo = `<p><strong>Вартість:</strong> ${months} місяці × 45 000 ₴ = <span style="color: #d4af37; font-weight: bold;">${totalPrice.toLocaleString('uk-UA')} ₴</span></p>`;
            }
        }
    }

    // Формуємо текст для модального вікна
    const modalContent = `
        <p><strong>Ваші дані:</strong></p>
        <p>Ім'я: ${guestName}</p>
        <p>Email: ${guestEmail}</p>
        <p>Телефон: ${guestPhone}</p>
        
        <p style="margin-top: 1rem;"><strong>Деталі бронювання:</strong></p>
        <p>Заїзд: ${checkInFormatted}</p>
        <p>Виїзд: ${checkOutFormatted}</p>
        <p>Тривалість: ${duration}</p>
        <p>Кількість гостей: ${guestCount}</p>
        ${priceInfo}
        ${notes ? `<p><strong>Примітки:</strong> ${notes}</p>` : ''}
    `;

    // Зберігаємо дані в глобальну змінну для подальшого використання
    window.currentBooking = {
        guestName,
        guestEmail,
        guestPhone,
        checkInDate,
        checkOutDate,
        guestCount,
        notes
    };

    document.getElementById('modalBody').innerHTML = modalContent;
    modal.style.display = 'block';
}

// === ПОЗВОНИТИ ВЛАСНИКУ ===
function callOwner() {
    window.location.href = `tel:${OWNER_INFO.phone}`;
}

// === НАПИСАТИ EMAIL ===
function sendEmail() {
    const booking = window.currentBooking;
    const checkInFormatted = booking.checkInDate ? new Date(booking.checkInDate).toLocaleDateString('uk-UA') : 'не вказана';
    const checkOutFormatted = booking.checkOutDate ? new Date(booking.checkOutDate).toLocaleDateString('uk-UA') : 'не вказана';

    const emailSubject = encodeURIComponent(`Запит на бронювання котеджу "Зоряне сяйво" - ${booking.guestName}`);
    
    const emailBody = encodeURIComponent(
        `Добрий день, ${OWNER_INFO.name}!\n\n` +
        `Я хочу забронювати ваш котедж "Зоряне сяйво".\n\n` +
        `ДЕТАЛІ ЗАПИТУ:\n` +
        `Ім'я: ${booking.guestName}\n` +
        `Email: ${booking.guestEmail}\n` +
        `Телефон: ${booking.guestPhone}\n\n` +
        `ДАТИ ПРОЖИВАННЯ:\n` +
        `Заїзд: ${checkInFormatted}\n` +
        `Виїзд: ${checkOutFormatted}\n` +
        `Кількість гостей: ${booking.guestCount}\n\n` +
        `${booking.notes ? `ОСОБЛИВІ ПОБАЖАННЯ:\n${booking.notes}\n\n` : ''}` +
        `Прошу зв'язатися зі мною для підтвердження бронювання та уточнення остаточної ціни.\n\n` +
        `Спасибі!`
    );

    window.location.href = `mailto:${OWNER_INFO.email}?subject=${emailSubject}&body=${emailBody}`;
}

// === ЗАКРИТТЯ МОДАЛЬНОГО ВІКНА ===
function closeModal() {
    modal.style.display = 'none';
}

closeBtn.onclick = function() {
    modal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// === МОБІЛЬНЕ МЕНЮ ===
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// === ІНІЦІАЛІЗАЦІЯ ===
setMinDate();