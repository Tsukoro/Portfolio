document.addEventListener('DOMContentLoaded', () => {
    const projectsGrid = document.getElementById('projects-grid');

    // Function to render projects
    function renderProjects() {
        projectsGrid.innerHTML = ''; // Clear existing content

        projectsData.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card';

            // Create tags HTML
            const tagsHtml = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

            // Explicit "Live" / "Code" links
            const links = [];
            if (project.link) links.push(`<a href="${project.link}" target="_blank" rel="noopener">Live &#8599;</a>`);
            if (project.repo) links.push(`<a href="${project.repo}" target="_blank" rel="noopener">Code &#8599;</a>`);
            const linksHtml = links.length ? `<div class="project-links">${links.join('')}</div>` : '';

            card.innerHTML = `
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-tags">
                    ${tagsHtml}
                </div>
                ${linksHtml}
            `;

            // Open the live project on click (or the code if there is no live version)
            const target = project.link || project.repo;
            card.addEventListener('click', (e) => {
                if (e.target.closest('a')) return; // explicit links handle themselves
                if (target && target !== '#') {
                    window.open(target, '_blank');
                }
            });

            projectsGrid.appendChild(card);
        });
    }

    // Initial render
    renderProjects();

    // Keep the copyright year current
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
