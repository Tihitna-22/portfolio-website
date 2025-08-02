# Modern Portfolio Website

A stunning, modern portfolio website built with Next.js, TypeScript, TailwindCSS, and Framer Motion. Perfect for showcasing your work as a frontend developer and attracting clients on freelancing platforms.

## ✨ Features

- **Modern Design**: Clean, elegant layout with glassmorphism effects and smooth animations
- **Responsive**: Mobile-first design that works perfectly on all devices
- **Dark Mode Support**: Built-in dark mode with system preference detection
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **SEO Optimized**: Proper meta tags and structured content
- **Contact Form**: Ready-to-use contact form (can be integrated with EmailJS or Formspree)
- **Performance**: Optimized for fast loading and smooth interactions

## 🚀 Sections

1. **Hero Section**: Eye-catching introduction with call-to-action buttons
2. **About Me**: Personal story and skills showcase
3. **Projects**: Portfolio of featured work with technology tags
4. **Services**: Freelance services offered
5. **Testimonials**: Client feedback and reviews
6. **Contact**: Contact form and social links
7. **Footer**: Clean footer with social media links

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

1. **`src/app/layout.tsx`**: Update metadata (title, description, keywords)
2. **`src/app/page.tsx`**: Update all personal information throughout the file

### Key Areas to Customize:

#### Hero Section

```tsx
// Update in Hero component
<h1 className="text-5xl md:text-7xl font-bold mb-6">
  <span className="gradient-text">Your Name</span> {/* Change this */}
</h1>
<h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
  Frontend Developer {/* Change this */}
</h2>
```

#### About Section

```tsx
// Update skills array in About component
const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "TailwindCSS",
  "Node.js",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Git",
  "Figma",
  "Framer Motion",
  // Add/remove your skills
];
```

#### Projects Section

```tsx
// Update projects array in Projects component
const projects = [
  {
    title: "Your Project Name",
    description: "Your project description",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/yourusername/project",
    live: "https://your-project.com",
  },
  // Add more projects
];
```

#### Contact Information

```tsx
// Update in Contact component
<a href="mailto:your.email@example.com">your.email@example.com</a>
<a href="https://linkedin.com/in/yourprofile">LinkedIn Profile</a>
<a href="https://github.com/yourusername">GitHub Profile</a>
```

### Colors and Styling

The website uses a modern color scheme with indigo (#6366f1) and teal (#14b8a6) as primary colors. You can customize the colors by updating the CSS variables in `src/app/globals.css`:

```css
/* Update gradient colors */
.gradient-text {
  background: linear-gradient(135deg, #6366f1, #14b8a6, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Contact Form Integration

The contact form is currently set up to log form data to the console. To make it functional, you can integrate with:

#### EmailJS (Recommended)

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email template
3. Update the form submission handler in the Contact component

#### Formspree

1. Sign up at [Formspree](https://formspree.io/)
2. Create a form endpoint
3. Update the form action URL

## 📱 Responsive Design

The website is fully responsive and optimized for:

- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The website can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📈 SEO Optimization

The website includes:

- Proper meta tags
- Open Graph tags
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## 🎯 Freelancing Platform Optimization

This portfolio is specifically designed to attract clients on platforms like:

- **Upwork**: Professional appearance and clear service offerings
- **Fiverr**: Showcase of skills and past work
- **Freelancer**: Comprehensive project portfolio
- **LinkedIn**: Professional networking

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and custom CSS
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main portfolio page
├── components/          # (Optional) Reusable components
└── lib/                 # (Optional) Utility functions
```

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [TailwindCSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide React](https://lucide.dev/) for beautiful icons

---

**Ready to showcase your work?** Customize this portfolio and start attracting clients on freelancing platforms! 🚀
