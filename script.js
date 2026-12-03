
"use strict";

// ==================================
// HIDDEN WONDERS OF BUSAN
// MAIN JAVASCRIPT
// ==================================

const CONTACT_EMAIL = "saugatsubei1996@gmail.com";
const CONTACT_PHONE = "+82 10-7261-9230";

// ==================================
// PAGE NAVIGATION
// ==================================

window.showPage = function (pageName) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(function (page) {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageName);

  if (!selectedPage) {
    console.error("Page not found: " + pageName);
    return;
  }

  selectedPage.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(function (button) {
    button.classList.remove("active");
  });

  const activeButton = document.querySelector(
    '.nav-link[onclick="showPage(\'' + pageName + '\')"]'
  );

  if (activeButton) {
    activeButton.classList.add("active");
  }

  const nav = document.getElementById("mainNav");

  if (nav) {
    nav.classList.remove("open");
  }

  const menuButton = document.getElementById("menuToggle");

  if (menuButton) {
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

// ==================================
// MOBILE MENU
// ==================================

window.toggleMenu = function () {
  const nav = document.getElementById("mainNav");
  const button = document.getElementById("menuToggle");

  if (!nav || !button) return;

  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");

  button.textContent = isOpen ? "✕" : "☰";
  button.setAttribute("aria-expanded", String(isOpen));
};

// ==================================
// ITINERARY DAY SWITCHING
// ==================================

window.showDay = function (dayNumber) {
  const day1 = document.getElementById("day1");
  const day2 = document.getElementById("day2");

  const tabs = document.querySelectorAll(".day-tab");

  if (!day1 || !day2) return;

  day1.classList.add("hidden");
  day2.classList.add("hidden");

  tabs.forEach(function (tab) {
    tab.classList.remove("selected");
  });

  if (Number(dayNumber) === 1) {
    day1.classList.remove("hidden");

    if (tabs[0]) {
      tabs[0].classList.add("selected");
    }
  } else if (Number(dayNumber) === 2) {
    day2.classList.remove("hidden");

    if (tabs[1]) {
      tabs[1].classList.add("selected");
    }
  }
};

// ==================================
// PAGE INITIALIZATION
// ==================================

document.addEventListener("DOMContentLoaded", function () {

  // Contact information
  const emailDisplay = document.getElementById("emailDisplay");
  const phoneDisplay = document.getElementById("phoneDisplay");

  if (emailDisplay) {
    emailDisplay.textContent = CONTACT_EMAIL;
  }

  if (phoneDisplay) {
    phoneDisplay.textContent = CONTACT_PHONE;
  }

  // Current year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Prevent selecting a past date
  const dateInput = document.getElementById("tourDate");

  if (dateInput) {
    const today = new Date();

    const localToday = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    )
      .toISOString()
      .split("T")[0];

    dateInput.min = localToday;
  }

  // ==================================
  // DIRECT BOOKING ENQUIRY
  // USING FORMSUBMIT
  // ==================================

  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {
    bookingForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const message = document.getElementById("formHelp");

      const submitButton = bookingForm.querySelector(
        'button[type="submit"]'
      );

      const formData = new FormData(bookingForm);

      formData.append(
        "_subject",
        "New Hidden Wonders of Busan Tour Enquiry"
      );

      formData.append("_template", "table");
      formData.append("_captcha", "false");

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending enquiry...";
      }

      if (message) {
        message.textContent = "Sending your enquiry. Please wait...";
      }

      try {
        const response = await fetch(
          "https://formsubmit.co/ajax/" +
          encodeURIComponent(CONTACT_EMAIL),
          {
            method: "POST",
            headers: {
              "Accept": "application/json"
            },
            body: formData
          }
        );

        const result = await response.json();

        if (
          !response.ok ||
          result.success === "false" ||
          result.success === false
        ) {
          throw new Error(
            result.message || "Unable to send your enquiry."
          );
        }

        bookingForm.reset();

        if (message) {
          message.textContent =
            "Thank you! Your enquiry has been submitted successfully. We will contact you by email. Your booking is not confirmed yet.";
        }

      } catch (error) {
        console.error("Booking enquiry error:", error);

        if (message) {
          message.textContent =
            "Sorry, your enquiry could not be sent. Please try again or email " +
            CONTACT_EMAIL + ".";
        }

      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "Send enquiry →";
        }
      }
    });
  }

  console.log(
    "Hidden Wonders of Busan website loaded successfully."
  );

});
