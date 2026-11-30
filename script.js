// 1. Greeting Logic (Greetings according to time)

document.addEventListener("DOMContentLoaded", function() {
    
    // Only run this on index.html
    var greetingElement = document.getElementById("greetingMessage");

    if (greetingElement) {
        var hour = new Date().getHours(); // Get the current hour
        var message = "Ayubowan!";

        if (hour < 12) {
            message = "Ayubowan! Good Morning ☀️";
        } else if (hour < 18) {
            message = "Ayubowan! Good Afternoon 🌤️";
        } else {
            message = "Ayubowan! Good Evening 🌙";
        }

        greetingElement.innerText = message;
    }
});






// 2. Fare Calculator Logic (Fare Calculation)

function calculateFare() {
    // Getting values from HTML Elements
    var kmInput = document.getElementById("kmInput").value;
    var vehicleType = document.getElementById("vehicleType").value;
    var resultArea = document.getElementById("resultArea");
    var totalPriceElement = document.getElementById("totalPrice");

    // Validate distance input
    if (kmInput === "" || kmInput <= 0) {
        alert("Please enter a valid distance in KM!");
        return;
    }

    var rate = 0; // Rate per KM

    // Determine rate based on vehicle type (Based on 2024/25 Research Data)
    switch (vehicleType) {
        case "tuktuk":
            rate = 150; // Three-wheeler (LKR 150/km)
            break;
        case "nano":
            rate = 200; // Nano Cab (LKR 200/km)
            break;
        case "car":
            rate = 300; // Car (Sedan) (LKR 300/km)
            break;
        case "van":
            rate = 450; // Van (LKR 450/km)
            break;
        case "bus":
            rate = 20;  // Bus (Approx. LKR 20/km) - This is an approximate value
            break;
        default:
            rate = 100;
    }

    // Calculate total cost
    var totalCost = kmInput * rate;

    // Displaying the result
    resultArea.style.display = "block";
    totalPriceElement.innerHTML = "LKR " + totalCost.toLocaleString() + ".00";

    // For debugging, log to console
    console.log("Calculated: " + kmInput + "km via " + vehicleType + " = " + totalCost);
}




// 3. Contact Form Handling (Sending Messages)


document.addEventListener("DOMContentLoaded", function() {
    
    // Catch the Contact Form
    var contactForm = document.getElementById("contactForm");

    // Only run this if the form exists on the page
    if (contactForm) {
        
        contactForm.addEventListener("submit", function(event) {
            
            // Stop page refresh
            event.preventDefault();

            // Get name and email (if more fields needed)
            var name = document.getElementById("userName").value;

            // Simple alert to confirm message receipt
            alert("Thank you, " + name + "! \nWe have received your message. We will contact you shortly.");

            // Clear the form
            contactForm.reset();
        });
    }

});





// 4. Back to Top Button (Back to Top Button)

// Create a button at the bottom of the body using JS
var topBtn = document.createElement("button");
topBtn.innerHTML = "⬆";
topBtn.id = "backToTopBtn";
topBtn.className = "back-to-top";
document.body.appendChild(topBtn);

// Show the button when scrolling
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

// When the button is clicked, scroll to the top
topBtn.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});