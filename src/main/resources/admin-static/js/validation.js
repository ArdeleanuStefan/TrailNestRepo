document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form[data-validate]').forEach(function (form) {
        form.addEventListener('submit', function (event) {
            const errors = [];
            form.querySelectorAll('[required]').forEach(function (field) {
                if (!field.value || !field.value.trim()) {
                    errors.push(field);
                    showFieldError(field, 'Câmp obligatoriu');
                }
            });
            form.querySelectorAll('[type="email"]').forEach(function (field) {
                if (field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
                    errors.push(field);
                    showFieldError(field, 'Email invalid');
                }
            });
            form.querySelectorAll('[data-min]').forEach(function (field) {
                const min = parseFloat(field.dataset.min);
                if (field.value && parseFloat(field.value) < min) {
                    errors.push(field);
                    showFieldError(field, 'Valoarea minimă este ' + min);
                }
            });
            if (errors.length > 0) {
                event.preventDefault();
                errors[0].focus();
            }
        });
    });
});

function showFieldError(field, message) {
    let errorEl = field.parentElement.querySelector('.client-error');
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'field-error client-error';
        field.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = message;
}
