/* ========================================
   STORE SETUP FORM LOGIC
   ======================================== */

let currentStepIndex = 1;
const totalSteps = 6;

// Character counter for textareas
const textareaCounters = {
    storeDescription: 'charCount',
    storeBio: 'bioCharCount',
    shippingPolicy: 'shipCharCount',
    returnsPolicy: 'returnCharCount'
};

// Initialize character counters
document.addEventListener('DOMContentLoaded', function() {
    initializeCharCounters();
    updateProgressBar();
});

function initializeCharCounters() {
    Object.keys(textareaCounters).forEach(textareaId => {
        const textarea = document.getElementById(textareaId);
        if (textarea) {
            textarea.addEventListener('input', function() {
                updateCharCount(textareaId);
            });
            updateCharCount(textareaId);
        }
    });
}

function updateCharCount(textareaId) {
    const textarea = document.getElementById(textareaId);
    const counterId = textareaCounters[textareaId];
    const counter = document.getElementById(counterId);
    
    if (textarea && counter) {
        counter.textContent = textarea.value.length;
    }
}

function nextStep() {
    if (validateStep(currentStepIndex)) {
        if (currentStepIndex < totalSteps) {
            currentStepIndex++;
            updateFormDisplay();
        }
    } else {
        showValidationError();
    }
}

function previousStep() {
    if (currentStepIndex > 1) {
        currentStepIndex--;
        updateFormDisplay();
    }
}

function updateFormDisplay() {
    // Hide all steps
    for (let i = 1; i <= totalSteps; i++) {
        document.getElementById(`step${i}`).classList.remove('active');
    }
    
    // Show current step
    document.getElementById(`step${currentStepIndex}`).classList.add('active');
    
    // Update progress bar
    updateProgressBar();
    
    // Update button visibility
    updateButtons();
    
    // Update review if on final step
    if (currentStepIndex === totalSteps) {
        populateReview();
    }
    
    // Scroll to top of form
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgressBar() {
    const percentage = (currentStepIndex / totalSteps) * 100;
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('currentStep').textContent = currentStepIndex;
}

function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (currentStepIndex === 1) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'block';
    }
    
    if (currentStepIndex === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

function validateStep(stepIndex) {
    const requiredFields = getRequiredFieldsForStep(stepIndex);
    
    for (let fieldId of requiredFields) {
        const field = document.getElementById(fieldId);
        if (field) {
            if (field.type === 'checkbox') {
                if (!field.checked) return false;
            } else if (field.tagName === 'SELECT' || field.type === 'text' || field.type === 'email' || field.type === 'tel' || field.tagName === 'TEXTAREA') {
                if (field.value.trim() === '') return false;
            }
        }
    }
    
    // Special validation for store URL (alphanumeric and hyphens only)
    if (stepIndex === 1) {
        const storeUrl = document.getElementById('storeUrl').value;
        if (!/^[a-z0-9-]+$/.test(storeUrl)) {
            alert('Store URL must contain only lowercase letters, numbers, and hyphens.');
            return false;
        }
    }
    
    return true;
}

function getRequiredFieldsForStep(stepIndex) {
    const requiredFields = {
        1: ['storeName', 'storeUrl', 'storeDescription', 'storeCategory'],
        2: ['ownerName', 'businessType', 'ownerEmail', 'ownerPhone'],
        3: ['country', 'state', 'city', 'address', 'zipcode'],
        4: ['storeBio'],
        5: ['shippingPolicy', 'returnsPolicy'],
        6: ['agreeTerms']
    };
    
    return requiredFields[stepIndex] || [];
}

function showValidationError() {
    alert('Please fill in all required fields on this step.');
}

function populateReview() {
    // Store information
    document.getElementById('reviewStoreName').textContent = document.getElementById('storeName').value || '-';
    document.getElementById('reviewStoreUrl').textContent = 'stabledrop.com/stores/' + (document.getElementById('storeUrl').value || '-');
    document.getElementById('reviewOwnerName').textContent = document.getElementById('ownerName').value || '-';
    document.getElementById('reviewEmail').textContent = document.getElementById('ownerEmail').value || '-';
    document.getElementById('reviewCategory').textContent = document.getElementById('storeCategory').value || '-';
    
    // Location
    const city = document.getElementById('city').value || '-';
    const country = document.getElementById('country').value || '-';
    document.getElementById('reviewLocation').textContent = `${city}, ${country}`;
}

function handleStoreSubmit(event) {
    event.preventDefault();
    
    if (!validateStep(totalSteps)) {
        showValidationError();
        return;
    }
    
    // Collect form data
    const formData = new FormData(document.getElementById('storeSetupForm'));
    const storeData = {
        storeName: formData.get('storeName'),
        storeUrl: formData.get('storeUrl'),
        storeDescription: formData.get('storeDescription'),
        storeCategory: formData.get('storeCategory'),
        ownerName: formData.get('ownerName'),
        businessType: formData.get('businessType'),
        taxId: formData.get('taxId'),
        ownerEmail: formData.get('ownerEmail'),
        ownerPhone: formData.get('ownerPhone'),
        country: formData.get('country'),
        state: formData.get('state'),
        city: formData.get('city'),
        address: formData.get('address'),
        zipcode: formData.get('zipcode'),
        primaryColor: formData.get('primaryColor'),
        secondaryColor: formData.get('secondaryColor'),
        storeBio: formData.get('storeBio'),
        shippingPolicy: formData.get('shippingPolicy'),
        returnsPolicy: formData.get('returnsPolicy'),
        paymentMethods: formData.getAll('paymentMethods'),
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage (in a real app, this would be sent to a server)
    localStorage.setItem('storeData', JSON.stringify(storeData));
    
    // Log the data (for development purposes)
    console.log('Store Created Successfully!', storeData);
    
    // Show success message and redirect
    showSuccessMessage(storeData);
}

function showSuccessMessage(storeData) {
    // Create a success modal/alert
    const successMessage = `
    ✓ Store Created Successfully!
    
    Your store "${storeData.storeName}" has been created successfully!
    
    Store URL: stabledrop.com/stores/${storeData.storeUrl}
    Owner: ${storeData.ownerName}
    Email: ${storeData.ownerEmail}
    
    A confirmation email has been sent to ${storeData.ownerEmail}
    
    You will be redirected to your store dashboard in 5 seconds...
    `;
    
    alert(successMessage);
    
    // Redirect to store designer after 2 seconds
    setTimeout(() => {
        window.location.href = `store-designer.html?storeId=${storeData.storeUrl}`;
    }, 2000);
}

// Prevent special characters in store URL
document.addEventListener('DOMContentLoaded', function() {
    const storeUrlInput = document.getElementById('storeUrl');
    if (storeUrlInput) {
        storeUrlInput.addEventListener('input', function() {
            this.value = this.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
        });
    }
});
