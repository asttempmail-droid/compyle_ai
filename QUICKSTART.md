# Quick Start Guide

Get your 3D portfolio running in 3 steps!

## 🚀 Setup (2 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Your portfolio will open at **http://localhost:5173**

## ✏️ Personalize (10 minutes)

### Step 1: Update Your Info

Open `index.html` and replace:

- **Line 64**: `Your Name` → Your actual name
- **Line 65**: `Creative Developer & Designer` → Your title
- **Line 874**: `your@email.com` → Your email address
- **Lines 880-889**: Update LinkedIn and GitHub URLs

### Step 2: Add Projects

Replace the 4 placeholder project cards (lines 726-801) with your projects:

```html
<article class="project-card">
  <div class="project-image">
    <img src="src/assets/images/project1.jpg" alt="Project name">
  </div>
  <div class="project-content">
    <h3>Your Project Name</h3>
    <p>Brief description of what you built and the problem it solves.</p>
    <div class="project-tags">
      <span class="tag">React</span>
      <span class="tag">Node.js</span>
    </div>
    <div class="project-links">
      <a href="https://your-live-site.com" class="project-link-primary">View Live</a>
      <a href="https://github.com/you/repo" class="project-link-secondary">View Code</a>
    </div>
  </div>
</article>
```

### Step 3: Add About Content

Update the About section (lines 77-82):

```html
<div class="about-text">
  <h2>About Me</h2>
  <p>Write your story - what drives you as a developer?</p>
  <p>What's your approach to building software?</p>
</div>
```

## 🎨 Optional Customization

### Change Colors

Edit `src/styles/variables.css`:

```css
--color-accent: #B8956A;  /* Change to your brand color */
```

### Modify 3D Shape

Edit `src/three/shapes.js` line 19:

```javascript
color: 0xB8956A,  // Try: 0x3B82F6 (blue), 0xEF4444 (red)
```

### Add Profile Photo

1. Add image to `src/assets/images/profile.jpg`
2. Replace line 86-88 in `index.html`:

```html
<div class="about-visual">
  <img src="src/assets/images/profile.jpg" alt="Your name">
</div>
```

## 📦 Build for Production

```bash
npm run build
```

Output is in `dist/` folder - ready to deploy!

## 🌐 Deploy

### Vercel (Easiest)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy ✨

### Netlify

1. Run `npm run build`
2. Drag `dist/` folder to [netlify.com](https://netlify.com)
3. Done! 🎉

## 🆘 Need Help?

**Three.js not showing?**
- Open browser console (F12)
- Look for error messages
- Ensure `npm install` completed successfully

**Animations not working?**
- Check if JavaScript is enabled
- Verify GSAP installed: `npm list gsap`

**More questions?**
- See full README.md
- Check browser console for errors
- Test on different devices

## 📝 Checklist

- [ ] Install dependencies (`npm install`)
- [ ] Start dev server (`npm run dev`)
- [ ] Update your name and title
- [ ] Add your projects (4 cards)
- [ ] Update about section
- [ ] Add profile photo
- [ ] Update social links
- [ ] Test on mobile
- [ ] Build for production
- [ ] Deploy to hosting

---

**Time to complete**: ~15 minutes
**Result**: Beautiful 3D portfolio live on the web! 🚀
