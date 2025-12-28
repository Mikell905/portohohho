export default function renderPortfolio() {
    const portfolioSection = document.getElementById('portfolio');

    const projects = [
        { title: 'Social Media Feed', category: 'Branding', img: 'https://via.placeholder.com/400x300/333/fff?text=Social+Media' },
        { title: 'Product Poster', category: 'Digital Imaging', img: 'https://via.placeholder.com/400x300/444/fff?text=Poster' },
        { title: 'App UI Design', category: 'UI/UX', img: 'https://via.placeholder.com/400x300/555/fff?text=App+UI' },
        { title: 'Banner Ads', category: 'Marketing', img: 'https://via.placeholder.com/400x300/666/fff?text=Banner' },
    ];

    const projectsHtml = projects.map(project => `
        <div class="portfolio-item">
            <div class="portfolio-img">
                <img src="${project.img}" alt="${project.title}">
                <div class="portfolio-overlay">
                    <h3>${project.title}</h3>
                    <p>${project.category}</p>
                    <a href="#" class="btn-icon"><i class='bx bx-zoom-in'></i></a>
                </div>
            </div>
        </div>
    `).join('');

    portfolioSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">My Portfolio</h2>
            <div class="portfolio-grid">
                ${projectsHtml}
            </div>
        </div>
    `;
}
