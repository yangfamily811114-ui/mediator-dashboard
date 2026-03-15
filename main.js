document.addEventListener('DOMContentLoaded', () => {


    // Edit Vision functionality
    const editBtn = document.getElementById('editVisionBtn');
    const saveBtn = document.getElementById('saveVisionBtn');
    const displayArea = document.getElementById('visionDisplay');
    const editor = document.getElementById('visionEditor');

    editBtn.addEventListener('click', () => {
        // Hide display, show editor
        displayArea.classList.add('hidden');
        editor.classList.remove('hidden');
        
        // Hide edit btn, show save btn
        editBtn.classList.add('hidden');
        saveBtn.classList.remove('hidden');
        
        // Focus editor
        editor.focus();
    });

    saveBtn.addEventListener('click', () => {
        const newText = editor.value.trim();
        
        // Simple markdown-style dash to UL/LI conversion for display
        if (newText) {
            const listItems = newText.split('\n')
                .filter(line => line.trim().length > 0)
                .map(line => {
                    let text = line.replace(/^-/, '').trim();
                    // Bold text before colon
                    if (text.includes('：')) { // updated to full-width colon for Chinese
                        const parts = text.split('：');
                        text = `<strong>${parts[0]}：</strong>${parts.slice(1).join('：')}`;
                    } else if (text.includes(':')) {
                        const parts = text.split(':');
                        text = `<strong>${parts[0]}:</strong>${parts.slice(1).join(':')}`;
                    }
                    return `<li>${text}</li>`;
                })
                .join('');
            
            displayArea.innerHTML = `<ul class="list-disc pl-4 space-y-2">${listItems}</ul>`;
        }

        // Hide editor, show display
        editor.classList.add('hidden');
        displayArea.classList.remove('hidden');
        
        // Hide save btn, show edit btn
        saveBtn.classList.add('hidden');
        editBtn.classList.remove('hidden');

        // Optional: show a micro-notification here
        showNotification('策略目標已成功更新');
    });

    function showNotification(msg) {
        const notif = document.createElement('div');
        notif.className = 'fixed bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg text-sm flex items-center gap-3 transform translate-y-10 opacity-0 transition-all duration-300 z-50';
        notif.innerHTML = `<i class="fa-solid fa-check-circle text-green-400"></i> ${msg}`;
        
        document.body.appendChild(notif);
        
        // Trigger animation
        setTimeout(() => {
            notif.classList.remove('translate-y-10', 'opacity-0');
            notif.classList.add('translate-y-0', 'opacity-100');
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notif.classList.remove('translate-y-0', 'opacity-100');
            notif.classList.add('translate-y-10', 'opacity-0');
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    }
});
