//AAAAAAAAAAAAAAAAAAAAAAA!!! SWIPER INITIALIZATION STARTS !!!AAAAAAAAAAAAAAAAAAA
// Initialize Swiper
const swiper = new Swiper('.swiper', {
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 10
        },
        768: {
            slidesPerView: 1,
            spaceBetween: 20
        },
        1024: {
            slidesPerView: 1,
            spaceBetween: 30
        }
    }
});
//AAAAAAAAAAAAAAAAAAAAAAA!!! SWIPER INITIALIZATION ENDS !!!AAAAAAAAAAAAAAAAAAAAA

//AAAAAAAAAAAAAAAAAAAAAAA!!! LIGHTBOX FUNCTIONALITY STARTS !!!AAAAAAAAAAAAAAAAAAA
// Lightbox functionality for gallery
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.getAttribute('data-image');
        lightboxImage.src = imgSrc;
        lightboxModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', () => {
    lightboxModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});
//AAAAAAAAAAAAAAAAAAAAAAA!!! LIGHTBOX FUNCTIONALITY ENDS !!!AAAAAAAAAAAAAAAAAAAAA

//AAAAAAAAAAAAAAAAAAAAAAA!!! PRODUCT IMAGE FUNCTIONALITY STARTS !!!AAAAAAAAAAAAAAAAAAA
// Product Image Thumbnail Switching
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainProductImage');

thumbnails.forEach(thumb => {
    thumb.addEventListener('click', function() {
        // Remove active class from all thumbnails
        thumbnails.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked thumbnail
        this.classList.add('active');
        
        // Update main image
        const newImageSrc = this.getAttribute('data-image');
        mainImage.src = newImageSrc;
    });
});

// Product Image zoom functionality
const mainProductImage = document.querySelector('.main-product-image');

mainProductImage.addEventListener('click', function() {
    // Create lightbox view
    const lightbox = document.createElement('div');
    lightbox.className = 'product-lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const img = document.createElement('img');
    img.src = mainImage.src;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: none;
        border: none;
        color: white;
        font-size: 40px;
        cursor: pointer;
    `;
    
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(lightbox);
        document.body.style.overflow = 'auto';
    });
    
    lightbox.appendChild(img);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
});
//AAAAAAAAAAAAAAAAAAAAAAA!!! PRODUCT IMAGE FUNCTIONALITY ENDS !!!AAAAAAAAAAAAAAAAAAAAA

//AAAAAAAAAAAAAAAAAAAAAAA!!! CONTACT FORM FUNCTIONALITY STARTS !!!AAAAAAAAAAAAAAAAAAA
// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Here you would normally send the data to a server
        // For demo purposes, we'll just show an alert
        alert('Thank you for your message! We will contact you soon.\n\nName: ' + formData.name + '\nPhone: ' + formData.phone + '\nEmail: ' + formData.email);
        
        // Reset form
        contactForm.reset();
        
        // Scroll to top of contact section
        document.querySelector('.contact-us-section').scrollIntoView({ behavior: 'smooth' });
    });
}
//AAAAAAAAAAAAAAAAAAAAAAA!!! CONTACT FORM FUNCTIONALITY ENDS !!!AAAAAAAAAAAAAAAAAAAAA

//AAAAAAAAAAAAAAAAAAAAAAA!!! MOBILE MENU FUNCTIONALITY STARTS !!!AAAAAAAAAAAAAAAAAAA
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const pageHeaderMenu = document.querySelector('.page-header-menu');
    const mobileInfoToggle = document.querySelector('.page-header-mobile-info-toggle');
    const mobileInfoContent = document.querySelector('.page-header-mobile-info-content');
    
    // Mobile Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            this.classList.toggle('opened');
            pageHeaderMenu.classList.toggle('active');
            
            if (pageHeaderMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Mobile Info Panel Toggle
    if (mobileInfoToggle) {
        mobileInfoToggle.addEventListener('click', function() {
            this.classList.toggle('opened');
            if (mobileInfoContent.style.display === 'block') {
                mobileInfoContent.style.display = 'none';
            } else {
                mobileInfoContent.style.display = 'block';
            }
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (pageHeaderMenu.classList.contains('active') && 
            !pageHeaderMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            pageHeaderMenu.classList.remove('active');
            menuToggle.classList.remove('opened');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close mobile menu when clicking on menu item
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            pageHeaderMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.classList.remove('opened');
            }
            document.body.style.overflow = 'auto';
        });
    });
    
    // Sticky header
    const header = document.querySelector('.page-header.header-sticky');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 150) {
            header.classList.add('is-sticky');
        } else {
            header.classList.remove('is-sticky');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (pageHeaderMenu.classList.contains('active')) {
                    pageHeaderMenu.classList.remove('active');
                    if (menuToggle) {
                        menuToggle.classList.remove('opened');
                    }
                    document.body.style.overflow = 'auto';
                }
            }
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 767) {
            if (pageHeaderMenu.classList.contains('active')) {
                pageHeaderMenu.classList.remove('active');
                if (menuToggle) {
                    menuToggle.classList.remove('opened');
                }
                document.body.style.overflow = 'auto';
            }
        }
    });
});
//AAAAAAAAAAAAAAAAAAAAAAA!!! MOBILE MENU FUNCTIONALITY ENDS !!!AAAAAAAAAAAAAAAAAAAAA

//AAAAAAAAAAAAAAAAAAAAAAA!!! PREVENT HORIZONTAL SCROLL STARTS !!!AAAAAAAAAAAAAAAAAAA
// Prevent horizontal scroll on mobile
document.addEventListener('touchmove', function(e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

window.addEventListener('load', function() {
    if (window.innerWidth <= 767) {
        document.body.style.overflowX = 'hidden';
        document.documentElement.style.overflowX = 'hidden';
    }
});
//AAAAAAAAAAAAAAAAAAAAAAA!!! PREVENT HORIZONTAL SCROLL ENDS !!!AAAAAAAAAAAAAAAAAAAAA