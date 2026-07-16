/**
 * Cognifyz Technologies - Web Developer Internship
 * Level 2, Task 2.2: Mobile Hamburger Menu collapsing logic
 * 
 * This script handles expanding/collapsing the navigation links panel on smaller screen viewports.
 */

document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
});

function initMobileNav() {
    const hamburgerToggle = document.getElementById("hamburgerToggle");
    const navLinks = document.getElementById("navLinks");
    const links = document.querySelectorAll(".nav-link");

    // Toggle navigation drawer on click
    hamburgerToggle.addEventListener("click", (e) => {
        // Stop click from bubbling up
        e.stopPropagation();
        
        // Toggle the active class which rotates hamburger bars and changes max-height of links drawer
        hamburgerToggle.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    // Close navigation menu drawer when any link is selected
    links.forEach(link => {
        link.addEventListener("click", () => {
            hamburgerToggle.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    // Close navigation menu if clicked outside the navbar elements
    document.addEventListener("click", (e) => {
        const isClickInsideNavbar = navLinks.contains(e.target) || hamburgerToggle.contains(e.target);
        
        if (!isClickInsideNavbar && navLinks.classList.contains("active")) {
            hamburgerToggle.classList.remove("active");
            navLinks.classList.remove("active");
        }
    });
}
