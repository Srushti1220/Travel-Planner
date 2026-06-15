// Main JavaScript Controller

// Global Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        document.getElementById("themeIcon")?.classList.replace("fa-moon", "fa-sun");
    } else {
        document.body.classList.remove("dark-theme");
        document.getElementById("themeIcon")?.classList.replace("fa-sun", "fa-moon");
    }
}

function toggleTheme() {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    const icon = document.getElementById("themeIcon");
    if (isDark) {
        icon?.classList.replace("fa-moon", "fa-sun");
    } else {
        icon?.classList.replace("fa-sun", "fa-moon");
    }
    // Update map style if on map page
    if (typeof updateMapStyle === "function") {
        updateMapStyle();
    }
}



// Authentication Listeners
let currentUser = null;
function initAuth() {
    AuthManager.onAuthChange((user) => {
        currentUser = user;
        const loginBtn = document.getElementById("loginBtn");
        const welcomeUser = document.getElementById("welcomeUser");
        const logoutBtn = document.getElementById("logoutBtn");
        const wishlistLink = document.getElementById("wishlistLink");

        if (user) {
            if (loginBtn) loginBtn.style.display = "none";
            if (welcomeUser) {
                welcomeUser.style.display = "inline-block";
                welcomeUser.innerHTML = `<i class="fa-solid fa-user" style="margin-right: 6px;"></i> ${user.displayName}`;
            }
            if (logoutBtn) logoutBtn.style.display = "inline-block";
            if (wishlistLink) wishlistLink.style.display = "block";
        } else {
            if (loginBtn) loginBtn.style.display = "inline-block";
            if (welcomeUser) welcomeUser.style.display = "none";
            if (logoutBtn) logoutBtn.style.display = "none";
            
            // Redirect to login if accessing wishlist page and logged out
            if (window.location.pathname.includes("wishlist.html")) {
                window.location.href = "login.html";
            }
        }
    });
}

function handleLogout() {
    AuthManager.logout().then(() => {
        alert("Logged out successfully.");
        window.location.href = "index.html";
    });
}

// Carousel Functionality
const activeCarousels = {};

function initCarousel(carouselId) {
    activeCarousels[carouselId] = 0;
    showSlide(carouselId, 0);
}

function showSlide(carouselId, index) {
    const slides = document.querySelectorAll(`#${carouselId} .carousel-slide`);
    if (slides.length === 0) return;
    
    if (index >= slides.length) activeCarousels[carouselId] = 0;
    else if (index < 0) activeCarousels[carouselId] = slides.length - 1;
    else activeCarousels[carouselId] = index;

    slides.forEach((slide, idx) => {
        if (idx === activeCarousels[carouselId]) {
            slide.classList.add("active");
        } else {
            slide.classList.remove("active");
        }
    });
}

function nextSlide(carouselId) {
    showSlide(carouselId, activeCarousels[carouselId] + 1);
}

function prevSlide(carouselId) {
    showSlide(carouselId, activeCarousels[carouselId] - 1);
}

// Weather API Request
async function fetchWeather(lat, lon, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = `<p style="font-size: 13px; color: var(--text-secondary);"><i class="fa-solid fa-spinner fa-spin"></i> Fetching weather...</p>`;
    
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        if (!response.ok) throw new Error("Weather service offline");
        const data = await response.json();
        const weather = data.current_weather;
        
        const details = getWeatherDetails(weather.weathercode);
        container.innerHTML = `
            <div class="weather-info">
                <i class="fa-solid ${details.icon}" style="font-size: 32px; color: var(--accent);"></i>
                <div>
                    <div class="weather-cond">${details.desc}</div>
                    <div style="font-size: 12px; color: var(--text-secondary);">Wind: ${weather.windspeed} km/h</div>
                </div>
            </div>
            <div class="weather-temp">${Math.round(weather.temperature)}°C</div>
        `;
    } catch (err) {
        container.innerHTML = `<p style="font-size: 13px; color: var(--danger);"><i class="fa-solid fa-cloud-sun"></i> Weather unavailable</p>`;
    }
}

function getWeatherDetails(code) {
    if (code === 0) return { desc: "Clear Sky", icon: "fa-sun" };
    if ([1, 2, 3].includes(code)) return { desc: "Partly Cloudy", icon: "fa-cloud-sun" };
    if ([45, 48].includes(code)) return { desc: "Foggy", icon: "fa-smog" };
    if ([51, 53, 55].includes(code)) return { desc: "Drizzle", icon: "fa-cloud-rain" };
    if ([61, 63, 65].includes(code)) return { desc: "Rainy", icon: "fa-cloud-showers-heavy" };
    if ([80, 81, 82].includes(code)) return { desc: "Showers", icon: "fa-cloud-sun-rain" };
    if ([95, 96, 99].includes(code)) return { desc: "Thunderstorm", icon: "fa-bolt" };
    return { desc: "Overcast", icon: "fa-cloud" };
}

// ----------------------------------------------------
// Page Specific Logic
// ----------------------------------------------------

// 1. Homepage Logic
function loadFeaturedGems() {
    const container = document.getElementById("featuredContainer");
    if (!container) return;

    container.innerHTML = "";
    // Display first 3 places as featured
    DESTINATIONS.slice(0, 3).forEach(place => {
        container.innerHTML += `
            <div class="place-card">
                <span class="badge">${place.type}</span>
                <img src="${place.images[0]}" alt="${place.name}">
                <div class="place-info">
                    <h3>${place.name}</h3>
                    <div class="location">
                        <i class="fa-solid fa-location-dot"></i> ${place.location}
                    </div>
                    <p class="desc">${place.description.substring(0, 85)}...</p>
                    <div class="place-meta">
                        <span><i class="fa-solid fa-wallet"></i> Avg. ₹${place.avgCost}</span>
                        <span><i class="fa-solid fa-cloud"></i> ${place.season}</span>
                    </div>
                    <div class="place-card-buttons">
                        <a href="destinations.html?id=${place.id}" class="btn" style="flex: 1; padding: 10px 15px; font-size: 14px;">
                            View Details
                        </a>
                    </div>
                </div>
            </div>
        `;
    });
}

// 2. Destinations Page Logic
let filteredPlaces = [...DESTINATIONS];

function renderDestinations() {
    const container = document.getElementById("placesContainer");
    if (!container) return;

    if (filteredPlaces.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 50px 0; color: var(--text-secondary);">
            <i class="fa-solid fa-circle-exclamation" style="font-size: 40px; margin-bottom: 15px;"></i>
            <h3>No destinations match your search criteria.</h3>
        </div>`;
        return;
    }

    container.innerHTML = "";
    filteredPlaces.forEach(place => {
        container.innerHTML += `
            <div class="place-card">
                <span class="badge">${place.type}</span>
                <img src="${place.images[0]}" alt="${place.name}">
                <div class="place-info">
                    <h3>${place.name}</h3>
                    <div class="location">
                        <i class="fa-solid fa-location-dot"></i> ${place.location}
                    </div>
                    <p class="desc">${place.description.substring(0, 110)}...</p>
                    <div class="place-meta">
                        <span><i class="fa-solid fa-wallet"></i> Avg. ₹${place.avgCost}</span>
                        <span><i class="fa-solid fa-cloud"></i> ${place.season}</span>
                    </div>
                    <div class="place-card-buttons">
                        <button onclick="openDetailsModal('${place.id}')" class="btn" style="flex: 1.5;">
                            Explore Spot
                        </button>
                        <button onclick="toggleSaveWishlist('${place.id}', this)" class="btn btn-outline" style="flex: 0.5; color: var(--accent); border-color: var(--accent);" id="btn-save-${place.id}">
                            <i class="fa-regular fa-bookmark"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Check wishlist items to highlight bookmark icons
    updateWishlistUI();
}

function updateWishlistUI() {
    if (!currentUser) return;
    DatabaseManager.getWishlist().then(wishlist => {
        wishlist.forEach(id => {
            const btn = document.getElementById(`btn-save-${id}`);
            if (btn) {
                btn.innerHTML = `<i class="fa-solid fa-bookmark"></i>`;
                btn.classList.add("saved");
            }
        });
    });
}

function filterDestinations() {
    const search = document.getElementById("search")?.value.toLowerCase() || "";
    const type = document.getElementById("filterType")?.value || "all";
    const budget = document.getElementById("filterBudget")?.value || "all";
    const location = document.getElementById("filterLocation")?.value || "all";
    const season = document.getElementById("filterSeason")?.value || "all";

    filteredPlaces = DESTINATIONS.filter(place => {
        const matchSearch = place.name.toLowerCase().includes(search) || place.location.toLowerCase().includes(search);
        const matchType = type === "all" || place.type === type;
        const matchLocation = location === "all" || place.location === location;
        const matchSeason = season === "all" || place.season === season;
        
        let matchBudget = true;
        if (budget !== "all") {
            if (budget === "low") matchBudget = place.avgCost <= 2500;
            else if (budget === "medium") matchBudget = place.avgCost > 2500 && place.avgCost <= 4500;
            else if (budget === "high") matchBudget = place.avgCost > 4500;
        }

        return matchSearch && matchType && matchLocation && matchSeason && matchBudget;
    });

    renderDestinations();
}

async function toggleSaveWishlist(id, btn) {
    if (!currentUser) {
        alert("Please login to save destinations to your wishlist!");
        window.location.href = "login.html";
        return;
    }

    try {
        let wishlist = await DatabaseManager.getWishlist();
        if (wishlist.includes(id)) {
            wishlist = wishlist.filter(item => item !== id);
            btn.innerHTML = `<i class="fa-regular fa-bookmark"></i>`;
            btn.classList.remove("saved");
            alert("Removed from wishlist.");
        } else {
            wishlist.push(id);
            btn.innerHTML = `<i class="fa-solid fa-bookmark"></i>`;
            btn.classList.add("saved");
            alert("Added to wishlist!");
        }
        await DatabaseManager.saveWishlist(wishlist);
    } catch (err) {
        console.error("Wishlist sync error:", err);
    }
}

// Details Modal Integration
let activeModalDestination = null;

function openDetailsModal(id) {
    const place = DESTINATIONS.find(p => p.id === id);
    if (!place) return;

    activeModalDestination = place;
    
    // Construct modal DOM inside dynamic detailsModal container
    let modal = document.getElementById("detailsModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "detailsModal";
        modal.className = "modal";
        document.body.appendChild(modal);
    }

    // Images Carousel construction
    let slidesHTML = "";
    place.images.forEach((img, index) => {
        slidesHTML += `
            <div class="carousel-slide ${index === 0 ? 'active' : ''}">
                <img src="${img}" alt="${place.name}">
            </div>
        `;
    });

    // Nearby attractions construction
    let nearbyHTML = "";
    place.nearby.forEach(item => {
        nearbyHTML += `<li><i class="fa-solid fa-circle-chevron-right" style="color: var(--accent); margin-right: 6px;"></i> ${item}</li>`;
    });

    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close" onclick="closeDetailsModal()">&times;</span>
            
            <div class="carousel-container" id="modalCarousel">
                ${slidesHTML}
                <button class="carousel-btn carousel-prev" onclick="prevSlide('modalCarousel')">&#10094;</button>
                <button class="carousel-btn carousel-next" onclick="nextSlide('modalCarousel')">&#10095;</button>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: start; gap: 20px; flex-wrap: wrap; margin-bottom: 15px;">
                <div>
                    <h2 style="font-size: 28px; font-weight: 800;">${place.name}</h2>
                    <div style="color: var(--text-secondary); font-size: 14px; margin-top: 5px; display: flex; align-items: center; gap: 6px;">
                        <i class="fa-solid fa-location-dot"></i> ${place.location} | <i class="fa-solid fa-compass"></i> ${place.type.toUpperCase()}
                    </div>
                </div>
                <div>
                    <button onclick="planFromModal('${place.id}')" class="btn" style="padding: 10px 20px; font-size: 14px;">
                        Plan Trip Here
                    </button>
                </div>
            </div>

            <!-- Weather -->
            <div class="weather-panel" id="modalWeatherPanel"></div>

            <p style="font-size: 14px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 25px;">${place.description}</p>

            <div class="details-grid">
                <div class="details-card">
                    <h4><i class="fa-solid fa-mountain"></i> Nearby Attractions</h4>
                    <ul>${nearbyHTML}</ul>
                </div>
                <div class="details-card">
                    <h4><i class="fa-solid fa-circle-info"></i> Emergency Information</h4>
                    <ul>
                        <li><b>Hospital:</b> ${place.emergency.hospital}</li>
                        <li><b>Police:</b> ${place.emergency.police}</li>
                        <li><b>Rescue Helpline:</b> ${place.emergency.sos}</li>
                    </ul>
                </div>
            </div>

            <!-- Reviews and Ratings -->
            <div class="reviews-container">
                <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 15px;">Traveler Reviews</h3>
                
                <div class="review-form">
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <span style="font-size: 14px; font-weight: 600;">Your Rating:</span>
                        <select id="reviewRatingSelect" style="margin-bottom: 0; padding: 6px 12px; width: auto;">
                            <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                            <option value="4">⭐⭐⭐⭐ (4/5)</option>
                            <option value="3">⭐⭐⭐ (3/5)</option>
                            <option value="2">⭐⭐ (2/5)</option>
                            <option value="1">⭐ (1/5)</option>
                        </select>
                    </div>
                    <textarea id="reviewTextarea" placeholder="Share your experience at this destination..." rows="3"></textarea>
                    <button onclick="submitDestinationReview('${place.id}')" class="btn" style="width: auto; align-self: flex-start; padding: 10px 20px; font-size: 14px;">
                        Submit Review
                    </button>
                </div>

                <div class="review-list" id="modalReviewList"></div>
            </div>
        </div>
    `;

    modal.classList.add("active");
    initCarousel("modalCarousel");
    fetchWeather(place.coordinates[0], place.coordinates[1], "modalWeatherPanel");
    loadReviewsInModal(place.id);
}

function closeDetailsModal() {
    const modal = document.getElementById("detailsModal");
    if (modal) modal.classList.remove("active");
    activeModalDestination = null;
}

function planFromModal(id) {
    window.location.href = `planner.html?destinationId=${id}`;
}

async function loadReviewsInModal(id) {
    const list = document.getElementById("modalReviewList");
    if (!list) return;

    list.innerHTML = `<p style="font-size: 13px; color: var(--text-secondary);"><i class="fa-solid fa-spinner fa-spin"></i> Loading reviews...</p>`;
    try {
        const reviews = await DatabaseManager.getReviews(id);
        if (reviews.length === 0) {
            list.innerHTML = `<p style="font-size: 13px; color: var(--text-secondary); text-align: center; padding: 20px 0;">No reviews yet. Be the first to rate!</p>`;
            return;
        }

        list.innerHTML = "";
        reviews.forEach(r => {
            const stars = "⭐".repeat(r.rating);
            const formattedDate = r.createdAt ? new Date(r.createdAt).toLocaleDateString() : "Recently";
            list.innerHTML += `
                <div class="review-card">
                    <div class="review-header">
                        <span class="review-user">${r.user}</span>
                        <span class="review-stars">${stars}</span>
                    </div>
                    <div class="review-text">${r.review}</div>
                    <div style="font-size: 11px; color: var(--text-secondary); margin-top: 5px; text-align: right;">${formattedDate}</div>
                </div>
            `;
        });
    } catch (e) {
        list.innerHTML = `<p style="font-size: 13px; color: var(--danger);">Failed to load reviews.</p>`;
    }
}

async function submitDestinationReview(id) {
    if (!currentUser) {
        alert("Please login to submit reviews!");
        window.location.href = "login.html";
        return;
    }

    const reviewText = document.getElementById("reviewTextarea").value.trim();
    const rating = document.getElementById("reviewRatingSelect").value;

    if (!reviewText) {
        alert("Please write a review comment!");
        return;
    }

    try {
        await DatabaseManager.addReview(id, reviewText, rating, currentUser.displayName);
        alert("Thank you for your review!");
        document.getElementById("reviewTextarea").value = "";
        loadReviewsInModal(id);
    } catch (err) {
        alert("Failed to submit review.");
    }
}

// 3. Wishlist Page Logic
async function loadWishlistPage() {
    const container = document.getElementById("wishlistContainer");
    if (!container) return;

    if (!currentUser) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-secondary); width: 100%;">Please login to view wishlist</p>`;
        return;
    }

    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center;"><i class="fa-solid fa-spinner fa-spin fa-2x" style="color: var(--accent);"></i></div>`;
    
    try {
        const wishlist = await DatabaseManager.getWishlist();
        if (wishlist.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 50px 0; color: var(--text-secondary);">
                    <i class="fa-solid fa-folder-open" style="font-size: 48px; margin-bottom: 15px;"></i>
                    <h3>Your Wishlist is empty.</h3>
                    <p style="margin-top: 10px;">Explore destinations and save them to view them here.</p>
                    <a href="destinations.html" class="btn" style="margin-top: 20px;">Explore Spots</a>
                </div>
            `;
            return;
        }

        container.innerHTML = "";
        wishlist.forEach(id => {
            const place = DESTINATIONS.find(p => p.id === id);
            if (!place) return;

            container.innerHTML += `
                <div class="place-card">
                    <span class="badge">${place.type}</span>
                    <img src="${place.images[0]}" alt="${place.name}">
                    <div class="place-info">
                        <h3>${place.name}</h3>
                        <div class="location">
                            <i class="fa-solid fa-location-dot"></i> ${place.location}
                        </div>
                        <p class="desc">${place.description.substring(0, 110)}...</p>
                        <div class="place-card-buttons">
                            <button onclick="openDetailsModal('${place.id}')" class="btn" style="flex: 1.5; padding: 10px;">
                                Explore Details
                            </button>
                            <button onclick="removeFromWishlistPage('${place.id}')" class="btn btn-danger" style="flex: 0.5; padding: 10px;" title="Remove from Wishlist">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
    } catch (e) {
        container.innerHTML = `<p style="color: var(--danger); text-align: center; width: 100%;">Error loading wishlist</p>`;
    }
}

async function removeFromWishlistPage(id) {
    if (confirm("Are you sure you want to remove this item?")) {
        try {
            let wishlist = await DatabaseManager.getWishlist();
            wishlist = wishlist.filter(item => item !== id);
            await DatabaseManager.saveWishlist(wishlist);
            loadWishlistPage();
        } catch (e) {
            console.error("Remove from wishlist page error:", e);
        }
    }
}

// 4. Trip Planner Page Logic
let currentPlannerChecklist = [];

function checkURLParamsAndPrepopulate() {
    const params = new URLSearchParams(window.location.search);
    const destId = params.get("destinationId");
    if (destId) {
        const place = DESTINATIONS.find(p => p.id === destId);
        if (place) {
            // Pre-select options to match recommendation
            const quizBudgetSelect = document.getElementById("quizBudget");
            if (quizBudgetSelect) {
                quizBudgetSelect.value = place.budget;
            }
            const quizVibeSelect = document.getElementById("quizVibe");
            if (quizVibeSelect) {
                quizVibeSelect.value = place.type === "beach" || place.type === "sightseeing" ? "relaxation" : "adventure";
            }
            const quizDurationSelect = document.getElementById("quizDuration");
            if (quizDurationSelect) {
                // Approximate mapping
                quizDurationSelect.value = place.avgCost <= 2500 ? "1" : "3";
            }
            generateRecommendation(place);
        }
    }
}

function runQuizRecommendation() {
    const budget = document.getElementById("quizBudget").value;
    const vibe = document.getElementById("quizVibe").value;
    const duration = document.getElementById("quizDuration").value;
    const resultDiv = document.getElementById("plannerResult");

    if (!budget || !vibe || !duration) {
        alert("Please complete the recommendation quiz questions!");
        return;
    }

    // Advanced Quiz matching algorithm
    let matches = DESTINATIONS.filter(place => {
        // Budget level check
        const matchBudget = place.budget === budget;
        
        // Vibe match
        let matchVibe = false;
        if (vibe === "adventure") {
            matchVibe = ["trek", "camping", "waterfall"].includes(place.type);
        } else {
            matchVibe = ["beach", "sightseeing"].includes(place.type);
        }

        return matchBudget && matchVibe;
    });

    // Fallback if no exact match
    if (matches.length === 0) {
        matches = DESTINATIONS.filter(place => place.budget === budget);
    }
    if (matches.length === 0) {
        matches = [DESTINATIONS[0]];
    }

    // Recommend the best scoring match
    const selectedPlace = matches[0];
    generateRecommendation(selectedPlace, duration);
}

let activePlannedPlace = null;
let activePlanDuration = 2;

function generateRecommendation(place, duration = 2) {
    activePlannedPlace = place;
    activePlanDuration = parseInt(duration);
    const resultDiv = document.getElementById("plannerResult");
    if (!resultDiv) return;

    // Show panel
    resultDiv.classList.add("active");
    resultDiv.scrollIntoView({ behavior: "smooth" });

    // Populate recommendation Details
    document.getElementById("planDestName").innerText = place.name;
    document.getElementById("planDestLoc").innerText = `${place.location} (Best Season: ${place.season.toUpperCase()})`;
    document.getElementById("planDestDesc").innerText = place.description;

    // Setup Itinerary
    const itineraryList = document.getElementById("planItinerary");
    itineraryList.innerHTML = "";
    
    // Day-by-Day Generation
    if (activePlanDuration === 1) {
        itineraryList.innerHTML += `
            <li style="margin-bottom: 10px;"><b>08:00 AM</b> - Reach ${place.name} and meet trek/tour guides.</li>
            <li style="margin-bottom: 10px;"><b>10:00 AM</b> - Start the primary activity (${place.type.toUpperCase()}).</li>
            <li style="margin-bottom: 10px;"><b>02:00 PM</b> - Relish local traditional lunch and photograph the landscapes.</li>
            <li style="margin-bottom: 10px;"><b>04:30 PM</b> - Visit ${place.nearby[0]}.</li>
            <li style="margin-bottom: 10px;"><b>06:00 PM</b> - Depart back with memorable experiences.</li>
        `;
    } else {
        itineraryList.innerHTML += `
            <li style="margin-bottom: 15px;">
                <h4 style="color: var(--accent); margin-bottom: 5px;">Day 1: Arrival & Exploration</h4>
                <p style="font-size: 13px; color: var(--text-secondary);">Reach and settle in. Undertake the core attraction (${place.name}) and enjoy local sunset views at ${place.nearby[0]}.</p>
            </li>
            <li style="margin-bottom: 15px;">
                <h4 style="color: var(--accent); margin-bottom: 5px;">Day 2: Side Attractions & Return</h4>
                <p style="font-size: 13px; color: var(--text-secondary);">Wake up early for local photography. Check out ${place.nearby[1]} and local heritage temples before heading home in the evening.</p>
            </li>
        `;
        if (activePlanDuration > 2) {
            itineraryList.innerHTML += `
                <li style="margin-bottom: 15px;">
                    <h4 style="color: var(--accent); margin-bottom: 5px;">Day 3: Wilderness & Sightseeing</h4>
                    <p style="font-size: 13px; color: var(--text-secondary);">Spend a relaxing morning exploring the scenic fields. Take a detour to ${place.nearby[2]} before concluding your weekend trip.</p>
                </li>
            `;
        }
    }

    // Populate Budget Calculator
    document.getElementById("inputTravel").value = place.costDetails.travel;
    document.getElementById("inputStay").value = place.costDetails.stay * (activePlanDuration > 1 ? activePlanDuration - 1 : 1);
    document.getElementById("inputFood").value = place.costDetails.food * activePlanDuration;
    document.getElementById("inputActivities").value = place.costDetails.activities;
    calculateBudgetTotal();

    // Populate Checklist
    generateDefaultChecklist(place.type);

    // Setup Share Info
    updateShareLinks(place);
}

function calculateBudgetTotal() {
    const travel = parseFloat(document.getElementById("inputTravel").value) || 0;
    const stay = parseFloat(document.getElementById("inputStay").value) || 0;
    const food = parseFloat(document.getElementById("inputFood").value) || 0;
    const activities = parseFloat(document.getElementById("inputActivities").value) || 0;
    
    const total = travel + stay + food + activities;
    document.getElementById("budgetTotalVal").innerText = `₹${total}`;
}

function generateDefaultChecklist(type) {
    const trekChecklist = ["Trekking Shoes", "Water Bottle (2L)", "First Aid Kit", "Energy Bars", "Raincoat/Windcheater", "Backpack (30L)"];
    const beachChecklist = ["Sunscreen (SPF 50+)", "Sunglasses", "Hat/Cap", "Swimwear", "Quick-dry Towel", "Slippers"];
    const campingChecklist = ["Sleeping Bag", "Flashlight / Headlamp", "Power Bank", "Mosquito Repellent", "Warm Jacket", "Camping Cup/Plate"];
    const standardChecklist = ["Cash & ID Proofs", "Personal Medications", "Toiletries", "Comfortable Clothes", "Mobile Charger"];

    let selectedList = [];
    if (type === "trek" || type === "waterfall") {
        selectedList = [...trekChecklist, ...standardChecklist];
    } else if (type === "beach") {
        selectedList = [...beachChecklist, ...standardChecklist];
    } else if (type === "camping") {
        selectedList = [...campingChecklist, ...standardChecklist];
    } else {
        selectedList = [...standardChecklist];
    }

    currentPlannerChecklist = selectedList.map(item => ({ text: item, checked: false }));
    renderChecklist();
}

function renderChecklist() {
    const container = document.getElementById("checklistItems");
    if (!container) return;

    container.innerHTML = "";
    currentPlannerChecklist.forEach((item, index) => {
        container.innerHTML += `
            <div class="checklist-item ${item.checked ? 'checked' : ''}">
                <input type="checkbox" id="check-${index}" ${item.checked ? 'checked' : ''} onchange="toggleChecklistItem(${index})">
                <label for="check-${index}"><span>${item.text}</span></label>
            </div>
        `;
    });
}

function toggleChecklistItem(index) {
    currentPlannerChecklist[index].checked = !currentPlannerChecklist[index].checked;
    renderChecklist();
}

function addCustomChecklistItem() {
    const input = document.getElementById("customChecklistInput");
    const val = input.value.trim();
    if (!val) return;

    currentPlannerChecklist.push({ text: val, checked: false });
    input.value = "";
    renderChecklist();
}

function updateShareLinks(place) {
    const message = `Check out my travel plan for ${place.name} via Hidden Gems Explorer!\nBudget: low-cost weekend trip.\nAttractions: ${place.nearby.join(", ")}`;
    
    // WhatsApp Share
    document.getElementById("shareWA").href = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    
    // Email Share
    document.getElementById("shareMail").href = `mailto:?subject=My%20Trip%20Plan%20to%20${encodeURIComponent(place.name)}&body=${encodeURIComponent(message)}`;
}

// PDF Download Integration
function downloadPlanPDF() {
    if (!activePlannedPlace) return;

    const element = document.createElement("div");
    element.style.padding = "40px";
    element.style.color = "#0f172a";
    element.style.fontFamily = "Arial, sans-serif";

    const travel = document.getElementById("inputTravel").value;
    const stay = document.getElementById("inputStay").value;
    const food = document.getElementById("inputFood").value;
    const activities = document.getElementById("inputActivities").value;
    const total = parseFloat(travel) + parseFloat(stay) + parseFloat(food) + parseFloat(activities);

    const checklistItemsText = currentPlannerChecklist.map(i => `<li>[ ${i.checked ? 'x' : ' ' } ] ${i.text}</li>`).join("");

    element.innerHTML = `
        <h1 style="color: #10b981; margin-bottom: 5px;">Hidden Gems Explorer</h1>
        <h3 style="margin-top: 0; color: #475569;">Personalized Trip Plan</h3>
        <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 20px 0;">
        
        <h2>Destination: ${activePlannedPlace.name}</h2>
        <p><b>Location:</b> ${activePlannedPlace.location}</p>
        <p><b>Duration:</b> ${activePlanDuration} Day(s)</p>
        <p><b>Best Season:</b> ${activePlannedPlace.season.toUpperCase()}</p>
        <p style="line-height: 1.5;">${activePlannedPlace.description}</p>
        
        <hr style="border: 0; border-top: 1px dotted #cbd5e1; margin: 20px 0;">
        
        <h3>Estimated Budget Breakdown</h3>
        <ul>
            <li>Travel: ₹${travel}</li>
            <li>Stay / Accommodation: ₹${stay}</li>
            <li>Food & Dining: ₹${food}</li>
            <li>Activities / Guides: ₹${activities}</li>
            <li><b>Total Trip Cost: ₹${total}</b></li>
        </ul>

        <hr style="border: 0; border-top: 1px dotted #cbd5e1; margin: 20px 0;">
        
        <h3>Itinerary Details</h3>
        <ol>
            ${document.getElementById("planItinerary").innerHTML}
        </ol>

        <hr style="border: 0; border-top: 1px dotted #cbd5e1; margin: 20px 0;">
        
        <h3>Packing Checklist</h3>
        <ul style="list-style: none; padding-left: 0;">
            ${checklistItemsText}
        </ul>

        <hr style="border: 0; border-top: 1px dotted #cbd5e1; margin: 20px 0;">
        
        <h3>Nearby Attractions</h3>
        <ul>
            ${activePlannedPlace.nearby.map(n => `<li>${n}</li>`).join("")}
        </ul>

        <h3>Emergency Helpline & Contacts</h3>
        <ul>
            <li><b>Hospital:</b> ${activePlannedPlace.emergency.hospital}</li>
            <li><b>Police:</b> ${activePlannedPlace.emergency.police}</li>
            <li><b>SOS Support:</b> ${activePlannedPlace.emergency.sos}</li>
        </ul>
    `;

    // Load html2pdf from CDN dynamically to keep performance light on other pages
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    script.onload = () => {
        const opt = {
            margin: 15,
            filename: `${activePlannedPlace.name.replace(/\s+/g, '_')}_TripPlan.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().from(element).set(opt).save();
    };
    document.body.appendChild(script);
}

// Initialization hooks
window.onload = function() {
    initTheme();
    initAuth();
    
    // Page detection and rendering
    loadFeaturedGems();
    renderDestinations();
    loadWishlistPage();
    checkURLParamsAndPrepopulate();
    
    // Wire search listeners
    const searchBox = document.getElementById("search");
    if (searchBox) {
        searchBox.addEventListener("input", filterDestinations);
    }
};