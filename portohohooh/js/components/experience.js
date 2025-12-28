export default function renderExperience() {
    const experienceSection = document.getElementById('experience');

    const experiences = [
        {
            role: 'Creative Designer',
            company: 'Online Shop (Fashion)',
            period: '2023 - Present',
            desc: 'Designing social media content, managing visual branding, and creating promotional materials.'
        },
        {
            role: 'Freelance Designer',
            company: 'Self Employed',
            period: '2022 - Present',
            desc: 'Handling various design projects for UMKM and personal clients, ranging from logo design to packaging.'
        }
    ];

    const experienceHtml = experiences.map(exp => `
        <div class="experience-card">
            <div class="exp-header">
                <h3>${exp.role}</h3>
                <span class="exp-date">${exp.period}</span>
            </div>
            <h4>${exp.company}</h4>
            <p>${exp.desc}</p>
        </div>
    `).join('');

    experienceSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">Experience</h2>
            <div class="experience-list">
                ${experienceHtml}
            </div>
        </div>
    `;
}
