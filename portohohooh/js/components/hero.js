export default function renderHero() {
    const heroSection = document.getElementById('home');
    heroSection.innerHTML = `
        <div class="container hero-container">
            <div class="hero-content">
                <span class="subtitle">Hello, I'm Michael Benz</span>
                <h1 class="headline">Creative Designer & <br> Digital Enthusiast</h1>
                <p class="description">
                    Mahasiswa and Online Shop Creative Designer. 
                    Menciptakan visual yang memukau untuk brand Anda.
                </p>
                <div class="cta-buttons">
                    <a href="#portfolio" class="btn btn-primary">View Portfolio</a>
                    <a href="#contact" class="btn btn-outline">Contact Me</a>
                </div>
            </div>
            <div class="hero-image">
                <!-- Placeholder for Hero Image 3D/Illustration -->
                <div class="image-wrapper">
                    <img src="https://via.placeholder.com/500x500/1e293b/a855f7?text=Designer+Avatar" alt="Designer Avatar" class="floating-anim">
                </div>
            </div>
        </div>
    `;

    // Add specific styles for Hero if needed (that aren't in global)
    // For now global style.css handles utility classes
}
