// =====================
// DESTINATIONS DATA
// =====================

const places = [
{
    name: "Devkund Waterfall",
    type: "waterfall",
    location: "Raigad"
},
{
    name: "Naneghat Trek",
    type: "trek",
    location: "Pune"
},
{
    name: "Sandhan Valley",
    type: "camping",
    location: "Ahmednagar"
},
{
    name: "Harihareshwar Beach",
    type: "beach",
    location: "Raigad"
}
];


// =====================
// SAVE TO WISHLIST
// =====================

function savePlace(place){

    let wishlist =
    JSON.parse(localStorage.getItem("wishlist"))
    || [];

    if(!wishlist.includes(place)){

        wishlist.push(place);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        alert(place + " added to wishlist!");
    }
    else{
        alert("Already saved!");
    }
}


// =====================
// LOAD WISHLIST
// =====================

function loadWishlist(){

    let box =
    document.getElementById("wishlist");

    if(!box) return;

    let wishlist =
    JSON.parse(localStorage.getItem("wishlist"))
    || [];

    if(wishlist.length === 0){

        box.innerHTML =
        "<p>No saved places yet.</p>";

        return;
    }

    box.innerHTML = "";

    wishlist.forEach(place => {

        box.innerHTML += `
        <div class="place-card">
            <div class="place-info">
                <h3>${place}</h3>
            </div>
        </div>
        `;

    });

}


// =====================
// SEARCH DESTINATIONS
// =====================

function searchPlaces(){

    let input =
    document.getElementById("search")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".place-card");

    cards.forEach(card => {

        let title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        if(title.includes(input)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

}


// =====================
// GENERATE TRIP
// =====================

function generateTrip(){

    let budget =
    document.getElementById("budget").value;

    let duration =
    document.getElementById("duration").value;

    let activity =
    document.getElementById("activity").value;

    let result =
    document.getElementById("result");

    if(
        budget === "" ||
        duration === "" ||
        activity === ""
    ){

        result.innerHTML = `
        <div class="place-card">
            <div class="place-info">
                <h3>Please fill all fields.</h3>
            </div>
        </div>
        `;

        return;
    }

    let destination = "";
    let location = "";
    let cost = "";
    let bestTime = "";

    switch(activity){

        case "waterfall":
            destination = "Devkund Waterfall";
            location = "Raigad";
            cost = "₹2500";
            bestTime = "Monsoon";
            break;

        case "trek":
            destination = "Naneghat Trek";
            location = "Pune";
            cost = "₹3000";
            bestTime = "Monsoon";
            break;

        case "camping":
            destination = "Sandhan Valley";
            location = "Ahmednagar";
            cost = "₹4500";
            bestTime = "Winter";
            break;

        case "beach":
            destination = "Harihareshwar Beach";
            location = "Raigad";
            cost = "₹3500";
            bestTime = "Winter";
            break;
    }

    result.innerHTML = `

    <div class="place-card">

        <div class="place-info">

            <h2>${destination}</h2>

            <p>
            <b>Location:</b> ${location}
            </p>

            <p>
            <b>Estimated Cost:</b> ${cost}
            </p>

            <p>
            <b>Duration:</b> ${duration} Day(s)
            </p>

            <p>
            <b>Best Season:</b> ${bestTime}
            </p>

            <br>

            <h3>Suggested Itinerary</h3>

            <ul>
                <li>Reach destination</li>
                <li>Explore local attractions</li>
                <li>Photography & sightseeing</li>
                <li>Enjoy local food</li>
            </ul>

        </div>

    </div>

    `;
}


// =====================
// AUTO LOAD WISHLIST
// =====================

loadWishlist();