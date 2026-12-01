document.addEventListener("DOMContentLoaded", () => {
  // --- 0. THEME TOGGLE LOGIC ---
  const themeToggleBtns = document.querySelectorAll('.theme-toggle');
  
  const updateThemeIcons = (theme) => {
    themeToggleBtns.forEach(btn => {
      if (theme === 'light') {
        // Moon icon (to switch back to dark)
        btn.innerHTML = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
      } else {
        // Sun icon (to switch to light)
        btn.innerHTML = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
      }
    });
  };

  // Set initial icons
  const currentTheme = document.documentElement.getAttribute('data-theme');
  updateThemeIcons(currentTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });

  // --- 1. RENDER DYNAMIC VISION CONTENT ---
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
    const dateInput = document.getElementById("event-date");
    
    // Force the date picker to open when tapped on mobile
    if (dateInput) {
      dateInput.addEventListener('click', function() {
        if (typeof this.showPicker === 'function') {
          try {
            this.showPicker();
          } catch (e) {
            this.focus(); 
          }
        } else {
          this.focus();
        }
      });
    }
    
    // Set minimum date to 7 days from today
    const today = new Date();
    today.setDate(today.getDate() + 7); 
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const minDateString = `${yyyy}-${mm}-${dd}`;
    dateInput.setAttribute("min", minDateString);

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const eventType = document.getElementById("event-type").value;
      const eventDate = dateInput.value;
      const message = document.getElementById("message").value.trim();

      // Validation
      const nameRegex = /^[A-Za-z\s]+$/;
      if (!nameRegex.test(name)) {
        alert("Please enter a valid Full Name (letters and spaces only).");
        return;
      }

      const phoneRegex = /^\+?[0-9]{10,15}$/;
      if (!phoneRegex.test(phone)) {
        alert("Please enter a valid Phone Number (numbers and optional + at the start).");
        return;
      }

      const selectedDate = new Date(eventDate);
      const minDate = new Date(minDateString);
      selectedDate.setHours(0,0,0,0);
      minDate.setHours(0,0,0,0);

      if (selectedDate < minDate) {
        alert("Please select a date at least 7 days in advance so we have time to prepare for your event.");
        return;
      }

      // Construct WhatsApp Message
      const whatsappNumber = typeof CONFIG !== 'undefined' ? CONFIG.WHATSAPP_NUMBER : "919594313345";
      let whatsappMessage = `Hello Kotian Events, I would like to book an event.%0A%0A`;
      whatsappMessage += `*Name:* ${name}%0A`;
      whatsappMessage += `*Phone:* ${phone}%0A`;
      if (email) whatsappMessage += `*Email:* ${email}%0A`;
      whatsappMessage += `*Event Type:* ${eventType}%0A`;
      whatsappMessage += `*Date:* ${eventDate}%0A`;
      if (message) whatsappMessage += `*Details:* ${message}%0A`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      window.location.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    });
  }
});