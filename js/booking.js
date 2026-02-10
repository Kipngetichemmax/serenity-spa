// ==========================================================================
// BOOKING FORM HANDLER
// ==========================================================================

const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');
const dateInput = document.getElementById('date');

// Set minimum date to today
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Set maximum date to 3 months from now
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);
}

// Form submission
if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate form
        if (!validateBookingForm()) {
            return;
        }
        
        // Get form data
        const formData = new FormData(bookingForm);
        const bookingData = {
            service: formData.get('service'),
            date: formData.get('date'),
            time: formData.get('time'),
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            notes: formData.get('notes')
        };
        
        // Show loading state
        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        
        try {
            // In production, this would send to your backend API
            // For now, simulate API call
            await simulateBookingSubmission(bookingData);
            
            // Show success message
            successMessage.classList.add('show');
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Reset form
            bookingForm.reset();
            
            // Log to console (for demo purposes)
            console.log('Booking submitted:', bookingData);
            
            // Send confirmation email (in production)
            // await sendConfirmationEmail(bookingData);
            
        } catch (error) {
            alert('Sorry, there was an error processing your booking. Please try again or call us at +254 700 123 456');
            console.error('Booking error:', error);
        } finally {
            // Reset button state
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// Validate booking form
function validateBookingForm() {
    const service = document.getElementById('service');
    const date = document.getElementById('date');
    const time = document.getElementById('time');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    
    // Validate service
    if (!service.value) {
        showFieldError(service, 'Please select a service');
        isValid = false;
    }
    
    // Validate date
    if (!date.value) {
        showFieldError(date, 'Please select a date');
        isValid = false;
    } else {
        const selectedDate = new Date(date.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showFieldError(date, 'Please select a future date');
            isValid = false;
        }
        
        // Check if selected date is Sunday (optional - adjust based on business hours)
        // if (selectedDate.getDay() === 0) {
        //     showFieldError(date, 'We have limited hours on Sundays. Please call to confirm availability.');
        //     isValid = false;
        // }
    }
    
    // Validate time
    if (!time.value) {
        showFieldError(time, 'Please select a time');
        isValid = false;
    }
    
    // Validate first name
    if (!firstName.value.trim()) {
        showFieldError(firstName, 'First name is required');
        isValid = false;
    }
    
    // Validate last name
    if (!lastName.value.trim()) {
        showFieldError(lastName, 'Last name is required');
        isValid = false;
    }
    
    // Validate email
    if (!email.value.trim()) {
        showFieldError(email, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showFieldError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    if (!phone.value.trim()) {
        showFieldError(phone, 'Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone.value)) {
        showFieldError(phone, 'Please enter a valid phone number');
        isValid = false;
    }
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#c0392b';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.25rem';
    
    field.parentElement.appendChild(errorDiv);
    
    // Remove error on input
    field.addEventListener('input', () => {
        field.classList.remove('error');
        const error = field.parentElement.querySelector('.error-message');
        if (error) error.remove();
    }, { once: true });
}

// Email validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Phone validation
function isValidPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10 && cleaned.length <= 13;
}

// Simulate booking submission (replace with actual API call in production)
function simulateBookingSubmission(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // In production, this would be:
            // fetch('/api/bookings', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // })
            resolve({ success: true, bookingId: generateBookingId() });
        }, 1500);
    });
}

// Generate booking ID (for demo)
function generateBookingId() {
    return 'BK' + Date.now().toString(36).toUpperCase();
}

// ==========================================================================
// DATE & TIME HELPERS
// ==========================================================================

// Disable Sundays (optional - adjust based on business hours)
if (dateInput) {
    dateInput.addEventListener('input', (e) => {
        const selectedDate = new Date(e.target.value);
        
        // Example: Disable Sundays
        // if (selectedDate.getDay() === 0) {
        //     alert('We have limited hours on Sundays. Please call us to book or choose another day.');
        //     e.target.value = '';
        // }
    });
}

// Format date for display
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Format time for display
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// ==========================================================================
// PHONE NUMBER FORMATTING
// ==========================================================================

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        // Auto-format for Kenyan numbers
        if (value.startsWith('254')) {
            // Format as +254 XXX XXX XXX
            if (value.length > 3) {
                value = '+254 ' + value.substring(3);
            }
        } else if (value.startsWith('0')) {
            // Format as 0XXX XXX XXX
            if (value.length > 4) {
                value = value.substring(0, 4) + ' ' + value.substring(4);
            }
            if (value.length > 8) {
                value = value.substring(0, 8) + ' ' + value.substring(8);
            }
        }
        
        e.target.value = value;
    });
}

// ==========================================================================
// INTEGRATION NOTES FOR PRODUCTION
// ==========================================================================

/*
TO INTEGRATE WITH YOUR BACKEND:

1. BOOKING API ENDPOINT:
   - Create POST endpoint: /api/bookings
   - Accept booking data as JSON
   - Validate data server-side
   - Store in database
   - Return booking confirmation

2. EMAIL CONFIRMATION:
   - Use email service (SendGrid, Mailgun, AWS SES)
   - Send confirmation to customer
   - Send notification to staff
   - Include booking details, cancellation policy

3. SMS CONFIRMATION (optional):
   - Use SMS service (Twilio, Africa's Talking)
   - Send booking reminder 24 hours before
   - Send "on the way" reminder 1 hour before

4. CALENDAR INTEGRATION:
   - Integrate with Google Calendar API
   - Or use scheduling service like Calendly
   - Check availability in real-time
   - Block booked time slots

5. PAYMENT PROCESSING (optional):
   - Integrate MPESA for deposits
   - Use Stripe/PayPal for card payments
   - Require deposit for high-value services

EXAMPLE API INTEGRATION:

async function submitBooking(bookingData) {
    const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': getCsrfToken() // If using CSRF protection
        },
        body: JSON.stringify(bookingData)
    });
    
    if (!response.ok) {
        throw new Error('Booking failed');
    }
    
    return await response.json();
}

*/

console.log('Booking system initialized');
