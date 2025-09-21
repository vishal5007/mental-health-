// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Meditation Timer Functionality
let meditationTimer;
let isRunning = false;
let currentTime = 300; // 5 minutes default
let breathingPhase = 'in';

function startMeditation() {
    if (!isRunning) {
        isRunning = true;
        meditationTimer = setInterval(() => {
            currentTime--;
            updateTimer();
            updateBreathing();
            
            if (currentTime <= 0) {
                completeMeditation();
            }
        }, 1000);
        
        // Update button state
        document.querySelector('.control-btn i.fa-play').style.display = 'none';
        document.querySelector('.control-btn i.fa-pause').style.display = 'inline-block';
    }
}

function pauseMeditation() {
    if (isRunning) {
        clearInterval(meditationTimer);
        isRunning = false;
        
        // Update button state
        document.querySelector('.control-btn i.fa-play').style.display = 'inline-block';
        document.querySelector('.control-btn i.fa-pause').style.display = 'none';
    }
}

function resetMeditation() {
    clearInterval(meditationTimer);
    isRunning = false;
    currentTime = parseInt(document.querySelector('.session-btn.active').dataset.time);
    updateTimer();
    updateBreathing();
    
    // Reset button state
    document.querySelector('.control-btn i.fa-play').style.display = 'inline-block';
    document.querySelector('.control-btn i.fa-pause').style.display = 'none';
}

function updateTimer() {
    const minutes = Math.floor(currentTime / 60);
    const seconds = currentTime % 60;
    document.querySelector('.timer').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function updateBreathing() {
    const breathingText = document.querySelector('.breathing-text');
    const breathingCircle = document.querySelector('.breathing-circle');
    
    // Change breathing phase every 4 seconds
    if (currentTime % 4 === 0) {
        breathingPhase = breathingPhase === 'in' ? 'out' : 'in';
        breathingText.textContent = breathingPhase === 'in' ? 'Breathe In' : 'Breathe Out';
        
        // Add visual feedback
        if (breathingPhase === 'in') {
            breathingCircle.style.borderColor = '#4f46e5';
        } else {
            breathingCircle.style.borderColor = '#7c3aed';
        }
    }
}

function completeMeditation() {
    clearInterval(meditationTimer);
    isRunning = false;
    
    // Show completion message
    const breathingText = document.querySelector('.breathing-text');
    breathingText.textContent = 'Session Complete!';
    breathingText.style.color = '#10b981';
    
    // Reset button state
    document.querySelector('.control-btn i.fa-play').style.display = 'inline-block';
    document.querySelector('.control-btn i.fa-pause').style.display = 'none';
    
    // Play gentle sound or show notification
    showNotification('Meditation session completed! Take a moment to notice how you feel.');
}

// Session duration selection
document.querySelectorAll('.session-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        document.querySelectorAll('.session-btn').forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Update current time
        currentTime = parseInt(btn.dataset.time);
        updateTimer();
        
        // Reset meditation if running
        if (isRunning) {
            resetMeditation();
        }
    });
});

// Journal Functionality
const journalPrompts = [
    "How are you feeling today? Take a moment to reflect on your emotions and thoughts.",
    "What's one thing you're grateful for right now?",
    "Describe a challenge you're facing and how you might approach it with kindness.",
    "What would you like to let go of today?",
    "How can you be more compassionate toward yourself today?",
    "What's one small step you can take toward your mental wellness?",
    "Reflect on a recent moment of joy or peace. What made it special?",
    "What does self-care mean to you today?",
    "How have you grown or changed in the past month?",
    "What would you tell a friend who was feeling the way you do right now?"
];

function getNewPrompt() {
    const promptElement = document.getElementById('daily-prompt');
    const randomPrompt = journalPrompts[Math.floor(Math.random() * journalPrompts.length)];
    promptElement.textContent = randomPrompt;
    
    // Add a subtle animation
    promptElement.style.opacity = '0';
    setTimeout(() => {
        promptElement.textContent = randomPrompt;
        promptElement.style.opacity = '1';
    }, 200);
}

function saveJournal() {
    const journalText = document.getElementById('journal-text').value;
    if (journalText.trim() === '') {
        showNotification('Please write something before saving.', 'warning');
        return;
    }
    
    // Save to localStorage (in a real app, this would go to a database)
    const entries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
    const newEntry = {
        id: Date.now(),
        text: journalText,
        prompt: document.getElementById('daily-prompt').textContent,
        timestamp: new Date().toISOString()
    };
    
    entries.unshift(newEntry);
    localStorage.setItem('journalEntries', JSON.stringify(entries));
    
    showNotification('Journal entry saved successfully!', 'success');
    clearJournal();
}

function clearJournal() {
    document.getElementById('journal-text').value = '';
}

// Resource Modal Functionality
const modal = document.getElementById('resource-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

function showResource(type) {
    let content = '';
    
    switch(type) {
        case 'self-care':
            content = `
                <h2>Self-Care Tips</h2>
                <div class="resource-content">
                    <h3>Daily Self-Care Practices</h3>
                    <ul>
                        <li><strong>Morning Routine:</strong> Start your day with 5 minutes of mindful breathing</li>
                        <li><strong>Movement:</strong> Take a 10-minute walk or stretch break</li>
                        <li><strong>Hydration:</strong> Drink water throughout the day</li>
                        <li><strong>Boundaries:</strong> Learn to say "no" when needed</li>
                        <li><strong>Gratitude:</strong> Write down 3 things you're thankful for</li>
                    </ul>
                    <h3>Weekly Self-Care Activities</h3>
                    <ul>
                        <li>Try a new hobby or creative activity</li>
                        <li>Connect with a friend or family member</li>
                        <li>Spend time in nature</li>
                        <li>Practice a relaxation technique</li>
                        <li>Treat yourself to something you enjoy</li>
                    </ul>
                </div>
            `;
            break;
            
        case 'community':
            content = `
                <h2>Community Support</h2>
                <div class="resource-content">
                    <h3>Online Communities</h3>
                    <ul>
                        <li><strong>Reddit:</strong> r/mentalhealth, r/anxiety, r/depression</li>
                        <li><strong>Facebook Groups:</strong> Mental Health Support Groups</li>
                        <li><strong>Discord:</strong> Mental Health & Wellness servers</li>
                    </ul>
                    <h3>Local Support Groups</h3>
                    <p>Check with your local mental health organizations, hospitals, or community centers for in-person support groups.</p>
                    <h3>Professional Support</h3>
                    <ul>
                        <li>Find a therapist through Psychology Today</li>
                        <li>Contact your insurance provider for covered mental health services</li>
                        <li>Look into sliding-scale therapy options</li>
                    </ul>
                </div>
            `;
            break;
            
        case 'education':
            content = `
                <h2>Educational Resources</h2>
                <div class="resource-content">
                    <h3>Understanding Mental Health</h3>
                    <ul>
                        <li><strong>Anxiety:</strong> Learn about symptoms, causes, and coping strategies</li>
                        <li><strong>Depression:</strong> Understand the signs and treatment options</li>
                        <li><strong>Stress Management:</strong> Techniques for handling daily stressors</li>
                        <li><strong>Mindfulness:</strong> Practice present-moment awareness</li>
                    </ul>
                    <h3>Recommended Reading</h3>
                    <ul>
                        <li>"The Anxiety and Phobia Workbook" by Edmund Bourne</li>
                        <li>"Feeling Good" by David Burns</li>
                        <li>"The Mindful Way Through Depression" by Mark Williams</li>
                        <li>"Self-Compassion" by Kristin Neff</li>
                    </ul>
                    <h3>Online Courses</h3>
                    <ul>
                        <li>Coursera: "The Science of Well-Being"</li>
                        <li>edX: "Managing Your Mental Health"</li>
                        <li>Udemy: "Mindfulness and Meditation"</li>
                    </ul>
                </div>
            `;
            break;
            
        case 'crisis':
            content = `
                <h2>Crisis Support Resources</h2>
                <div class="resource-content">
                    <h3>Immediate Help - Available 24/7</h3>
                    <div class="crisis-contacts">
                        <div class="crisis-item">
                            <h4>🆘 National Crisis Hotline</h4>
                            <p><strong>988</strong> - Call or text for immediate support</p>
                        </div>
                        <div class="crisis-item">
                            <h4>📱 Crisis Text Line</h4>
                            <p>Text <strong>HOME</strong> to <strong>741741</strong></p>
                        </div>
                        <div class="crisis-item">
                            <h4>🌐 Online Chat</h4>
                            <p>Visit <a href="https://988lifeline.org/chat/" target="_blank">988lifeline.org/chat</a></p>
                        </div>
                    </div>
                    <h3>Emergency Services</h3>
                    <p><strong>911</strong> - Call for immediate emergency assistance</p>
                    <h3>What to Expect</h3>
                    <ul>
                        <li>Trained counselors are available 24/7</li>
                        <li>Conversations are confidential</li>
                        <li>They can help you develop a safety plan</li>
                        <li>They can connect you with local resources</li>
                    </ul>
                    <div class="crisis-warning">
                        <p><strong>If you're in immediate danger, please call 911 or go to your nearest emergency room.</strong></p>
                    </div>
                </div>
            `;
            break;
    }
    
    modalBody.innerHTML = content;
    modal.style.display = 'block';
}

// Close modal when clicking the close button or outside the modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Support Form Submission
document.getElementById('support-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    // In a real application, you would send this data to a server
    console.log('Support form submitted:', { name, email, message });
    
    // Show success message
    showNotification('Thank you for your message. We\'ll get back to you soon!', 'success');
    
    // Reset form
    this.reset();
});

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .notification-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            margin-left: 1rem;
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.resource-card, .meditation-player, .journal-prompt, .support-form');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll animations
window.addEventListener('scroll', animateOnScroll);

// Set initial animation states
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.resource-card, .meditation-player, .journal-prompt, .support-form');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger initial animation check
    animateOnScroll();
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to resource cards
    const resourceCards = document.querySelectorAll('.resource-card');
    resourceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('.btn, .control-btn, .session-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// Accessibility improvements
document.addEventListener('DOMContentLoaded', () => {
    // Add ARIA labels
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            const text = button.textContent.trim();
            if (text) {
                button.setAttribute('aria-label', text);
            }
        }
    });
    
    // Add focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.style.outline = '2px solid #4f46e5';
            element.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', () => {
            element.style.outline = '';
            element.style.outlineOffset = '';
        });
    });
});

// AI Chatbot Functionality
let currentMood = 'neutral';
let chatHistory = [];
let audioPlayer = null;
let isPlaying = false;

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    input.value = '';

    // Crisis detection
    if (detectCrisis(message)) {
        showCrisisModal();
        return;
    }

    // Generate AI response
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        addMessage(aiResponse, 'ai');
    }, 1000);
}

function sendQuickResponse(response) {
    addMessage(response, 'user');
    
    if (detectCrisis(response)) {
        showCrisisModal();
        return;
    }

    setTimeout(() => {
        const aiResponse = generateAIResponse(response);
        addMessage(aiResponse, 'ai');
    }, 1000);
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${sender === 'ai' ? '🤖' : '👤'}</div>
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatHistory.push({ sender, text });
}

function generateAIResponse(userMessage) {
    const responses = {
        anxious: [
            "I understand you're feeling anxious. Let's take a deep breath together. Inhale for 4 counts, hold for 4, exhale for 4. You're doing great!",
            "Anxiety can feel overwhelming, but remember: this feeling will pass. Would you like to try a quick relaxation exercise?",
            "It's okay to feel anxious. You're not alone in this. Let's focus on what you can control right now."
        ],
        sad: [
            "I'm sorry you're feeling sad. It's okay to feel this way. Sometimes we need to sit with our emotions. Would you like to talk about what's on your mind?",
            "Sadness is a natural part of being human. Remember that brighter days are ahead. What's one small thing that might help you feel better?",
            "Your feelings are valid. It's okay to not be okay. Let's work through this together, one step at a time."
        ],
        motivation: [
            "You are capable of amazing things! Even small steps forward are progress. What's one thing you'd like to accomplish today?",
            "Motivation comes and goes, but your strength is constant. Let's break down your goals into tiny, manageable steps.",
            "You've overcome challenges before, and you'll overcome this one too. What's one thing that usually helps you feel motivated?"
        ],
        relax: [
            "Let's help you relax. Close your eyes and imagine a peaceful place. What do you see, hear, and feel there?",
            "Progressive muscle relaxation can help. Let's start with your toes - tense them for 5 seconds, then release. Feel the tension melt away.",
            "Sometimes the best way to relax is to accept that you don't need to be productive right now. It's okay to just be."
        ]
    };

    const lowerMessage = userMessage.toLowerCase();
    
    for (const [emotion, responseList] of Object.entries(responses)) {
        if (lowerMessage.includes(emotion)) {
            return responseList[Math.floor(Math.random() * responseList.length)];
        }
    }

    // Default responses
    const defaultResponses = [
        "Thank you for sharing that with me. How can I best support you right now?",
        "I'm here to listen. Tell me more about what's on your mind.",
        "That sounds challenging. What would be most helpful for you in this moment?",
        "I appreciate you opening up to me. What do you think you need right now?"
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Crisis Detection
function detectCrisis(message) {
    const crisisKeywords = [
        'suicide', 'kill myself', 'want to die', 'end it all', 'no reason to live',
        'better off dead', 'hurt myself', 'self harm', 'cutting', 'overdose',
        'give up', 'can\'t take it anymore', 'life is worthless'
    ];
    
    const lowerMessage = message.toLowerCase();
    return crisisKeywords.some(keyword => lowerMessage.includes(keyword));
}

function showCrisisModal() {
    document.getElementById('crisis-modal').style.display = 'block';
}

function closeCrisisModal() {
    document.getElementById('crisis-modal').style.display = 'none';
}

// Emergency Functions
function callEmergency(number) {
    if (confirm(`Are you sure you want to call ${number}?`)) {
        window.location.href = `tel:${number}`;
    }
}

function textCrisis(number) {
    if (confirm(`Are you sure you want to text ${number}?`)) {
        window.location.href = `sms:${number}`;
    }
}

// Microtherapy Games
function startBreathingPuzzle() {
    const puzzleCircle = document.getElementById('puzzle-circle');
    const instructions = document.querySelector('.puzzle-instructions');
    
    instructions.textContent = 'Follow the breathing pattern: Inhale (4s), Hold (4s), Exhale (4s)';
    
    let phase = 0;
    const phases = ['inhale', 'hold', 'exhale'];
    const colors = ['#4f46e5', '#7c3aed', '#10b981'];
    
    const breathingInterval = setInterval(() => {
        puzzleCircle.style.borderColor = colors[phase];
        puzzleCircle.style.transform = `scale(${1 + phase * 0.1})`;
        
        phase = (phase + 1) % 3;
        
        if (phase === 0) {
            clearInterval(breathingInterval);
            instructions.textContent = 'Great job! You completed the breathing exercise!';
            setTimeout(() => {
                instructions.textContent = 'Follow the pattern to unlock calm';
                puzzleCircle.style.transform = 'scale(1)';
            }, 3000);
        }
    }, 4000);
}

function startMatchingGame() {
    const gameGrid = document.getElementById('game-grid');
    gameGrid.innerHTML = '';
    
    const symbols = ['🌸', '🌿', '💚', '🧘‍♀️', '🌸', '🌿', '💚', '🧘‍♀️'];
    const shuffledSymbols = symbols.sort(() => Math.random() - 0.5);
    
    shuffledSymbols.forEach((symbol, index) => {
        const tile = document.createElement('div');
        tile.className = 'game-tile';
        tile.dataset.symbol = symbol;
        tile.dataset.index = index;
        tile.textContent = '?';
        
        tile.addEventListener('click', () => flipTile(tile));
        gameGrid.appendChild(tile);
    });
}

let flippedTiles = [];
let canFlip = true;

function flipTile(tile) {
    if (!canFlip || flippedTiles.length >= 2 || tile.classList.contains('flipped')) return;
    
    tile.textContent = tile.dataset.symbol;
    tile.classList.add('flipped');
    flippedTiles.push(tile);
    
    if (flippedTiles.length === 2) {
        canFlip = false;
        setTimeout(checkMatch, 1000);
    }
}

function checkMatch() {
    const [tile1, tile2] = flippedTiles;
    
    if (tile1.dataset.symbol === tile2.dataset.symbol) {
        // Match found
        tile1.style.background = '#10b981';
        tile2.style.background = '#10b981';
    } else {
        // No match
        tile1.textContent = '?';
        tile2.textContent = '?';
        tile1.classList.remove('flipped');
        tile2.classList.remove('flipped');
    }
    
    flippedTiles = [];
    canFlip = true;
}

// Relaxation Timer
let relaxationTimer;
let relaxationTime = 300;

function setTimer(seconds) {
    relaxationTime = seconds;
    const display = document.querySelector('.timer-display');
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    display.textContent = `${minutes}:${secs.toString().padStart(2, '0')}`;
    
    // Update active button
    document.querySelectorAll('.timer-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function startRelaxationTimer() {
    if (relaxationTimer) clearInterval(relaxationTimer);
    
    let timeLeft = relaxationTime;
    const display = document.querySelector('.timer-display');
    
    relaxationTimer = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        display.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(relaxationTimer);
            display.textContent = 'Time\'s up! Take a deep breath.';
            showNotification('Relaxation session complete!', 'success');
        }
    }, 1000);
}

// Music Therapy Variables
let currentMood = 'calm';
let customAudioFiles = [];
let currentAudioIndex = -1;
let audioPlayer = null;
let isPlaying = false;
let currentTime = 0;
let duration = 0;
let progressInterval = null;

// Initialize music functionality when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeMusicPlayer();
    loadCustomAudioFiles();
    
    // Initialize Spotify integration
    initializeSpotifyIntegration();
    
    // Show recommendations after a delay
    setTimeout(getSpotifyRecommendations, 5000);
});

function initializeMusicPlayer() {
    // Set up file upload listener
    const fileInput = document.getElementById('audio-upload');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
    }
    
    // Set up volume control
    const volumeSlider = document.getElementById('volume-slider');
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            setVolume(this.value);
        });
    }
}

function handleFileUpload(event) {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
        if (file.type.startsWith('audio/')) {
            const audioFile = {
                id: Date.now() + Math.random(),
                name: file.name,
                file: file,
                duration: '--:--',
                url: URL.createObjectURL(file)
            };
            
            customAudioFiles.push(audioFile);
            
            // Get duration when possible
            const audio = new Audio(audioFile.url);
            audio.addEventListener('loadedmetadata', function() {
                audioFile.duration = formatTime(audio.duration);
                updateCustomAudioList();
            });
        }
    });
    
    updateCustomAudioList();
    event.target.value = ''; // Reset file input
}

function updateCustomAudioList() {
    const audioList = document.getElementById('custom-audio-list');
    if (!audioList) return;
    
    if (customAudioFiles.length === 0) {
        audioList.innerHTML = '<p class="no-audio-message">No custom audio files uploaded yet. Upload some files to get started!</p>';
        return;
    }
    
    let html = '';
    customAudioFiles.forEach((audioFile, index) => {
        const isCurrentTrack = index === currentAudioIndex;
        const isCurrentlyPlaying = isCurrentTrack && isPlaying;
        
        html += `
            <div class="audio-item ${isCurrentlyPlaying ? 'playing' : ''}" data-index="${index}">
                <div class="audio-info">
                    <div class="audio-title">${audioFile.name}</div>
                    <div class="audio-duration">${audioFile.duration}</div>
                </div>
                <div class="audio-controls">
                    <button class="audio-btn" onclick="playCustomAudio(${index})" title="Play">
                        <i class="fas fa-${isCurrentlyPlaying ? 'pause' : 'play'}"></i>
                    </button>
                    <button class="audio-btn delete" onclick="deleteCustomAudio(${index})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    audioList.innerHTML = html;
}

function playCustomAudio(index) {
    if (index === currentAudioIndex && isPlaying) {
        pauseMusic();
        return;
    }
    
    if (currentAudioIndex !== index) {
        // Stop current audio if playing
        if (isPlaying) {
            stopMusic();
        }
        
        // Load new audio
        currentAudioIndex = index;
        const audioFile = customAudioFiles[index];
        
        if (audioPlayer) {
            audioPlayer.pause();
            audioPlayer = null;
        }
        
        audioPlayer = new Audio(audioFile.url);
        audioPlayer.volume = document.getElementById('volume-slider').value / 100;
        
        // Set up audio event listeners
        audioPlayer.addEventListener('loadedmetadata', function() {
            duration = audioPlayer.duration;
            updateTrackInfo(audioFile.name, formatTime(duration));
            startProgressTracking();
        });
        
        audioPlayer.addEventListener('ended', function() {
            nextTrack();
        });
        
        audioPlayer.addEventListener('timeupdate', function() {
            currentTime = audioPlayer.currentTime;
            updateProgress();
        });
    }
    
    if (audioPlayer) {
        audioPlayer.play();
        isPlaying = true;
        updateCustomAudioList();
        updatePlayButton();
    }
}

function playMusic() {
    if (customAudioFiles.length === 0) {
        alert('Please upload some audio files first!');
        return;
    }
    
    if (currentAudioIndex === -1) {
        currentAudioIndex = 0;
    }
    
    playCustomAudio(currentAudioIndex);
}

function pauseMusic() {
    if (audioPlayer && isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
        updateCustomAudioList();
        updatePlayButton();
        stopProgressTracking();
    }
}

function stopMusic() {
    if (audioPlayer) {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
        isPlaying = false;
        currentTime = 0;
        updateProgress();
        updateCustomAudioList();
        updatePlayButton();
        stopProgressTracking();
    }
}

function nextTrack() {
    if (customAudioFiles.length === 0) return;
    
    currentAudioIndex = (currentAudioIndex + 1) % customAudioFiles.length;
    playCustomAudio(currentAudioIndex);
}

function setVolume(volume) {
    const volumeValue = document.getElementById('volume-value');
    if (volumeValue) {
        volumeValue.textContent = volume + '%';
    }
    
    if (audioPlayer) {
        audioPlayer.volume = volume / 100;
    }
}

function updateTrackInfo(title, duration) {
    const trackTitle = document.getElementById('track-title');
    const trackDuration = document.getElementById('track-duration');
    
    if (trackTitle) trackTitle.textContent = title;
    if (trackDuration) trackDuration.textContent = duration;
}

function updatePlayButton() {
    const playBtn = document.querySelector('.music-controls .control-btn:first-child i');
    if (playBtn) {
        playBtn.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
    }
}

function startProgressTracking() {
    if (progressInterval) clearInterval(progressInterval);
    
    progressInterval = setInterval(() => {
        if (audioPlayer && !audioPlayer.paused) {
            updateProgress();
        }
    }, 100);
}

function stopProgressTracking() {
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
}

function updateProgress() {
    if (duration > 0) {
        const progressPercent = (currentTime / duration) * 100;
        const progressBar = document.getElementById('progress');
        if (progressBar) {
            progressBar.style.width = progressPercent + '%';
        }
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '--:--';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function deleteCustomAudio(index) {
    if (index === currentAudioIndex && isPlaying) {
        stopMusic();
    }
    
    const audioFile = customAudioFiles[index];
    if (audioFile.url) {
        URL.revokeObjectURL(audioFile.url);
    }
    
    customAudioFiles.splice(index, 1);
    
    if (currentAudioIndex === index) {
        currentAudioIndex = -1;
    } else if (currentAudioIndex > index) {
        currentAudioIndex--;
    }
    
    updateCustomAudioList();
    
    if (customAudioFiles.length === 0) {
        updateTrackInfo('No track selected', '--:--');
        updateProgress();
    }
}

function loadCustomAudioFiles() {
    // Load any previously saved audio files from localStorage
    const savedFiles = localStorage.getItem('customAudioFiles');
    if (savedFiles) {
        try {
            // Note: We can't fully restore audio files from localStorage due to size limitations
            // This is just for demonstration - in a real app you'd use IndexedDB
            console.log('Audio files would be loaded from storage in a full implementation');
        } catch (error) {
            console.log('Could not load saved audio files');
        }
    }
}

// Save custom audio files info to localStorage (basic implementation)
function saveCustomAudioFiles() {
    const fileInfo = customAudioFiles.map(file => ({
        id: file.id,
        name: file.name,
        duration: file.duration
    }));
    localStorage.setItem('customAudioFiles', JSON.stringify(fileInfo));
}

// Daily Survey & Streak Tracking
let userStreak = 0;
let totalCheckins = 0;
let lastCheckinDate = null;

// Initialize survey values
document.addEventListener('DOMContentLoaded', () => {
    loadSurveyData();
    updateSurveyDisplay();
    
    // Add event listeners for range inputs
    document.getElementById('mood-scale').addEventListener('input', (e) => {
        document.getElementById('mood-value').textContent = e.target.value;
    });
    
    document.getElementById('stress-scale').addEventListener('input', (e) => {
        document.getElementById('stress-value').textContent = e.target.value;
    });
});

function submitSurvey() {
    const mood = document.getElementById('mood-scale').value;
    const stress = document.getElementById('stress-scale').value;
    const interaction = document.getElementById('interaction-level').value;
    const activities = Array.from(document.querySelectorAll('.activity-options input:checked')).map(cb => cb.value);
    const moviePreference = document.getElementById('movie-preference').value;
    
    const surveyData = {
        date: new Date().toISOString(),
        mood: parseInt(mood),
        stress: parseInt(stress),
        interaction,
        activities,
        moviePreference
    };
    
    // Save survey data
    saveSurveyData(surveyData);
    
    // Update streak
    updateStreak();
    
    // Show success message
    showNotification('Daily check-in submitted successfully!', 'success');
    
    // Reset form
    resetSurveyForm();
    
    // Update display
    updateSurveyDisplay();
    
    // Provide personalized feedback
    provideSurveyFeedback(surveyData);
}

function saveSurveyData(data) {
    let surveys = JSON.parse(localStorage.getItem('wellnessSurveys') || '[]');
    surveys.push(data);
    localStorage.setItem('wellnessSurveys', JSON.stringify(surveys));
}

function loadSurveyData() {
    const surveys = JSON.parse(localStorage.getItem('wellnessSurveys') || '[]');
    totalCheckins = surveys.length;
    
    if (surveys.length > 0) {
        const lastSurvey = surveys[surveys.length - 1];
        lastCheckinDate = new Date(lastSurvey.date);
        userStreak = calculateStreak(surveys);
    }
}

function calculateStreak(surveys) {
    if (surveys.length === 0) return 0;
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = surveys.length - 1; i >= 0; i--) {
        const surveyDate = new Date(surveys[i].date);
        surveyDate.setHours(0, 0, 0, 0);
        
        const daysDiff = Math.floor((today - surveyDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === streak) {
            streak++;
        } else {
            break;
        }
    }
    
    return streak;
}

function updateStreak() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (lastCheckinDate) {
        lastCheckinDate.setHours(0, 0, 0, 0);
        const daysDiff = Math.floor((today - lastCheckinDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 1) {
            userStreak++;
        } else if (daysDiff > 1) {
            userStreak = 1;
        }
    } else {
        userStreak = 1;
    }
    
    lastCheckinDate = today;
    totalCheckins++;
}

function updateSurveyDisplay() {
    document.getElementById('current-streak').textContent = userStreak;
    document.getElementById('total-checkins').textContent = totalCheckins;
    
    // Update badges
    updateBadges();
}

function updateBadges() {
    const badgesGrid = document.getElementById('badges-grid');
    badgesGrid.innerHTML = '';
    
    const badges = [
        { id: 'first-checkin', name: 'First Step', icon: '🎯', unlocked: totalCheckins >= 1 },
        { id: 'week-streak', name: 'Week Warrior', icon: '🔥', unlocked: userStreak >= 7 },
        { id: 'month-streak', name: 'Monthly Master', icon: '⭐', unlocked: userStreak >= 30 },
        { id: 'mood-improver', name: 'Mood Booster', icon: '😊', unlocked: totalCheckins >= 5 },
        { id: 'stress-manager', name: 'Stress Manager', icon: '🧘‍♀️', unlocked: totalCheckins >= 10 },
        { id: 'wellness-champion', name: 'Wellness Champion', icon: '🏆', unlocked: userStreak >= 14 }
    ];
    
    badges.forEach(badge => {
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge ${badge.unlocked ? 'unlocked' : 'locked'}`;
        badgeElement.innerHTML = `
            <i>${badge.icon}</i>
            <div class="badge-name">${badge.name}</div>
        `;
        badgesGrid.appendChild(badgeElement);
    });
}

function resetSurveyForm() {
    document.getElementById('mood-scale').value = 5;
    document.getElementById('stress-scale').value = 5;
    document.getElementById('interaction-level').value = 'good';
    document.querySelectorAll('.activity-options input:checked').forEach(cb => cb.checked = false);
    document.getElementById('movie-preference').value = 'no';
    
    document.getElementById('mood-value').textContent = '5';
    document.getElementById('stress-value').textContent = '5';
}

function provideSurveyFeedback(data) {
    let feedback = '';
    
    if (data.mood >= 8) {
        feedback = 'Great mood! Keep spreading that positivity! 🌟';
    } else if (data.mood >= 6) {
        feedback = 'Good mood! You\'re doing well. 💚';
    } else if (data.mood >= 4) {
        feedback = 'Hang in there. Tomorrow is a new day. 🌅';
    } else {
        feedback = 'I\'m here for you. Remember, it\'s okay to not be okay. 🤗';
    }
    
    if (data.stress >= 8) {
        feedback += ' High stress detected. Consider trying the breathing exercises or meditation. 🧘‍♀️';
    }
    
    if (feedback) {
        setTimeout(() => {
            showNotification(feedback, 'info');
        }, 1000);
    }
}

// AI Sleep Coach
function getSleepAdvice() {
    const bedtime = document.getElementById('bedtime').value;
    const waketime = document.getElementById('waketime').value;
    const sleepHours = parseInt(document.getElementById('sleep-hours').value);
    const sleepQuality = document.getElementById('sleep-quality').value;
    
    if (!bedtime || !waketime) {
        showNotification('Please fill in your bedtime and wake time', 'warning');
        return;
    }
    
    const recommendations = generateSleepRecommendations(bedtime, waketime, sleepHours, sleepQuality);
    displaySleepRecommendations(recommendations);
}

function generateSleepRecommendations(bedtime, waketime, sleepHours, sleepQuality) {
    const recommendations = [];
    
    // Calculate sleep duration
    const bedTime = new Date(`2000-01-01T${bedtime}`);
    const wakeTime = new Date(`2000-01-01T${waketime}`);
    let duration = wakeTime - bedTime;
    
    if (duration < 0) {
        duration += 24 * 60 * 60 * 1000; // Add 24 hours if wake time is next day
    }
    
    const actualSleepHours = duration / (1000 * 60 * 60);
    
    // Sleep duration recommendations
    if (actualSleepHours < 7) {
        recommendations.push({
            type: 'duration',
            priority: 'high',
            title: 'Increase Sleep Duration',
            description: `You're currently getting ${actualSleepHours.toFixed(1)} hours of sleep. Adults need 7-9 hours for optimal health.`,
            tips: [
                'Go to bed 30 minutes earlier each week until you reach 7-8 hours',
                'Create a relaxing bedtime routine',
                'Avoid screens 1 hour before bed'
            ]
        });
    } else if (actualSleepHours > 9) {
        recommendations.push({
            type: 'duration',
            priority: 'medium',
            title: 'Optimize Sleep Duration',
            description: `You're sleeping ${actualSleepHours.toFixed(1)} hours, which might be more than needed.`,
            tips: [
                'Try reducing sleep by 15-30 minutes',
                'Maintain consistent wake times',
                'Get more physical activity during the day'
            ]
        });
    }
    
    // Sleep quality recommendations
    if (sleepQuality === 'poor' || sleepQuality === 'fair') {
        recommendations.push({
            type: 'quality',
            priority: 'high',
            title: 'Improve Sleep Quality',
            description: 'Your sleep quality could be improved with some lifestyle changes.',
            tips: [
                'Keep your bedroom cool (65-68°F/18-20°C)',
                'Use blackout curtains to block light',
                'Try white noise or earplugs if noise is an issue',
                'Avoid caffeine after 2 PM',
                'Exercise regularly but not close to bedtime'
            ]
        });
    }
    
    // Bedtime routine recommendations
    recommendations.push({
        type: 'routine',
        priority: 'medium',
        title: 'Create a Bedtime Routine',
        description: 'A consistent routine helps signal your body it\'s time to sleep.',
        tips: [
            'Start your routine 1 hour before bed',
            'Include activities like reading, gentle stretching, or meditation',
            'Avoid stimulating activities or screens',
            'Keep the routine consistent, even on weekends'
        ]
    });
    
    // Sleep environment recommendations
    recommendations.push({
        type: 'environment',
        priority: 'medium',
        title: 'Optimize Sleep Environment',
        description: 'Your bedroom environment significantly impacts sleep quality.',
        tips: [
            'Invest in a comfortable mattress and pillows',
            'Use breathable, natural bedding materials',
            'Keep electronics out of the bedroom',
            'Consider using a sleep mask if light bothers you'
        ]
    });
    
    return recommendations;
}

function displaySleepRecommendations(recommendations) {
    const recommendationsContent = document.querySelector('.recommendations-content');
    
    let html = '<div class="sleep-recommendations-list">';
    
    recommendations.forEach((rec, index) => {
        const priorityClass = rec.priority === 'high' ? 'priority-high' : 'priority-medium';
        
        html += `
            <div class="recommendation-item ${priorityClass}">
                <h4>${rec.title}</h4>
                <p>${rec.description}</p>
                <ul>
                    ${rec.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        `;
        
        if (index < recommendations.length - 1) {
            html += '<hr>';
        }
    });
    
    html += '</div>';
    recommendationsContent.innerHTML = html;
    
    // Add CSS for recommendations
    if (!document.getElementById('sleep-recommendations-css')) {
        const style = document.createElement('style');
        style.id = 'sleep-recommendations-css';
        style.textContent = `
            .sleep-recommendations-list {
                text-align: left;
            }
            .recommendation-item {
                margin-bottom: 1.5rem;
            }
            .recommendation-item h4 {
                color: #166534;
                margin-bottom: 0.5rem;
            }
            .recommendation-item p {
                margin-bottom: 1rem;
            }
            .recommendation-item ul {
                margin-left: 1.5rem;
            }
            .recommendation-item li {
                margin-bottom: 0.5rem;
            }
            .priority-high {
                border-left: 4px solid #dc2626;
                padding-left: 1rem;
            }
            .priority-medium {
                border-left: 4px solid #f59e0b;
                padding-left: 1rem;
            }
            hr {
                border: none;
                border-top: 1px solid #d1fae5;
                margin: 1.5rem 0;
            }
        `;
        document.head.appendChild(style);
    }
}

// Spotify Integration Functions
function initializeSpotifyIntegration() {
    // Track playlist interactions
    const playlistCards = document.querySelectorAll('.playlist-card');
    
    playlistCards.forEach(card => {
        card.addEventListener('click', function() {
            const playlistTitle = this.querySelector('h5').textContent;
            trackPlaylistUsage(playlistTitle);
        });
    });
    
    // Add event listeners for iframe load/error
    const iframes = document.querySelectorAll('.playlist-card iframe');
    iframes.forEach(iframe => {
        iframe.addEventListener('load', function() {
            handleSpotifyLoad(this);
        });
        iframe.addEventListener('error', function() {
            handleSpotifyError(this);
        });
    });
}

function handleSpotifyLoad(iframe) {
    // Spotify iframe loaded successfully
    console.log('Spotify playlist loaded:', iframe.src);
}

function handleSpotifyError(iframe) {
    // Handle Spotify iframe loading errors
    console.log('Spotify playlist failed to load:', iframe.src);
    const playlistCard = iframe.closest('.playlist-card');
    if (playlistCard) {
        const errorMsg = document.createElement('div');
        errorMsg.className = 'spotify-error';
        errorMsg.innerHTML = '<p>Unable to load playlist. Please use "Open in Spotify" instead.</p>';
        playlistCard.appendChild(errorMsg);
    }
}

function trackPlaylistUsage(playlistTitle) {
    // Track which playlists are being used
    const usage = JSON.parse(localStorage.getItem('spotifyUsage') || '{}');
    usage[playlistTitle] = (usage[playlistTitle] || 0) + 1;
    localStorage.setItem('spotifyUsage', JSON.stringify(usage));
    
    showPlaylistNotification(`Added ${playlistTitle} to your favorites!`);
}

function showPlaylistNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.playlist-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'playlist-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function copyPlaylistLink(playlistId) {
    const playlistUrl = `https://open.spotify.com/playlist/${playlistId}`;
    
    // Try to use modern clipboard API
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(playlistUrl).then(() => {
            alert('Playlist link copied to clipboard!');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = playlistUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Playlist link copied to clipboard!');
    }
}

function showSpotifyHelp() {
    alert('Spotify Help:\n\n• Spotify embeds play 30-second previews\n• Use "Open in Spotify" for full songs\n• Make sure you have a Spotify account\n• Try refreshing the page if playlists don\'t load');
}

function openSpotifyWeb() {
    window.open('https://open.spotify.com/', '_blank');
}

function downloadSpotifyApp() {
    // Detect platform and redirect to appropriate download
    const userAgent = navigator.userAgent.toLowerCase();
    let downloadUrl = 'https://www.spotify.com/download/';
    
    if (userAgent.includes('windows')) {
        downloadUrl = 'https://www.spotify.com/download/windows/';
    } else if (userAgent.includes('mac')) {
        downloadUrl = 'https://www.spotify.com/download/mac/';
    } else if (userAgent.includes('android')) {
        downloadUrl = 'https://play.google.com/store/apps/details?id=com.spotify.music';
    } else if (userAgent.includes('iphone') || userAgent.includes('ipad')) {
        downloadUrl = 'https://apps.apple.com/app/spotify-music/id324684580';
    }
    
    window.open(downloadUrl, '_blank');
}

function showModal(content) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('help-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'help-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close" onclick="closeHelpModal()">&times;</span>
                <div id="help-modal-body"></div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    // Update content and show
    document.getElementById('help-modal-body').innerHTML = content;
    modal.style.display = 'block';
}

function closeHelpModal() {
    const modal = document.getElementById('help-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Custom Audio Upload Functions
let customAudioFiles = [];
let audioPlayer = null;
let currentAudioIndex = -1;
let isPlaying = false;
let currentTime = 0;
let duration = 0;
let progressInterval = null;

function initializeMusicPlayer() {
    // Set up file upload listener
    const audioUpload = document.getElementById('audio-upload');
    if (audioUpload) {
        audioUpload.addEventListener('change', handleFileUpload);
    }
    
    // Set up volume control
    const volumeSlider = document.getElementById('volume-slider');
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            setVolume(this.value);
        });
    }
    
    // Load any previously uploaded files
    loadCustomAudioFiles();
}

function handleFileUpload(event) {
    const files = event.target.files;
    
    if (files.length === 0) return;
    
    Array.from(files).forEach(file => {
        // Check if file is audio
        if (!file.type.startsWith('audio/')) {
            alert(`${file.name} is not an audio file. Please select audio files only.`);
            return;
        }
        
        // Create audio file object
        const audioFile = {
            id: Date.now() + Math.random(),
            name: file.name,
            file: file,
            duration: '--:--',
            url: URL.createObjectURL(file)
        };
        
        // Add to custom audio files array
        customAudioFiles.push(audioFile);
        
        // Get actual duration when metadata loads
        const audio = new Audio();
        audio.src = audioFile.url;
        audio.addEventListener('loadedmetadata', function() {
            audioFile.duration = formatTime(audio.duration);
            updateCustomAudioList();
        });
    });
    
    // Update the display
    updateCustomAudioList();
    
    // Save to localStorage
    saveCustomAudioFiles();
    
    // Clear the input
    event.target.value = '';
}

function updateCustomAudioList() {
    const audioList = document.getElementById('custom-audio-list');
    if (!audioList) return;
    
    if (customAudioFiles.length === 0) {
        audioList.innerHTML = '<p class="no-audio-message">No custom audio files uploaded yet. Upload some files to get started!</p>';
        return;
    }
    
    audioList.innerHTML = customAudioFiles.map((audio, index) => `
        <div class="audio-item ${index === currentAudioIndex && isPlaying ? 'playing' : ''}">
            <div class="audio-info">
                <div class="audio-title">${audio.name}</div>
                <div class="audio-duration">${audio.duration}</div>
            </div>
            <div class="audio-controls">
                <button class="audio-btn" onclick="playCustomAudio(${index})" title="Play">
                    <i class="fas fa-play"></i>
                </button>
                <button class="audio-btn delete" onclick="deleteCustomAudio(${index})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function playCustomAudio(index) {
    if (index < 0 || index >= customAudioFiles.length) return;
    
    // Stop current audio if playing
    if (audioPlayer) {
        audioPlayer.pause();
        audioPlayer = null;
    }
    
    // Update current index
    currentAudioIndex = index;
    
    // Create new audio player
    audioPlayer = new Audio(customAudioFiles[index].url);
    audioPlayer.volume = document.getElementById('volume-slider')?.value / 100 || 0.7;
    
    // Set up event listeners
    audioPlayer.addEventListener('loadedmetadata', function() {
        duration = audioPlayer.duration;
        updateTrackInfo(customAudioFiles[index].name, formatTime(duration));
        startProgressTracking();
    });
    
    audioPlayer.addEventListener('ended', function() {
        isPlaying = false;
        currentAudioIndex = -1;
        stopProgressTracking();
        updatePlayButton();
        updateCustomAudioList();
    });
    
    audioPlayer.addEventListener('timeupdate', function() {
        currentTime = audioPlayer.currentTime;
        updateProgress();
    });
    
    // Play the audio
    audioPlayer.play().then(() => {
        isPlaying = true;
        updatePlayButton();
        updateCustomAudioList();
    }).catch(error => {
        console.error('Error playing audio:', error);
        alert('Error playing audio file. Please try again.');
    });
}

function playMusic() {
    if (customAudioFiles.length === 0) {
        alert('Please upload some audio files first!');
        return;
    }
    
    if (currentAudioIndex === -1) {
        // Start with first track
        playCustomAudio(0);
    } else {
        // Resume current track
        if (audioPlayer) {
            audioPlayer.play();
            isPlaying = true;
            updatePlayButton();
        }
    }
}

function pauseMusic() {
    if (audioPlayer && isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
        updatePlayButton();
    }
}

function stopMusic() {
    if (audioPlayer) {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
        isPlaying = false;
        currentTime = 0;
        updatePlayButton();
        stopProgressTracking();
        updateProgress();
    }
}

function nextTrack() {
    if (customAudioFiles.length === 0) return;
    
    let nextIndex = currentAudioIndex + 1;
    if (nextIndex >= customAudioFiles.length) {
        nextIndex = 0; // Loop back to first track
    }
    
    playCustomAudio(nextIndex);
}

function setVolume(volume) {
    const volumeValue = document.getElementById('volume-value');
    if (volumeValue) {
        volumeValue.textContent = volume + '%';
    }
    
    if (audioPlayer) {
        audioPlayer.volume = volume / 100;
    }
}

function updateTrackInfo(title, duration) {
    const trackTitle = document.getElementById('track-title');
    const trackDuration = document.getElementById('track-duration');
    
    if (trackTitle) trackTitle.textContent = title;
    if (trackDuration) trackDuration.textContent = duration;
}

function updatePlayButton() {
    const playBtn = document.querySelector('.control-btn[onclick="playMusic()"]');
    if (playBtn) {
        const icon = playBtn.querySelector('i');
        if (icon) {
            icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
        }
    }
}

function startProgressTracking() {
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    
    progressInterval = setInterval(updateProgress, 100);
}

function stopProgressTracking() {
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
}

function updateProgress() {
    const progressBar = document.getElementById('progress');
    if (progressBar && duration > 0) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = progressPercent + '%';
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '--:--';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function deleteCustomAudio(index) {
    if (index < 0 || index >= customAudioFiles.length) return;
    
    // Stop if this is the currently playing track
    if (index === currentAudioIndex) {
        stopMusic();
    }
    
    // Revoke the object URL to free memory
    URL.revokeObjectURL(customAudioFiles[index].url);
    
    // Remove from array
    customAudioFiles.splice(index, 1);
    
    // Update display
    updateCustomAudioList();
    
    // Save to localStorage
    saveCustomAudioFiles();
    
    // Reset current index if needed
    if (currentAudioIndex >= customAudioFiles.length) {
        currentAudioIndex = -1;
    }
}

function loadCustomAudioFiles() {
    try {
        const saved = localStorage.getItem('customAudioFiles');
        if (saved) {
            const audioMetadata = JSON.parse(saved);
            // Note: We can only restore metadata, not the actual files
            // Users will need to re-upload files on page refresh
            console.log('Loaded audio metadata:', audioMetadata);
        }
    } catch (error) {
        console.error('Error loading custom audio files:', error);
    }
}

function saveCustomAudioFiles() {
    try {
        const audioMetadata = customAudioFiles.map(audio => ({
            id: audio.id,
            name: audio.name,
            duration: audio.duration
        }));
        localStorage.setItem('customAudioFiles', JSON.stringify(audioMetadata));
    } catch (error) {
        console.error('Error saving custom audio files:', error);
    }
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize music player
    initializeMusicPlayer();
    
    // Set up mood survey
    const moodButtons = document.querySelectorAll('.mood-btn');
    moodButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const mood = this.dataset.mood;
            selectMood(mood);
        });
    });
    
    // Set up survey form
    const moodScale = document.getElementById('mood-scale');
    const stressScale = document.getElementById('stress-scale');
    
    if (moodScale) {
        moodScale.addEventListener('input', function() {
            document.getElementById('mood-value').textContent = this.value;
        });
    }
    
    if (stressScale) {
        stressScale.addEventListener('input', function() {
            document.getElementById('stress-value').textContent = this.value;
        });
    }
    
    // Load saved data
    loadSurveyData();
    loadJournalEntries();
    
    console.log('Mindful Moments website initialized successfully!');
});


