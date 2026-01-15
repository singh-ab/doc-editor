# Tiptap Document Pagination Editor

A document editor with real time visual pagination built with Tiptap, Next.js, and React. Designed for legal professionals who need to see exactly how their documents will appear when printed.

## Features

Visual page breaks update dynamically as you type. What you see matches your PDF and print output exactly. Standard US Letter format with 1 inch margins. Includes headings, bold, italic, lists, tables, and text alignment. Debounced calculations provide smooth typing experience with professional sticky toolbar.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser. The editor loads with sample content. Type and format to see page breaks appear automatically.

## Documentation

See IMPLEMENTATION.md for architecture decisions, implementation approach, tradeoffs, and future enhancements.

## Use Cases

Legal document drafting including cover letters, petitions, and briefs. USCIS immigration forms and support letters. Professional correspondence requiring exact page layouts. Any document where page breaks matter.

## Tech Stack

Next.js 16 with React 19 and TypeScript. Tiptap editor built on ProseMirror. Tailwind CSS for styling with Lucide React icons.

## Key Functionality

Toolbar includes bold, italic, headings (H1, H2, H3), bullet and numbered lists, text alignment, tables, and print button.

Pagination uses a custom ProseMirror plugin that measures actual DOM element heights, calculates page breaks at 864px intervals, and inserts visual decorations at break points. Recalculates on every content change with debouncing. Visual breaks correspond to CSS page break rules for accurate printing.

## Architecture

Decoration based approach with no schema modifications. Uses ProseMirror widget decorations. SSR safe configuration for Next.js. 100ms debounce on recalculation for responsive typing. Print CSS ensures screen matches output.

## Project Structure

```
app/
├── components/
│   ├── PaginatedEditor.tsx       # Main editor component
│   ├── EditorToolbar.tsx          # Formatting toolbar
│   └── extensions/
│       └── PaginationExtension.ts # Custom pagination plugin
├── globals.css                    # Editor and print styles
├── layout.tsx
└── page.tsx
```

## Testing

Type multiple paragraphs and watch page breaks appear. Edit content in the middle and verify breaks adjust. Change text sizes and headings to check pagination. Insert tables and verify display. Press Ctrl+P or Cmd+P to verify print preview matches editor.

## Known Limitations

Page breaks occur at block boundaries, not mid paragraph. Tables exceeding page height are not split across pages. Very large documents over 100 pages may need optimization. See IMPLEMENTATION.md for details and planned improvements.

## Deployment

```bash
npm run build
npm start
```

Deploy to Vercel or any Node.js hosting platform.

## License

Assessment project for OpenSphere/LegalBridge.

## Contributing

Demonstration project built for software assignment. For production use, consider adding unit tests, table splitting, header and footer support, and performance testing with large documents.

## Support

See IMPLEMENTATION.md for implementation details.
