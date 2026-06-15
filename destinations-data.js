// Shared Destinations Data
const DESTINATIONS = [
    {
        id: "devkund-waterfall",
        name: "Devkund Waterfall",
        type: "waterfall",
        location: "Raigad",
        coordinates: [18.4565, 73.3738],
        description: "Devkund Waterfall is a spectacular hidden gem where three rivers meet. Surrounded by the lush green forests of the Bhira region, it plummets into a crystal-clear indigo pool.",
        budget: "low",
        season: "monsoon",
        avgCost: 2000,
        costDetails: {
            travel: 500,
            food: 400,
            stay: 800,
            activities: 300
        },
        images: [
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80"
        ],
        nearby: ["Tamhini Ghat", "Plus Valley", "Bhira Dam"],
        emergency: {
            hospital: "Mangaon Civil Hospital (+91-2144-222024)",
            police: "Mangaon Police Station (+91-2144-222033)",
            sos: "Local Rescue Help (+91-9876543210)"
        }
    },
    {
        id: "naneghat-trek",
        name: "Naneghat Trek",
        type: "trek",
        location: "Pune",
        coordinates: [19.3733, 73.6845],
        description: "An ancient mountain pass dating back to the Satavahana dynasty, famous for its massive rock-cut stone jar and stunning panoramic views of the Western Ghats.",
        budget: "low",
        season: "monsoon",
        avgCost: 1500,
        costDetails: {
            travel: 400,
            food: 300,
            stay: 500,
            activities: 300
        },
        images: [
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
        ],
        nearby: ["Malshej Ghat", "Jivdhan Fort", "Manikdoh Dam"],
        emergency: {
            hospital: "Junnar Government Hospital (+91-2132-222072)",
            police: "Junnar Police Station (+91-2132-222013)",
            sos: "Shivneri Trek Rescue (+91-9876543211)"
        }
    },
    {
        id: "sandhan-valley",
        name: "Sandhan Valley",
        type: "camping",
        location: "Ahmednagar",
        coordinates: [19.5270, 73.7370],
        description: "Known as the Valley of Shadows, Sandhan Valley is a deep rock-cut canyon. Sun rays struggle to reach the bottom, creating a thrilling and adventurous trekking experience.",
        budget: "medium",
        season: "winter",
        avgCost: 3500,
        costDetails: {
            travel: 800,
            food: 600,
            stay: 1500,
            activities: 600
        },
        images: [
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80"
        ],
        nearby: ["Bhandardara Lake", "Kalsubai Peak", "Ghatghar Dam"],
        emergency: {
            hospital: "Akole Rural Hospital (+91-2424-221085)",
            police: "Akole Police Station (+91-2424-221233)",
            sos: "Sahyadri Search & Rescue (+91-9876543212)"
        }
    },
    {
        id: "kaas-plateau",
        name: "Kaas Plateau",
        type: "sightseeing",
        location: "Satara",
        coordinates: [17.7200, 73.8160],
        description: "A UNESCO World Natural Heritage Site. During late monsoon, it transforms into an ocean of wildflowers, displaying endemic species that form vibrant carpets.",
        budget: "medium",
        season: "monsoon",
        avgCost: 4000,
        costDetails: {
            travel: 1200,
            food: 800,
            stay: 1500,
            activities: 500
        },
        images: [
            "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
        ],
        nearby: ["Thoseghar Waterfall", "Sajjangad Fort", "Kanher Dam"],
        emergency: {
            hospital: "Satara Civil Hospital (+91-2162-234255)",
            police: "Satara City Police Station (+91-2162-234266)",
            sos: "Satara Disaster Management (+91-9876543213)"
        }
    },
    {
        id: "rajmachi-fort",
        name: "Rajmachi Fort",
        type: "trek",
        location: "Lonavala",
        coordinates: [18.8288, 73.4012],
        description: "A historic fort situated in the Sahyadri mountains. It features twin fortresses, Shrivardhan and Manaranjan, and is surrounded by gorgeous waterfalls and deep valleys.",
        budget: "medium",
        season: "monsoon",
        avgCost: 3000,
        costDetails: {
            travel: 600,
            food: 500,
            stay: 1200,
            activities: 700
        },
        images: [
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
        ],
        nearby: ["Kondane Caves", "Shirota Lake", "Valvan Dam"],
        emergency: {
            hospital: "Lonavala Municipal Hospital (+91-2114-273522)",
            police: "Lonavala Police Station (+91-2114-273033)",
            sos: "Lonavala Rescue Team (+91-9876543214)"
        }
    },
    {
        id: "harihareshwar-beach",
        name: "Harihareshwar Beach",
        type: "beach",
        location: "Raigad",
        coordinates: [17.9920, 73.0240],
        description: "A tranquil and clean coastal town surrounded by four hills. Known for its black sand beach, historic temple, and peaceful rock formations carved by the sea.",
        budget: "high",
        season: "winter",
        avgCost: 6500,
        costDetails: {
            travel: 1500,
            food: 1500,
            stay: 3000,
            activities: 500
        },
        images: [
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80"
        ],
        nearby: ["Shrivardhan Beach", "Diveagar Beach", "Bagmandla"],
        emergency: {
            hospital: "Harihareshwar Rural Clinic (+91-2147-226055)",
            police: "Shrivardhan Police Station (+91-2147-222033)",
            sos: "Coastal Rescue Help Line (+91-9876543215)"
        }
    }
];
