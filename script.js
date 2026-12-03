document.addEventListener("DOMContentLoaded", function () {
    const openBtn = document.getElementById("openBtn");
    const resetBtn = document.getElementById("resetBtn");
    const envelope = document.getElementById("envelope");
    const audio = document.getElementById("sound");

    let currentPage = 1;
    const totalPages = 23;
    let isOpen = false;
    let hasPlayed = false;

    function playAudioOnce() {
        if (audio && !hasPlayed) {
            audio.play().then(() => {
                hasPlayed = true;
            }).catch((e) => {
                console.log("Nhac.mp3:", e);
            });
        }
    }

    function updateActivePage() {
        document.querySelectorAll(".lyric-page").forEach((el) => {
            el.classList.remove("active");
        });
        const activeEl = document.getElementById("page" + currentPage);
        if (activeEl) {
            activeEl.classList.add("active");
        }
    }

    function nextLyric() {
        currentPage = currentPage < totalPages ? currentPage + 1 : 1;
        updateActivePage();
    }

    if (envelope) {
        envelope.addEventListener("click", function () {
            if (isOpen) {
                nextLyric();
            }
        });
    }

    if (openBtn && envelope) {
        openBtn.addEventListener("click", function () {
            envelope.classList.remove("close");
            envelope.classList.add("open");
            isOpen = true;
            openBtn.style.display = "none";
            if (resetBtn) {
                resetBtn.style.display = "inline-block";
            }
            playAudioOnce();
        });
    }

    if (resetBtn && envelope) {
        resetBtn.addEventListener("click", function () {
            envelope.classList.remove("open");
            envelope.classList.add("close");
            isOpen = false;
            setTimeout(function () {
                currentPage = 1;
                updateActivePage();
                resetBtn.style.display = "none";
                if (openBtn) {
                    openBtn.style.display = "inline-block";
                }
            }, 600);
            playAudioOnce();
        });
    }
});
