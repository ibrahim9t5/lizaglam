// ===== Lizelle - Load Site Settings =====
(async function() {
  try {
    const res = await fetch('/api/settings.php');
    const s = await res.json();

    // Contact page specific elements
    const emailDisplay = document.getElementById('contact-email-display');
    const phoneDisplay = document.getElementById('contact-phone-display');
    const hoursDisplay = document.getElementById('contact-hours-display');
    const addressDisplay = document.getElementById('contact-address-display');

    if (emailDisplay) emailDisplay.textContent = s.email || '';
    if (phoneDisplay) phoneDisplay.innerHTML = (s.phone || '') + '<br>' + (s.address || '');
    if (hoursDisplay) hoursDisplay.innerHTML = (s.hours || '').replace(/\n/g, '<br>');
    if (addressDisplay) addressDisplay.innerHTML = (s.address || '').replace(/\n/g, '<br>');

    // Footer contact info (all pages)
    const footerInfo = document.getElementById('footer-contact-info');
    if (footerInfo) {
      footerInfo.innerHTML = 'Email: ' + (s.email || '') + '<br>Phone: ' + (s.phone || '') + '<br>' + (s.address || '');
    }

    // WhatsApp link (all pages)
    const waLink = document.getElementById('whatsapp-link');
    if (waLink && s.whatsapp) {
      waLink.href = 'https://wa.me/' + s.whatsapp;
      waLink.style.display = '';
    }

    // Social links (all pages)
    const fbLink = document.getElementById('social-fb');
    const igLink = document.getElementById('social-ig');
    if (fbLink && s.facebook_url) fbLink.href = s.facebook_url;
    if (igLink && s.instagram_url) igLink.href = s.instagram_url;
  } catch (e) {
    console.error('Failed to load settings:', e);
  }
})();
