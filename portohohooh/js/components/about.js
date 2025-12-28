export default function renderAbout() {
    const aboutSection = document.getElementById('about');
    aboutSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">About Me</h2>
            <div class="about-content">
                <div class="about-text">
                    <p>
                        Saya adalah seorang <strong>Creative Designer</strong> dan mahasiswa aktif yang memiliki passion besar dalam dunia desain digital.
                        Selain kuliah, saya juga bekerja sebagai desainer untuk sebuah online shop, di mana saya bertanggung jawab atas branding, desain konten sosial media, dan promosi produk.
                    </p>
                    <p style="margin-top: 1rem;">
                        Kombinasi antara latar belakang akademis dan pengalaman praktis membuat saya mampu menciptakan desain yang tidak hanya estetis tetapi juga fungsional dan menjual.
                    </p>
                    <div class="stats-grid">
                        <div class="stat-item">
                            <h3>2+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div class="stat-item">
                            <h3>50+</h3>
                            <p>Projects Done</p>
                        </div>
                        <div class="stat-item">
                            <h3>10+</h3>
                            <p>Happy Clients</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
