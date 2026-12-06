'use strict'

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initFooterSubscribe();
    initServiceForm();
});

function initMobileMenu() {
    const burger = document.getElementById('burger-btn');
    const nav = document.querySelector('.nav');

    if (!burger || !nav) return;

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
}

function initFooterSubscribe() {
    const form = document.querySelector('footer form');
    if (!form) return;

    const emailInput = form.querySelector('input');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = emailInput ? emailInput.value.trim() : '';

        if (!emailRegex.test(email)) {
            showToast('Введите корректный адрес электронной почты', true);
            emailInput?.focus();
            return;
        }

        showToast('Вы успешно подписались на FORGE_PC ❤️');
        form.reset();
    });
}

function initServiceForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const serialInput = document.getElementById('serial');

    serialInput?.addEventListener('input', () => {
        const clean = serialInput.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
        const groups = clean.match(/.{1,4}/g);
        serialInput.value = groups ? groups.join('-').slice(0, 14) : '';
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const serialLength = serialInput ? serialInput.value.length : 0;
        if (serialLength < 14) {
            showToast('Серийный номер должен содержать 12 символов', true);
            serialInput.focus();
            return;
        }

        showToast('Запрос на консультацию отправлен инженеру');
        form.reset();
    });
}

let toastTimer = null;

function showToast(text, isError = false) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    clearTimeout(toastTimer);
    toast.textContent = text;
    toast.classList.toggle('toast--error', isError);
    toast.classList.add('active');

    toastTimer = setTimeout(() => {
        toast.classList.remove('active');
    }, 3500);
}
