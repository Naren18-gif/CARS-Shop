// 🚗 STORE SELECTED CAR
function selectCar(car, price) {
    localStorage.setItem("selectedCar", car);
    localStorage.setItem("carPrice", price);

    window.location.href = "form.html";
}

// 📄 LOAD SELECTED CAR IN FORM PAGE
function loadSelectedCar() {
    let car = localStorage.getItem("selectedCar");

    if (car) {
        document.getElementById("selectedCar").innerText = car;
    }
}

// 📝 FORM SUBMIT WITH VALIDATION
function submitForm(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    if (name.length < 3) {
        alert("Name must be at least 3 characters!");
        return;
    }

    if (!email.includes("@")) {
        alert("Enter a valid email!");
        return;
    }

    localStorage.setItem("customerName", name);
    localStorage.setItem("customerEmail", email);

    // Save booking time
    let time = new Date().toLocaleString();
    localStorage.setItem("bookingTime", time);

    window.location.href = "success.html";
}

// 🎟️ GENERATE DISCOUNT CODE
function generateDiscountCode() {
    let code = "SUPER" + Math.floor(1000 + Math.random() * 9000);
    return code;
}

// 🎉 SHOW BOOKING DETAILS
function showBookingDetails() {
    let car = localStorage.getItem("selectedCar");
    let name = localStorage.getItem("customerName");
    let time = localStorage.getItem("bookingTime");

    let code = generateDiscountCode();

    document.getElementById("details").innerHTML = `
        <h3>🎉 Booking Confirmed!</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Car Selected:</b> ${car}</p>
        <p><b>Booking Time:</b> ${time}</p>
        <p><b>Discount Code:</b> <span style="color:green;">${code}</span></p>
        <p>Show this code at Super Motor Car Garage Redhill to get discount.</p>
    `;
}

// 🔍 SEARCH FUNCTION (FILTER CARS)
function searchCars() {
    let input = document.getElementById("search").value.toLowerCase();
    let cars = document.querySelectorAll(".car-card");

    cars.forEach(car => {
        let name = car.innerText.toLowerCase();

        if (name.includes(input)) {
            car.style.display = "block";
        } else {
            car.style.display = "none";
        }
    });
}

// 🌙 DARK MODE TOGGLE
function toggleDarkMode() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// LOAD SAVED THEME
function loadTheme() {
    let theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark");
    }
}

// ⬆️ SCROLL TO TOP BUTTON
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// Mouse move tilt effect
document.querySelectorAll(".car-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        let x = e.offsetX;
        let y = e.offsetY;
        let rotateY = (x / 250 - 0.5) * 20;
        let rotateX = (y / 320 - 0.5) * -20;

        card.querySelector(".card-inner").style.transform =
            `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.querySelector(".card-inner").style.transform =
            "rotateY(0deg) rotateX(0deg)";
    });
});