// ===== GLOBAL STATE =====
let currentPage = 1;
const totalPages = 7;
let currentQuestion = 1;
const totalQuestions = 5;
let giftClickCount = 0;
const giftClicksNeeded = 3;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeQuiz();
    setupEventListeners();
    randomizeAnswers();
});

// ===== QUIZ INITIALIZATION =====
function initializeQuiz() {
    const answers = document.querySelectorAll('.answer-btn');
    answers.forEach(btn => {
        btn.addEventListener('click', handleAnswer);
    });
}

// ===== RANDOMIZE ANSWERS FOR QUESTION 1 =====
function randomizeAnswers() {
    const q1 = document.querySelector('[data-question="1"]');
    const buttons = q1.querySelectorAll('.answer-btn');
    const buttonsArray = Array.from(buttons);
    
    // Fisher-Yates shuffle
    for (let i = buttonsArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = buttonsArray[i].textContent;
        buttonsArray[i].textContent = buttonsArray[j].textContent;
        
        // Update data-correct attribute
        const tempCorrect = buttonsArray[i].dataset.correct;
        buttonsArray[i].dataset.correct = buttonsArray[j].dataset.correct;
        buttonsArray[j].dataset.correct = tempCorrect;
        
        buttonsArray[j].textContent = temp;
    }
}

// ===== HANDLE ANSWER =====
function handleAnswer(e) {
    const button = e.target;
    const isCorrect = button.dataset.correct === 'true';
    const questionNum = parseInt(document.querySelector('.quiz-question:not([style*="display: none"])').dataset.question);

    if (!isCorrect) {
        // Wrong answer
        button.classList.add('wrong');
        const errorMsg = document.querySelector('.error-message');
        errorMsg.style.display = 'block';
        setTimeout(() => {
            button.classList.remove('wrong');
            errorMsg.style.display = 'none';
        }, 1500);
        return;
    }

    // Special handling for question 3
    if (questionNum === 3) {
        button.classList.add('correct');
        setTimeout(() => {
            nextQuestion();
        }, 800);
        return;
    }

    // Special handling for question 5
    if (questionNum === 5) {
        button.classList.add('correct');
        setTimeout(() => {
            goToPage(3); // Win page
        }, 800);
        return;
    }

    // Regular handling
    button.classList.add('correct');
    setTimeout(() => {
        nextQuestion();
    }, 800);
}

// ===== NEXT QUESTION =====
function nextQuestion() {
    const currentQuiz = document.querySelector('.quiz-question:not([style*="display: none"])');
    currentQuiz.style.display = 'none';
    
    currentQuestion++;
    
    if (currentQuestion <= totalQuestions) {
        const nextQuiz = document.querySelector(`[data-question="${currentQuestion}"]`);
        nextQuiz.style.display = 'block';
        
        const progressCurrent = document.querySelector('.progress-current');
        progressCurrent.textContent = currentQuestion;
    } else {
        goToPage(3); // Win page
    }
}

// ===== ESCAPE BUTTON FOR QUESTION 3 =====
document.addEventListener('mousemove', (e) => {
    const noButton = document.querySelector('.btn-no');
    if (noButton && noButton.offsetParent !== null) {
        const rect = noButton.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // If mouse is within 80px, move button
        if (distance < 80) {
            const angle = Math.atan2(dy, dx);
            const moveX = Math.cos(angle) * 150;
            const moveY = Math.sin(angle) * 150;
            
            noButton.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
            noButton.style.transform = 'translate(0, 0)';
        }
    }
});

// Handle NO button click to show error popup
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-no')) {
        const questionNum = parseInt(document.querySelector('.quiz-question:not([style*="display: none"])').dataset.question);
        
        if (questionNum === 5) {
            showErrorPopup();
        }
    }
});

// ===== ERROR POPUP =====
function showErrorPopup() {
    const popup = document.querySelector('.error-popup');
    popup.style.display = 'flex';
    
    const closeBtn = document.querySelector('.btn-close-error');
    closeBtn.addEventListener('click', () => {
        popup.style.display = 'none';
    });
}

// ===== GIFT BOX INTERACTION =====
const giftBox = document.getElementById('giftBox');
if (giftBox) {
    giftBox.addEventListener('click', () => {
        giftClickCount++;
        giftBox.classList.add('shake');
        
        setTimeout(() => {
            giftBox.classList.remove('shake');
        }, 400);
        
        const counter = document.getElementById('clickCounter');
        counter.textContent = `Кликов: ${giftClickCount}/${giftClicksNeeded}`;
        
        if (giftClickCount === giftClicksNeeded) {
            openGiftBox();
        }
    });
}

function openGiftBox() {
    giftBox.classList.add('open');
    createConfetti();
    playSound();
    
    setTimeout(() => {
        goToPage(4); // Letter page
    }, 2000);
}

// ===== CONFETTI EFFECT =====
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-falling');
    const colors = ['#d4af37', '#e74c3c', '#3498db', '#2ecc71', '#f39c12'];
    
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.delay = Math.random() * 0.5 + 's';
        
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}

// ===== FIREWORKS EFFECT =====
function createFireworks() {
    const container = document.querySelector('.hearts-container');
    const icons = ['❤️', '✨', '🎉', '⭐', '💫'];
    
    for (let i = 0; i < 50; i++) {
        const element = document.createElement('div');
        element.classList.add('heart');
        element.textContent = icons[Math.floor(Math.random() * icons.length)];
        element.style.left = Math.random() * 100 + 'vw';
        element.style.fontSize = Math.random() * 2 + 1.5 + 'rem';
        element.style.delay = Math.random() * 0.3 + 's';
        
        container.appendChild(element);
        
        setTimeout(() => {
            element.remove();
        }, 4500);
    }
}

// ===== SOUND EFFECT (optional) =====
function playSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// ===== SETUP EVENT LISTENERS =====
function setupEventListeners() {
    // Start button
    document.querySelector('.btn-start').addEventListener('click', () => {
        goToPage(2);
    });

    // Final button
    const finalBtn = document.querySelector('.btn-final');
    if (finalBtn) {
        finalBtn.addEventListener('click', () => {
            createConfetti();
            createFireworks();
            playSound();
        });
    }

    // Navigation buttons
    document.querySelector('.btn-next').addEventListener('click', () => {
        goToPage(currentPage + 1);
    });

    document.querySelector('.btn-prev').addEventListener('click', () => {
        goToPage(currentPage - 1);
    });
}

// ===== PAGE NAVIGATION =====
function goToPage(pageNum) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        setTimeout(() => {
            page.style.display = 'none';
        }, 400);
    });

    // Show new page
    currentPage = pageNum;
    const newPage = document.querySelector(`.page-${getPageClass(pageNum)}`);
    
    setTimeout(() => {
        newPage.style.display = 'flex';
        newPage.classList.add('active');
    }, 100);

    // Update navigation buttons
    updateNavButtons();
    
    // Reset scroll
    window.scrollTo(0, 0);
}

function getPageClass(pageNum) {
    const classes = ['1', 'quiz', 'win', 'letter', 'gallery', 'birthday', 'final'];
    return classes[pageNum - 1];
}

function updateNavButtons() {
    const prevBtn = document.querySelector('.btn-prev');
    const nextBtn = document.querySelector('.btn-next');

    // Quiz page doesn't need navigation buttons
    if (currentPage === 2) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
    } 
    // First page - no prev, no next
    else if (currentPage === 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
    }
    // Last page - show prev, no next
    else if (currentPage === totalPages) {
        prevBtn.style.display = 'inline-block';
        nextBtn.style.display = 'none';
    }
    // Middle pages
    else {
        prevBtn.style.display = 'inline-block';
        nextBtn.style.display = 'inline-block';
    }
}

// ===== PAGE TRANSITIONS =====
function animatePageTransition(fromPage, toPage) {
    fromPage.style.animation = 'fadeOut 0.5s ease-out forwards';
    toPage.style.animation = 'fadeIn 0.5s ease-in forwards';
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentPage < totalPages) {
        goToPage(currentPage + 1);
    } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        goToPage(currentPage - 1);
    }
});

// ===== SCROLL PREVENTION ON MOBILE =====
document.addEventListener('touchmove', (e) => {
    const scrollableElement = document.querySelector('.page.active');
    if (scrollableElement && scrollableElement.scrollHeight <= scrollableElement.clientHeight) {
        e.preventDefault();
    }
});

// ===== RESPONSIVE HANDLING =====
window.addEventListener('resize', () => {
    // Recalculate responsive elements if needed
});

// ===== PREVENT ZOOM ON MOBILE =====
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
});

// ===== PRELOAD IMAGES =====
function preloadImages() {
    const images = [
        'assets/images/photo1.jpg',
        'assets/images/photo2.jpg',
        'assets/images/photo3.jpg',
        'assets/images/photo4.jpg',
        'assets/images/photo5.jpg',
        'assets/images/photo6.jpg'
    ];

    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

preloadImages();

// ===== SMOOTH SCROLL FOR LONGER PAGES =====
const pages = document.querySelectorAll('.page');
pages.forEach(page => {
    if (page.scrollHeight > page.clientHeight) {
        page.style.overflowY = 'auto';
        page.style.scrollBehavior = 'smooth';
    }
});

// ===== LOG INITIALIZATION =====
console.log('🎉 Birthday website initialized successfully!');
console.log('📊 Total pages:', totalPages);
console.log('❓ Total questions:', totalQuestions);
