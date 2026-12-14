// Add food to cart

function addToBuy(name, price, image) {

    localStorage.setItem("foodName", name);
    localStorage.setItem("foodPrice", price);
    localStorage.setItem("foodImage", image);

    window.location.href = "cart.html";
}


let ratings = JSON.parse(
    localStorage.getItem("customerRatings")
) || [];

const form = document.getElementById("ratingForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let feedback = document.getElementById("feedback").value;

    let selectedStar = document.querySelector(
        'input[name="star"]:checked'
    );

    if (!selectedStar) {
        alert("Please select a star rating!");
        return;
    }

    let rating = Number(selectedStar.value);

    let review = {
        name: name,
        rating: rating,
        feedback: feedback
    };

    ratings.push(review);

    localStorage.setItem(
        "customerRatings",
        JSON.stringify(ratings)
    );

    alert("Your rating submitted successfully!");

    form.reset();

    displayRatings();
});


function displayRatings() {

    let reviewList = document.getElementById("reviewList");

    reviewList.innerHTML = "";

    let total = 0;

    ratings.forEach(function(review) {

        total += review.rating;

        let stars = "⭐".repeat(review.rating);

        reviewList.innerHTML += `
            <div class="review-card">
                <h3>${review.name}</h3>
                <h3>${stars}</h3>
                <p>${review.feedback}</p>
            </div>
        `;
    });

    if (ratings.length > 0) {

        let average = total / ratings.length;

        document.getElementById("averageRating").innerText =
            average.toFixed(1) + " / 5";

        document.getElementById("averageStars").innerText =
            "⭐".repeat(Math.round(average));

        document.getElementById("totalReviews").innerText =
            ratings.length + " Customer Reviews";
    }
}

displayRatings();