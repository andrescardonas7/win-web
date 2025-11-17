# Public Assets Directory

This directory contains static assets that are served directly by Next.js.

## Logo

The current logo (`logo.svg`) is a placeholder created using the Wintronic brand colors.

### To Replace the Logo:

1. **Replace the SVG file:**
   - Place your official logo file in this directory
   - Name it `logo.svg` (or update the references in `components/ui/Navbar.tsx` and `components/ui/Footer.tsx`)
   - Recommended dimensions: 180x60 pixels or similar aspect ratio

2. **Or use a different format (JPG, PNG):**
   - Place your logo file (e.g., `logo.jpg` or `logo.png`) in this directory
   - Update the logo references in:
     - `components/ui/Navbar.tsx` (line ~45)
     - `components/ui/Footer.tsx` (line ~44)
   - Change `src="/logo.svg"` to `src="/logo.jpg"` (or `.png`)

### Current Logo Colors Used:
- Primary gradient: #2D5489 → #3B6EA5 → #6B2C91
- Text: White (#FFFFFF)
- Accent: #C4E3F8
- 3D cube icon using brand colors

## Other Assets

Place other static assets here such as:
- Favicon files
- Product images
- Icons
- Any other static files that need to be publicly accessible
