# Mental Map Application

A professional interactive mental map application with multi-language support, customizable nodes, links, and drawing capabilities.

## Features

- 🌳 **Interactive Mind Map** - Create hierarchical mental maps with unlimited nodes
- 🎨 **Customizable Colors** - Each node can have its own color
- 🔗 **Multiple Links** - Add up to 10 links per node
- 🌍 **Multi-language Support** - English, Portuguese, and Spanish
- 🔒 **Password Protection** - Secure your mental map
- 💾 **Backup & Restore** - Export and import your data as JSON
- 🎨 **Custom Background** - Set your own background image
- ✏️ **Drawing Mode** - Draw lines and annotations even when locked
- 🔍 **Zoom Controls** - Zoom in/out for better visualization
- 📱 **Responsive Design** - Works on all screen sizes

## How to Use

1. **Open** `index.html` in your web browser
2. **Enter password** (default: `1234`)
3. **Create nodes** by clicking on the central node or any branch
4. **Customize** colors, add links, and organize your thoughts
5. **Save** your work using the backup feature

## JSON Format

The application uses a specific JSON format for data storage. Click the `{ }` button in the app to see an example of the correct format, or check the documentation for creating custom JSON files.

Example structure:

```json
{
  "senha": "1234",
  "central": {
    "texto": "Main Topic",
    "cor": "#FF6B6B"
  },
  "ramos": [
    {
      "texto": "Branch 1",
      "cor": "#4ECDC4",
      "links": [
        {
          "title": "Example Link",
          "url": "https://example.com"
        }
      ],
      "filhos": []
    }
  ]
}
```

## Technologies Used

- HTML5
- CSS3 (with backdrop-filter for modern blur effects)
- Vanilla JavaScript (ES6+)
- Local Storage for persistence

## Browser Compatibility

Works best on modern browsers that support:

- CSS backdrop-filter
- ES6 JavaScript
- Clipboard API

Recommended browsers:

- Chrome 76+
- Firefox 103+
- Safari 14+
- Edge 79+

## Creator

**Renny Garces**

📧 Email: [rennygarces@outlook.com](mailto:rennygarces@outlook.com)

💼 LinkedIn: [linkedin.com/in/rennygarces](https://www.linkedin.com/in/rennygarces/)

---

**Copyright © 2025 Renny Garces. All Rights Reserved.**

## License

This project is proprietary software. All rights reserved.

## Version

1.0.0 - October 2025
