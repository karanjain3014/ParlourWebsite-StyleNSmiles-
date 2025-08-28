# Style N Smiles Beauty Salon

A modern, responsive website for Style N Smiles Beauty Salon - Where Style Meets Beauty.

## 🌟 Features

- **Modern Design**: Clean, professional aesthetic with smooth animations
- **Responsive Layout**: Optimized for all devices (desktop, tablet, mobile)
- **Interactive Elements**: Slide-to-book appointment button with WhatsApp integration
- **Contact Forms**: Easy-to-use contact and booking forms
- **Social Media Integration**: Instagram and WhatsApp links
- **Performance Optimized**: Fast loading with optimized assets

## 🚀 Quick Deploy to Netlify

### Option 1: Deploy via Netlify UI (Recommended)

1. **Fork/Clone this repository** to your GitHub account
2. **Go to [Netlify](https://netlify.com)** and sign up/login
3. **Click "New site from Git"**
4. **Choose your repository** from the list
5. **Configure build settings**:
   - Build command: Leave empty (static site)
   - Publish directory: `.` (root directory)
6. **Click "Deploy site"**

### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

### Option 3: Drag & Drop

1. **Zip your project folder**
2. **Go to Netlify**
3. **Drag & drop the zip file**
4. **Your site will be live instantly!**

## 📁 Project Structure

```
style-n-smiles-website/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── images/             # Image assets
├── netlify.toml        # Netlify configuration
├── package.json        # Project metadata
└── README.md           # This file
```

## ⚙️ Configuration

### Netlify Configuration (`netlify.toml`)

- **Build settings** optimized for static sites
- **Security headers** for better protection
- **Cache optimization** for static assets
- **SPA fallback** for smooth navigation
- **Form handling** ready for contact forms

### Environment Variables

No environment variables required for basic deployment. The site works out of the box!

## 🔧 Customization

### Update Contact Information

Edit `index.html` to update:
- Phone numbers
- Email addresses
- Instagram handle
- WhatsApp number
- Address

### Update Images

Replace images in the `images/` folder:
- Logo images
- Hero images
- Masterpiece gallery images

### Update Colors

Modify CSS variables in `styles.css`:
```css
:root {
  --primary-gold: #d4af37;
  --accent-gold: #f4d03f;
  --deep-black: #1a1a1a;
  --white: #ffffff;
}
```

## 📱 Mobile Optimization

- **Touch-friendly** slide button
- **Responsive images** that scale properly
- **Mobile-first** CSS design
- **Optimized fonts** for all screen sizes

## 🚀 Performance Features

- **Optimized images** for web
- **Minified CSS/JS** (recommended for production)
- **Lazy loading** for gallery images
- **Fast loading** animations
- **SEO optimized** structure

## 🔒 Security Features

- **XSS Protection** headers
- **Content Security Policy** ready
- **Frame options** for security
- **Referrer policy** for privacy

## 📊 Analytics & SEO

Ready for integration with:
- Google Analytics
- Google Search Console
- Facebook Pixel
- Meta tags optimization

## 🆘 Troubleshooting

### Common Issues

1. **Images not loading**: Check image paths in `images/` folder
2. **CSS not applying**: Ensure `styles.css` is in the root directory
3. **JavaScript errors**: Check browser console for errors
4. **Form not working**: Verify form action URLs

### Support

For deployment issues:
- Check Netlify deployment logs
- Verify file structure matches requirements
- Ensure all files are committed to Git

## 📈 Post-Deployment

After successful deployment:

1. **Set up custom domain** (optional)
2. **Configure SSL certificate** (automatic with Netlify)
3. **Set up form notifications** (optional)
4. **Configure analytics** (optional)
5. **Test all functionality** on live site

## 🎉 Success!

Your Style N Smiles Beauty Salon website is now live on Netlify with:
- ✅ Professional design
- ✅ Mobile optimization
- ✅ Fast performance
- ✅ Security headers
- ✅ Easy maintenance
- ✅ Scalable hosting

---

**Built with ❤️ for Style N Smiles Beauty Salon**
"# ParlourWebsite-StyleNSmiles-" 
