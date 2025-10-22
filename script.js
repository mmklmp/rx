document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('gallery');
    const imageCount = 35;
    let images = [];

    function fetchImages() {
        for (let i = 0; i < imageCount; i++) {
            images.push(`https://source.unsplash.com/random/800x600?nature&sig=${Math.floor(Math.random() * 1000)}`);
        }
        renderImages();
    }

    function renderImages() {
        images.sort(() => Math.random() - 0.5);
        images.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            gallery.appendChild(img);
        });
        images = [];
    }

    fetchImages();

    // Variable font mouse-over effect
    const siteTitle = document.querySelector('.site-title a');
    siteTitle.addEventListener('mousemove', (e) => {
        const rect = e.target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const weight = 100 + (x / rect.width) * 700;
        siteTitle.style.fontVariationSettings = `'wght' ${weight}`;
    });

    // Split type mouse-over effect
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const text = link.textContent;
        link.setAttribute('data-text', text);
    });

    // Responsive gradient background
    const getRandomColor = () => {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    };
    const color1 = getRandomColor();
    const color2 = getRandomColor();

    document.body.addEventListener('mousemove', (e) => {
        const { clientX: x, clientY: y } = e;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const xPercent = (x / width) * 100;
        const yPercent = (y / height) * 100;
        document.body.style.background = `radial-gradient(circle at ${xPercent}% ${yPercent}%, ${color1}, ${color2})`;
    });

    // Infinite scroll
    let isLoading = false;
    window.addEventListener('scroll', () => {
        if (!isLoading && window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
            isLoading = true;
            fetchImages();
            // Reset isLoading after a short delay to prevent multiple rapid calls
            setTimeout(() => {
                isLoading = false;
            }, 1000);
        }
    });
});
