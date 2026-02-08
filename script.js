class RemindersApp {
    constructor() {
        this.reminders = this.loadReminders();
        this.currentView = 'cards';
        this.currentPeriod = 'month';
        this.currentDate = new Date();
        this.activeFilter = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updatePeriodDisplay();
        this.render();
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('reminderForm').addEventListener('submit', (e) => this.addReminder(e));

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchView(e.target.dataset.view));
        });

        // Navigation
        document.getElementById('prevBtn').addEventListener('click', () => this.goToPreviousPeriod());
        document.getElementById('nextBtn').addEventListener('click', () => this.goToNextPeriod());
        document.getElementById('periodSelect').addEventListener('change', (e) => this.changePeriod(e.target.value));

        // Filter
        document.getElementById('hashtagFilter').addEventListener('input', (e) => this.filterByHashtag(e.target.value));
        document.getElementById('clearFilterBtn').addEventListener('click', () => this.clearFilter());

        // Export/Import
        document.getElementById('exportBtn').addEventListener('click', () => this.exportReminders());
        document.getElementById('importFile').addEventListener('change', (e) => this.importReminders(e));
    }

    addReminder(event) {
        event.preventDefault();

        const eventInput = document.getElementById('eventInput').value.trim();
        const description = document.getElementById('descriptionInput').value.trim();
        const dateTime = document.getElementById('dateTimeInput').value;
        const remarks = document.getElementById('remarksInput').value.trim();
        const hashtagInput = document.getElementById('hashtagInput').value.trim();

        if (!eventInput || !dateTime) {
            alert('Please fill in Event and Date & Time');
            return;
        }

        // Parse hashtags
        const hashtags = hashtagInput
            .split(' ')
            .filter(tag => tag.startsWith('#') && tag.length > 1)
            .map(tag => tag.toLowerCase());

        const reminder = {
            id: Date.now(),
            event: eventInput,
            description,
            dateTime: new Date(dateTime),
            remarks,
            hashtags,
            createdAt: new Date()
        };

        this.reminders.push(reminder);
        this.saveReminders();
        this.clearForm();
        this.render();

        // Show success message
        this.showNotification('Reminder added successfully! ✓');
    }

    clearForm() {
        document.getElementById('reminderForm').reset();
    }

    deleteReminder(id) {
        if (confirm('Delete this reminder?')) {
            this.reminders = this.reminders.filter(r => r.id !== id);
            this.saveReminders();
            this.render();
            this.showNotification('Reminder deleted');
        }
    }

    switchView(view) {
        this.currentView = view;
        document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        this.render();
    }

    changePeriod(period) {
        this.currentPeriod = period;
        this.currentDate = new Date();
        this.updatePeriodDisplay();
        this.render();
    }

    goToPreviousPeriod() {
        const date = new Date(this.currentDate);
        switch (this.currentPeriod) {
            case 'week':
                date.setDate(date.getDate() - 7);
                break;
            case 'month':
                date.setMonth(date.getMonth() - 1);
                break;
            case 'year':
                date.setFullYear(date.getFullYear() - 1);
                break;
        }
        this.currentDate = date;
        this.updatePeriodDisplay();
        this.render();
    }

    goToNextPeriod() {
        const date = new Date(this.currentDate);
        switch (this.currentPeriod) {
            case 'week':
                date.setDate(date.getDate() + 7);
                break;
            case 'month':
                date.setMonth(date.getMonth() + 1);
                break;
            case 'year':
                date.setFullYear(date.getFullYear() + 1);
                break;
        }
        this.currentDate = date;
        this.updatePeriodDisplay();
        this.render();
    }

    updatePeriodDisplay() {
        const date = this.currentDate;
        const months = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'];

        let display = '';
        switch (this.currentPeriod) {
            case 'week':
                const weekStart = new Date(date);
                weekStart.setDate(date.getDate() - date.getDay());
                const weekEnd = new Date(weekStart);
                weekEnd.setDate(weekStart.getDate() + 6);
                display = `Week of ${weekStart.toLocaleDateString()} - ${weekEnd.toLocaleDateString()}`;
                break;
            case 'month':
                display = `${months[date.getMonth()]} ${date.getFullYear()}`;
                break;
            case 'year':
                display = `${date.getFullYear()}`;
                break;
        }
        document.getElementById('periodDisplay').textContent = display;
    }

    filterByHashtag(tag) {
        this.activeFilter = tag.toLowerCase();
        this.render();
    }

    clearFilter() {
        this.activeFilter = null;
        document.getElementById('hashtagFilter').value = '';
        this.render();
    }

    getFilteredReminders() {
        let filtered = this.reminders;

        // Filter by period
        const periodStart = this.getPeriodStart();
        const periodEnd = this.getPeriodEnd();

        filtered = filtered.filter(reminder => {
            const reminderDate = new Date(reminder.dateTime);
            return reminderDate >= periodStart && reminderDate <= periodEnd;
        });

        // Filter by hashtag
        if (this.activeFilter) {
            filtered = filtered.filter(reminder => {
                return reminder.hashtags.some(tag => tag.includes(this.activeFilter.replace('#', '')));
            });
        }

        // Sort by date
        filtered.sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));

        return filtered;
    }

    getPeriodStart() {
        const date = new Date(this.currentDate);
        switch (this.currentPeriod) {
            case 'week':
                date.setDate(date.getDate() - date.getDay());
                date.setHours(0, 0, 0, 0);
                return date;
            case 'month':
                return new Date(date.getFullYear(), date.getMonth(), 1);
            case 'year':
                return new Date(date.getFullYear(), 0, 1);
        }
    }

    getPeriodEnd() {
        const date = new Date(this.currentDate);
        switch (this.currentPeriod) {
            case 'week':
                date.setDate(date.getDate() - date.getDay() + 6);
                date.setHours(23, 59, 59, 999);
                return date;
            case 'month':
                return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
            case 'year':
                return new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999);
        }
    }

    render() {
        const container = document.getElementById('remindersContainer');
        const filtered = this.getFilteredReminders();

        if (filtered.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No reminders found for this period.</p></div>';
            return;
        }

        if (this.currentView === 'cards') {
            this.renderCardsView(container, filtered);
        } else {
            this.renderTimelineView(container, filtered);
        }
    }

    renderCardsView(container, reminders) {
        container.className = 'reminders-container cards-view';
        container.innerHTML = reminders.map(reminder => this.createCardElement(reminder)).join('');

        // Add delete event listeners
        container.querySelectorAll('.reminder-delete').forEach(btn => {
            btn.addEventListener('click', () => this.deleteReminder(parseInt(btn.dataset.id)));
        });

        // Add hashtag filter listeners
        container.querySelectorAll('.hashtag').forEach(tag => {
            tag.addEventListener('click', (e) => {
                document.getElementById('hashtagFilter').value = e.target.textContent;
                this.filterByHashtag(e.target.textContent);
            });
        });
    }

    renderTimelineView(container, reminders) {
        container.className = 'reminders-container timeline-view';

        // Group by date
        const groups = {};
        reminders.forEach(reminder => {
            const dateKey = this.getDateKey(reminder.dateTime);
            if (!groups[dateKey]) groups[dateKey] = [];
            groups[dateKey].push(reminder);
        });

        let html = '';
        Object.keys(groups).sort().forEach(dateKey => {
            html += `<div class="timeline-group">
                <div class="timeline-group-header">${dateKey}</div>
                ${groups[dateKey].map(reminder => this.createTimelineElement(reminder)).join('')}
            </div>`;
        });

        container.innerHTML = html;

        // Add event listeners
        container.querySelectorAll('.reminder-delete').forEach(btn => {
            btn.addEventListener('click', () => this.deleteReminder(parseInt(btn.dataset.id)));
        });

        container.querySelectorAll('.hashtag').forEach(tag => {
            tag.addEventListener('click', (e) => {
                document.getElementById('hashtagFilter').value = e.target.textContent;
                this.filterByHashtag(e.target.textContent);
            });
        });
    }

    createCardElement(reminder) {
        const dateTimeFormatted = this.formatDateTime(reminder.dateTime);
        const hashtagsHTML = reminder.hashtags.map(tag => `<span class="hashtag">${tag}</span>`).join('');

        return `
            <div class="reminder-card" data-id="${reminder.id}">
                <div class="reminder-card-header">
                    <div class="reminder-event">${this.escapeHtml(reminder.event)}</div>
                    <button class="reminder-delete" data-id="${reminder.id}">×</button>
                </div>
                <div class="reminder-datetime">${dateTimeFormatted}</div>
                ${reminder.description ? `<div class="reminder-description">${this.escapeHtml(reminder.description)}</div>` : ''}
                ${reminder.remarks ? `<div class="reminder-remarks"><strong>Note:</strong> ${this.escapeHtml(reminder.remarks)}</div>` : ''}
                ${reminder.hashtags.length > 0 ? `<div class="reminder-hashtags">${hashtagsHTML}</div>` : ''}
            </div>
        `;
    }

    createTimelineElement(reminder) {
        const dateTimeFormatted = this.formatDateTime(reminder.dateTime);
        const hashtagsHTML = reminder.hashtags.map(tag => `<span class="hashtag">${tag}</span>`).join('');

        return `
            <div class="timeline-item" data-id="${reminder.id}">
                <div class="timeline-marker"></div>
                <div class="timeline-card">
                    <div style="display: flex; justify-content: space-between; align-items: start; gap: 10px;">
                        <div>
                            <div class="timeline-card-title">${this.escapeHtml(reminder.event)}</div>
                            <div class="timeline-card-datetime">${dateTimeFormatted}</div>
                        </div>
                        <button class="reminder-delete" data-id="${reminder.id}">×</button>
                    </div>
                    ${reminder.description ? `<div class="timeline-card-desc">${this.escapeHtml(reminder.description)}</div>` : ''}
                    ${reminder.remarks ? `<div class="timeline-card-remarks"><strong>Note:</strong> ${this.escapeHtml(reminder.remarks)}</div>` : ''}
                    ${reminder.hashtags.length > 0 ? `<div class="timeline-card-hashtags">${hashtagsHTML}</div>` : ''}
                </div>
            </div>
        `;
    }

    formatDateTime(date) {
        const d = new Date(date);
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return d.toLocaleDateString('en-US', options);
    }

    getDateKey(date) {
        const d = new Date(date);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return d.toLocaleDateString('en-US', options);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message) {
        // Simple notification - you can enhance this with a toast library
        const notif = document.createElement('div');
        notif.textContent = message;
        notif.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #667eea;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        document.body.appendChild(notif);
        setTimeout(() => notif.remove(), 3000);
    }

    // Export/Import
    exportReminders() {
        if (this.reminders.length === 0) {
            this.showNotification('No reminders to export');
            return;
        }

        const remindersToExport = this.reminders.map(r => ({
            ...r,
            dateTime: r.dateTime.toISOString(),
            createdAt: r.createdAt.toISOString()
        }));

        const dataStr = JSON.stringify(remindersToExport, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `reminders-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showNotification('Reminders exported successfully! 📥');
    }

    importReminders(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target.result);
                
                // Validate the data structure
                if (!Array.isArray(imported)) {
                    throw new Error('Invalid file format');
                }

                // Convert date strings back to Date objects
                const validatedReminders = imported.map(r => {
                    if (!r.event || !r.dateTime) {
                        throw new Error('Missing required fields in reminder');
                    }
                    return {
                        ...r,
                        dateTime: new Date(r.dateTime),
                        createdAt: new Date(r.createdAt || new Date())
                    };
                });

                // Ask user if they want to merge or replace
                const merge = confirm(
                    `Found ${validatedReminders.length} reminders.\n\n` +
                    'Click OK to MERGE with existing reminders,\n' +
                    'or CANCEL to REPLACE all reminders'
                );

                if (merge) {
                    this.reminders = [...this.reminders, ...validatedReminders];
                } else {
                    this.reminders = validatedReminders;
                }

                this.saveReminders();
                this.render();
                this.showNotification(`✓ ${validatedReminders.length} reminders imported!`);
            } catch (error) {
                alert(`Error importing reminders: ${error.message}`);
            }
        };
        reader.readAsText(file);
        
        // Reset file input
        event.target.value = '';
    }

    // Local Storage
    saveReminders() {
        const remindersToSave = this.reminders.map(r => ({
            ...r,
            dateTime: r.dateTime.toISOString(),
            createdAt: r.createdAt.toISOString()
        }));
        localStorage.setItem('reminders', JSON.stringify(remindersToSave));
    }

    loadReminders() {
        const saved = localStorage.getItem('reminders');
        if (!saved) return [];

        return JSON.parse(saved).map(r => ({
            ...r,
            dateTime: new Date(r.dateTime),
            createdAt: new Date(r.createdAt)
        }));
    }
}

// Add slide-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new RemindersApp();
});
