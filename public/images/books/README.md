# Book Cover Images

This folder stores book cover images for the Next.js Author Book Website application.

## Image Format & Optimization

- **Formats**: WebP, AVIF, or standard JPG/PNG
- **Recommended Dimensions**: 400x600px (portrait) or 300x400px (thumbnail)
- **File Size**: Keep under 500KB per image (preferably 200-300KB)
- **Compression**: Use tools like:
  - ImageOptim (macOS)
  - PNGQuant (PNG optimization)
  - ImageMagick (bulk conversion)
  - Online: TinyPNG, Squoosh.app

## File Naming Convention

- Format: `book-slug-cover.jpg` or `book-slug-cover.webp`
- Examples:
  - `the-rise-of-empires-cover.webp`
  - `modern-philosophy-cover.jpg`
  - `digital-transformation-cover.webp`

## Usage in Code

Book covers are displayed in:
- Admin: `app/admin/books/page.tsx` (form upload)
- Frontend: `app/components/BookCard.tsx` (display)
- Product Pages: `app/books/[slug]/page.tsx`

Example code:
```tsx
import Image from 'next/image'

<Image
  src={`/images/books/${book.coverImage}`}
  alt={book.title}
  width={300}
  height={400}
  priority
/>
```

## Placeholder Strategy for Development

Until images are uploaded via admin:
- Seed script generates placeholder paths (e.g., "/placeholder-book-1.jpg")
- Components display fallback styling or placeholder image
- Implement image upload in admin/books/page.tsx using:
  - Multer (file upload middleware)
  - Sharp (image resizing/optimization)
  - Cloudinary/AWS S3 (cloud storage) - Optional

## Adding Sample Images

To add sample cover images:

1. Create simple placeholder images (use any design tool or download royalty-free covers)
2. Name them following convention above
3. Place in this directory
4. Update DATABASE seed script if needs paths

Example seed update:
```javascript
coverImage: 'the-rise-of-empires-cover.webp',
```

## Production Considerations

- Use CDN (Cloudinary, imgix) for better performance
- Implement responsive image serving
- Set up image caching headers
- Monitor image delivery performance
