/* ==========================================================================
   SAVOR & SOUL - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Header Scroll Effect ---
    const header = document.getElementById("site-header");
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial run in case of reload in the middle of page


    // --- 2. Mobile Menu Toggle ---
    const mobileNavToggle = document.getElementById("mobile-nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    const toggleMobileMenu = () => {
        mobileNavToggle.classList.toggle("active");
        navMenu.classList.toggle("open");
        document.body.classList.toggle("overflow-hidden"); // prevent background scrolling
    };

    const closeMobileMenu = () => {
        mobileNavToggle.classList.remove("active");
        navMenu.classList.remove("open");
        document.body.classList.remove("overflow-hidden");
    };

    mobileNavToggle.addEventListener("click", toggleMobileMenu);

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (navMenu.classList.contains("open") && 
            !navMenu.contains(e.target) && 
            !mobileNavToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });


    // --- 3. Active Day Highlighter (Opening Hours) ---
    const highlightActiveDay = () => {
        const daysMap = {
            0: "day-sun",
            1: "day-mon",
            2: "day-tue",
            3: "day-wed",
            4: "day-thu",
            5: "day-fri",
            6: "day-sat"
        };
        const currentDayIndex = new Date().getDay();
        const activeDayId = daysMap[currentDayIndex];
        
        if (activeDayId) {
            const activeRow = document.getElementById(activeDayId);
            if (activeRow) {
                activeRow.classList.add("active-day");
                // Add an indicator badge next to active day name
                const dayNameSpan = activeRow.querySelector(".day-name");
                if (dayNameSpan) {
                    dayNameSpan.innerHTML += ' <span style="font-size:0.7rem; background-color: var(--color-amber); color: var(--color-dark-brown); padding: 2px 6px; border-radius: 4px; margin-left: 6px;">Bugun</span>';
                }
            }
        }
    };
    highlightActiveDay();


    // --- 4. Menu Filtering (Tabs) ---
    const tabButtons = document.querySelectorAll(".tab-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from all buttons
            tabButtons.forEach(b => b.classList.remove("active"));
            // Add active class to clicked button
            btn.classList.add("active");

            const category = btn.getAttribute("data-category");

            menuCards.forEach(card => {
                // We add smooth fading logic
                card.style.opacity = "0";
                card.style.transform = "scale(0.9) translateY(10px)";
                
                setTimeout(() => {
                    if (category === "all" || card.getAttribute("data-category") === category) {
                        card.style.display = "flex";
                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "scale(1) translateY(0)";
                        }, 50);
                    } else {
                        card.style.display = "none";
                    }
                }, 300);
            });
        });
    });

    // Make initial menu cards load smoothly
    menuCards.forEach(card => {
        card.style.transition = "opacity 0.4s ease, transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease";
    });


    // --- 5. Testimonials Slider ---
    const slides = document.querySelectorAll(".testimonial-slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prev-review");
    const nextBtn = document.getElementById("next-review");
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (n) => {
        // Handle wrapping
        if (n >= slides.length) {
            currentSlide = 0;
        } else if (n < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = n;
        }

        // Deactivate all slides and dots
        slides.forEach(slide => {
            slide.classList.remove("active");
            slide.style.transform = "translateX(50px)";
        });
        dots.forEach(dot => dot.classList.remove("active"));

        // Activate target slide and dot
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");

        // Slide animation effect adjustment
        // The active slide returns to center
        slides[currentSlide].style.transform = "translateX(0)";
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    // Button event listeners
    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetTimer();
    });

    // Dot navigation
    dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
            showSlide(idx);
            resetTimer();
        });
    });

    // Auto sliding timer
    const startTimer = () => {
        slideInterval = setInterval(nextSlide, 6000);
    };

    const resetTimer = () => {
        clearInterval(slideInterval);
        startTimer();
    };

    startTimer();


    // --- 6. Booking Form Interactivity & Validation ---
    const bookingForm = document.getElementById("reservation-form");
    const dateInput = document.getElementById("booking-date");
    const popup = document.getElementById("booking-success-popup");
    const btnSubmit = document.getElementById("btn-submit-booking");
    const loader = btnSubmit.querySelector(".form-loader");
    
    // Set minimum date to today so they cannot book in the past
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);

    // Dynamic keyup/change validation to clear invalid errors on focus/input
    const inputsToValidate = bookingForm.querySelectorAll("input, select");
    inputsToValidate.forEach(input => {
        const clearInvalid = () => {
            input.parentElement.classList.remove("invalid");
        };
        input.addEventListener("input", clearInvalid);
        input.addEventListener("change", clearInvalid);
    });

    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isFormValid = true;

        // Perform fields validation
        inputsToValidate.forEach(input => {
            if (input.hasAttribute("required") && !input.value) {
                input.parentElement.classList.add("invalid");
                isFormValid = false;
            } else {
                input.parentElement.classList.remove("invalid");
            }
        });

        // If form is valid, trigger simulated submission
        if (isFormValid) {
            btnSubmit.setAttribute("disabled", "true");
            loader.style.display = "inline-block";
            btnSubmit.querySelector("span").textContent = "Yuborilmoqda...";

            setTimeout(() => {
                // Populate popup data
                document.getElementById("summary-name").textContent = document.getElementById("booking-name").value;
                
                // Formatted Date
                const rawDate = document.getElementById("booking-date").value;
                const formattedDate = new Date(rawDate).toLocaleDateString("uz-UZ", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                });
                document.getElementById("summary-date").textContent = formattedDate;
                document.getElementById("summary-time").textContent = document.getElementById("booking-time").value;
                
                const guestsSelect = document.getElementById("booking-guests");
                const guestsText = guestsSelect.options[guestsSelect.selectedIndex].text.split(" ")[0];
                document.getElementById("summary-guests").textContent = guestsText;

                // Open success modal
                popup.classList.add("open");
                document.body.classList.add("overflow-hidden");

                // Reset form inputs & button
                bookingForm.reset();
                btnSubmit.removeAttribute("disabled");
                loader.style.display = "none";
                btnSubmit.querySelector("span").textContent = "Joyni band qilish";
            }, 1200);
        }
    });

    // Close Popup functions
    const closePopup = () => {
        popup.classList.remove("open");
        document.body.classList.remove("overflow-hidden");
    };

    document.getElementById("close-success-popup").addEventListener("click", closePopup);
    document.getElementById("btn-popup-close-ok").addEventListener("click", closePopup);
    popup.addEventListener("click", (e) => {
        if (e.target === popup) {
            closePopup();
        }
    });


    // --- 7. Scroll Reveal Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-bottom");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target); // make it run only once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px" // triggers slightly before entering the full screen
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        // Fallback for older browsers: show them all
        revealElements.forEach(el => {
            el.classList.add("revealed");
        });
    }
});
