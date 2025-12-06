document.addEventListener("DOMContentLoaded", () => {
    // Telegram Bot Configuration
    const TOKEN = "7329654749:AAEKgYL3AIAjSEdbHRsVDThPKmZ90VEkZ7w";
    const CHAT_ID = "-1003372963999";

    // Testimonials Slider
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonialItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        testimonialItems[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showTestimonial(index));
    });

    prevBtn.addEventListener('click', () => {
        let newIndex = currentTestimonial - 1;
        if (newIndex < 0) newIndex = testimonialItems.length - 1;
        showTestimonial(newIndex);
    });

    nextBtn.addEventListener('click', () => {
        let newIndex = currentTestimonial + 1;
        if (newIndex >= testimonialItems.length) newIndex = 0;
        showTestimonial(newIndex);
    });

    // Auto rotate testimonials
    setInterval(() => {
        let newIndex = currentTestimonial + 1;
        if (newIndex >= testimonialItems.length) newIndex = 0;
        showTestimonial(newIndex);
    }, 8000);

    // Smooth scrolling for navigation buttons
    document.querySelectorAll('[data-section]').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = button.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Contact Form Handler
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            // Validation
            if (!name || !email || !message) {
                showAlert("Пожалуйста, заполните все обязательные поля", "error");
                return;
            }

            const text = `
📩 Новая заявка с сайта
👤 Имя: ${name}
📧 Email: ${email}
📱 Телефон: ${phone || "Не указан"}
💬 Сообщение: ${message}
            `;

            const btn = form.querySelector(".submit-btn");
            const original = btn.innerHTML;

            // Show loading state
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';

            try {
                // Using a CORS proxy to avoid CORS issues
                const response = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: text,
                        parse_mode: 'HTML'
                    })
                });

                const result = await response.json();

                if (result.ok) {
                    showAlert("Сообщение успешно отправлено!", "success");
                    form.reset();
                } else {
                    console.error('Telegram API Error:', result);
                    showAlert("Ошибка отправки сообщения. Попробуйте позже.", "error");
                }

            } catch (error) {
                console.error('Network Error:', error);
                showAlert("Ошибка подключения. Проверьте интернет-соединение.", "error");
            } finally {
                btn.disabled = false;
                btn.innerHTML = original;
            }
        });
    }

    // Alert function
    function showAlert(message, type) {
        // Remove existing alerts
        const existingAlerts = document.querySelectorAll('.alert');
        existingAlerts.forEach(alert => alert.remove());

        const alert = document.createElement('div');
        alert.className = `alert ${type}`;
        alert.textContent = message;

        document.body.appendChild(alert);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.parentNode.removeChild(alert);
            }
        }, 5000);
    }

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.stat-card, .experience-item, .education-item, .certificate-item, .service-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});