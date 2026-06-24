// Маска для телефона
class PhoneMask {
    constructor(inputElement) {
        this.input = inputElement;
        this.maskPattern = '+7(___)-___-__-__';
        this.rawValue = '';
        this.init();
    }

    init() {
        // Устанавливаем начальное значение
        this.input.value = '+7(';
        this.rawValue = '7';
        
        // Обработчики событий
        this.input.addEventListener('input', (e) => this.handleInput(e));
        this.input.addEventListener('keydown', (e) => this.handleKeydown(e));
        this.input.addEventListener('focus', (e) => this.handleFocus(e));
        this.input.addEventListener('blur', (e) => this.handleBlur(e));
        
        // Устанавливаем позицию курсора
        this.setCursorPosition(4);
    }

    handleInput(e) {
        const input = this.input;
        const start = input.selectionStart;
        const end = input.selectionEnd;
        
        // Получаем только цифры
        let digits = input.value.replace(/\D/g, '');
        
        // Ограничиваем количество цифр (11 цифр: 7 + 10)
        if (digits.length > 11) {
            digits = digits.slice(0, 11);
        }
        
        // Если начали вводить не с 7, добавляем 7
        if (digits.length > 0 && digits[0] !== '7') {
            digits = '7' + digits.slice(1);
        }
        
        this.rawValue = digits;
        
        // Форматируем номер
        const formatted = this.formatNumber(digits);
        input.value = formatted;
        
        // Определяем позицию курсора
        let cursorPos = this.getCursorPosition(digits, start, end);
        this.setCursorPosition(cursorPos);
        
        // Проверяем валидность
        this.validatePhone(digits);
    }

    handleKeydown(e) {
        const key = e.key;
        const input = this.input;
        
        // Разрешаем специальные клавиши
        if (['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'].includes(key)) {
            return;
        }
        
        // Разрешаем только цифры
        if (!/^\d$/.test(key) && key !== '') {
            e.preventDefault();
            return;
        }
    }

    handleFocus(e) {
        const input = this.input;
        // Если поле пустое или содержит только '+7(', устанавливаем курсор после +7(
        if (input.value === '+7(' || input.value === '') {
            input.value = '+7(';
            this.setCursorPosition(4);
        }
    }

    handleBlur(e) {
        const input = this.input;
        const digits = input.value.replace(/\D/g, '');
        
        // Если введено меньше 11 цифр, показываем предупреждение
        if (digits.length > 0 && digits.length < 11) {
            input.classList.add('invalid');
            input.classList.remove('valid');
        }
    }

    formatNumber(digits) {
        if (!digits || digits.length === 0) {
            return '+7(';
        }
        
        let formatted = '+7(';
        
        // Код оператора (3 цифры)
        if (digits.length > 1) {
            formatted += digits.slice(1, 4);
        } else {
            formatted += digits.slice(1);
        }
        
        if (digits.length > 4) {
            formatted += ')-';
        } else if (digits.length === 4) {
            formatted += ')';
        }
        
        // Первая часть номера (3 цифры)
        if (digits.length > 4) {
            formatted += digits.slice(4, 7);
            if (digits.length > 7) {
                formatted += '-';
            }
        }
        
        // Вторая часть номера (2 цифры)
        if (digits.length > 7) {
            formatted += digits.slice(7, 9);
            if (digits.length > 9) {
                formatted += '-';
            }
        }
        
        // Третья часть номера (2 цифры)
        if (digits.length > 9) {
            formatted += digits.slice(9, 11);
        }
        
        return formatted;
    }

    getCursorPosition(digits, start, end) {
        // Вычисляем правильную позицию курсора на основе количества цифр
        const length = digits.length;
        
        if (length <= 1) {
            return 4; // после +7(
        } else if (length <= 4) {
            return 4 + length; // внутри скобок
        } else if (length <= 7) {
            return 8 + (length - 4); // после - 
        } else if (length <= 9) {
            return 12 + (length - 7); // после второго -
        } else {
            return 15 + (length - 9); // в конце
        }
    }

    setCursorPosition(position) {
        setTimeout(() => {
            if (this.input) {
                this.input.setSelectionRange(position, position);
            }
        }, 0);
    }

    validatePhone(digits) {
        const input = this.input;
        // Проверяем полный номер (11 цифр)
        if (digits.length === 11) {
            input.classList.remove('invalid');
            input.classList.add('valid');
        } else if (digits.length > 0) {
            input.classList.remove('valid');
            input.classList.add('invalid');
        } else {
            input.classList.remove('valid', 'invalid');
        }
    }

    // Получить полный номер без форматирования
    getRawValue() {
        return this.rawValue;
    }

    // Проверить, полностью ли введен номер
    isComplete() {
        return this.rawValue.length === 11;
    }

    // Получить отформатированный номер для отображения
    getFormattedValue() {
        return this.input.value;
    }
}

// Инициализация маски при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        const phoneMask = new PhoneMask(phoneInput);
        
        // Сохраняем экземпляр маски для использования в валидации
        window.phoneMask = phoneMask;
    }
});