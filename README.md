# Accredian Enterprise Clone

A premium, single-page replica of the `enterprise.accredian.com` experience built with `Next.js` App Router, `JavaScript`, and `Tailwind CSS`. It features a fully responsive design, interactive components, and smooth navigation.

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000` in the browser.

4. Build for production:

```bash
npm run build
```

## Key Features Implemented

- **Interactive FAQ System**: Stateful category-based FAQ section with smooth accordion transitions.
- **Testimonial Carousel**: Responsive horizontal swipe/snap carousel for partner success stories.
- **CAT Framework**: Full integration of the responsive CAT framework visual system.
- **Lead Capture System**: Robust modal-based lead generation form with custom event triggering and API integration.
- **Modern UI/UX**: High-fidelity implementation of the Accredian enterprise design language, including timelines, grids, and premium hover states.

## Approach Taken

- **Modular Architecture**: Built with reusable React components for the header, footer, sections, and modals to ensure high maintainability.
- **Single-Page Experience**: Implemented seamless navigation using anchor links and Next.js client-side routing.
- **Data-Driven Design**: Centralized all content (stats, testimonials, FAQs, program lists) in `lib/site-data.js` for easy updates.
- **Responsive Styling**: Used a utility-first approach with `Tailwind CSS` to ensure a pixel-perfect experience across mobile, tablet, and desktop viewports.

## AI Usage

In building this clone, AI was used strategically to:
- **Styling & Layout**: Assist in generating complex Tailwind CSS layouts and ensuring consistent spacing and visual hierarchy across all sections.
- **Content Drafting**: Help in refining the textual content for testimonials, FAQ questions, and course descriptions to match the enterprise tone.
- **Logic & Error Handling**: Speed up the implementation of interactive state logic for the FAQ section and troubleshoot environment-specific Next.js runtime errors.
- **Optimization**: Assist in refactoring standard anchor tags to Next.js components and implementing the custom event system for modal triggers.

## Deployment on Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Use the default Next.js build settings.
4. Deploy and share the live URL.
