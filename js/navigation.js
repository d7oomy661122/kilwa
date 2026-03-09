document.addEventListener('DOMContentLoaded', () => {
    const navContainer = document.getElementById('bottom-nav');
    if (!navContainer) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const navItems = [
        { id: 'discover', name: 'Discover', icon: 'fa-solid fa-compass', link: 'index.html', match: ['index.html', ''] },
        { id: 'games', name: 'Games', icon: 'fa-solid fa-gamepad', link: 'games.html', match: ['games.html'] },
        { id: 'apps', name: 'Apps', icon: 'fa-solid fa-mobile-screen', link: 'apps.html', match: ['apps.html'] }
    ];

    let navHTML = '';
    
    navItems.forEach(item => {
        const isActive = item.match.includes(currentPage) ? 'active' : '';
        navHTML += `
            <a href="${item.link}" class="nav-item ${isActive}">
                <i class="${item.icon}"></i>
                <span>${item.name}</span>
            </a>
        `;
    });

    navContainer.innerHTML = navHTML;
});
