# DevFolio - Portfolio Website with Admin Panel

A modern, responsive portfolio website built with React, TypeScript, and Vite, featuring a comprehensive admin panel for easy content management.

## Features

### Website Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean and professional design with smooth animations
- **Multiple Sections**:
  - Home/Hero section
  - About Me
  - Services
  - Projects Showcase
  - Contact Information
  - Social Media Links

### Admin Panel Features
- **Easy Access**: Click the "⚙️ Admin" button in the navigation bar or navigate to `#admin`
- **Content Management**:
  - **Basic Info**: Edit personal information (name, age, email, phone, address, resume URL)
  - **Social Links**: Add, edit, or remove social media profiles
  - **About Section**: Update your bio and technologies list
  - **Services**: Manage your offered services
  - **Projects**: Add, edit, or remove project entries
  - **Contact Info**: Update contact details

- **Data Export**: Export your changes as a JSON file that can replace `web/data/data.json`

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd devfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
devfolio/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── NavBar.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   ├── pages/           # Page components
│   │   ├── AdminPanel.tsx
│   │   └── AdminPanel.css
│   ├── sections/        # Page sections
│   │   ├── BasicInfoSection.tsx
│   │   ├── AboutMeSection.tsx
│   │   └── ...
│   ├── types/           # TypeScript type definitions
│   │   └── Data.ts
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Entry point
├── web/
│   ├── data/
│   │   └── data.json    # Website content data
│   ├── images/          # Image assets
│   └── ...
├── package.json
└── vite.config.ts
```

## Using the Admin Panel

### Accessing the Admin Panel

There are two ways to access the admin panel:

1. **Via UI**: Click the "⚙️ Admin" button in the top navigation bar
2. **Via URL**: Add `#admin` to your URL (e.g., `http://localhost:5173/#admin`)

### Editing Content

1. Navigate through different sections using the tabs at the top
2. Fill in or modify the form fields
3. Use "+ Add" buttons to add new items to lists
4. Use "Remove" buttons to delete items

### Saving Changes

Since this is a static website without a backend database:

1. Make your changes in the admin panel
2. Click "Save & Export Data" button
3. A `data.json` file will be downloaded to your computer
4. Replace the existing `web/data/data.json` file with the downloaded one
5. Rebuild and redeploy your website

**Note**: For a production environment with persistent storage, you would need to:
- Set up a backend API (Node.js, Python, etc.)
- Connect the admin panel to save data to a database
- Implement authentication for security

## Customization

### Styling
- Modify CSS files in `src/components/`, `src/pages/`, and `src/sections/`
- Update color schemes in the respective CSS files
- Change fonts in the CSS or import new ones in `index.html`

### Adding New Sections
1. Create a new section component in `src/sections/`
2. Import and add it to `App.tsx`
3. Add corresponding data types in `src/types/Data.ts`
4. Update the data.json file

### Changing Theme Colors
Edit the gradient colors in:
- `src/pages/AdminPanel.css` (admin panel theme)
- `src/components/NavBar.css` (navigation bar)

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the dist folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm install -g gh-pages
npm run build
gh-pages -d dist
```

## Technologies Used

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **Font Awesome** - Icons

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue in the repository.

---

**Made with ❤️ by Muhammad Hamza**
