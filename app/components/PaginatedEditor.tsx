"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Table,
  TableRow,
  TableCell,
  TableHeader,
} from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import { PaginationExtension } from "./extensions/PaginationExtension";
import { EditorToolbar } from "./EditorToolbar";

export const PaginatedEditor = () => {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      PaginationExtension,
    ],
    content: `
      <h1>Legal Document Title</h1>
      <p>This is a sample legal document that demonstrates real-time pagination in the Tiptap editor. As you type or paste content, page breaks will automatically appear to show you exactly how your document will look when printed.</p>
      <h2>Section 1: Introduction</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      <h2>Section 2: Background</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <ul>
        <li>First point of consideration</li>
        <li>Second point of consideration</li>
        <li>Third point of consideration</li>
      </ul>
      <h2>Section 3: Analysis</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      <table>
        <tr>
          <th>Category</th>
          <th>Description</th>
          <th>Status</th>
        </tr>
        <tr>
          <td>Item 1</td>
          <td>Details about item 1</td>
          <td>Approved</td>
        </tr>
        <tr>
          <td>Item 2</td>
          <td>Details about item 2</td>
          <td>Pending</td>
        </tr>
      </table>
      <h2>Section 4: Conclusion</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    `,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none",
      },
    },
  });

  return (
    <div className="min-h-screen bg-gray-200 py-8">
      <div className="mx-auto max-w-4xl">
        {editor && <EditorToolbar editor={editor} />}

        <div className="editor-container">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
};
