/**
 * Cognifyz Technologies - Web Developer Internship
 * Level 3, Task 2: Internship Landing Page Actions
 * 
 * Study this script to see how form validation, modal state management,
 * and page scrolling triggers are written in Javascript.
 */

document.addEventListener("DOMContentLoaded", () => {
    initLandingNav();
    initApplyModal();
    initInquiryForm();
});

// ==========================================
// 1. MOBILE NAVIGATION MENU
// ==========================================
function initLandingNav() {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const links = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        mainNav.classList.toggle("active");
    });

    // Close mobile nav drawer when clicking any anchor link
    links.forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
        });
    });

    // Close navigation menu if clicked outside
    document.addEventListener("click", (e) => {
        const isClickInside = mainNav.contains(e.target) || menuToggle.contains(e.target);
        if (!isClickInside && mainNav.classList.contains("active")) {
            mainNav.classList.remove("active");
        }
    });
}

// ==========================================
// 2. APPLICATION MODAL & SUBMISSION (CTA)
// ==========================================
function initApplyModal() {
    const openModalBtns = document.querySelectorAll(".open-modal-btn");
    const applyModal = document.getElementById("applyModal");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    const applyForm = document.getElementById("applyForm");
    const successScreen = document.getElementById("successScreen");
    const successCloseBtn = document.getElementById("successCloseBtn");

    // Helper: Show modal
    function openModal() {
        // Reset form states
        applyForm.reset();
        applyForm.style.display = "flex";
        successScreen.style.display = "none";
        
        // Add active class to fade in modal
        applyModal.classList.add("active");
        document.body.style.overflow = "hidden"; // Disable background scrolling
    }

    // Helper: Close modal
    function closeModal() {
        applyModal.classList.remove("active");
        document.body.style.overflow = ""; // Re-enable background scrolling
    }

    // Attach click events to all "Apply Now" CTA buttons
    openModalBtns.forEach(btn => {
        btn.addEventListener("click", openModal);
    });

    // Close buttons click events
    modalCloseBtn.addEventListener("click", closeModal);
    successCloseBtn.addEventListener("click", closeModal);

    // Close when clicking modal backdrop
    applyModal.addEventListener("click", (e) => {
        if (e.target === applyModal) {
            closeModal();
        }
    });

    // Handle Application Form Submit
    window.handleApplySubmit = (event) => {
        event.preventDefault(); // Stop standard reload
        
        // Perform input validations
        const name = document.getElementById("appName").value.trim();
        const email = document.getElementById("appEmail").value.trim();
        const github = document.getElementById("appGithub").value.trim();
        const reason = document.getElementById("appReason").value.trim();
        const confirmCheck = document.getElementById("appConfirm").checked;

        if (!name || !email || !github || !reason || !confirmCheck) {
            alert("Please fill in all required fields.");
            return;
        }

        // Hide form and display Success Screen inside the modal card with transition
        applyForm.style.display = "none";
        successScreen.style.display = "flex";
    };
}

// ==========================================
// 3. FOOTER INQUIRY FORM
// ==========================================
function initInquiryForm() {
    const inqForm = document.getElementById("inquiryForm");
    const inqFeedback = document.getElementById("inquiryFeedback");

    window.handleInquirySubmit = (event) => {
        event.preventDefault(); // Stop standard reload

        const name = document.getElementById("inqName").value.trim();
        const email = document.getElementById("inqEmail").value.trim();
        const message = document.getElementById("inqMsg").value.trim();

        if (name && email && message) {
            inqFeedback.textContent = `Thanks ${name}! Your inquiry was sent. We will respond shortly.`;
            inqFeedback.className = "inquiry-feedback success";
            
            // Clear inputs
            inqForm.reset();

            // Clear feedback banner after 4 seconds
            setTimeout(() => {
                inqFeedback.textContent = "";
                inqFeedback.className = "inquiry-feedback";
            }, 4000);
        }
    };
}
