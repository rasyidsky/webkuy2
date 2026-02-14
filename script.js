// Navigation toggle for mobile
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('nav-links');
        
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Active link on scroll
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-links a');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if(pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            
            navItems.forEach(item => {
                item.classList.remove('active');
                if(item.getAttribute('href').slice(1) === current) {
                    item.classList.add('active');
                }
            });
        });
        
        // Animation on scroll
        const animateElements = document.querySelectorAll('.animate');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        animateElements.forEach(element => {
            element.style.opacity = 0;
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });

 document.addEventListener("DOMContentLoaded", () => {
    const progressBar = document.getElementById("progress-bar");
    const percentText = document.getElementById("percent");
    const statusText = document.getElementById("status");
    const screen = document.getElementById("loading-screen");

    let progress = 0;
    const messages = ["Menenangkan...", "Menyusun halaman...", "Hampir siap..."];

    const slowAndSteady = () => {
        // Kecepatan yang sangat teratur dan tidak terburu-buru
        progress += Math.random() * 2 + 0.5;

        if (progress > 100) progress = 100;

        progressBar.style.width = `${progress}%`;
        percentText.innerText = Math.floor(progress) + "%";

        // Update teks status berdasarkan progres
        if (progress > 30 && progress < 70) statusText.innerText = messages[1];
        if (progress >= 70) statusText.innerText = messages[2];

        if (progress < 100) {
            setTimeout(slowAndSteady, 150);
        } else {
            statusText.innerText = "Selesai";
            setTimeout(() => {
                screen.style.opacity = "0";
                screen.style.transition = "opacity 2s ease";
                setTimeout(() => screen.style.display = "none", 2000);
            }, 800);
        }
    };

    slowAndSteady();
});