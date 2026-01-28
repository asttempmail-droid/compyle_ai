# 3D Animated Portfolio

A high-class minimalist portfolio website featuring Three.js 3D animations, smooth scroll effects, and elegant design.

## ✨ Features

- **3D Animated Hero**: Organic morphing shapes with Three.js
- **Mouse Parallax**: Interactive camera movement following cursor (desktop)
- **Scroll Animations**: GSAP-powered smooth reveals and transitions
- **Warm Minimal Design**: Elegant cream and gold color palette
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Performance Optimized**: 60fps target with adaptive quality
- **Accessibility**: Reduced motion support and keyboard navigation

## 🛠️ Tech Stack

- **Three.js** - 3D graphics and animations
- **GSAP** - Smooth scroll animations
- **Vite** - Fast development and optimized builds
- **Vanilla JavaScript ES6+** - No framework dependencies
- **CSS3** - Modern styling with custom properties

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   Opens at http://localhost:5173

3. **Build for production:**
   ```bash
   npm run build
   ```
   Output in `dist/` folder

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🎨 Customization

### Update Personal Information

1. **index.html**:
   - Line 64: Replace "Your Name" with your name
   - Line 65: Update tagline/title
   - Lines 874-889: Update social links (email, LinkedIn, GitHub)

2. **Add Project Content**:
   - Replace placeholder project cards (lines 725-764)
   - Add project screenshots to `src/assets/images/`
   - Update project names, descriptions, tags, and links

3. **Add Profile Photo**:
   - Add image to `src/assets/images/`
   - Replace `.about-image-placeholder` in About section

4. **Add Skill Icons**:
   - Download SVG icons from [Simple Icons](https://simpleicons.org/)
   - Replace `.skill-icon-placeholder` elements with actual SVG icons

### Customize Colors

Edit `src/styles/variables.css`:

```css
:root {
  --color-bg-primary: #FAF8F5;    /* Main background */
  --color-accent: #B8956A;         /* Accent color */
  /* ... other colors */
}
```

### Modify 3D Shape

Edit `src/three/shapes.js`:
- Line 13: Change `detailLevel` for geometry complexity
- Line 19: Modify `color` for different hue
- Line 20-22: Adjust `metalness`, `roughness`, `emissive`

## 📁 Project Structure

```
compyle_ai/
├── index.html              # Main HTML structure
├── package.json            # Dependencies
├── vite.config.js          # Build configuration
├── src/
│   ├── main.js             # Application entry point
│   ├── three/              # Three.js modules
│   │   ├── scene.js        # Scene setup
│   │   ├── shapes.js       # 3D shape creation
│   │   ├── animations.js   # Animation loop
│   │   └── utils.js        # Helper functions
│   ├── js/                 # JavaScript modules
│   │   ├── scroll.js       # Smooth scroll
│   │   ├── navigation.js   # Nav behavior
│   │   ├── animations.js   # GSAP animations
│   │   └── form.js         # Contact form
│   ├── styles/             # CSS modules
│   │   ├── variables.css   # Design tokens
│   │   ├── main.css        # Global styles
│   │   ├── typography.css  # Font styles
│   │   ├── hero.css        # Hero section
│   │   ├── about.css       # About section
│   │   ├── projects.css    # Projects section
│   │   ├── skills.css      # Skills section
│   │   ├── contact.css     # Contact section
│   │   ├── navigation.css  # Navigation
│   │   └── responsive.css  # Media queries
│   └── assets/             # Images and icons
│       ├── icons/
│       └── images/
└── public/                 # Static files
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Configure:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy

### Netlify

1. Drag and drop `dist` folder to Netlify
2. Or connect GitHub repo with same settings as Vercel

### GitHub Pages

1. Build: `npm run build`
2. Push `dist` contents to `gh-pages` branch
3. Enable GitHub Pages in repo settings

## 🎯 Performance Tips

- Images are placeholders - optimize actual images before adding
- Use WebP format for images (fallback to JPG/PNG)
- Keep skill icons as SVG (not raster images)
- Test on real mobile devices for performance
- Consider lazy loading images below fold

## 🐛 Troubleshooting

**Three.js canvas not showing:**
- Check browser console for errors
- Ensure canvas element exists in HTML
- Verify Three.js installed: `npm list three`

**Animations not working:**
- Check GSAP is installed: `npm list gsap`
- Ensure JavaScript is enabled in browser
- Check for console errors

**Mobile menu not working:**
- Check JavaScript is loaded
- Verify click events in navigation.js
- Test on actual mobile device

## 📝 License

MIT License - feel free to use for your portfolio!

## 🙏 Credits

- Three.js - 3D graphics library
- GSAP - Animation library
- Inter Font - Google Fonts
- Design inspired by modern minimalism

---

Built with ❤️ using Three.js and GSAP
