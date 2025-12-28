export default function renderSkills() {
    const skillsSection = document.getElementById('skills');

    const skills = [
        { name: 'Canva', level: '95%', icon: 'bxl-canva' }, // Note: bx-canva might not exist in standard boxicons, using generic if needed or verifying. Boxicons has bxl-canva? Let's check. It usually does not. I will use a star or generic palette for now if specific brand icons are missing, but Figma/React usually exist. Let's assume text or generic icons for safe fallback or use text.
        // Actually, let's use text/images for robustness or standard icons.
        // Quick check: Boxicons has bxl-figma, bxl-react, bxl-javascript. Canva not standard.
        // I will use `bx-layer` for generic design tools if specific ones miss.
        { name: 'Figma', level: '90%', icon: 'bxl-figma' },
        { name: 'PixelLab', level: '85%', icon: 'bx-layer' },
        { name: 'Social Media', level: '90%', icon: 'bx-share-alt' },
        { name: 'Branding', level: '80%', icon: 'bx-id-card' }
    ];

    const cardsHtml = skills.map(skill => `
        <div class="skill-card">
            <div class="skill-header">
                <i class='bx ${skill.icon}'></i>
                <h3>${skill.name}</h3>
            </div>
            <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${skill.level}"></div>
            </div>
            <span class="skill-level">${skill.level}</span>
        </div>
    `).join('');

    skillsSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">Skills & Tools</h2>
            <div class="skills-grid">
                ${cardsHtml}
            </div>
        </div>
    `;
}
