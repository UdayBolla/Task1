document.addEventListener('DOMContentLoaded', () => {

    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mobileCarousel = document.getElementById('mobileCarousel');
    const carouselLeft = document.getElementById('carouselLeft');
    const carouselRight = document.getElementById('carouselRight');

    const collapsibleCard = document.getElementById('collapsibleCard');
    const closeButton = document.getElementById('closeButton');
    
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.querySelector('.main-nav');

    const sizeOptions = document.querySelectorAll('.size-options .option-btn');
    const paymentOptions = document.querySelectorAll('.payment-options .option-btn');

    // 1. Image Carousel & Thumbnails 🖼️
    let currentImageIndex = 0;
    const imageUrls = Array.from(thumbnails).map(thumb => thumb.getAttribute('data-image-url'));

    function updateMainImage(index) {
        mainImage.src = imageUrls[index];
        thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
        currentImageIndex = index;
    }

    // Click on a thumbnail to change the main image
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            updateMainImage(index);
        });
    });

    // Carousel navigation for mobile
    if (mobileCarousel) {
        carouselLeft.addEventListener('click', () => {
            let newIndex = (currentImageIndex - 1 + imageUrls.length) % imageUrls.length;
            updateMainImage(newIndex);
        });
        
        carouselRight.addEventListener('click', () => {
            let newIndex = (currentImageIndex + 1) % imageUrls.length;
            updateMainImage(newIndex);
        });
    }

    // 2. Collapsible Info Card (Mobile only) ⬇️
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            collapsibleCard.classList.add('collapsed');
        });
    }

    // 3. Option Button Toggles 🖱️
    function handleOptionClick(buttons) {
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
    }

    handleOptionClick(sizeOptions);
    handleOptionClick(paymentOptions);

    // 4. Hamburger Menu Toggle (Mobile only) 🍔
    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

});