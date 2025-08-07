// Additional Animation Functions
document.addEventListener('DOMContentLoaded', function() {
    // Parallax Effect for Hero Section
    const hero = document.querySelector('.home');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.pageYOffset;
            hero.style.backgroundPositionY = scrollPosition * 0.5 + 'px';
        });
    }
    
    // Animated Counter for Stats
    const stats = document.querySelectorAll('.stat h4');
    if (stats.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => {
            observer.observe(stat);
        });
    }
    
    // Hover Effects for Service Boxes
    const serviceBoxes = document.querySelectorAll('.services .box, .features .box');
    serviceBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
});

// Counter Animation Function
function animateCounters(element) {
    const target = parseInt(element.textContent.replace('+', ''));
    const duration = 2000; // Animation duration in ms
    const step = target / (duration / 16); // 60fps
    
    let current = 0;
    const counter = setInterval(() => {
        current += step;
        if (current >= target) {
            clearInterval(counter);
            element.textContent = target + '+';
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Doctor Profile Hover Effect
const doctorBoxes = document.querySelectorAll('.doctors .box');
doctorBoxes.forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.querySelector('img').style.transform = 'scale(1.05)';
        this.querySelector('.share').style.opacity = '1';
    });
    
    box.addEventListener('mouseleave', function() {
        this.querySelector('img').style.transform = 'scale(1)';
        this.querySelector('.share').style.opacity = '0.8';
    });
});

// Department Box Hover Effect
const departmentBoxes = document.querySelectorAll('.departments .box');
departmentBoxes.forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.querySelector('.image img').style.transform = 'scale(1.1)';
    });
    
    box.addEventListener('mouseleave', function() {
        this.querySelector('.image img').style.transform = 'scale(1)';
    });
});

// Blog Box Hover Effect
const blogBoxes = document.querySelectorAll('.blog .box');
blogBoxes.forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.querySelector('.image img').style.transform = 'scale(1.1)';
    });
    
    box.addEventListener('mouseleave', function() {
        this.querySelector('.image img').style.transform = 'scale(1)';
    });
});