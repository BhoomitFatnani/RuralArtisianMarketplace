
    
    let currentSlideIndex = 0;
    let reviews = [];

    document.addEventListener("DOMContentLoaded", () => {
        // Load from storage or use default dummy data if empty
        const storedReviews = JSON.parse(localStorage.getItem("siteReviews"));
        if (storedReviews && storedReviews.length > 0) {
            reviews = storedReviews;
        } else {
            // Default reviews so it doesn't look empty at start
            reviews = [
                { name: "Alice Johnson", rating: "5", text: "Absolutely loved the service! The team was professional and the results were amazing.", date: "12/01/2025" },
                { name: "Mark Smith", rating: "4", text: "Great experience overall. The website is intuitive and easy to use.", date: "15/01/2025" }
            ];
        }
        renderSlider();
    });

    function addReview() {
        const name = document.getElementById("reviewerName").value;
        const rating = document.getElementById("reviewerRating").value;
        const text = document.getElementById("reviewerText").value;

        if (!name || !text) {
            alert("Please enter both name and review text.");
            return;
        }

        const newReview = {
            name: name,
            rating: rating,
            text: text,
            date: new Date().toLocaleDateString()
        };

        reviews.push(newReview);
        localStorage.setItem("siteReviews", JSON.stringify(reviews));

        // Clear Form
        document.getElementById("reviewerName").value = "";
        document.getElementById("reviewerText").value = "";

        // Re-render slider and go to the new slide
        renderSlider();
        currentSlideIndex = reviews.length - 1; // Jump to the new one
        updateSlidePosition();
    }

    function renderSlider() {
        const track = document.getElementById("reviewsTrack");
        const dotsContainer = document.getElementById("sliderDots");
        
        track.innerHTML = "";
        dotsContainer.innerHTML = "";

        reviews.forEach((review, index) => {
            // 1. Create Slide
            const slide = document.createElement("div");
            slide.className = "review-slide";
            const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

            slide.innerHTML = `
                <div class="review-card">
                    <div class="review-content">
                        <div class="review-stars">${stars}</div>
                        <p class="review-text">${review.text}</p>
                        <div class="review-author">- ${review.name}</div>
                        <small style="color:#999">${review.date}</small>
                    </div>
                </div>
            `;
            track.appendChild(slide);

            // 2. Create Dot
            const dot = document.createElement("span");
            dot.className = index === currentSlideIndex ? "dot active" : "dot";
            dot.onclick = () => goToSlide(index);
            dotsContainer.appendChild(dot);
        });
        
        updateSlidePosition();
    }

    function moveSlide(direction) {
        currentSlideIndex += direction;

        // Loop Logic
        if (currentSlideIndex >= reviews.length) {
            currentSlideIndex = 0;
        } else if (currentSlideIndex < 0) {
            currentSlideIndex = reviews.length - 1;
        }
        updateSlidePosition();
    }

    function goToSlide(index) {
        currentSlideIndex = index;
        updateSlidePosition();
    }

    function updateSlidePosition() {
        const track = document.getElementById("reviewsTrack");
        const dots = document.querySelectorAll(".dot");

        // Move the track: -100% * index
        track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

        // Update active dot
        dots.forEach(dot => dot.classList.remove("active"));
        if(dots[currentSlideIndex]) dots[currentSlideIndex].classList.add("active");
    }
