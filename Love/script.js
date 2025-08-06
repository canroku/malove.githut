// Ekran geçişleri için fonksiyonlar
let currentScreen = 'screen1';
let screenHistory = [];

function showScreen(screenId) {
    // Önceki ekranı geçmişe ekle
    if (currentScreen !== screenId) {
        screenHistory.push(currentScreen);
    }
    
    // Tüm ekranları gizle
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // Belirtilen ekranı göster
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
    
    // Geri dönme tuşunu göster/gizle
    const backButton = document.getElementById('backButton');
    if (screenId === 'screen1') {
        backButton.classList.remove('show');
    } else {
        backButton.classList.add('show');
    }
    
    // Kedi fotoğraflarını yenile
    refreshCatPhotos();
}

// Geri dönme fonksiyonu
function goBack() {
    if (screenHistory.length > 0) {
        const previousScreen = screenHistory.pop();
        currentScreen = previousScreen;
        
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.classList.remove('active'));
        document.getElementById(previousScreen).classList.add('active');
        
        const backButton = document.getElementById('backButton');
        if (previousScreen === 'screen1') {
            backButton.classList.remove('show');
        }
        
        refreshCatPhotos();
    }
}

function goToScreen1() {
    showScreen('screen1');
}

function goToScreen2() {
    showScreen('screen2');
}

function goToScreen3() {
    showScreen('screen3');
}

function goToScreen4() {
    showScreen('screen4');
}

function goToScreen5() {
    showScreen('screen5');
    resetMovingButton();
}

function goToScreen6() {
    showScreen('screen6');
}

// Hareket eden "Evet" butonu için değişkenler
let moveCount = 0;
let buttonMoved = false;

function resetMovingButton() {
    moveCount = 0;
    buttonMoved = false;
    const yesBtn = document.getElementById('movingYes');
    yesBtn.style.position = 'relative';
    yesBtn.style.left = '0px';
    yesBtn.style.top = '0px';
    yesBtn.style.display = 'inline-block';
    yesBtn.textContent = 'Evet 😡';
}

function getRandomPosition() {
    const container = document.querySelector('#screen5 .container');
    const containerRect = container.getBoundingClientRect();
    const buttonWidth = 120;
    const buttonHeight = 50;
    
    const maxX = containerRect.width - buttonWidth;
    const maxY = containerRect.height - buttonHeight;
    
    const x = Math.random() * maxX - (maxX / 2);
    const y = Math.random() * maxY - (maxY / 2);
    
    return { x, y };
}

function handleMovingYes() {
    const yesBtn = document.getElementById('movingYes');
    moveCount++;
    
    if (moveCount < 20) {
        // Butonu rastgele konuma taşı
        const position = getRandomPosition();
        yesBtn.style.position = 'relative';
        yesBtn.style.left = position.x + 'px';
        yesBtn.style.top = position.y + 'px';
        yesBtn.style.transition = 'all 0.3s ease';
        
        // Buton metnini değiştir
        const messages = [
            'Evet 😡',
            'Gerçekten mi? 🤔',
            'Emin misin? 😏',
            'Hala evet mi? 😅',
            'Son şansın! 😜',
            'Vazgeç artık! 😂',
            'Olmaz! 🙈',
            'Hayır de! 💕',
            'Lütfen! 🥺',
            'Son kez! 😘'
        ];
        
        if (moveCount < messages.length) {
            yesBtn.textContent = messages[moveCount];
        } else {
            yesBtn.textContent = 'Yakaladın! 😄';
        }
        
        // Butonu biraz titret
        yesBtn.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            yesBtn.style.animation = '';
        }, 500);
        
    } else {
        // 20 kere denedikten sonra butonu kaybet
        yesBtn.style.opacity = '0';
        yesBtn.style.transform = 'scale(0)';
        yesBtn.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            yesBtn.style.display = 'none';
            
            // Tebrik mesajı göster
            const congratsMessage = document.createElement('div');
            congratsMessage.innerHTML = `
                <div style="
                    background: linear-gradient(45deg, #ff6b9d, #ff8e9b);
                    color: white;
                    padding: 20px;
                    border-radius: 15px;
                    margin: 20px 0;
                    font-size: 1.2rem;
                    animation: bounce 1s infinite;
                ">
                    Tebrikler! Artık sadece "Hayır" seçeneğin var! 😂💕
                </div>
            `;
            
            const buttonsDiv = document.querySelector('#screen5 .buttons');
            buttonsDiv.appendChild(congratsMessage);
        }, 500);
    }
}

// CSS animasyonu ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Şarkı listesi
const songs = [
    {
        title: "Aşk Şarkısı 1",
        youtube: "https://www.youtube.com/watch?v=tNt5JnGl1Y8&list=RDtNt5JnGl1Y8&start_radio=1"
    },
    {
        title: "Aşk Şarkısı 2", 
        youtube: "https://www.youtube.com/watch?v=3zEKSsK6tQg"
    },
    {
        title: "Aşk Şarkısı 3",
        youtube: "https://www.youtube.com/watch?v=h-ivB-FKL1I"
    },
    {
        title: "Aşk Şarkısı 4",
        youtube: "https://www.youtube.com/watch?v=PPsry4a2TrY"
    }
];

let currentSongIndex = 0;
let isPlaying = false;

// Müzik kontrolleri
function toggleMusic() {
    const musicBtn = document.getElementById('musicToggle');
    
    if (isPlaying) {
        musicBtn.textContent = '🎵';
        musicBtn.style.background = 'linear-gradient(45deg, #ff6b9d, #c44569)';
        isPlaying = false;
        stopRomanticEffects();
    } else {
        musicBtn.textContent = '🎶';
        musicBtn.style.background = 'linear-gradient(45deg, #4caf50, #81c784)';
        isPlaying = true;
        startRomanticEffects();
    }
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    const songInfo = document.getElementById('songInfo');
    songInfo.textContent = songs[currentSongIndex].title;
    
    // Şarkı değiştiğinde efekt
    createSparkles();
}

function openYoutube() {
    window.open(songs[currentSongIndex].youtube, '_blank');
}

// Otomatik müzik başlatma
function initializeMusic() {
    const songInfo = document.getElementById('songInfo');
    songInfo.textContent = songs[currentSongIndex].title;
    
    // Sayfa yüklendiğinde müziği başlat
    setTimeout(() => {
        toggleMusic();
    }, 1000);
}

// Kedi fotoğraflarını yenileme
function refreshCatPhotos() {
    const catPhotos = document.querySelectorAll('.cat-photo');
    catPhotos.forEach((photo, index) => {
        // Rastgele parametre ekleyerek cache'i bypass et
        const timestamp = new Date().getTime();
        const originalSrc = photo.src.split('?')[0];
        photo.src = originalSrc + '?t=' + timestamp;
    });
}

// Romantik efektler
function addRomanticEffects() {
    // Rastgele romantik emojiler
    const romanticEmojis = ['💕', '💖', '💗', '💘', '💝', '💞', '💟', '❤️', '🧡', '💛', '💚', '💙', '💜', '🤍', '🖤', '🤎'];
    
    setInterval(() => {
        const emoji = document.createElement('div');
        emoji.textContent = romanticEmojis[Math.floor(Math.random() * romanticEmojis.length)];
        emoji.style.position = 'fixed';
        emoji.style.left = Math.random() * window.innerWidth + 'px';
        emoji.style.top = window.innerHeight + 'px';
        emoji.style.fontSize = (Math.random() * 20 + 15) + 'px';
        emoji.style.pointerEvents = 'none';
        emoji.style.animation = 'floatUp 4s ease-out forwards';
        emoji.style.zIndex = '999';
        
        document.body.appendChild(emoji);
        
        setTimeout(() => {
            if (emoji.parentNode) {
                emoji.parentNode.removeChild(emoji);
            }
        }, 4000);
    }, 2000);
}

// Gelişmiş romantik efektler
let romanticInterval;
let sparkleInterval;

function startRomanticEffects() {
    // Sürekli romantik emojiler
    romanticInterval = setInterval(() => {
        createFloatingEmoji();
    }, 800);
    
    // Sürekli parıltılar
    sparkleInterval = setInterval(() => {
        createSparkles();
    }, 1500);
}

function stopRomanticEffects() {
    if (romanticInterval) clearInterval(romanticInterval);
    if (sparkleInterval) clearInterval(sparkleInterval);
}

function createFloatingEmoji() {
    const romanticEmojis = ['💕', '💖', '💗', '💘', '💝', '💞', '💟', '❤️', '🧡', '💛', '💚', '💙', '💜', '🤍', '🌹', '🌺', '🦋', '✨', '💫', '⭐'];
    
    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.textContent = romanticEmojis[Math.floor(Math.random() * romanticEmojis.length)];
    emoji.style.left = Math.random() * window.innerWidth + 'px';
    emoji.style.top = window.innerHeight + 'px';
    
    const romanticEffects = document.getElementById('romanticEffects');
    if (romanticEffects) {
        romanticEffects.appendChild(emoji);
        
        setTimeout(() => {
            if (emoji.parentNode) {
                emoji.parentNode.removeChild(emoji);
            }
        }, 4000);
    }
}

function createSparkles() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * window.innerWidth + 'px';
            sparkle.style.top = Math.random() * window.innerHeight + 'px';
            
            const sparklesContainer = document.getElementById('sparkles');
            if (sparklesContainer) {
                sparklesContainer.appendChild(sparkle);
                
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.parentNode.removeChild(sparkle);
                    }
                }, 2000);
            }
        }, i * 100);
    }
}

// Kedi galerisi etkileşimi
function addCatGalleryEffects() {
    const galleryCats = document.querySelectorAll('.gallery-cat');
    galleryCats.forEach(cat => {
        cat.addEventListener('click', () => {
            // Tıklanan kediye özel efekt
            cat.style.transform = 'scale(1.2) rotate(360deg)';
            cat.style.transition = 'all 0.5s ease';
            
            // Kalp patlaması
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.textContent = '💖';
                    heart.style.position = 'absolute';
                    heart.style.left = cat.offsetLeft + 'px';
                    heart.style.top = cat.offsetTop + 'px';
                    heart.style.fontSize = '20px';
                    heart.style.pointerEvents = 'none';
                    heart.style.animation = 'floatUp 2s ease-out forwards';
                    heart.style.zIndex = '1000';
                    
                    cat.parentNode.appendChild(heart);
                    
                    setTimeout(() => {
                        if (heart.parentNode) {
                            heart.parentNode.removeChild(heart);
                        }
                    }, 2000);
                }, i * 100);
            }
            
            setTimeout(() => {
                cat.style.transform = '';
            }, 500);
        });
    });
}

// Sayfa yüklendiğinde ilk ekranı göster
document.addEventListener('DOMContentLoaded', function() {
    showScreen('screen1');
    
    // Müzik sistemini başlat
    initializeMusic();
    
    // Kalp animasyonlarını başlat
    createFloatingHearts();
    
    // Kedi galerisi efektlerini ekle
    setTimeout(addCatGalleryEffects, 2000);
    
    // Sürekli arka plan efektleri
    setTimeout(() => {
        setInterval(createSparkles, 5000);
    }, 3000);
});

function createFloatingHearts() {
    setInterval(() => {
        if (document.getElementById('screen4').classList.contains('active')) {
            createHeart();
        }
    }, 500);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    
    const heartsContainer = document.querySelector('#screen4 .hearts');
    if (heartsContainer) {
        heartsContainer.appendChild(heart);
        
        // Kalbi 5 saniye sonra kaldır
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 5000);
    }
}

// Özel efektler
function addSparkles() {
    const sparkles = ['✨', '💫', '⭐', '🌟', '💖'];
    
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = Math.random() * window.innerWidth + 'px';
        sparkle.style.top = Math.random() * window.innerHeight + 'px';
        sparkle.style.fontSize = '20px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.animation = 'sparkle 2s ease-out forwards';
        sparkle.style.zIndex = '1000';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }, 3000);
}

// Sparkle animasyonu
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Sparkle efektini başlat
setTimeout(addSparkles, 2000);