// --- Product Data Database ---
const productsData = {
    1: {
        name: "AeroFit Sprint Hoodie",
        price: "Rp 450.000",
        rating: 4.8,
        reviews: 128,
        description: "Didesain khusus untuk para pelari urban. Hoodie ini menggunakan bahan ringan, breathable, dan mampu menyerap keringat dengan baik. Cocok untuk lari pagi, malam, atau pemanasan sebelum nge-gym.",
        category: "Katalog > Pria",
        images: [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://besick.in/wp-content/uploads/2023/06/BS31_1-1-980x1307.jpg"
        ],
        colors: [
            { name: "Hitam", hex: "#2D3436" },
            { name: "Biru", hex: "#74B9FF" },
            { name: "Abu-abu", hex: "#DFE6E9" }
        ]
    },
    2: {
        name: "Flex Pro Leggings",
        price: "Rp 320.000",
        rating: 4.9,
        reviews: 245,
        description: "Legging dengan material super elastis 4-way stretch yang memberikan kebebasan bergerak maksimal. Dilengkapi dengan hidden pocket untuk menyimpan kartu atau kunci loker Anda saat berolahraga.",
        category: "Katalog > Wanita",
        images: [
            "https://vshredthreads.com/cdn/shop/products/w_flex_legging_Lblue_2_web_1800x1800.jpg?v=1700859581",
            "https://vshredthreads.com/cdn/shop/products/w_flex_legging_navy_2_web.jpg?v=1700859581&width=480"
        ],
        colors: [
            { name: "cyan", hex: "#4cc4e6ff" },
            { name: "biru tua", hex: "#2b11bdff" }
        ]
    },
    3: {
        name: "DryTech T-Shirt Men",
        price: "Rp 210.000",
        rating: 4.7,
        reviews: 89,
        description: "Kaos olahraga klasik dengan teknologi quick-dry yang mengusir keringat dengan cepat. Fit reguler yang pas untuk semua jenis aktivitas fisik indoor maupun outdoor.",
        category: "Katalog > Pria",
        images: [
            "https://www.truerevo.com/cdn/shop/files/2_b0dbce06-6fae-40f3-bfdf-47efb2868a30.jpg?v=1686741978&width=1200",
            "https://th.bing.com/th/id/R.b8ff7aab45de66c115008201fa289678?rik=np%2b07n6xcYik%2bQ&riu=http%3a%2f%2fwww.truerevo.com%2fcdn%2fshop%2ffiles%2f1_1_ce802725-91e6-4485-a849-c8cbe01a9a57.jpg%3fv%3d1686313152&ehk=zXeKSi8Y89Vg6D4aLagm%2f4oOQbjoUP6RhOcUBKTD%2fgk%3d&risl=&pid=ImgRaw&r=0"
        ],
        colors: [
            { name: "Putih", hex: "#FFFFFF" },
            { name: "Navy", hex: "#0984E3" },
            { name: "Hijau", hex: "#000000ff" }
        ]
    },
    4: {
        name: "Gym Duffle Bag Pro",
        price: "Rp 550.000",
        rating: 4.6,
        reviews: 56,
        description: "Tas duffle premium yang dirancang untuk kepraktisan. Memiliki kompartemen khusus sepatu yang berventilasi, kantong botol minum, dan material water-resistant untuk melindungi gear Anda.",
        category: "Katalog > Aksesoris",
        images: [
            "https://www.qualitylogoproducts.com/custom-bags/super-weekender-duffel-bag-hq-256488.jpg",
            "https://www.qualitylogoproducts.com/custom-bags/super-weekender-duffel-bag-hq-256489.jpg?size=details"
        ],
        colors: [
            { name: "Hitam", hex: "#2D3436" },
            { name: "Dark blue", hex: "#0b0e8dff" }
        ]
    },
    5: {
        name: "PowerFit Sports Bra",
        price: "Rp 280.000",
        rating: 4.9,
        reviews: 312,
        description: "High impact sports bra yang memberikan dukungan maksimal saat Anda bermanuver. Bantalan (pads) dapat dilepas pasang dan material mesh di bagian belakang untuk aliran udara ekstra.",
        category: "Katalog > Wanita",
        images: [
            "https://i5.walmartimages.com/asr/b3cb4caa-a7c7-4ac2-bf90-5c8ffe2dfe54.201df8be7854972f868421e1ec865ef2.jpeg"
        ],
        colors: [
            { name: "Pink", hex: "#E84393" },
            { name: "Hitam", hex: "#2D3436" }
        ]
    },
    6: {
        name: "Urban Jogger Pants",
        price: "Rp 380.000",
        rating: 4.5,
        reviews: 94,
        description: "Celana jogger semi-formal yang cocok untuk gaya 'athleisure'. Material French Terry yang lembut dengan potongan tapered fit yang membuat tampilan kaki lebih jenjang namun tetap sporty.",
        category: "Katalog > Pria",
        images: [
            "https://m.media-amazon.com/images/I/71v-oDAbOQL._AC_UL960_QL65_.jpg"
        ],
        colors: [
            { name: "Abu-abu", hex: "#B2BEC3" },
            { name: "Hitam", hex: "#2D3436" }
        ]
    },
    7: {
        name: "Windbreaker V-Light",
        price: "Rp 420.000",
        rating: 4.8,
        reviews: 67,
        description: "Jaket pelindung angin dan hujan gerimis yang sangat tipis dan ringan. Bisa dilipat sebesar kepalan tangan, sempurna untuk bersepeda atau dibawa saat mendaki ringan.",
        category: "Katalog > Wanita",
        images: [
            "https://down-id.img.susercontent.com/file/id-11134207-7rasd-m1ds8gbjs3ku79"
        ],
        colors: [
            { name: "Kuning", hex: "#FDCB6E" },
            { name: "Magenta", hex: "#E84393" },
            { name: "Biru Muda", hex: "#74B9FF" }
        ]
    },
    8: {
        name: "AeroBoost Running Shoes",
        price: "Rp 850.000",
        rating: 5.0,
        reviews: 42,
        description: "Sepatu inovasi ultra-ringan dengan sol peredam kejut maksimal. Menambah bantingan pada setiap langkah lari Anda sehingga jarak jauh terasa lebih mudah. Untuk pria aktif.",
        category: "Katalog > Pria",
        images: [
            "https://media.istockphoto.com/id/1249496770/photo/running-shoes.jpg?b=1&s=170667a&w=0&k=20&c=xKzV4mPrvaeWWVMR8CCTMXTGCz431pydZvlMn0WxOyw="
        ],
        colors: [
            { name: "Merah Hitam", hex: "#D63031" },
            { name: "Neon Biru", hex: "#0984E3" },
            { name: "Putih", hex: "#FFFFFF" }
        ]
    },
    9: {
        name: "HydroFlask Sport 1L",
        price: "Rp 150.000",
        rating: 4.7,
        reviews: 180,
        description: "Botol air minum bebas BPA dengan sedotan built-in. Desain ergonomis dengan grip karet agar mudah dipegang dengan tangan yang berkeringat saat berlatih di gym.",
        category: "Katalog > Aksesoris",
        images: [
            "https://th.bing.com/th/id/OIP.lDSmvct83h9gZPm94IEEyQHaFj?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
        ],
        colors: [
            { name: "Tosca", hex: "#159dd3ff" },
            { name: "Kuning", hex: "#FFEAA7" },
            { name: "Hitam", hex: "#2D3436" }
        ]
    }
};


// --- Mobile Navigation Menu ---
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
});

// --- Wishlist Global State ---
let wishlist = JSON.parse(localStorage.getItem('aerofit_wishlist')) || [];

function updateWishlistBadge() {
    const badges = document.querySelectorAll('.wishlist-count');
    badges.forEach(badge => {
        badge.textContent = wishlist.length;
        if(wishlist.length > 0) {
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    });
}

function toggleWishlist() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 1;
    
    const index = wishlist.indexOf(productId.toString());
    const btn = document.getElementById('wishlistBtn');
    const icon = btn.querySelector('i');
    
    if (index === -1) {
        // Add to wishlist
        wishlist.push(productId.toString());
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.color = 'var(--danger)';
        btn.style.borderColor = 'var(--danger)';
        showToast("Produk ditambahkan ke Favorit!", "success");
    } else {
        // Remove from wishlist
        wishlist.splice(index, 1);
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.color = '';
        btn.style.borderColor = '';
        showToast("Produk dihapus dari Favorit", "danger");
    }
    
    localStorage.setItem('aerofit_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
}

function checkWishlistStatus() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 1;
    const btn = document.getElementById('wishlistBtn');
    
    if(btn && wishlist.includes(productId.toString())) {
        const icon = btn.querySelector('i');
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.color = 'var(--danger)';
        btn.style.borderColor = 'var(--danger)';
    }
}

// --- Product Page Loader ---
function loadProductDetails() {
    // Only run on product page
    if (!document.querySelector('.product-detail-main')) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 1; // Default to ID 1 if not provided
    
    const product = productsData[productId];
    if (product) {
        // Update texts
        document.getElementById('productTitle').textContent = product.name;
        document.getElementById('productPrice').textContent = product.price;
        document.getElementById('productDesc').textContent = product.description;
        document.getElementById('productBreadcrumb').textContent = product.name;
        document.getElementById('productCategory').innerHTML = `<a href="catalog.html">Katalog</a> &gt; ${product.category}`;
        document.getElementById('reviewCount').textContent = `(${product.reviews} Ulasan)`;
        
        // Update images
        const mainImage = document.getElementById('mainImage');
        mainImage.src = product.images[0];
        mainImage.alt = product.name;
        
        // Create thumbnails if there are multiple images
        const thumbContainer = document.querySelector('.thumbnail-list');
        thumbContainer.innerHTML = ''; // clear existing
        
        product.images.forEach((imgSrc, index) => {
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = `${product.name} Thumbnail ${index + 1}`;
            if (index === 0) img.classList.add('active');
            img.onclick = function() { changeImage(this); };
            thumbContainer.appendChild(img);
        });
        
        // Update colors dynamically
        const colorContainer = document.querySelector('.color-options');
        if (colorContainer && product.colors) {
            colorContainer.innerHTML = '';
            product.colors.forEach((color, index) => {
                const colorDiv = document.createElement('div');
                colorDiv.className = 'color-circle' + (index === 0 ? ' active' : '');
                colorDiv.style.backgroundColor = color.hex;
                colorDiv.title = color.name;
                colorDiv.onclick = function() { selectColor(this); };
                colorContainer.appendChild(colorDiv);
            });
        }
        
        checkWishlistStatus();
    }
}

// --- Hero Carousel Logic ---
let currentSlideIndex = 0;
let carouselInterval;

function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-indicators .dot');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (slides.length === 0) return; // Exit if not on home page

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        currentSlideIndex = index;
        if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
        if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;

        slides[currentSlideIndex].classList.add('active');
        dots[currentSlideIndex].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlideIndex + 1);
    }

    function prevSlide() {
        showSlide(currentSlideIndex - 1);
    }

    function startAutoPlay() {
        carouselInterval = setInterval(nextSlide, 5000); // 5 seconds
    }

    function resetInterval() {
        clearInterval(carouselInterval);
        startAutoPlay();
    }

    // Event Listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetInterval();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetInterval();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
    });

    // Start auto-play
    startAutoPlay();
}

// Call the loaders when script runs
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    loadProductDetails();
    loadWishlistPage();
    updateWishlistBadge();
    updateFlashSaleTimer();
});

// --- Wishlist Page Loader ---
function loadWishlistPage() {
    const wishlistGrid = document.getElementById('wishlistGrid');
    const emptyState = document.getElementById('emptyWishlistState');
    
    // Only run if we're on the wishlist page
    if (!wishlistGrid || !emptyState) return;
    
    wishlistGrid.innerHTML = '';
    
    if (wishlist.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        
        wishlist.forEach((id, index) => {
            const product = productsData[id];
            if (product) {
                const card = document.createElement('div');
                card.className = 'product-card wishlist-item';
                card.id = `wishlist-card-${id}`;
                // Stagger delay based on index
                card.style.animationDelay = `${index * 0.1}s`;
                card.innerHTML = `
                    <button class="remove-btn" onclick="removeFromWishlistPage('${id}')" title="Hapus dari Favorit"><i class="fas fa-times"></i></button>
                    <img src="${product.images[0]}" alt="${product.name}">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="price">${product.price}</p>
                        <a href="product.html?id=${id}" class="buy-btn">Beli Sekarang</a>
                    </div>
                `;
                wishlistGrid.appendChild(card);
            }
        });
    }
}

function removeFromWishlistPage(id) {
    const index = wishlist.indexOf(id.toString());
    if (index > -1) {
        // Find the card element
        const cardMenu = document.getElementById(`wishlist-card-${id}`);
        if(cardMenu) {
            // Add removing animation class
            cardMenu.classList.add('removing');
            
            // Wait for animation to finish before removing from logical array & DOM
            setTimeout(() => {
                wishlist.splice(index, 1);
                localStorage.setItem('aerofit_wishlist', JSON.stringify(wishlist));
                updateWishlistBadge();
                loadWishlistPage(); // Refresh page list to handle empty state if needed
                showToast("Produk dihapus dari Favorit", "danger");
            }, 400); // 400ms matches CSS animation time
        } else {
            // Fallback if card isn't found
            wishlist.splice(index, 1);
            localStorage.setItem('aerofit_wishlist', JSON.stringify(wishlist));
            updateWishlistBadge();
            loadWishlistPage();
            showToast("Produk dihapus dari Favorit", "danger");
        }
    }
}

// --- Modal & Toast Logic ---
function openSizeGuideModal() {
    const modal = document.getElementById('sizeGuideModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // prevent bg scrolling
    }
}

function closeSizeGuideModal() {
    const modal = document.getElementById('sizeGuideModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('sizeGuideModal');
    if (e.target === modal) {
        closeSizeGuideModal();
    }
});

function showToast(message = "Item ditambahkan!", type = "success") {
    let toast = document.getElementById('toastNotification');
    
    // Create toast element on the fly if it doesn't exist
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toastNotification';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    
    // Reset classes
    toast.className = 'toast'; 
    if(type === 'danger') toast.classList.add('danger-toast');
    
    // Set icon and message
    const iconClass = type === 'danger' ? 'fa-trash-alt' : 'fa-check-circle';
    const iconColor = type === 'danger' ? '#EF4444' : '#10B981';
    
    toast.innerHTML = `
        <i class="fas ${iconClass}" style="color: ${iconColor};"></i> 
        <span>${message}</span>
        ${type === 'success' ? '<a href="wishlist.html" class="toast-link">Lihat</a>' : ''}
    `;
    
    // Trigger animation
    // Force reflow
    void toast.offsetWidth;
    toast.classList.add('show');
    
    // Handle multiple rapid clicks by replacing old timeout
    if (toast.hideTimeout) clearTimeout(toast.hideTimeout);
    
    toast.hideTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Handle search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            if(title.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Handle catalog filters
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length > 0) {
    const productCards = document.querySelectorAll('.product-card');
    
    // Check url params for category filter from homepage
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    
    if (categoryParam) {
        // Trigger filter
        filterBtns.forEach(b => b.classList.remove('active'));
        const btnToClick = document.querySelector(`.filter-btn[data-filter="${categoryParam}"]`);
        if (btnToClick) {
            btnToClick.classList.add('active');
            filterProducts(categoryParam, productCards);
        }
    }
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            filterProducts(filterValue, productCards);
        });
    });
}

function filterProducts(filterValue, productCards) {
    productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || filterValue === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

// Simulate Google Login
function simulateGoogleLogin() {
    const btn = document.querySelector('.google-btn');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menghubungkan ke Google...';
    
    setTimeout(() => {
        alert('Login dengan Google berhasil! Anda sekarang dapat melakukan pemesanan.');
        // Redirect to a dummy success page or back home
        window.location.href = 'index.html';
    }, 1500);
}

// Product Detail Interactivity
function changeImage(element) {
    const mainImage = document.getElementById('mainImage');
    mainImage.src = element.src;
    
    const thumbnails = document.querySelectorAll('.thumbnail-list img');
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    element.classList.add('active');
}

function selectColor(element) {
    const colors = document.querySelectorAll('.color-circle');
    colors.forEach(color => color.classList.remove('active'));
    element.classList.add('active');
}

function selectSize(element) {
    const sizes = document.querySelectorAll('.size-btn');
    sizes.forEach(size => size.classList.remove('active'));
    element.classList.add('active');
}

// Add simple CSS animation
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);

// Accordion Logic for Help Pages
const accordionItems = document.querySelectorAll('.accordion-item');
if (accordionItems.length > 0) {
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close other items
            const currentlyActive = document.querySelector('.accordion-item.active');
            if (currentlyActive && currentlyActive !== item) {
                currentlyActive.classList.remove('active');
            }
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Tracking Order Simulation
function simulateTracking(e) {
    e.preventDefault();
    const btn = document.querySelector('.tracking-btn');
    const input = document.querySelector('.tracking-input');
    const resultMockup = document.getElementById('trackingResult');
    
    if(!input || !btn) return;
    
    if(!input.value.trim()) {
        alert("Silakan masukkan nomor resi atau ID Pesanan.");
        return;
    }
    
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mencari...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Show result
        if(resultMockup) {
            document.getElementById('resiNumber').textContent = input.value.toUpperCase();
            resultMockup.classList.add('show');
            resultMockup.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 1200);
}

// Flash Sale Countdown Logic (Promo Page)
function updateFlashSaleTimer() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('minutes');
    const secsEl = document.getElementById('seconds');
    
    // Only run if elements exist (e.g., on promo page)
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    // Set a target date (e.g., 3 days from now)
    // In a real app, this would be fetched from a server
    let targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3);
    targetDate.setHours(23, 59, 59);

    const targetTime = targetDate.getTime();

    function update() {
        const now = new Date().getTime();
        const difference = targetTime - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            daysEl.textContent = days.toString().padStart(2, '0');
            hoursEl.textContent = hours.toString().padStart(2, '0');
            minsEl.textContent = minutes.toString().padStart(2, '0');
            secsEl.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Timer expired
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minsEl.textContent = "00";
            secsEl.textContent = "00";
            document.querySelector('.flash-sale-header h2').textContent = "⚡ Flash Sale Telah Berakhir";
        }
    }

    update(); // Initial call
    setInterval(update, 1000); // Update every second
}

document.addEventListener('DOMContentLoaded', () => {
    updateFlashSaleTimer();
});

// --- Intersection Observer for Scroll Animations ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Stop observing once animated
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    reveals.forEach(element => {
        observer.observe(element);
    });
});
