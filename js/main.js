(function ($) {
    "use strict";

    // Spinner - Hide cleanly without layout thrashing
    var spinner = function () {
        setTimeout(function () {
            var spinnerEl = document.getElementById('spinner');
            if (spinnerEl) {
                spinnerEl.classList.remove('show');
            } else if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    // Failsafe to ensure spinner hides when window loads
    if (typeof window !== 'undefined') {
        window.addEventListener('load', function () {
            var spinnerEl = document.getElementById('spinner');
            if (spinnerEl) {
                spinnerEl.classList.remove('show');
            }
        }, { passive: true });
    }
    
    // Initiate WOW.js if available (defer slightly to avoid initial paint reflow)
    if (typeof WOW !== 'undefined') {
        if ('requestIdleCallback' in window) {
            requestIdleCallback(function () { new WOW().init(); });
        } else {
            setTimeout(function () { new WOW().init(); }, 100);
        }
    }

    // Throttled Scroll Listener using requestAnimationFrame (prevents forced reflow)
    var ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                var top = window.pageYOffset || document.documentElement.scrollTop;
                
                // Sticky Navbar toggle
                if (top > 300) {
                    $('.sticky-top').addClass('bg-primary shadow-sm').css('top', '0px');
                } else {
                    $('.sticky-top').removeClass('bg-primary shadow-sm').css('top', '-150px');
                }

                // Back to top button toggle
                if (top > 100) {
                    $('.back-to-top').fadeIn('slow');
                } else {
                    $('.back-to-top').fadeOut('slow');
                }
                
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // Facts counter (reliable native IntersectionObserver + rAF animation)
    var counterEls = document.querySelectorAll('[data-toggle="counter-up"]');
    if (counterEls.length > 0) {
        var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var animateCounter = function (el) {
            if (el.dataset.counted === 'true') return;
            el.dataset.counted = 'true';
            var raw = (el.dataset.target || el.textContent || '').trim();
            var hasComma = /,/.test(raw);
            var clean = raw.replace(/,/g, '');
            var target = parseFloat(clean);
            if (!isFinite(target)) return;
            var decimals = (clean.split('.')[1] || '').length;
            var formatVal = function (val) {
                var formatted = val.toFixed(decimals);
                if (hasComma) {
                    var parts = formatted.split('.');
                    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    formatted = parts.join('.');
                }
                return formatted;
            };
            if (prefersReducedMotion) {
                el.textContent = formatVal(target);
                return;
            }
            var duration = 1500;
            var startTime = null;
            var step = function (ts) {
                if (!startTime) startTime = ts;
                var progress = Math.min((ts - startTime) / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = formatVal(target * eased);
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = formatVal(target);
                }
            };
            requestAnimationFrame(step);
        };
        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            counterEls.forEach(function (el) {
                var raw = (el.textContent || '').trim();
                if (raw) el.dataset.target = raw;
                observer.observe(el);
            });
        } else {
            counterEls.forEach(animateCounter);
        }
    }
    
    // Back to top click handler
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Testimonials carousel
    if ($.fn.owlCarousel && $(".testimonial-carousel").length > 0) {
        $(".testimonial-carousel").owlCarousel({
            items: 1,
            autoplay: true,
            smartSpeed: 1000,
            dots: true,
            loop: true,
            nav: true,
            navText : [
                '<i class="bi bi-chevron-left"></i>',
                '<i class="bi bi-chevron-right"></i>'
            ]
        });
    }
    
})(jQuery);
