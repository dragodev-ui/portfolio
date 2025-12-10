// Modern Welcome Banner
window.addEventListener('load', function() {
// Create banner div
const banner = document.createElement('div');
banner.innerText = "Welcome To Drago's Portfolio";
banner.className = 'welcome-banner';
document.body.appendChild(banner);

// Show banner
setTimeout(() => {
    banner.classList.add('show');
}, 100);

// Hide after 4 seconds
setTimeout(() => {
    banner.classList.remove('show');
    // Remove from DOM after transition
    setTimeout(() => banner.remove(), 500);
}, 4000);

});