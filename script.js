document.addEventListener("DOMContentLoaded", () => {
  // --- 1. RENDER DYNAMIC CONTENT ---
  if (typeof siteData !== 'undefined') {
    const visionText = document.getElementById('vision-text-container');
    if (visionText) {
      visionText.innerHTML = `
        <h2>${siteData.vision.title}</h2>
        <p>${siteData.vision.paragraph1}</p>
        <p>${siteData.vision.paragraph2}</p>
      `;
    }

    const visionStats = document.getElementById('vision-stats-container');
    if (visionStats) {
      visionStats.innerHTML = siteData.stats.map(stat => `
        <div class="stat-line">
          <span class="gold-text">${stat.num}</span>
          <span>${stat.text}</span>
        </div>
      `).join('');
    }

    const serviceList = document.getElementById('service-list-container');
    if (serviceList) {
      serviceList.innerHTML = siteData.services.map(service => {
        const imagesHtml = service.imgs.map((imgSrc, index) => `
          <img src="${imgSrc}" alt="${service.alt}" class="${index === 0 ? 'active' : ''}">
        `).join('');

        return `
          <div class="service-row">
            <div class="service-number">${service.num}</div>
            <div class="service-details">
              <h3>${service.title}</h3>
              <p>${service.desc}</p>
            </div>
            <div class="service-image">
              ${imagesHtml}
            </div>
          </div>
        `;
      }).join('');

      const rows = document.querySelectorAll('.service-row');
      let currentRow = 0;
      let rowInterval;

      const showRow = (index) => {
        rows.forEach(row => row.classList.remove('active'));
        currentRow = (index + rows.length) % rows.length;
        rows[currentRow].classList.add('active');
      };

      if (rows.length > 0) {
        showRow(0);
        rowInterval = setInterval(() => {
          showRow(currentRow + 1);
        }, 5000);

        const prevBtn = document.getElementById('service-prev');
        const nextBtn = document.getElementById('service-next');

        const resetRowInterval = () => {
          clearInterval(rowInterval);
          rowInterval = setInterval(() => {
            showRow(currentRow + 1);
          }, 5000);
        };

        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            showRow(currentRow - 1);
            resetRowInterval();
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            showRow(currentRow + 1);
            resetRowInterval();
          });
        }
      }
    }
  }

  // --- 2. NAVBAR SCROLL EFFECT ---
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
  }

  // --- 3. MOBILE MENU TOGGLE ---
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      mobileMenu.classList.toggle("active");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        mobileMenu.classList.remove("active");
      });
    });
  }

  // --- 4. BOOKING FORM SUBMISSION & VALIDATION ---
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    
    // Set minimum date to 7 days from today
    const dateInput = document.getElementById("event-date");
        // FIX FOR MOBILE: Force the date picker to open when tapped
    if (dateInput) {
      dateInput.addEventListener('click', function() {
        // showPicker() is the modern way to force the calendar open on mobile
        if (typeof this.showPicker === 'function') {
          try {
            this.showPicker();
          } catch (e) {
            // Fallback for browsers that block showPicker()
            this.focus(); 
          }
        } else {
          this.focus();
        }
      });
    }
    const today = new Date();
    today.setDate(today.getDate() + 7); 
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const minDateString = `${yyyy}-${mm}-${dd}`;
    
    dateInput.setAttribute("min", minDateString);

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Gather values
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const eventType = document.getElementById("event-type").value;
      const eventDate = dateInput.value;
      const message = document.getElementById("message").value.trim();

      // --- JavaScript Validation (Fallback & Better UX) ---
      
      // 1. Name Validation: Only letters and spaces
      const nameRegex = /^[A-Za-z\s]+$/;
      if (!nameRegex.test(name)) {
        alert("Please enter a valid Full Name (letters and spaces only).");
        return;
      }

      // 2. Phone Validation: Optional + followed by 10-15 digits
      const phoneRegex = /^\+?[0-9]{10,15}$/;
      if (!phoneRegex.test(phone)) {
        alert("Please enter a valid Phone Number (numbers and optional + at the start).");
        return;
      }

      // 3. Date Validation: At least 7 days in advance
      const selectedDate = new Date(eventDate);
      const minDate = new Date(minDateString);
      selectedDate.setHours(0,0,0,0);
      minDate.setHours(0,0,0,0);

      if (selectedDate < minDate) {
        alert("Please select a date at least 7 days in advance so we have time to prepare for your event.");
        return;
      }

      // --- Construct the WhatsApp Message ---
      const whatsappNumber = typeof CONFIG !== 'undefined' ? CONFIG.WHATSAPP_NUMBER : "919594313345";

      let whatsappMessage = `Hello Kotian Events, I would like to book an event.%0A%0A`;
      whatsappMessage += `*Name:* ${name}%0A`;
      whatsappMessage += `*Phone:* ${phone}%0A`;
      if (email) whatsappMessage += `*Email:* ${email}%0A`;
      whatsappMessage += `*Event Type:* ${eventType}%0A`;
      whatsappMessage += `*Date:* ${eventDate}%0A`;
      if (message) whatsappMessage += `*Details:* ${message}%0A`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // Redirect to WhatsApp directly (No blank new tab)
      window.location.href = whatsappUrl;
      
      // Optionally reset the form (though the page will redirect away)
      // bookingForm.reset();
    });
  }
});