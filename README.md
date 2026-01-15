# Tiptap Document Pagination Editor

A document editor with real time visual pagination built with Tiptap, Next.js, and React. It is designed for legal professionals who need to see exactly how their documents will appear when printed.

## Features

Visual page breaks update as you type. What you see matches PDF and print output. Standard US Letter format with one inch margins. Includes headings, bold, italic, lists, tables, and text alignment. Debounced calculations keep typing smooth with a sticky toolbar.

## Quick Start

```
npm install
npm run dev
```

Open http://localhost:3000 in your browser. The editor loads with sample content. Type and format to see page breaks appear.

## Brief Write Up

Approach to calculating page breaks: Measure the rendered height of each top level block in the document. Accumulate height until it exceeds the available page content height, then insert a visual page break decoration at that position. Recalculate after each change with a short delay to stay responsive.

Tradeoffs or limitations: Breaks occur at block boundaries rather than inside a paragraph. Very tall tables are not split and may overflow a page. Large documents can be slower to measure, so a debounce is used. Exact orphan and widow control is not implemented.

What can be improved with more time: Adding mid paragraph splitting for perfect fidelity. Implementing table row splitting across pages. Adding header and footer areas with page numbering. Optimizing measurement to better handle very long documents.

## Use Cases

Legal document drafting such as cover letters, petitions, and briefs. USCIS immigration forms and support letters. Professional correspondence where exact page layout matters.

## Tech Stack

Next.js 16 with React 19 and TypeScript. Tiptap editor on ProseMirror. Tailwind CSS for styling with Lucide React icons.

## Key Functionality

Toolbar includes bold, italic, headings H1 H2 H3, bullet and numbered lists, text alignment, tables, and a print button.

Pagination uses a custom ProseMirror plugin that measures actual DOM element heights, calculates page breaks at 864px content height, and inserts visual decorations at break points. It recalculates on every content change with debouncing. Visual breaks match CSS page break rules for accurate printing.

## Architecture

Decoration based approach with no schema changes. Uses ProseMirror widget decorations. SSR safe configuration for Next.js. Debounced recalculation for responsive typing. Print CSS keeps screen and print aligned.

## Project Structure

app/
components/ PaginatedEditor.tsx, EditorToolbar.tsx, extensions/PaginationExtension.ts
globals.css
layout.tsx
page.tsx

## Testing

Type multiple paragraphs and watch page breaks appear. Edit content in the middle and verify breaks adjust. Change text sizes and headings to check pagination. Insert tables and verify display. Press Ctrl+P or Cmd+P to confirm print preview.

## Known Limitations

Page breaks occur at block boundaries, not inside a paragraph. Tables that exceed page height are not split. Very large documents may need further optimization.

## Support

For questions, refer to the code and comments in the repository.
