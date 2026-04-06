// FABNEST 3D - Main JavaScript File

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeParticles();
    initializeTypedText();
    loadLatestGalleryItems(); // Load latest gallery items for homepage
    loadLatestReviews(); // Load latest reviews for homepage
    initializeCarousel();
    initializeScrollEffects();
    initializeFormHandling();
});

// Animation Initialization
function initializeAnimations() {
    // Split text for character animations
    Splitting();
    
    // Make sure characters are visible first
    document.querySelectorAll('[data-splitting] .char').forEach(char => {
        char.style.opacity = '1';
    });
    
    // Animate hero text on load - subtle animation that keeps text visible
    anime.timeline({
        easing: 'easeOutExpo',
        duration: 800
    })
    .add({
        targets: '[data-splitting] .char',
        opacity: [1, 1], // Keep visible throughout
        translateY: [30, 0], // Subtle slide up effect
        delay: anime.stagger(30),
        complete: function() {
            // Ensure text stays visible after animation
            document.querySelectorAll('[data-splitting] .char').forEach(char => {
                char.style.opacity = '1';
                char.style.transform = 'translateY(0)';
            });
        }
    });
    
    // Animate service cards on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 800,
                    easing: 'easeOutQuad',
                    delay: Array.from(serviceCards).indexOf(entry.target) * 200
                });
            }
        });
    }, { threshold: 0.1 });
    
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
}

// Navigation functionality
function initializeNavigation() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            // Close mobile menu if open
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('nav');
        if (window.scrollY > 50) {
            navbar.classList.add('bg-opacity-95');
        } else {
            navbar.classList.remove('bg-opacity-95');
        }
    });
}

// Particle system
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Typed text animation
function initializeTypedText() {
    const typedElement = document.getElementById('typed-text');
    if (!typedElement) return;
    
    new Typed('#typed-text', {
        strings: [
            'Professional 3D Printing Services in Sri Lanka',
            'High-Quality FDM & Resin Printing',
            'Custom Designs & Rapid Prototyping',
            'Islandwide Delivery Available'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Load latest 3 gallery items for homepage
async function loadLatestGalleryItems() {
    const container = document.getElementById('latest-gallery-items');
    if (!container) return;
    
    try {
        // Fetch gallery data from server
        const response = await fetch('http://localhost:3000/api/gallery');
        const galleryItems = await response.json();
        
        // Get latest 3 items (sorted by date, most recent first)
        const latestItems = galleryItems
            .sort((a, b) => new Date(b.date || b.created_at || 0) - new Date(a.date || a.created_at || 0))
            .slice(0, 3);
        
        // Clear loading placeholders
        container.innerHTML = '';
        
        // If no items, show default message
        if (latestItems.length === 0) {
            container.innerHTML = `
                <li class="splide__slide">
                    <div class="bg-gray-800 bg-opacity-50 rounded-lg p-8 text-center">
                        <p class="text-gray-400">No gallery items yet. Check back soon!</p>
                    </div>
                </li>
            `;
            return;
        }
        
        // Color gradient classes for variety
        const colorClasses = [
            'text-cyan-400',
            'text-purple-400',
            'text-pink-400'
        ];
        
        // Render latest items
        latestItems.forEach((item, index) => {
            // Handle image_url field from database
            const imageData = item.image_url || item.image || 'https://via.placeholder.com/400x300?text=No+Image';
            const images = [imageData];
            const mediaTypes = ['image'];
            const mainMedia = imageData;
            const isMainVideo = false;
            const colorClass = colorClasses[index % colorClasses.length];
            
            const slide = document.createElement('li');
            slide.className = 'splide__slide';
            slide.innerHTML = `
                <div class="cursor-pointer group" onclick="window.location.href='gallery.html'">
                    <div class="relative overflow-hidden rounded-lg">
                        ${isMainVideo ? `
                            <video src="${mainMedia}" class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110" muted loop autoplay></video>
                        ` : `
                            <img src="${mainMedia}" alt="${item.title}" class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110">
                        `}
                        ${images.length > 1 ? `
                            <div class="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                                ${images.length} ${images.length === 1 ? 'image' : 'images'}
                            </div>
                        ` : ''}
                    </div>
                    <h3 class="text-lg font-bold mt-4 ${colorClass}">${item.title}</h3>
                    <p class="text-gray-400">${item.description || item.category || 'Custom 3D Project'}</p>
                </div>
            `;
            container.appendChild(slide);
        });
        
    } catch (error) {
        console.error('Error loading gallery items:', error);
        // Show fallback content
        container.innerHTML = `
            <li class="splide__slide">
                <img src="resources/printed-collection.png" alt="3D Printed Collection" class="w-full h-64 object-cover rounded-lg">
                <h3 class="text-lg font-bold mt-4 text-cyan-400">Mechanical Parts</h3>
                <p class="text-gray-400">Precision engineering components</p>
            </li>
            <li class="splide__slide">
                <img src="resources/printing-process.png" alt="Printing Process" class="w-full h-64 object-cover rounded-lg">
                <h3 class="text-lg font-bold mt-4 text-purple-400">Art Sculptures</h3>
                <p class="text-gray-400">Creative artistic expressions</p>
            </li>
            <li class="splide__slide">
                <img src="resources/hero-workshop.png" alt="Workshop" class="w-full h-64 object-cover rounded-lg">
                <h3 class="text-lg font-bold mt-4 text-pink-400">Custom Figurines</h3>
                <p class="text-gray-400">Personalized character models</p>
            </li>
        `;
    }
}

// Load latest reviews for homepage
async function loadLatestReviews() {
    const container = document.getElementById('testimonials-grid');
    if (!container) return;
    
    try {
        // Fetch all reviews to calculate statistics
        const allReviewsResponse = await fetch('http://localhost:3000/api/reviews');
        const allReviews = await allReviewsResponse.json();
        const approvedReviews = allReviews.filter(r => r.status === 'approved');
        
        // Calculate rating statistics
        if (approvedReviews.length > 0) {
            const totalReviews = approvedReviews.length;
            const avgRating = (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1);
            
            // Count ratings by star level
            const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
            approvedReviews.forEach(r => ratingCounts[r.rating]++);
            
            // Update average rating display
            document.getElementById('average-rating').textContent = avgRating;
            document.getElementById('total-reviews').textContent = `Based on ${totalReviews} review${totalReviews !== 1 ? 's' : ''}`;
            
            // Update star display
            const fullStars = Math.floor(avgRating);
            const hasHalfStar = avgRating % 1 >= 0.5;
            let starsHTML = '★'.repeat(fullStars);
            if (hasHalfStar) starsHTML += '⯨';
            starsHTML += '☆'.repeat(5 - fullStars - (hasHalfStar ? 1 : 0));
            document.getElementById('average-stars').textContent = starsHTML;
            
            // Update rating breakdown
            const breakdownHTML = [5, 4, 3, 2, 1].map(star => {
                const count = ratingCounts[star];
                const percentage = Math.round((count / totalReviews) * 100);
                return `
                    <div class="flex items-center gap-2">
                        <span class="text-sm text-gray-400 w-12">${star} ★</span>
                        <div class="flex-1 bg-gray-700 rounded-full h-2 overflow-hidden">
                            <div class="bg-yellow-400 h-full transition-all duration-500" style="width: ${percentage}%"></div>
                        </div>
                        <span class="text-sm text-gray-400 w-12 text-right">${percentage}%</span>
                    </div>
                `;
            }).join('');
            document.getElementById('rating-breakdown').innerHTML = breakdownHTML;
        }
        
        // Fetch latest 2 reviews for display
        const response = await fetch('http://localhost:3000/api/reviews/latest');
        if (!response.ok) throw new Error('Failed to fetch reviews');
        
        const reviews = await response.json();
        
        if (reviews.length === 0) {
            container.innerHTML = `
                <div class="col-span-2 text-center text-gray-500 py-10">
                    <p class="text-xl">No reviews yet. Be the first to share your experience!</p>
                    <a href="reviews.html" class="inline-block mt-4 text-cyan-400 hover:underline">Write a Review</a>
                </div>
            `;
            return;
        }
        
        // Ensure we only show maximum 2 reviews
        const latestTwoReviews = reviews.slice(0, 2);
        
        const colorClasses = [
            { bg: 'from-cyan-400 to-blue-500', text: 'text-cyan-400' },
            { bg: 'from-purple-400 to-pink-500', text: 'text-purple-400' }
        ];
        
        container.innerHTML = latestTwoReviews.map((review, index) => {
            const colors = colorClasses[index % colorClasses.length];
            const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
            
            return `
                <div class="testimonial-card">
                    <div class="flex items-center mb-4">
                        <div class="w-12 h-12 bg-gradient-to-r ${colors.bg} rounded-full flex items-center justify-center text-white font-bold">
                            ${review.name.charAt(0).toUpperCase()}
                        </div>
                        <div class="ml-4">
                            <h4 class="font-bold ${colors.text}">${review.name}</h4>
                        </div>
                    </div>
                    <div class="text-yellow-400 mb-2 text-lg">
                        ${stars}
                    </div>
                    ${review.review ? `<p class="text-gray-400">"${review.review}"</p>` : '<p class="text-gray-500 italic text-sm">Rated with stars only</p>'}
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Error loading reviews:', error);
        // Keep the loading placeholders or show a fallback
        container.innerHTML = `
            <div class="testimonial-card">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">A</div>
                    <div class="ml-4">
                        <h4 class="font-bold text-cyan-400">Amal Perera</h4>
                    </div>
                </div>
                <div class="text-yellow-400 mb-2 text-lg">★★★★★</div>
                <p class="text-gray-400">"FABNEST 3D delivered exceptional quality for my final year project. The precision and attention to detail was outstanding!"</p>
            </div>
            <div class="testimonial-card">
                <div class="flex items-center mb-4">
                    <div class="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">S</div>
                    <div class="ml-4">
                        <h4 class="font-bold text-purple-400">Sarah Fernando</h4>
                    </div>
                </div>
                <div class="text-yellow-400 mb-2 text-lg">★★★★★</div>
                <p class="text-gray-400">"Fast turnaround and professional service. They helped bring my product prototype to life with amazing accuracy."</p>
            </div>
        `;
    }
}

// Carousel initialization
function initializeCarousel() {
    const carousel = document.getElementById('gallery-carousel');
    if (!carousel) return;
    
    // Wait a bit for gallery items to load
    setTimeout(() => {
        new Splide('#gallery-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                768: {
                    perPage: 1,
                },
                1024: {
                    perPage: 2,
                }
            }
        }).mount();
    }, 500);
}

// Scroll effects
function initializeScrollEffects() {
    // Parallax effect for hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-bg');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Animate elements on scroll
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('section').forEach(section => {
        animateOnScroll.observe(section);
    });
}

// Form handling
function initializeFormHandling() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Show loading state
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                form.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300 ${
        type === 'success' ? 'bg-green-600' : 
        type === 'error' ? 'bg-red-600' : 
        'bg-blue-600'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center">
            <div class="flex-shrink-0">
                ${type === 'success' ? '✅' : 
                  type === 'error' ? '❌' : 'ℹ️'}
            </div>
            <div class="ml-3">
                <p class="text-sm font-medium text-white">${message}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Quote calculator functionality (for services page)
class QuoteCalculator {
    constructor() {
        this.materials = {
            'pla': { name: 'PLA', cost: 0.05, strength: 3, detail: 4 },
            'petg': { name: 'PETG', cost: 0.07, strength: 4, detail: 4 },
            'abs': { name: 'ABS', cost: 0.06, strength: 5, detail: 3 },
            'resin': { name: 'Resin', cost: 0.15, strength: 3, detail: 5 },
            'tpu': { name: 'TPU', cost: 0.12, strength: 4, detail: 3 }
        };
        
        this.finishes = {
            'standard': { name: 'Standard', multiplier: 1.0 },
            'glossy': { name: 'Glossy', multiplier: 1.2 },
            'matte': { name: 'Matte', multiplier: 1.1 },
            'painted': { name: 'Painted', multiplier: 1.5 },
            'transparent': { name: 'Transparent', multiplier: 1.3 }
        };
        
        this.machines = {
            'fdm': { name: 'FDM Printer', hourlyRate: 5, setupTime: 30 },
            'resin': { name: 'Resin Printer', hourlyRate: 8, setupTime: 45 },
            'large': { name: 'Large Format', hourlyRate: 12, setupTime: 60 }
        };
    }
    
    calculateQuote(material, finish, machine, volume, hours, minutes) {
        const materialCost = volume * this.materials[material].cost;
        const finishMultiplier = this.finishes[finish].multiplier;
        const machineRate = this.machines[machine].hourlyRate;
        const totalHours = hours + (minutes / 60);
        const machineCost = totalHours * machineRate;
        
        const baseCost = (materialCost + machineCost) * finishMultiplier;
        const serviceCharge = baseCost * 0.3; // 30% service charge
        const deliveryCost = 500; // LKR delivery charge
        
        return {
            subtotal: baseCost,
            serviceCharge: serviceCharge,
            delivery: deliveryCost,
            total: baseCost + serviceCharge + deliveryCost
        };
    }
}

// File upload handler
class FileUploadHandler {
    constructor() {
        this.allowedTypes = ['.stl', '.obj', '.3mf', '.ply'];
        this.maxSize = 50 * 1024 * 1024; // 50MB
    }
    
    validateFile(file) {
        const extension = '.' + file.name.split('.').pop().toLowerCase();
        
        if (!this.allowedTypes.includes(extension)) {
            return {
                valid: false,
                error: 'Invalid file type. Please upload STL, OBJ, 3MF, or PLY files.'
            };
        }
        
        if (file.size > this.maxSize) {
            return {
                valid: false,
                error: 'File size too large. Maximum size is 50MB.'
            };
        }
        
        return { valid: true };
    }
    
    handleFileUpload(fileInput, callback) {
        const file = fileInput.files[0];
        if (!file) return;
        
        const validation = this.validateFile(file);
        if (!validation.valid) {
            showNotification(validation.error, 'error');
            return;
        }
        
        // Simulate file upload
        const progressBar = document.createElement('div');
        progressBar.className = 'w-full bg-gray-700 rounded-full h-2 mb-4';
        progressBar.innerHTML = '<div class="bg-cyan-400 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>';
        
        fileInput.parentNode.appendChild(progressBar);
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    progressBar.remove();
                    showNotification('File uploaded successfully!', 'success');
                    if (callback) callback(file);
                }, 500);
            }
            progressBar.querySelector('div').style.width = progress + '%';
        }, 200);
    }
}

// Gallery filter functionality
class GalleryFilter {
    constructor() {
        this.currentFilter = 'all';
        this.projects = [];
    }
    
    setProjects(projects) {
        this.projects = projects;
    }
    
    filter(category) {
        this.currentFilter = category;
        const filteredProjects = category === 'all' ? 
            this.projects : 
            this.projects.filter(project => project.category === category);
        
        this.render(filteredProjects);
    }
    
    render(projects) {
        const container = document.getElementById('gallery-grid');
        if (!container) return;
        
        container.innerHTML = '';
        
        projects.forEach((project, index) => {
            const projectElement = this.createProjectElement(project);
            container.appendChild(projectElement);
            
            // Animate in
            anime({
                targets: projectElement,
                opacity: [0, 1],
                scale: [0.8, 1],
                duration: 600,
                delay: index * 100,
                easing: 'easeOutQuad'
            });
        });
    }
    
    createProjectElement(project) {
        const element = document.createElement('div');
        element.className = 'gallery-item bg-gray-900 bg-opacity-50 rounded-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105';
        
        // Support both single image and multiple images/videos
        const images = project.images || [project.image];
        const mediaTypes = project.media_types || images.map(() => 'image');
        const imageCount = images.length;
        const mainMedia = images[0];
        const isMainVideo = mediaTypes[0] === 'video';
        const hasVideo = project.has_video || mediaTypes.includes('video');
        
        element.innerHTML = `
            <div class="relative">
                ${isMainVideo ? `
                    <video src="${mainMedia}" class="w-full h-48 object-cover" muted loop></video>
                ` : `
                    <img src="${mainMedia}" alt="${project.title}" class="w-full h-48 object-cover">
                `}
                ${imageCount > 1 ? `
                    <div class="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        ${hasVideo ? `
                            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                            </svg>
                        ` : `
                            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"/>
                            </svg>
                        `}
                        ${imageCount}
                    </div>
                ` : ''}
            </div>
            <div class="p-4">
                <h3 class="text-lg font-bold text-cyan-400 mb-2">${project.title}</h3>
                <p class="text-gray-400 text-sm mb-2">${project.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-xs bg-cyan-400 text-black px-2 py-1 rounded">${project.material}</span>
                    <span class="text-xs text-gray-500">${project.time}</span>
                </div>
            </div>
        `;
        
        element.addEventListener('click', () => this.openProjectModal(project));
        
        return element;
    }
    
    openProjectModal(project) {
        // Support both single image and multiple images/videos
        const images = project.images || [project.image];
        const mediaTypes = project.media_types || images.map(() => 'image');
        const imageCount = images.length;
        
        // Create MakerWorld-style modal
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4 overflow-y-auto';
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        modal.innerHTML = `
            <div class="bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden" onclick="event.stopPropagation()">
                <!-- Header -->
                <div class="sticky top-0 z-10 bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold">
                            ${(project.submitted_by || project.title).charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2 class="text-xl font-bold text-white">${project.title}</h2>
                            <p class="text-sm text-gray-400">by ${project.submitted_by || 'FABNEST 3D'}</p>
                        </div>
                    </div>
                    <button class="text-gray-400 hover:text-white transition" onclick="this.closest('.fixed').remove()">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>

                <!-- Content -->
                <div class="overflow-y-auto max-h-[calc(95vh-80px)]">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        <!-- Left: Image Gallery -->
                        <div class="bg-gray-950 p-6">
                            <div class="relative rounded-xl overflow-hidden bg-gray-900 mb-4">
                                ${imageCount > 1 ? `
                                    <div class="carousel-container">
                                        ${images.map((media, idx) => {
                                            const isVideo = mediaTypes[idx] === 'video';
                                            if (isVideo) {
                                                return `
                                                    <video src="${media}" 
                                                           class="w-full h-96 object-contain ${idx === 0 ? '' : 'hidden'}" 
                                                           data-modal-img="${project.id || project.title}"
                                                           controls>
                                                    </video>
                                                `;
                                            } else {
                                                return `
                                                    <img src="${media}" alt="${project.title} - Image ${idx + 1}" 
                                                         class="w-full h-96 object-contain ${idx === 0 ? '' : 'hidden'}" 
                                                         data-modal-img="${project.id || project.title}">
                                                `;
                                            }
                                        }).join('')}
                                    </div>
                                    <button class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full w-12 h-12 flex items-center justify-center transition shadow-lg" 
                                            onclick="window.galleryFilter.prevModalImage('${project.id || project.title}', ${imageCount})">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                                        </svg>
                                    </button>
                                    <button class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full w-12 h-12 flex items-center justify-center transition shadow-lg" 
                                            onclick="window.galleryFilter.nextModalImage('${project.id || project.title}', ${imageCount})">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                        </svg>
                                    </button>
                                    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                        ${images.map((_, idx) => `
                                            <button onclick="window.galleryFilter.modalImageIndex['${project.id || project.title}'] = ${idx}; window.galleryFilter.updateModalCarousel('${project.id || project.title}', ${imageCount});" class="w-2 h-2 rounded-full transition ${idx === 0 ? 'bg-cyan-400' : 'bg-white/40'}" 
                                                 data-modal-dot="${project.id || project.title}-${idx}"></button>
                                        `).join('')}
                                    </div>
                                ` : mediaTypes[0] === 'video' ? `
                                    <video src="${images[0]}" class="w-full h-96 object-contain" controls></video>
                                ` : `
                                    <img src="${images[0]}" alt="${project.title}" class="w-full h-96 object-contain">
                                `}
                            </div>
                            
                            <!-- Thumbnail Gallery -->
                            ${imageCount > 1 ? `
                                <div class="grid grid-cols-6 gap-2">
                                    ${images.map((media, idx) => {
                                        const isVideo = mediaTypes[idx] === 'video';
                                        return `
                                            <button onclick="window.galleryFilter.modalImageIndex['${project.id || project.title}'] = ${idx}; window.galleryFilter.updateModalCarousel('${project.id || project.title}', ${imageCount});" 
                                                    class="relative aspect-square rounded-lg overflow-hidden border-2 ${idx === 0 ? 'border-cyan-400' : 'border-gray-700'} hover:border-cyan-400 transition">
                                                <img src="${media}" alt="Thumb ${idx + 1}" class="w-full h-full object-cover">
                                                ${isVideo ? '<div class="absolute inset-0 bg-black/30 flex items-center justify-center"><svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/></svg></div>' : ''}
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            ` : ''}
                        </div>
                        
                        <!-- Right: Details -->
                        <div class="p-6 space-y-6">
                            <!-- Stats Bar -->
                            <div class="flex items-center gap-6 text-sm text-gray-400">
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                    </svg>
                                    <span>${Math.floor(Math.random() * 1000) + 500} views</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                                    </svg>
                                    <span>${project.downloadCount || 0} downloads</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                    </svg>
                                    <span>4.8/5</span>
                                </div>
                            </div>

                            <!-- Description -->
                            <div>
                                <h3 class="text-lg font-bold text-white mb-3">Description</h3>
                                <p class="text-gray-400 leading-relaxed">${project.fullDescription || project.description || 'A high-quality 3D printed model perfect for collectors and makers.'}</p>
                            </div>

                            <!-- Tags -->
                            ${project.tags && project.tags.length > 0 ? `
                                <div>
                                    <h3 class="text-lg font-bold text-white mb-3">Tags</h3>
                                    <div class="flex flex-wrap gap-2">
                                        ${project.tags.map(tag => `
                                            <span class="px-3 py-1 bg-cyan-600/20 border border-cyan-600/50 text-cyan-400 rounded-full text-sm">
                                                ${tag}
                                            </span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Model Info -->
                            <div>
                                <h3 class="text-lg font-bold text-white mb-3">Model Information</h3>
                                <div class="grid grid-cols-2 gap-4 text-sm">
                                    <div class="bg-gray-800 rounded-lg p-3">
                                        <p class="text-xs text-gray-500 mb-1">Origin</p>
                                        <p class="text-white font-semibold capitalize">${project.modelOrigin || 'Original'}</p>
                                    </div>
                                    ${project.license ? `
                                        <div class="bg-gray-800 rounded-lg p-3">
                                            <p class="text-xs text-gray-500 mb-1">License</p>
                                            <p class="text-white font-semibold text-xs">${project.license.type || 'Standard'}</p>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>

                            <!-- Print Settings -->
                            <div>
                                <h3 class="text-lg font-bold text-white mb-3">Print Settings</h3>
                                <div class="grid grid-cols-2 gap-4">
                                    <div class="bg-gray-800 rounded-lg p-3">
                                        <p class="text-xs text-gray-500 mb-1">Material</p>
                                        <p class="text-white font-semibold">${project.material || 'PLA'}</p>
                                    </div>
                                    <div class="bg-gray-800 rounded-lg p-3">
                                        <p class="text-xs text-gray-500 mb-1">Print Time</p>
                                        <p class="text-white font-semibold">${project.time || project.print_time || 'N/A'}</p>
                                    </div>
                                    <div class="bg-gray-800 rounded-lg p-3">
                                        <p class="text-xs text-gray-500 mb-1">Infill</p>
                                        <p class="text-white font-semibold">${project.infill || '20%'}</p>
                                    </div>
                                    <div class="bg-gray-800 rounded-lg p-3">
                                        <p class="text-xs text-gray-500 mb-1">Layer Height</p>
                                        <p class="text-white font-semibold">${project.layerHeight || '0.2mm'}</p>
                                    </div>
                                    <div class="bg-gray-800 rounded-lg p-3">
                                        <p class="text-xs text-gray-500 mb-1">Supports</p>
                                        <p class="text-white font-semibold">${project.supports || 'Yes'}</p>
                                    </div>
                                    <div class="bg-gray-800 rounded-lg p-3">
                                        <p class="text-xs text-gray-500 mb-1">Category</p>
                                        <p class="text-white font-semibold">${project.category || 'General'}</p>
                                    </div>
                                </div>
                            </div>
                            <!-- Download Section -->
                            ${project.downloadable && project.modelFiles && project.modelFiles.length > 0 ? `
                                <div>
                                    <h3 class="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                        <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/>
                                        </svg>
                                        3D Model Files (${project.modelFiles.length})
                                    </h3>
                                    <div class="space-y-2">
                                        ${project.modelFiles.map((file, idx) => `
                                            <button onclick="window.downloadModelFile(${project.id}, '${file.name}', ${idx})" 
                                                    class="w-full flex items-center justify-between p-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl transition shadow-lg group">
                                                <div class="flex items-center gap-3 text-left">
                                                    <div class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                                                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <div class="font-semibold text-white">${file.name}</div>
                                                        <div class="text-sm text-cyan-100">${(file.size / 1024 / 1024).toFixed(2)} MB</div>
                                                    </div>
                                                </div>
                                                <div class="flex items-center gap-2">
                                                    <span class="text-sm text-white font-medium">Download</span>
                                                    <svg class="w-5 h-5 text-white group-hover:translate-y-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                                                    </svg>
                                                </div>
                                            </button>
                                        `).join('')}
                                    </div>
                                    <div class="mt-3 p-3 bg-green-900/20 border border-green-600/30 rounded-lg">
                                        <p class="text-sm text-green-400 flex items-center gap-2">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                            </svg>
                                            Free to download and use
                                        </p>
                                    </div>
                                </div>
                            ` : ''}
                            
                            <!-- Documentation Files -->
                            ${project.documentation && project.documentation.length > 0 ? `
                                <div class="mt-6">
                                    <h3 class="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                        <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                        </svg>
                                        Documentation (${project.documentation.length})
                                    </h3>
                                    <div class="space-y-2">
                                        ${project.documentation.map((file, idx) => `
                                            <button onclick="window.downloadDocFile(${project.id}, '${file.name}', ${idx})" 
                                                    class="w-full flex items-center justify-between p-3 bg-gradient-to-r from-blue-600/50 to-purple-600/50 hover:from-blue-500/60 hover:to-purple-500/60 rounded-lg transition group">
                                                <div class="flex items-center gap-3 text-left">
                                                    <div class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                                                        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <div class="font-medium text-white text-sm">${file.name}</div>
                                                        <div class="text-xs text-blue-200">${(file.size / 1024).toFixed(2)} KB</div>
                                                    </div>
                                                </div>
                                                <svg class="w-4 h-4 text-white group-hover:translate-y-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                                                </svg>
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Action Buttons -->
                            <div class="space-y-3 pt-4 border-t border-gray-800">
                                ${!project.downloadable ? `
                                    <button class="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white py-3 px-6 rounded-xl font-semibold transition shadow-lg" onclick="window.location.href='services.html'">
                                        Get Custom Quote
                                    </button>
                                ` : ''}
                                <div class="flex gap-3">
                                    <button class="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-xl font-semibold transition flex items-center justify-center gap-2">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                                        </svg>
                                        Like
                                    </button>
                                    <button class="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-xl font-semibold transition flex items-center justify-center gap-2">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                                        </svg>
                                        Share
                                    </button>
                                </div>
                            </div>

                            <!-- Creator Info -->
                            <div class="p-4 bg-gray-800 rounded-xl">
                                <p class="text-xs text-gray-500 mb-2">Created by</p>
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                                        ${(project.submitted_by || 'F').charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p class="font-semibold text-white">${project.submitted_by || 'FABNEST 3D'}</p>
                                        <p class="text-sm text-gray-400">${project.category || 'Professional Designer'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Initialize modal image index
        if (!this.modalImageIndex) this.modalImageIndex = {};
        this.modalImageIndex[project.id || project.title] = 0;
        
        // Animate modal in
        anime({
            targets: modal,
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
    
    nextModalImage(projectId, totalImages) {
        if (!this.modalImageIndex) this.modalImageIndex = {};
        if (!this.modalImageIndex[projectId]) this.modalImageIndex[projectId] = 0;
        this.modalImageIndex[projectId] = (this.modalImageIndex[projectId] + 1) % totalImages;
        this.updateModalCarousel(projectId, totalImages);
    }
    
    prevModalImage(projectId, totalImages) {
        if (!this.modalImageIndex) this.modalImageIndex = {};
        if (!this.modalImageIndex[projectId]) this.modalImageIndex[projectId] = 0;
        this.modalImageIndex[projectId] = (this.modalImageIndex[projectId] - 1 + totalImages) % totalImages;
        this.updateModalCarousel(projectId, totalImages);
    }
    
    updateModalCarousel(projectId, totalImages) {
        const images = document.querySelectorAll(`[data-modal-img="${projectId}"]`);
        images.forEach((img, idx) => {
            img.classList.toggle('hidden', idx !== this.modalImageIndex[projectId]);
        });
        
        // Update dots
        for (let i = 0; i < totalImages; i++) {
            const dot = document.querySelector(`[data-modal-dot="${projectId}-${i}"]`);
            if (dot) {
                dot.className = `w-2 h-2 rounded-full ${i === this.modalImageIndex[projectId] ? 'bg-cyan-400' : 'bg-gray-400'}`;
            }
        }
    }
}

// Download model files function
window.downloadModelFile = async function(itemId, fileName, fileIndex) {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
        if (window.showNotification) {
            showNotification('Please sign in to download models', 'error');
        } else {
            alert('Please sign in to download models');
        }
        setTimeout(() => {
            window.location.href = 'login.html?redirect=models.html';
        }, 1500);
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:3000/api/gallery/${itemId}/download`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Download failed');
        }
        
        const data = await response.json();
        const modelFile = data.modelFiles[fileIndex];
        
        if (!modelFile) {
            throw new Error('File not found');
        }
        
        // Create a download link
        const link = document.createElement('a');
        link.href = modelFile.data;
        link.download = modelFile.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show notification (if notification system is available)
        if (window.showNotification) {
            showNotification(`Downloading ${modelFile.name}...`, 'success');
        }
    } catch (error) {
        console.error('Download error:', error);
        if (window.showNotification) {
            showNotification('Download failed. Please try again.', 'error');
        } else {
            alert('Download failed. Please try again.');
        }
    }
};

// Download documentation files function
window.downloadDocFile = async function(itemId, fileName, fileIndex) {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
        if (window.showNotification) {
            showNotification('Please sign in to download files', 'error');
        } else {
            alert('Please sign in to download files');
        }
        setTimeout(() => {
            window.location.href = 'login.html?redirect=models.html';
        }, 1500);
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:3000/api/gallery/${itemId}/download`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            throw new Error('Download failed');
        }
        
        const data = await response.json();
        const docFile = data.documentation ? data.documentation[fileIndex] : null;
        
        if (!docFile) {
            throw new Error('File not found');
        }
        
        // Create a download link
        const link = document.createElement('a');
        link.href = docFile.data;
        link.download = docFile.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show notification (if notification system is available)
        if (window.showNotification) {
            showNotification(`Downloading ${docFile.name}...`, 'success');
        }
    } catch (error) {
        console.error('Download error:', error);
        if (window.showNotification) {
            showNotification('Download failed. Please try again.', 'error');
        } else {
            alert('Download failed. Please try again.');
        }
    }
};

// Initialize global instances
window.quoteCalculator = new QuoteCalculator();
window.fileUploadHandler = new FileUploadHandler();
window.galleryFilter = new GalleryFilter();

// Load saved material costs and machine rates
function loadBusinessSettings() {
    const savedMaterialCosts = JSON.parse(localStorage.getItem('materialCosts'));
    const savedMachineRates = JSON.parse(localStorage.getItem('machineRates'));
    
    if (window.slicerIntegration) {
        if (savedMaterialCosts) {
            window.slicerIntegration.updateMaterialCosts(savedMaterialCosts);
        }
        if (savedMachineRates) {
            window.slicerIntegration.updateMachineRates(savedMachineRates);
        }
    }
}

// Initialize enhanced components if available
document.addEventListener('DOMContentLoaded', function() {
    loadBusinessSettings();
});

// Export for use in other pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        QuoteCalculator,
        FileUploadHandler,
        GalleryFilter,
        SlicerIntegration,
        EnhancedQuoteCalculator,
        EnhancedFileUploadHandler,
        showNotification
    };
}