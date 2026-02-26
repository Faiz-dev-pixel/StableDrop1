// ========================================
// TERMS & CONDITIONS PAGE FUNCTIONALITY
// ========================================

/**
 * Update the state of the Continue button
 * Button is enabled only when all three checkboxes are checked
 */
function updateButtonState() {
    const termsCheckbox = document.getElementById('termsCheckbox');
    const privacyCheckbox = document.getElementById('privacyCheckbox');
    const riskCheckbox = document.getElementById('riskCheckbox');
    const continueBtn = document.getElementById('continueBtn');

    if (termsCheckbox && privacyCheckbox && riskCheckbox && continueBtn) {
        // Enable button only if all three checkboxes are checked
        const allChecked = termsCheckbox.checked && privacyCheckbox.checked && riskCheckbox.checked;
        continueBtn.disabled = !allChecked;
    }
}

/**
 * Handle the continue button click
 * Saves user agreement and redirects to profile page
 */
function handleContinue() {
    console.log('handleContinue called');
    
    // Add visual feedback
    const continueBtn = document.getElementById('continueBtn');
    const originalText = continueBtn.textContent;
    continueBtn.textContent = 'Redirecting...';
    continueBtn.disabled = true;
    
    // Save agreement status to localStorage
    try {
        const userData = {
            agreedToTerms: true,
            agreedDate: new Date().toISOString()
        };
        localStorage.setItem('userData', JSON.stringify(userData));
    } catch (e) {
        console.log('Error saving to localStorage:', e);
    }

    // Redirect to profile page after a brief delay
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 500);
}

/**
 * Smooth scrolling to table of contents links
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    // Initialize button state on page load
    updateButtonState();

    // Add change event listeners to checkboxes
    const termsCheckbox = document.getElementById('termsCheckbox');
    const privacyCheckbox = document.getElementById('privacyCheckbox');
    const riskCheckbox = document.getElementById('riskCheckbox');

    if (termsCheckbox) termsCheckbox.addEventListener('change', updateButtonState);
    if (privacyCheckbox) privacyCheckbox.addEventListener('change', updateButtonState);
    if (riskCheckbox) riskCheckbox.addEventListener('change', updateButtonState);

    // Add smooth scroll behavior to TOC navigation
    const tocLinks = document.querySelectorAll('.toc-nav a');
    
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Add highlight effect
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Add temporary highlight to the section
                const originalBg = targetElement.style.backgroundColor;
                targetElement.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
                setTimeout(() => {
                    targetElement.style.backgroundColor = originalBg;
                }, 1000);
            }
        });
    });
});
