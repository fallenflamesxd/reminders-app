# 📝 Reminders App

A beautiful, feature-rich reminders application built with vanilla HTML, CSS, and JavaScript. Organize your tasks and events with style!

## ✨ Features

### Core Functionality
- ✅ Create reminders with event name, description, date/time, remarks, and hashtags
- ✅ Delete reminders with confirmation
- ✅ Filter reminders by hashtags
- ✅ Auto-save to browser's local storage

### Organization & Navigation
- 📅 Group reminders by **Week**, **Month**, or **Year**
- ⬅️ Navigate between periods with arrow buttons
- 🔍 Real-time period display (e.g., "February 2026")
- 🏷️ Hashtag-based filtering for organizational purposes

### Display Modes
- **🎴 Cards View**: Beautiful card-style layout with hover effects
- **📅 Timeline View**: Chronological timeline organized by date

### Data Management
- 📥 **Export Reminders**: Download all reminders as JSON backup
- 📤 **Import Reminders**: Restore reminders from backup file
- 🔄 Merge or replace existing reminders during import
- 💾 Automatic local storage persistence

### Responsive Design
- 📱 Fully responsive on mobile (iPhone, Android)
- 💻 Optimized for tablet and desktop
- 🎨 Modern gradient UI with smooth animations

## 🚀 Getting Started

### Local Use
1. Clone the repository:
```bash
git clone <your-repo-url>
cd reminder
```

2. Open `index.html` in your web browser

3. Start adding reminders!

### On iPhone
- Open the HTML file in Safari or Chrome
- Bookmark or add to home screen for easy access
- Works on all iOS devices

## 📋 How to Use

### Adding a Reminder
1. Fill in the **Event** name (required)
2. Add a **Description** (optional)
3. Set **Date & Time** (required)
4. Add **Remarks** for extra notes (optional)
5. Add **Hashtags** (e.g., `#work #urgent #meeting`)
6. Click **"Add Reminder"**

### Navigation
- Use **Week/Month/Year** selector to change grouping
- Click **← Prev / Next →** arrows to navigate between periods
- View period range at the top

### Filtering
- Type or click a hashtag to filter reminders
- Click **"Clear"** to remove filters
- Filter works across all views

### Backup & Restore
- **Export**: Click "📥 Export Reminders" to download JSON file
- **Import**: Click "📤 Import Reminders" to restore from file
- Choose to merge or replace existing reminders

## 💾 Data Storage

Reminders are stored in your browser's **localStorage**:
- ✅ Persists even after closing the browser
- ✅ Only accessible from this website
- ⚠️ Clearing browser data will delete reminders
- 💡 Use Export feature for backups

## 📁 Project Structure

```
reminder/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # Core app logic and functionality
└── README.md       # This file
```

## 🛠️ Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, CSS Grid, Animations
- **JavaScript**: Vanilla JS (no dependencies)
- **Storage**: Browser LocalStorage API

## 🎨 Features in Detail

### Multiple Views
- Switch between card view and timeline view instantly
- Each view highlights different aspects of your reminders
- Perfect for different organizational needs

### Smart Navigation
- Period-based grouping prevents information overload
- Easy month-to-month or year-to-year jumping
- Visual confirmation of current viewing period

### Hashtag System
- Organize reminders by category, project, or priority
- Click hashtags to filter instantly
- Support for multiple hashtags per reminder

## 📱 Browser Support

- ✅ Chrome/Chromium
- ✅ Safari (iOS & macOS)
- ✅ Firefox
- ✅ Edge

## 🔐 Privacy

- All data is stored locally on your device
- No server or cloud storage
- Your reminders never leave your browser
- 100% privacy-focused

## 🐛 Troubleshooting

### Reminders disappeared?
- Check if you cleared browser data/cache
- Use the Import feature to restore from backup
- Browser storage has ~5-10MB limit

### Import not working?
- Ensure file is a valid JSON from export
- Check browser console for error messages
- Try exporting and importing test data first

## 🚀 Future Enhancements

Possible additions:
- PWA (offline support & home screen installation)
- Recurring reminders
- Notification alerts
- Sync across devices
- Dark mode
- Custom color themes

## 📄 License

This project is open source and available for personal use.

## 👨‍💻 Contributing

Feel free to fork and submit pull requests for any improvements!

---

**Made with ❤️ for productivity and organization**
