document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle Functionality ---
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.querySelector('nav');
    const mainNavList = document.getElementById('main-nav-list'); // Get the ul element

    // Function to close menu
    const closeMenu = () => {
        mainNav.classList.remove('active');
        mobileMenuToggle.textContent = '☰'; // Reset icon to hamburger
        // Also remove fixed positioning if you added it for overlay
        document.body.style.overflow = ''; 
    };

    // Toggle menu visibility when hamburger icon is clicked
    mobileMenuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        if (mainNav.classList.contains('active')) {
            mobileMenuToggle.textContent = '✕'; // Change to close icon
            // Optional: Prevent scrolling when menu is open
            document.body.style.overflow = 'hidden'; 
        } else {
            closeMenu();
        }
    });

    // Close menu when a navigation link is clicked
    mainNavList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (event) => {
            // Smooth scroll to the section
            event.preventDefault(); // Prevent default jump
            const targetId = event.target.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
            
            // Close the mobile menu after clicking a link
            if (mainNav.classList.contains('active')) {
                closeMenu();
            }
        });
    });

    // --- Hero Section Buttons Smooth Scroll ---
    const viewFastFoodBtn = document.getElementById('view-fast-food-btn');
    const viewSweetsBtn = document.getElementById('view-sweets-btn');

    viewFastFoodBtn.addEventListener('click', () => {
        document.getElementById('fast-food-menu').scrollIntoView({
            behavior: 'smooth'
        });
    });

    viewSweetsBtn.addEventListener('click', () => {
        document.getElementById('sweet-delights-menu').scrollIntoView({
            behavior: 'smooth'
        });
    });


    // --- Simple Order Form Submission Handler ---
    const orderForm = document.getElementById('order-form');

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop the form from submitting normally

        // Get form values
        const name = document.getElementById('customer-name').value;
        const phone = document.getElementById('customer-phone').value;
        const email = document.getElementById('customer-email').value;
        const orderDetails = document.getElementById('order-details').value;
        const deliveryAddress = document.getElementById('delivery-address').value;

        // Basic validation
        if (!name || !phone || !orderDetails) {
            alert("Please fill in your Name, Phone Number, and Order Details.");
            return;
        }

        // Construct a message for the alert
        let message = `Thank you, ${name}!\nYour order has been received:\n\n`;
        message += `Order: ${orderDetails}\n`;
        message += `Phone: ${phone}\n`;
        if (email) message += `Email: ${email}\n`;
        if (deliveryAddress) message += `Delivery Address: ${deliveryAddress}\n`;
        message += `\nWe will call you shortly from Audrey's Delights to confirm your order and delivery to Delta State.`;

        alert(message);
        
        // Clear the form fields
        orderForm.reset();
    });
});