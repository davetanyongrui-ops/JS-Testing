# Abex Engineering Pte Ltd Website

A modern, responsive website for Abex Engineering Pte Ltd, a premier provider of pump solutions specializing in supply, installation, maintenance, and custom engineering services.

## Technologies Used

- **Next.js 14** with App Router
- **React** for component-based UI
- **Tailwind CSS** for styling
- **AOS (Animate On Scroll)** for scroll animations
- **Vercel** for deployment

## Project Structure

```
abex-engineering-website/
├── app/                    # Next.js app directory
│   ├── about/             # About Us page
│   ├── clients/           # Clients & Partners page
│   ├── contact/           # Contact page with form
│   ├── industries/        # Industries Served page
│   ├── projects/          # Projects/Portfolio page
│   ├── services/          # Products & Services page
│   ├── layout.js          # Root layout
│   └── page.js            # Home page
├── components/            # Reusable components (empty for now)
├── public/                # Static assets (empty for now)
├── styles/                # Global styles
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Project dependencies
```

## Pages

1. **Home** - Main landing page with hero section and navigation hub
2. **About Us** - Company profile, mission & vision, why choose ABEX, and key pump brands
3. **Products & Services** - Comprehensive pump solutions including supply, installation, maintenance, spare parts, and custom engineering
4. **Projects** - Portfolio showcasing pump installations with case studies
5. **Industries** - Detailed information about industries served (Building, Industrial Factories, Marine & Offshore, Oil & Gas, Water & Wastewater)
6. **Clients & Partners** - Client testimonials, partner logos, and partnership benefits
7. **Contact** - Contact form, information, and WhatsApp integration

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd abex-engineering-website
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

```bash
npm run build
```

### Deployment

The website is configured for deployment on Vercel. To deploy:

1. Push your code to a Git repository
2. Connect the repository to Vercel
3. Vercel will automatically build and deploy your site

## Features

- **Responsive Design** - Works on all device sizes
- **Modern UI** - Clean, professional design with gradient backgrounds and card-based layouts
- **Scroll Animations** - Smooth animations using AOS library
- **Form Handling** - Contact form with validation and submission feedback
- **SEO Optimized** - Proper metadata and semantic HTML
- **Performance Optimized** - Built with Next.js for optimal performance

## Customization

### Styling

The website uses Tailwind CSS for styling. You can customize the color scheme by modifying the `tailwind.config.js` file.

### Content

All content is stored directly in the page components. To modify content, edit the respective files in the `app/` directory.

## Dependencies

- `next`: React framework
- `react` and `react-dom`: Core React libraries
- `aos`: Animate on scroll library
- `tailwindcss`: Utility-first CSS framework
- `autoprefixer` and `postcss`: CSS processing tools

## Development Notes

- The website uses Next.js App Router for page routing
- All pages are server-side rendered for better SEO
- Client-side components use the `'use client'` directive
- Animations are implemented with AOS (Animate On Scroll)

## Support

For support, contact the development team or create an issue in the repository.