// R.K.Textiles - Interactive JavaScript (Modules 6 & 7)
document.addEventListener("DOMContentLoaded", function () {

    // ----------------------------------------------------------------------
    // 1. MOBILE MENU TOGGLE (Module 7.2, 7.3, 7.4)
    // ----------------------------------------------------------------------
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("nav-open");
        });
    }

    // ----------------------------------------------------------------------
    // 2. PRODUCT CATEGORY FILTER (Module 6.5, 6.6, 7.2, 7.3, 7.4)
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card[data-category]");
    const productCount = document.getElementById("product-count");

    if (filterButtons.length > 0 && productCards.length > 0) {
        for (const button of filterButtons) {
            button.addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

                // Update active button styling
                for (const btn of filterButtons) {
                    btn.classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                // Show or hide matching product cards
                let visibleCount = 0;
                for (const card of productCards) {
                    const cardCategory = card.getAttribute("data-category");
                    if (selectedCategory === "all" || cardCategory === selectedCategory) {
                        card.classList.remove("hidden-element");
                        visibleCount++;
                    } else {
                        card.classList.add("hidden-element");
                    }
                }

                if (productCount) {
                    productCount.textContent = `Showing ${visibleCount} wholesale varieties`;
                }
            });
        }
    }

    // ----------------------------------------------------------------------
    // 3. GALLERY IMAGE SLIDER (Module 6.5, 7.3, 7.5 Modular Arithmetic)
    // ----------------------------------------------------------------------
    const sliderImage = document.getElementById("slider-image");
    const sliderCaption = document.getElementById("slider-caption");
    const sliderCounter = document.getElementById("slider-counter");
    const prevBtn = document.getElementById("prev-slide");
    const nextBtn = document.getElementById("next-slide");

    const slides = [
        { src: "images/dhoti-jari.jpg", alt: "Traditional Jari Dhothies", caption: "Traditional Jari Dhothies - Salem Loom" },
        { src: "images/shirt-thendral.jpg", alt: "Men's Festive Shirts", caption: "Men's Festive & Wedding Shirts (Sizes 32-46)" },
        { src: "images/material-assay.jpg", alt: "Wholesale Shirt Materials", caption: "Assay, Karishma & Tissue Shirt Materials" },
        { src: "images/shawl-chirag.jpg", alt: "Ceremonial Shawls", caption: "Jacquard, Kullu & Tilla Ceremonial Shawls" },
        { src: "images/kids-jari.jpg", alt: "Kids Velcro Dhotis", caption: "Kids Pre-Stitched Velcro Dhotis (Ages 1-14)" },
        { src: "images/samy-vinayagar.jpg", alt: "Devotional Samy Items", caption: "Sacred Samy Items & Temple Vastra Sets" }
    ];

    let currentSlide = 0;

    function showSlide(index) {
        if (!sliderImage) {
            return;
        }
        sliderImage.setAttribute("src", slides[index].src);
        sliderImage.setAttribute("alt", slides[index].alt);
        sliderCaption.textContent = slides[index].caption;
        sliderCounter.textContent = `Slide ${index + 1} of ${slides.length}`;
    }

    if (prevBtn && nextBtn && sliderImage) {
        nextBtn.addEventListener("click", function () {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });

        prevBtn.addEventListener("click", function () {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
    }

    // ----------------------------------------------------------------------
    // 4. BULK INQUIRY FORM VALIDATION (Module 6.3, 6.4, 7.2, 7.3)
    // ----------------------------------------------------------------------
    const validateBtn = document.getElementById("validate-btn");
    const submitBtn = document.getElementById("submit-btn");
    const formFeedback = document.getElementById("form-feedback");

    if (validateBtn && formFeedback) {
        validateBtn.addEventListener("click", function () {
            const buyerName = document.getElementById("buyer-name").value.trim();
            const businessName = document.getElementById("business-name").value.trim();
            const buyerPhone = document.getElementById("buyer-phone").value.trim();
            const buyerEmail = document.getElementById("buyer-email").value.trim();
            const orderQty = parseInt(document.getElementById("order-qty").value, 10);
            const checkboxes = document.querySelectorAll("input[name='category']");

            let selectedCategories = 0;
            for (const box of checkboxes) {
                if (box.checked) {
                    selectedCategories++;
                }
            }

            let errorMessage = "";

            if (buyerName.length < 2) {
                errorMessage = "Please enter your full name (at least 2 characters).";
            } else if (businessName.length < 2) {
                errorMessage = "Please enter your shop or business name.";
            } else if (buyerPhone.length < 10) {
                errorMessage = "Please enter a valid 10-digit phone or WhatsApp number.";
            } else if (buyerEmail.indexOf("@") === -1 || buyerEmail.indexOf(".") === -1) {
                errorMessage = "Please enter a valid email address.";
            } else if (selectedCategories === 0) {
                errorMessage = "Please select at least one product category.";
            } else if (!orderQty || orderQty < 10) {
                errorMessage = "Please enter a wholesale quantity of at least 10 pieces.";
            }

            if (errorMessage !== "") {
                formFeedback.textContent = errorMessage;
                formFeedback.classList.remove("feedback-success");
                formFeedback.classList.add("feedback-error");
                submitBtn.classList.add("hidden-element");
            } else {
                formFeedback.textContent = `Details verified for ${businessName} (${orderQty} pieces). Click "Confirm & Send Email" to submit.`;
                formFeedback.classList.remove("feedback-error");
                formFeedback.classList.add("feedback-success");
                submitBtn.classList.remove("hidden-element");
            }
        });
    }
});