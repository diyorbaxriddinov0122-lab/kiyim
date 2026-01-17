// file name: script.js
let cart = [];

// 1. Mahsulotlarni ko'rsatish
function showProducts(category = null) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    
    let productsToShow = category ? 
        products.filter(p => p.category === category) : 
        products;
    
    productsToShow.forEach(product => {
        const div = document.createElement('div');
        div.className = 'col-md-4 col-lg-3 mb-4';
        div.innerHTML = `
            <div class="card h-100">
                <div class="card-img-container">
                    <img src="${product.img}" alt="${product.name}" class="card-img-top">
                </div>
                <div class="card-body">
                    <span class="badge bg-${product.category.toLowerCase()}">${product.category}</span>
                    <h5 class="card-title">${product.name}</h5>
                    <p class="text-primary fw-bold">$${product.price}</p>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                        Savatga qo'shish
                    </button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
    
    // Savatga qo'shish tugmalarini qo'shish
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const product = products.find(p => p.id === id);
            
            if (product) {
                cart.push(product);
                updateCart();
                alert(product.name + " savatga qo'shildi!");
            }
        });
    });
}

// 2. Carousel yaratish - animatsiyali va visual effektlar bilan
function makeCarousel(category = null) {
    const carouselInner = document.getElementById('carousel-inner');
    const indicators = document.getElementById('carousel-indicators');
    
    if (!carouselInner) return;
    
    // Avvalgi carousel'ni animatsiya bilan tozalash
    if (carouselInner.innerHTML) {
        carouselInner.classList.add('fading-out');
        setTimeout(() => {
            carouselInner.classList.remove('fading-out');
            carouselInner.innerHTML = '';
            
            // O'zgarish yorlig'ini ko'rsatish
            showChangeIndicator(category);
            
            // Yangi carousel'ni yaratish
            createNewCarousel(category, carouselInner, indicators);
            
            // Carousel'ni manual ishlash uchun sozlash
            initializeManualCarousel();
            
        }, 300);
    } else {
        // Birinchi marta yaratilganda
        createNewCarousel(category, carouselInner, indicators);
        initializeManualCarousel();
    }
}

// O'zgarish yorlig'ini ko'rsatish
function showChangeIndicator(category) {
    // Mavjud yorliqni o'chirish
    const existingIndicator = document.querySelector('.carousel-change-indicator');
    if (existingIndicator) {
        existingIndicator.remove();
    }
    
    // Yangi yorliq yaratish
    const indicator = document.createElement('div');
    indicator.className = 'carousel-change-indicator';
    
    const categoryNames = {
        'Futbolka': '⚽ Futbolkalar',
        'Jinsilar': '👖 Jinsilar',
        'Kostyum': '🤵 Kostyumlar',
        'Kurtka': '🧥 Kurtkalar'
    };
    
    const displayName = categoryNames[category] || 'Barcha mahsulotlar';
    indicator.textContent = `📸 ${displayName}`;
    
    const carouselContainer = document.querySelector('#carouselExample');
    if (carouselContainer) {
        carouselContainer.appendChild(indicator);
        
        // Yorliqni 3 soniya ko'rsatish
        setTimeout(() => {
            indicator.style.opacity = '0';
            indicator.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (indicator.parentNode) {
                    indicator.remove();
                }
            }, 500);
        }, 2000);
    }
}

// Yangi carousel yaratish
function createNewCarousel(category, carouselInner, indicators) {
    // Kategoriyaga mos mahsulotlarni olish
    let productsForCarousel = category ? 
        products.filter(p => p.category === category) : 
        products;
    
    // Agar kategoriyaga mos mahsulotlar yetarli bo'lmasa, barcha mahsulotlardan olamiz
    if (productsForCarousel.length < 3) {
        productsForCarousel = [...products];
    }
    
    // 3-5 ta tasodifiy mahsulot
    const randomProducts = [...productsForCarousel]
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.min(5, productsForCarousel.length));
    
    if (indicators) indicators.innerHTML = '';
    
    randomProducts.forEach((product, index) => {
        // Slide
        const slide = document.createElement('div');
        slide.className = `carousel-item ${index === 0 ? 'active' : ''}`;
        slide.setAttribute('data-slide-index', index);
        slide.innerHTML = `
            <img src="${product.img}" 
                 class="d-block w-100" 
                 alt="${product.name}" 
                 style="height: 400px; object-fit: cover;"
                 onload="this.classList.add('loaded')">
            <div class="carousel-caption animate-caption">
                <h3>${product.name}</h3>
                <p>${product.category} - $${product.price}</p>
            </div>
        `;
        carouselInner.appendChild(slide);
        
        // Indicator
        if (indicators) {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.bsTarget = '#carouselExample';
            button.dataset.bsSlideTo = index;
            button.className = index === 0 ? 'active' : '';
            button.setAttribute('aria-label', `Slide ${index + 1}`);
            indicators.appendChild(button);
            
            // Indicator'ga hover effekti
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.2)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        }
    });
}

// 3. Carousel'ni manual ishlash uchun sozlash - interaktiv versiya
function initializeManualCarousel() {
    const carouselElement = document.getElementById('carouselExample');
    if (!carouselElement) return;
    
    // Avvalgi carousel instantsiyasini o'chirish
    if (carouselElement._carousel) {
        carouselElement._carousel.dispose();
    }
    
    // Yangi carousel yaratish - interval: false (avtomatik o'tishni o'chirish)
    const carousel = new bootstrap.Carousel(carouselElement, {
        interval: false,
        wrap: true,
        pause: false,
        keyboard: true
    });
    
    // Carousel elementiga saqlash
    carouselElement._carousel = carousel;
    
    // Carousel o'zgarganda effekt ko'rsatish
    carouselElement.addEventListener('slide.bs.carousel', function(event) {
        const currentIndex = event.from;
        const nextIndex = event.to;
        
        // O'chayotgan slaydga effekt
        const leavingSlide = document.querySelector(`.carousel-item[data-slide-index="${currentIndex}"]`);
        if (leavingSlide) {
            leavingSlide.style.opacity = '0.7';
            leavingSlide.style.transform = 'scale(0.98)';
        }
        
        // Kelayotgan slaydga effekt
        const comingSlide = document.querySelector(`.carousel-item[data-slide-index="${nextIndex}"]`);
        if (comingSlide) {
            comingSlide.style.opacity = '1';
            comingSlide.style.transform = 'scale(1)';
            
            // Kelayotgan slaydning caption'iga animatsiya
            const caption = comingSlide.querySelector('.carousel-caption');
            if (caption) {
                caption.classList.remove('animate-caption');
                void caption.offsetWidth; // Reflow trigger
                caption.classList.add('animate-caption');
            }
        }
        
        // Indicators'ni yangilash
        document.querySelectorAll('.carousel-indicators button').forEach((btn, idx) => {
            if (idx === nextIndex) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Slayd raqamini ko'rsatish (agar kerak bo'lsa)
        showSlideNumber(nextIndex + 1, carouselElement.children[0].children.length);
    });
    
    // Carousel o'zgarishi tugaganda
    carouselElement.addEventListener('slid.bs.carousel', function(event) {
        // Avvalgi slaydni reset qilish
        const prevIndex = event.from;
        const prevSlide = document.querySelector(`.carousel-item[data-slide-index="${prevIndex}"]`);
        if (prevSlide) {
            prevSlide.style.opacity = '1';
            prevSlide.style.transform = 'scale(1)';
        }
    });
    
    // Indicators uchun event listener'lar
    document.querySelectorAll('[data-bs-slide-to]').forEach(indicator => {
        indicator.addEventListener('click', function(e) {
            e.preventDefault();
            const slideTo = parseInt(this.dataset.bsSlideTo);
            
            // Click effekti
            this.style.transform = 'scale(0.8)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            carousel.to(slideTo);
        });
    });
    
    // Previous/Next tugmalarini qo'shish
    const prevButton = carouselElement.querySelector('.carousel-control-prev');
    const nextButton = carouselElement.querySelector('.carousel-control-next');
    
    if (prevButton) {
        prevButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Click effekti
            this.style.transform = 'translateY(-50%) scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'translateY(-50%) scale(1)';
            }, 150);
            
            carousel.prev();
        });
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Click effekti
            this.style.transform = 'translateY(-50%) scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'translateY(-50%) scale(1)';
            }, 150);
            
            carousel.next();
        });
    }
    
    // Klaviatura event'larini qo'shish
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            carousel.prev();
            // Arrow effekti
            showArrowEffect('left');
        } else if (e.key === 'ArrowRight') {
            carousel.next();
            // Arrow effekti
            showArrowEffect('right');
        }
    });
    
    // Slayd raqamini yaratish
    createSlideNumberIndicator();
}

// Slayd raqamini ko'rsatish
function showSlideNumber(current, total) {
    let indicator = document.querySelector('.slide-number-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'slide-number-indicator';
        document.getElementById('carouselExample').appendChild(indicator);
    }
    
    indicator.textContent = `${current} / ${total}`;
    indicator.style.opacity = '1';
    
    // 3 soniyadan keyin yashirinadi
    setTimeout(() => {
        indicator.style.opacity = '0';
    }, 3000);
}

// Slayd raqamini yaratish
function createSlideNumberIndicator() {
    const carouselElement = document.getElementById('carouselExample');
    let indicator = document.querySelector('.slide-number-indicator');
    
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'slide-number-indicator';
        carouselElement.appendChild(indicator);
    }
    
    const totalSlides = document.querySelectorAll('.carousel-item').length;
    const currentSlide = document.querySelector('.carousel-item.active').getAttribute('data-slide-index');
    
    showSlideNumber(parseInt(currentSlide) + 1, totalSlides);
}

// Klaviatura o'qlari uchun effekt
function showArrowEffect(direction) {
    const effect = document.createElement('div');
    effect.className = `arrow-effect ${direction}`;
    effect.innerHTML = direction === 'left' ? '←' : '→';
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        effect.remove();
    }, 500);
}

// 4. Savatni yangilash
function updateCart() {
    const count = document.getElementById('cart-count');
    const items = document.getElementById('cart-items');
    const total = document.getElementById('cart-total');
    
    // Soni
    if (count) count.textContent = cart.length;
    
    // Savat ichi
    if (items) {
        items.innerHTML = '';
        let sum = 0;
        
        if (cart.length === 0) {
            items.innerHTML = '<p class="text-muted text-center">Savat bo\'sh</p>';
        } else {
            cart.forEach(item => {
                sum += item.price;
                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <div>
                        <strong>${item.name}</strong><br>
                        <small>${item.category}</small>
                    </div>
                    <div>
                        $${item.price} 
                        <button class="btn btn-sm btn-danger remove-item" data-id="${item.id}">×</button>
                    </div>
                `;
                items.appendChild(div);
            });
            
            // O'chirish tugmalari
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', function() {
                    const id = parseInt(this.dataset.id);
                    cart = cart.filter(item => item.id !== id);
                    updateCart();
                });
            });
        }
        
        // Umumiy summa
        if (total) total.textContent = sum.toFixed(2);
    }
}

// 5. Kategoriyalar
function setupCategories() {
    document.querySelectorAll('.dropdown-item[data-category]').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            // Sahifani yo'naltirish
            const pageMap = {
                'Futbolka': 'Futbolka.html',
                'Jinsilar': 'Jinsilar.html',
                'Kostyum': 'Kostyumlar.html',
                'Kurtka': 'Kurtkalar.html'
            };
            
            if (pageMap[category]) {
                window.location.href = pageMap[category];
            }
        });
    });
    
    // Bosh sahifa
    document.querySelector('.home-nav')?.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'index.html';
    });
}

// 6. Buyurtma berish
function setupCheckout() {
    document.getElementById('checkout-btn')?.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Savat bo\'sh!');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        
        if (confirm(`${cart.length} ta mahsulot\nJami: $${total}\n\nBuyurtma berilsinmi?`)) {
            alert('Buyurtma qabul qilindi! Rahmat.');
            cart = [];
            updateCart();
            // Modalni yopish
            const modal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
            if (modal) {
                modal.hide();
            }
        }
    });
}

// 7. Sahifa yuklanganda
function initPage() {
    console.log('Sayt yuklandi');
    
    // URL'dan kategoriyani aniqlash
    const currentPage = window.location.pathname;
    let category = null;
    
    if (currentPage.includes('Futbolka')) category = 'Futbolka';
    else if (currentPage.includes('Jinsilar')) category = 'Jinsilar';
    else if (currentPage.includes('Kostyum')) category = 'Kostyum';
    else if (currentPage.includes('Kurtka')) category = 'Kurtka';
    
    // Carousel
    makeCarousel(category);
    
    // Mahsulotlar
    showProducts(category);
    
    // Sahifa sarlavhasi
    setPageTitle(category);
    
    // Savat
    updateCart();
    
    // Kategoriyalar
    setupCategories();
    
    // Buyurtma
    setupCheckout();
    
    // Scroll tugmasi
    window.addEventListener('scroll', function() {
        const button = document.getElementById('scrollToTop');
        if (button) {
            if (window.scrollY > 300) {
                button.style.display = 'block';
            } else {
                button.style.display = 'none';
            }
        }
    });
    
    // Yukoriga chiqish
    document.getElementById('scrollToTop')?.addEventListener('click', function() {
        window.scrollTo({top: 0, behavior: 'smooth'});
    });
}

// 8. Document yuklanganda
document.addEventListener('DOMContentLoaded', initPage);

// 9. Carousel autoplay o'chirish
document.addEventListener('DOMContentLoaded', function() {
    const myCarousel = document.getElementById('carouselExample');
    
    if (myCarousel) {
        // Bootstrap carousel'ni manual mode'ga o'tkazish
        const carousel = new bootstrap.Carousel(myCarousel, {
            interval: false, // Aylanmasin
            wrap: true,
            pause: true
        });
    }
});

// 10. Global funksiyalar (tez test uchun)
window.clearCart = function() {
    cart = [];
    updateCart();
    alert('Savat tozalandi!');
};