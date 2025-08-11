# 🚀 MyImmune Website Setup Guide

## 🎯 Quick Start

### Option 1: Python Server (Recommended)
1. **Make sure Python is installed** on your system
   - Download from: https://www.python.org/downloads/
   - Make sure to check "Add Python to PATH" during installation

2. **Run the server:**
   ```bash
   # Windows Command Prompt
   python server.py
   
   # Windows PowerShell
   .\start_server.ps1
   
   # Or double-click the batch file
   start_server.bat
   ```

3. **Open your browser** and go to: `http://localhost:8000`

### Option 2: Built-in Python Server
```bash
# Navigate to the project directory
cd project_websites

# Start Python's built-in server
python -m http.server 8000

# Or with py command
py -m http.server 8000
```

### Option 3: Node.js (if you have it installed)
```bash
# Install http-server globally
npm install -g http-server

# Start the server
http-server -p 8000
```

## 🔧 Requirements

- **Python 3.6+** (for the custom server)
- **Modern web browser** (Chrome, Firefox, Safari, Edge)
- **No additional packages required** - uses only Python standard library

## 📁 File Structure

```
project_websites/
├── index.html              # Main website
├── styles.css              # Styling and animations
├── script.js               # Interactive features
├── server.py               # Python HTTP server
├── start_server.bat        # Windows batch file
├── start_server.ps1        # PowerShell script
├── SETUP.md                # This file
├── README.md               # Project documentation
└── images/                 # SVG graphics
    ├── myimmune_hero_immunemap.svg
    └── myimmune_tech_diagram.svg
```

## 🌟 Features

### ✨ Visual Effects
- **Animated SVG graphics** with immune system visualizations
- **Floating background elements** with subtle animations
- **Pulsing dots** on hero image
- **Particle effects** floating up from bottom
- **Hover animations** on all interactive elements
- **Smooth transitions** and transforms

### 🎮 Interactive Elements
- **Animated counters** for statistics (85% accuracy, 10x faster, etc.)
- **Smooth scrolling** navigation
- **FAQ accordion** with expand/collapse
- **Form validation** with notifications
- **Scroll-to-top** button
- **Intersection Observer** animations

### 📱 Responsive Design
- **Mobile-first** approach
- **CSS Grid** and **Flexbox** layouts
- **Breakpoint optimization** for all devices
- **Touch-friendly** interactions

## 🎨 Color Palettes

The website includes **5 different color schemes** that can be easily switched:

1. **Primary Blue** (#1E40AF) - Professional & trustworthy
2. **Alternative 1** - Deep Navy with Violet accents
3. **Alternative 2** - Charcoal with Emerald accents  
4. **Alternative 3** - Dark Gray with Blue accents
5. **Alternative 4** - Slate with Green accents

## 🚀 Performance Features

- **CSS Variables** for efficient theming
- **Lazy loading** for images
- **Optimized animations** with `prefers-reduced-motion` support
- **Minimal JavaScript** footprint
- **SVG graphics** for crisp scaling
- **Font optimization** with Google Fonts

## 🔍 SEO & Accessibility

- **Semantic HTML** structure
- **Schema.org** markup
- **Meta tags** optimization
- **Alt text** for all images
- **WCAG AA** compliance
- **Keyboard navigation** support
- **High contrast** mode support

## 🛠️ Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-blue: #YOUR_COLOR;
    --secondary-green: #YOUR_COLOR;
    --accent-orange: #YOUR_COLOR;
}
```

### Adding Content
- **HTML**: Edit `index.html` for structure
- **CSS**: Modify `styles.css` for styling
- **JavaScript**: Update `script.js` for functionality

## 🐛 Troubleshooting

### Server Won't Start
- **Check Python installation**: `python --version`
- **Port 8000 in use**: Change PORT in `server.py`
- **Permission issues**: Run as administrator

### Website Not Loading
- **Check browser console** for errors
- **Verify file paths** are correct
- **Clear browser cache** and refresh

### Images Not Showing
- **Check `images/` folder** exists
- **Verify SVG files** are present
- **Check file permissions**

## 🌐 Deployment

### Local Development
- Use the provided Python server
- Perfect for testing and development

### Production Hosting
- **Netlify**: Drag & drop deployment
- **Vercel**: Git-based deployment  
- **GitHub Pages**: Free hosting
- **AWS S3**: Static website hosting
- **Traditional hosting**: Upload all files to web root

## 📞 Support

If you encounter issues:
1. Check this setup guide
2. Review browser console for errors
3. Verify all files are present
4. Check Python installation
5. Try different browsers

## 🎉 Success!

Once running, you should see:
- ✅ Beautiful animated website
- ✅ Interactive elements working
- ✅ Responsive design on all devices
- ✅ Smooth animations and transitions
- ✅ Professional biotech aesthetic

**Enjoy your MyImmune website! 🧬✨**
