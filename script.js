const envelope = document.getElementById('envelope');
const instruction = document.querySelector('.instruction');
const heartsContainer = document.getElementById('hearts-container');

envelope.addEventListener('click', (e) => {
    // Jika surat sudah terbuka dan yang diklik adalah area teks untuk scroll,
    // maka jangan tutup amplopnya.
    if (envelope.classList.contains('open') && e.target.closest('.scrolling-text')) {
        return;
    }

    envelope.classList.toggle('open');
    
    if(envelope.classList.contains('open')) {
        instruction.innerText = "Scroll pesannya ya! ❤️";
        startHeartRain();
    } else {
        instruction.innerText = "Klik amplopnya ya! ✨";
        heartsContainer.innerHTML = ''; // Bersihkan hujan saat tutup
    }
});

function startHeartRain() {
    const symbols = ['❤️', '💖', '✨', '🌸', '🍭'];
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart-drop');
            heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heartsContainer.appendChild(heart);
            
            // Hapus elemen setelah jatuh agar ngga berat
            setTimeout(() => heart.remove(), 5000);
        }, i * 150);
    }
}