# MyImmune Website

A modern, responsive website for MyImmune - an AI platform that decodes adaptive immune responses into disease/epitope-specific patterns.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with modern CSS Grid and Flexbox
- **SEO Optimized**: Meta tags, schema markup, and semantic HTML
- **Interactive Elements**: Smooth scrolling, form validation, and animations
- **Accessibility**: WCAG compliant with proper contrast ratios and focus states
- **Performance**: Optimized images, lazy loading, and efficient CSS
- **Modern UI**: Clean, professional design suitable for biotech industry

## 🎨 Color Palettes

### Primary Palette (Default)
- **Primary Blue**: #1E40AF (Professional, trustworthy)
- **Secondary Green**: #059669 (Growth, innovation)
- **Accent Orange**: #EA580C (Energy, breakthrough)

### Alternative Palettes

#### Palette 1 (Modern Biotech)
- **Primary**: #0F172A (Deep Navy)
- **Secondary**: #7C3AED (Violet)
- **Accent**: #F59E0B (Amber)

#### Palette 2 (Clean Medical)
- **Primary**: #1F2937 (Charcoal)
- **Secondary**: #10B981 (Emerald)
- **Accent**: #EF4444 (Red)

#### Palette 3 (Tech Forward)
- **Primary**: #111827 (Dark Gray)
- **Secondary**: #3B82F6 (Blue)
- **Accent**: #8B5CF6 (Purple)

#### Palette 4 (Warm Professional)
- **Primary**: #374151 (Slate)
- **Secondary**: #059669 (Green)
- **Accent**: #DC2626 (Red)

## 📁 File Structure

```
project_websites/
├── index.html          # Main homepage
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
├── README.md           # This file
└── images/             # Image assets (create this folder)
    ├── myimmune_hero_immunemap.jpg
    └── myimmune_tech_diagram.jpg
```

## 🛠️ Setup Instructions

### 1. Prerequisites
- Modern web browser
- Text editor (VS Code, Sublime Text, etc.)
- Basic knowledge of HTML/CSS/JavaScript

### 2. Installation
1. Clone or download this repository
2. Create an `images` folder in the project root
3. Add your images with the following names:
   - `myimmune_hero_immunemap.jpg` - Hero section image
   - `myimmune_tech_diagram.jpg` - Technology diagram

### 3. Running the Website
1. Open `index.html` in your web browser
2. Or use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

### 4. Customization

#### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-blue: #YOUR_COLOR;
    --secondary-green: #YOUR_COLOR;
    --accent-orange: #YOUR_COLOR;
}
```

#### Changing Content
- **Hero Section**: Edit the content in the `.hero` section of `index.html`
- **Technology**: Modify the `.technology` section
- **Applications**: Update the `.applications` section
- **Team**: Edit the `.team` section
- **Contact Form**: Customize the form fields in `.contact-form`

#### Adding New Sections
1. Add HTML structure in `index.html`
2. Add corresponding CSS in `styles.css`
3. Add any JavaScript functionality in `script.js`

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🔧 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📊 SEO Features

- **Meta Tags**: Title, description, and keywords
- **Schema Markup**: Organization schema for rich snippets
- **Semantic HTML**: Proper heading hierarchy and semantic elements
- **Alt Text**: Descriptive alt text for all images
- **URL Structure**: SEO-friendly anchor links

## ♿ Accessibility Features

- **Color Contrast**: Meets WCAG AA standards
- **Focus States**: Visible focus indicators
- **Semantic HTML**: Proper heading structure
- **Alt Text**: Descriptive image alternatives
- **Keyboard Navigation**: Full keyboard accessibility

## 🚀 Performance Optimizations

- **CSS Variables**: Efficient color and spacing management
- **Lazy Loading**: Images load only when needed
- **Optimized Animations**: Smooth, performant transitions
- **Minimal JavaScript**: Lightweight, efficient code
- **CSS Grid**: Modern layout system for better performance

## 📝 Content Guidelines

### Hero Section
- **Headline**: ≤12 words
- **Subheadline**: 1-2 sentences
- **CTAs**: Clear, action-oriented text

### Section Content
- **Intros**: 1-2 short sentences
- **Body paragraphs**: ≤40-60 words
- **Bullet points**: Concise, benefit-focused

### Tone
- **Scientific & Credible**: For R&D audience
- **Concise & Opportunity-focused**: For investors
- **Professional**: Maintains industry standards

## 🎯 Target Audiences

1. **Biotech/Pharma R&D**
   - Computational biologists
   - R&D directors
   - Research scientists

2. **Academic Collaborators**
   - University researchers
   - Clinical trial partners
   - Academic institutions

3. **Investors**
   - VCs
   - Life-science funds
   - Angel investors

## 📞 Contact Form Fields

- **Name** (required)
- **Company/Institution** (required)
- **Email** (required)
- **Research Area of Interest** (optional)

## 🔄 Form Submission

The contact form currently shows a success message. To integrate with a backend:

1. Replace the form submission logic in `script.js`
2. Add your API endpoint
3. Handle server responses
4. Add error handling

## 📈 Analytics Integration

To add Google Analytics or other tracking:

1. Add tracking code to `<head>` section in `index.html`
2. Set up conversion tracking for form submissions
3. Track page views and user interactions

## 🚀 Deployment

### Static Hosting
- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **GitHub Pages**: Free hosting for public repos

### Server Hosting
- **Apache**: Upload files to web root
- **Nginx**: Configure static file serving
- **Cloud hosting**: AWS S3, Google Cloud Storage

## 📚 Additional Resources

- **Canva Integration**: All content is ready for Canva text blocks
- **Image Specifications**: 
  - Hero: 1200x800px (16:9 ratio)
  - Tech diagram: 800x600px (4:3 ratio)
- **Font Recommendations**: Inter (headings), Source Sans Pro (body)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational and commercial use. Please ensure you have proper licensing for any third-party assets.

## 🆘 Support

For questions or issues:
1. Check the documentation above
2. Review browser console for errors
3. Validate HTML/CSS using W3C validators
4. Test across different devices and browsers

## 🔮 Future Enhancements

- **Blog System**: Add blog functionality
- **Multi-language Support**: Internationalization
- **Advanced Analytics**: User behavior tracking
- **CMS Integration**: Content management system
- **API Documentation**: Developer resources
- **Case Studies**: Success story showcase

---

**Built with ❤️ for the biotech community**
