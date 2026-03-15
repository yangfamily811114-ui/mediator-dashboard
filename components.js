class MediatorSidebar extends HTMLElement {
    connectedCallback() {
        // Because of local file paths (e.g. file:///C:/path/...), extracting the filename robustly:
        let currentPath = window.location.pathname.split(/[/\\]/).pop();
        if (!currentPath || currentPath === '') currentPath = 'index.html';

        const navItems = [
            { href: 'index.html', icon: 'fa-chart-pie', text: '儀表板' },
            { href: 'company-vision.html', icon: 'fa-eye', text: '公司願景' },
            { href: 'department-goals.html', icon: 'fa-bullseye', text: '部門目標' },
            { href: 'project-groups.html', icon: 'fa-network-wired', text: '專案群組' },
            { href: 'recognition-wall.html', icon: 'fa-award', text: '榮譽牆' }
        ];

        let navHTML = navItems.map(item => {
            const isActive = currentPath === item.href || (currentPath === '' && item.href === 'index.html');
            const activeClass = isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900';
            return `
            <a href="${item.href}" class="nav-item ${isActive ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-lg ${activeClass} font-medium transition-colors">
                <i class="fa-solid ${item.icon} w-5 text-center"></i>
                ${item.text}
            </a>`;
        }).join('');

        this.innerHTML = `
        <aside class="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 shadow-sm z-20 flex flex-col">
            <!-- Logo Area -->
            <div class="h-16 flex items-center px-6 border-b border-slate-100">
                <div class="flex items-center gap-3 text-brand-700">
                    <span class="font-bold text-lg tracking-tight">慶誼 Elook AI 管理中心</span>
                </div>
            </div>

            <!-- Navigation -->
            <nav class="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                ${navHTML}
            </nav>

            <!-- Bottom Settings -->
            <div class="p-3 border-t border-slate-100">
                <a href="#" class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium transition-colors">
                    <i class="fa-solid fa-gear w-5 text-center"></i>
                    設定
                </a>
            </div>
        </aside>
        `;
    }
}
customElements.define('mediator-sidebar', MediatorSidebar);
