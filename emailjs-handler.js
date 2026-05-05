// EmailJS Contact Form Handler
// This handles the contact form submission

const SERVICE_ID = 'service_dxjz7mk';
const TEMPLATE_ID = 'template_1dmxyqy';
const PUBLIC_KEY = 'Tv6C5WpdSf3GQzWBb';

// Function to send email using EmailJS
async function sendEmail(formData) {
  try {
    const emailjsURL = `https://api.emailjs.com/api/v1.0/email/send`;
    
    const payload = {
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: {
        name: formData.name,
        email: formData.email,
        message: formData.message
      }
    };

    const response = await fetch(emailjsURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status} ${errorText}`.trim());
    }

    const resultText = await response.text();
    console.log('Email sent successfully:', resultText || 'OK');
    return { success: true, data: resultText || 'OK' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
}

// Initialize contact form
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const statusMessage = document.getElementById('statusMessage');

  if (!contactForm) {
    console.warn('Contact form not found');
    return;
  }

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const nameInput = contactForm.querySelector('input[name="name"]');
    const emailInput = contactForm.querySelector('input[name="email"]');
    const messageInput = contactForm.querySelector('textarea[name="message"]');

    // Validate form
    if (!nameInput?.value || !emailInput?.value || !messageInput?.value) {
      statusMessage.textContent = document.documentElement.lang === 'ar'
        ? '✗ يرجى ملء جميع الحقول'
        : '✗ Please fill all fields';
      statusMessage.className = 'status-message error';
      return;
    }

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = document.documentElement.lang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
    statusMessage.textContent = '';
    statusMessage.className = 'status-message';

    // Send email
    const formData = {
      name: nameInput.value,
      email: emailInput.value,
      message: messageInput.value
    };

    const result = await sendEmail(formData);

    if (result.success) {
      // Success message
      statusMessage.textContent = document.documentElement.lang === 'ar'
        ? '✓ تم إرسال رسالتك بنجاح!'
        : '✓ Message sent successfully!';
      statusMessage.className = 'status-message success';

      // Reset form
      contactForm.reset();

      // Clear success message after 5 seconds
      setTimeout(() => {
        statusMessage.textContent = '';
        statusMessage.className = 'status-message';
      }, 5000);
    } else {
      // Error message
      statusMessage.textContent = document.documentElement.lang === 'ar'
        ? '✗ حدث خطأ أثناء الإرسال. حاول مرة أخرى.'
        : '✗ Error sending message. Please try again.';
      statusMessage.className = 'status-message error';
    }

    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContactForm);
} else {
  initContactForm();
}
