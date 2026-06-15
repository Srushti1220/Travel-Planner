// LocalStorage Auth and Database Manager for Hidden Gems Travel Planner

const AuthManager = {
    getCurrentUser: function() {
        const loggedInUser = localStorage.getItem("loggedInUser");
        return loggedInUser ? JSON.parse(loggedInUser) : null;
    },

    register: async function(name, email, password) {
        let users = JSON.parse(localStorage.getItem("mockUsers")) || [];
        if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
            throw new Error("User already exists!");
        }
        const newUser = { uid: "user_" + Date.now(), email, displayName: name };
        users.push({ ...newUser, password });
        localStorage.setItem("mockUsers", JSON.stringify(users));
        return newUser;
    },

    login: async function(email, password) {
        let users = JSON.parse(localStorage.getItem("mockUsers")) || [];
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        if (!user) {
            throw new Error("Invalid email or password!");
        }
        const loggedInUser = { uid: user.uid, email: user.email, displayName: user.displayName };
        localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
        return loggedInUser;
    },

    logout: async function() {
        localStorage.removeItem("loggedInUser");
    },

    onAuthChange: function(callback) {
        const checkAuth = () => {
            const user = this.getCurrentUser();
            callback(user);
        };
        checkAuth();
        window.addEventListener('storage', checkAuth);
    }
};

const DatabaseManager = {
    // Wishlist Methods
    getWishlist: async function() {
        const user = AuthManager.getCurrentUser();
        if (!user) return [];
        const wishlists = JSON.parse(localStorage.getItem("mockWishlists")) || {};
        return wishlists[user.uid] || [];
    },

    saveWishlist: async function(wishlist) {
        const user = AuthManager.getCurrentUser();
        if (!user) return;
        const wishlists = JSON.parse(localStorage.getItem("mockWishlists")) || {};
        wishlists[user.uid] = wishlist;
        localStorage.setItem("mockWishlists", JSON.stringify(wishlists));
    },

    // Trip Plans Methods
    getTripPlans: async function() {
        const user = AuthManager.getCurrentUser();
        if (!user) return [];
        const plans = JSON.parse(localStorage.getItem("mockTripPlans")) || {};
        return plans[user.uid] || [];
    },

    saveTripPlan: async function(tripData) {
        const user = AuthManager.getCurrentUser();
        if (!user) return null;

        const completeTripData = {
            ...tripData,
            createdAt: new Date().toISOString()
        };
        const plans = JSON.parse(localStorage.getItem("mockTripPlans")) || {};
        if (!plans[user.uid]) plans[user.uid] = [];
        
        const newPlan = { id: "trip_" + Date.now(), ...completeTripData };
        plans[user.uid].unshift(newPlan);
        localStorage.setItem("mockTripPlans", JSON.stringify(plans));
        return newPlan.id;
    },

    // Reviews Methods
    getReviews: async function(destinationId) {
        const reviews = JSON.parse(localStorage.getItem("mockReviews")) || {};
        return reviews[destinationId] || [];
    },

    addReview: async function(destinationId, reviewText, rating, userName) {
        const newReview = {
            destinationId,
            review: reviewText,
            rating: parseInt(rating),
            user: userName || "Anonymous",
            createdAt: new Date().toISOString()
        };

        const reviews = JSON.parse(localStorage.getItem("mockReviews")) || {};
        if (!reviews[destinationId]) reviews[destinationId] = [];
        reviews[destinationId].unshift(newReview);
        localStorage.setItem("mockReviews", JSON.stringify(reviews));
    }
};
