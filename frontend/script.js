// API Configuration - Task 10: Configure with actual API endpoint
const API_ENDPOINT = 'https://gtu59y64c6.execute-api.us-east-2.amazonaws.com/prod/messages';

// DOM elements
let leaveNoteBtn, messageModal, messageInput, submitBtn, cancelBtn, charCounter, feedbackMessage;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    leaveNoteBtn = document.getElementById('leave-note-btn');
    messageModal = document.getElementById('message-modal');
    messageInput = document.getElementById('message-input');
    submitBtn = document.getElementById('submit-btn');
    cancelBtn = document.getElementById('cancel-btn');
    charCounter = document.getElementById('char-counter');
    feedbackMessage = document.getElementById('feedback-message');

    // Event listeners
    leaveNoteBtn.addEventListener('click', showMessageForm);
    cancelBtn.addEventListener('click', hideMessageForm);
    messageInput.addEventListener('input', updateCharCounter);
    submitBtn.addEventListener('click', handleSubmit);
});

function showMessageForm() {
    messageModal.style.display = 'block';
    messageInput.value = '';
    messageInput.focus();
    updateCharCounter();
    feedbackMessage.textContent = '';
    feedbackMessage.className = '';
}

function hideMessageForm() {
    messageModal.style.display = 'none';
}

function updateCharCounter() {
    const length = messageInput.value.length;
    const trimmedLength = messageInput.value.trim().length;
    charCounter.textContent = `${length} / 1000`;
    
    // Enable/disable submit button based on validation
    // Must be 1-1000 characters and not be empty/whitespace-only
    const isValid = trimmedLength >= 1 && trimmedLength <= 1000;
    submitBtn.disabled = !isValid;
}

async function handleSubmit() {
    const messageText = messageInput.value.trim();
    
    // Validate message
    if (messageText.length < 1 || messageText.length > 1000) {
        showFeedback('Message must be between 1 and 1000 characters.', 'error');
        return;
    }

    try {
        submitBtn.disabled = true;
        const response = await submitMessage(messageText);
        
        if (response.success) {
            showFeedback('Message sent successfully!', 'success');
            setTimeout(() => {
                hideMessageForm();
            }, 2000);
        } else {
            showFeedback(response.error || 'Failed to send message. Please try again.', 'error');
            submitBtn.disabled = false;
        }
    } catch (error) {
        showFeedback('Network error. Please try again.', 'error');
        submitBtn.disabled = false;
    }
}

async function submitMessage(messageText) {
    const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: messageText }),
    });

    if (!response.ok) {
        throw new Error('Network response was not ok');
    }

    return await response.json();
}

function showFeedback(message, type) {
    feedbackMessage.textContent = message;
    feedbackMessage.className = type;
}
