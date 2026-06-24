// Данные курсов
const coursesData = [
    {
        id: 1,
        name: 'Excel для чайников',
        price: 5000,
        description: 'Обучение работе с таблицами с нуля до продвинутого уровня',
        amount_students: 10,
        teacher: 'Петрова Анна Сергеевна'
    },
    {
        id: 2,
        name: 'Английский за 3 месяца',
        price: 15000,
        description: 'Интенсивный разговорный курс для путешествий',
        amount_students: 8,
        teacher: 'Smith John Edward'
    },
    {
        id: 3,
        name: 'Python-разработчик',
        price: 45000,
        description: 'Полный цикл обучения от основ до создания веб-приложений',
        amount_students: 6,
        teacher: 'Козлов Дмитрий Викторович'
    },
    {
        id: 4,
        name: 'SMM-менеджер',
        price: 12000,
        description: 'Ведение соцсетей, создание контента и таргетинг',
        amount_students: 12,
        teacher: 'Смирнова Екатерина Андреевна'
    },
    {
        id: 5,
        name: 'Фотография для начинающих',
        price: 8000,
        description: 'Настройка камеры, композиция и обработка фото',
        amount_students: 10,
        teacher: 'Иванов Алексей Михайлович'
    },
    {
        id: 6,
        name: 'Бухгалтерский учет',
        price: 20000,
        description: 'Основы бухгалтерии, налоги и отчетность с нуля',
        amount_students: 8,
        teacher: 'Соколова Наталья Владимировна'
    },
    {
        id: 7,
        name: 'Веб-дизайн в Figma',
        price: 18000,
        description: 'Создание макетов сайтов и мобильных приложений',
        amount_students: 8,
        teacher: 'Кузнецова Ольга Петровна'
    },
    {
        id: 8,
        name: 'Ментальная арифметика',
        price: 7000,
        description: 'Развитие скорости счета и мышления у детей',
        amount_students: 12,
        teacher: 'Волкова Елена Игоревна'
    },
    {
        id: 9,
        name: 'Китайский язык базовый',
        price: 25000,
        description: 'Иероглифика, произношение и разговорная практика',
        amount_students: 6,
        teacher: 'Li Wei Chen'
    },
    {
        id: 10,
        name: '1С:Предприятие',
        price: 22000,
        description: 'Автоматизация бухгалтерии и складского учета',
        amount_students: 8,
        teacher: 'Михайлов Сергей Николаевич'
    },
    {
        id: 16,
        name: 'Бизнес-планирование',
        price: 12000,
        description: 'Создание бизнес-плана и финансовая модель',
        amount_students: 8,
        teacher: 'Морозов Сергей Петрович'
    }
];

// Отображение курсов
function renderCourses() {
    const container = document.getElementById('coursesContainer');
    const select = document.getElementById('courseSelect');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    coursesData.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <h3>${course.name}</h3>
            <div class="course-price">${course.price} руб.</div>
            <p class="course-description">${course.description}</p>
            <p class="course-details">👨‍🏫 ${course.teacher}</p>
            <p class="course-details">👥 Группа: до ${course.amount_students} человек</p>
        `;
        container.appendChild(card);
    });
    
    // Заполнение выпадающего списка
    if (select) {
        select.innerHTML = '<option value="">-- Выберите курс --</option>';
        coursesData.forEach(course => {
            const option = document.createElement('option');
            option.value = course.id;
            option.textContent = `${course.name} (${course.price} руб.)`;
            select.appendChild(option);
        });
    }
}

// Обработка формы
document.addEventListener('DOMContentLoaded', function() {
    renderCourses();
    
    const form = document.getElementById('enrollmentForm');
    if (!form) {
        console.error('Форма не найдена!');
        return;
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Форма отправлена');
        
        const fullName = document.getElementById('fullName').value.trim();
        const phoneInput = document.getElementById('phone');
        const phone = phoneInput.value.trim();
        const email = document.getElementById('email').value.trim();
        const course = document.getElementById('courseSelect').value;
        const agree = document.getElementById('agree').checked;
        const messageDiv = document.getElementById('formMessage');
        
        console.log('Данные формы:', { fullName, phone, email, course, agree });
        
        // Валидация
        const phoneClean = phone.replace(/\D/g, '');
        if (phoneClean.length !== 11) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = '❌ Введите полный номер телефона (11 цифр)';
            phoneInput.focus();
            return;
        }
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = '❌ Неверный формат электронной почты';
            document.getElementById('email').focus();
            return;
        }
        
        if (!fullName || !phone || !email || !course) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = '❌ Пожалуйста, заполните все поля';
            return;
        }
        
        if (!agree) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = '❌ Необходимо дать согласие на обработку персональных данных';
            return;
        }
        
        // Отправка данных
        const formData = new FormData(form);
        
        // Добавляем телефон в правильном формате
        formData.set('phone', phone);
        
        messageDiv.className = 'form-message';
        messageDiv.textContent = '⏳ Отправка данных...';
        
        console.log('Отправка данных на сервер...');
        
        fetch('php/process_form.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            console.log('Ответ получен, статус:', response.status);
            return response.json();
        })
        .then(data => {
            console.log('Данные ответа:', data);
            
            if (data.success) {
                messageDiv.className = 'form-message success';
                messageDiv.innerHTML = data.message;
                form.reset();
                
                // Сброс маски телефона
                if (window.phoneMask) {
                    const phoneInput = document.getElementById('phone');
                    phoneInput.value = '+7(';
                    phoneInput.classList.remove('valid', 'invalid');
                }
                
                setTimeout(() => {
                    messageDiv.className = 'form-message';
                    messageDiv.textContent = '';
                }, 10000);
            } else {
                messageDiv.className = 'form-message error';
                messageDiv.textContent = data.message;
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            messageDiv.className = 'form-message error';
            messageDiv.textContent = '❌ Ошибка при отправке данных. Проверьте консоль для деталей.';
        });
    });
});