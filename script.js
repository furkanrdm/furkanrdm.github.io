document.addEventListener('DOMContentLoaded', () => {
    
    // Yıl Güncelleme (Footer)
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Mobil Menü (Hamburger)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-expanded', !isExpanded);
        });

        // Linke tıklanınca menüyü kapat
        document.querySelectorAll('.nav-links li a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Header Kaydırma Efekti & Menü Aktifliği (Scroll Spy)
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links li a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        // Header Arkaplan
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Bulunulan bölümü tespit etme
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        // Aktif Navbar Linkini Güncelleme
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current) && current !== '') {
                item.classList.add('active');
            }
        });
    });

    // Sayfa Kaydırdıkça Elemanları Gösterme (Intersection Observer - Scroll Reveal)
    const revealElements = document.querySelectorAll('.reveal-up');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animasyon 1 kere çalışsın
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // İletişim Formu (Backend Bağlantısı / Fetch API)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const btnIcon = document.querySelector('.submit-btn i');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Honeypot Kontrolü (Spam botları gizli alanı doldurursa isteği engelle)
            const honeypot = document.getElementById('honeypot').value;
            if (honeypot) {
                console.warn("Bot detected!");
                return;
            }

            // Form Verileri
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                subject: document.getElementById('subject').value.trim(),
                message: document.getElementById('message').value.trim()
            };

            // Gönderiliyor Durumu UI Güncellemesi
            submitBtn.disabled = true;
            btnText.textContent = "Gönderiliyor...";
            btnIcon.className = "fa-solid fa-spinner fa-spin";
            formStatus.className = "form-status";
            formStatus.innerText = "";
            formStatus.style.display = "flex";

            try {
                // Backend API URL (Lokalde geliştirirken http://localhost:5000)
                // Sunucuya deploy ettiğinizde buradaki URL'yi güncelleyin (Örn: https://sizinsunucunuz.onrender.com/api/contact)
                const API_URL = "http://localhost:5000/api/contact"; 

                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    // Başarılı
                    formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Mesajınız başarıyla iletildi. Teşekkürler!`;
                    formStatus.className = "form-status success";
                    contactForm.reset();
                } else {
                    // Hata (Validasyon veya Sunucu Hatası)
                    formStatus.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> Gönderilemedi: ${result.error || result.message || "Bilinmeyen hata."}`;
                    formStatus.className = "form-status error";
                }

            } catch (error) {
                console.error("Form Hatası:", error);
                formStatus.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Sunucuya bağlanılamadı. Lütfen backend'in çalıştığından emin olun.`;
                formStatus.className = "form-status error";
            } finally {
                // Butonu Eski Haline Getir
                submitBtn.disabled = false;
                btnText.textContent = "Mesajı Gönder";
                btnIcon.className = "fa-solid fa-paper-plane";
                
                // 6 saniye sonra mesajı gizle
                setTimeout(() => {
                    if (formStatus.classList.contains('success')) {
                        formStatus.style.display = 'none';
                    }
                }, 6000);
            }
        });
    }
});
