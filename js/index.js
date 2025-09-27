document.addEventListener('DOMContentLoaded', function() {
    var clickableDiv = document.getElementById('clickableDiv');
    if (clickableDiv) {
        clickableDiv.addEventListener('click', function() {
            window.location.href = '/ultimate-blend.html';
        });
    }

    var clickableDiv3 = document.getElementById('clickableDiv__3');
    if (clickableDiv3) {
        clickableDiv3.addEventListener('click', function() {
            window.location.href = '/ultra-clean.html';
        });
    }

    var clickableDiv2 = document.getElementById('clickableDiv__2');
    if (clickableDiv2) {
        clickableDiv2.addEventListener('click', function() {
            window.location.href = '/index.html';
        });
    }

    // Swiper video click simulation
    var heroVideo = document.querySelector('.image__container video');
    if (heroVideo) {
        // 8 segments, all go to www.zydot.com for now
        var urls = [
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html'
        ];
        heroVideo.addEventListener('click', function() {
            var duration = heroVideo.duration;
            if (!duration || isNaN(duration)) return;
            var segmentLength = duration / 8;
            var currentTime = heroVideo.currentTime;
            var index = Math.floor(currentTime / segmentLength);
            if (index < 0) index = 0;
            if (index > 7) index = 7;
            window.location.href = urls[index];
        });
    }

    //!  ████████████████████████████████████  FILTER ARRAY 
    const flexLink3 = document.querySelector('.header__flex-item3');
    if (flexLink3) {
        flexLink3.addEventListener('click', () => {
            window.location.href = "/faq.html";
        });
    }

    const flexLinkLogo = document.querySelector('.header__item-1b');
    if (flexLinkLogo) {
        flexLinkLogo.addEventListener('click', () => {
            window.location.href = "/index.html";
        });
    }

    // Canvas fade effect for video
    var video = document.querySelector('.image__container video');
    if (video) {
        // Create canvas
        var canvas = document.createElement('canvas');
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        canvas.style.display = 'block';
        canvas.style.objectFit = 'cover';
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
        video.parentNode.insertBefore(canvas, video);
        video.style.display = 'none';

        // Ensure video plays for canvas rendering
        video.muted = true;
        video.autoplay = true;
        video.playsInline = true;
        video.play();

        var running = true;
        function drawFrame() {
            if (!running) return;
            var ctx = canvas.getContext('2d');
            // Resize canvas if video size changes
            if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            // Draw fade mask
            var fadeSize = Math.round(canvas.width * 0.04); // left/right
            var fadeSizeY = Math.round(canvas.height * 0.08); // top/bottom
            // Top
            var grad = ctx.createLinearGradient(0, 0, 0, fadeSizeY);
            grad.addColorStop(0, 'rgba(255,255,255,1)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, fadeSizeY);
            // Bottom
            grad = ctx.createLinearGradient(0, canvas.height - fadeSizeY, 0, canvas.height);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(1, 'rgba(255,255,255,1)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, canvas.height - fadeSizeY, canvas.width, fadeSizeY);
            // Left
            grad = ctx.createLinearGradient(0, 0, fadeSize, 0);
            grad.addColorStop(0, 'rgba(255,255,255,1)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, fadeSize, canvas.height);
            // Right
            grad = ctx.createLinearGradient(canvas.width - fadeSize, 0, canvas.width, 0);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(1, 'rgba(255,255,255,1)');
            ctx.fillStyle = grad;
            ctx.fillRect(canvas.width - fadeSize, 0, fadeSize, canvas.height);
            ctx.globalCompositeOperation = 'source-over';
            requestAnimationFrame(drawFrame);
        }
        video.addEventListener('play', function() {
            running = true;
            drawFrame();
        });
        video.addEventListener('pause', function() {
            running = false;
        });
        video.addEventListener('ended', function() {
            running = false;
        });
        video.loop = true;
        if (!video.paused) {
            running = true;
            drawFrame();
        }

        // 8 clickable segment URLs
        var urls = [
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html',
            '/ultra-clean.html',
            '/ultimate-blend.html'
        ];
        canvas.addEventListener('click', function() {
            var duration = video.duration;
            if (!duration || isNaN(duration)) return;
            var segmentLength = duration / 8;
            var currentTime = video.currentTime;
            var index = Math.floor(currentTime / segmentLength);
            if (index < 0) index = 0;
            if (index > 7) index = 7;
            window.location.href = urls[index];
        });
    }
});

