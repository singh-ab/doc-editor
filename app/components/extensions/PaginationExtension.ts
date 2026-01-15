import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";

const PAGE_HEIGHT = 1056;
const MARGIN = 96;
const CONTENT_HEIGHT = PAGE_HEIGHT - 2 * MARGIN;

interface PaginationState {
  decorations: DecorationSet;
  pageBreaks: number[];
}

const paginationPluginKey = new PluginKey<PaginationState>("pagination");

export const PaginationExtension = Extension.create({
  name: "pagination",

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: paginationPluginKey,
        state: {
          init(): PaginationState {
            return {
              decorations: DecorationSet.empty,
              pageBreaks: [],
            };
          },
          apply(tr, oldState): PaginationState {
            // If document hasn't changed, keep old state
            if (!tr.docChanged) {
              return oldState;
            }
            return oldState;
          },
        },
        props: {
          decorations(state) {
            return this.getState(state)?.decorations || DecorationSet.empty;
          },
        },
        view(editorView) {
          let timeoutId: NodeJS.Timeout | null = null;

          const calculatePageBreaks = () => {
            const { state } = editorView;
            const { doc } = state;
            const decorations: Decoration[] = [];
            const pageBreaks: number[] = [];

            const editorElement = editorView.dom;
            if (!editorElement) return;

            let currentHeight = 0;
            let currentPage = 1;

            doc.descendants((node, pos) => {
              if (pos === 0) return true;

              const domNode = editorView.nodeDOM(pos);
              if (!domNode || !(domNode instanceof HTMLElement)) {
                return false;
              }

              // Measure the height of this node
              const rect = domNode.getBoundingClientRect();
              const nodeHeight = rect.height;

              if (
                currentHeight + nodeHeight > CONTENT_HEIGHT &&
                currentHeight > 0
              ) {
                pageBreaks.push(pos);

                const pageBreakWidget = document.createElement("div");
                pageBreakWidget.className = "page-break";
                pageBreakWidget.innerHTML = `
                  <div class="page-number">Page ${currentPage}</div>
                  <div class="page-separator"></div>
                  <div class="page-number">Page ${currentPage + 1}</div>
                `;

                decorations.push(
                  Decoration.widget(pos, pageBreakWidget, {
                    side: -1,
                  })
                );

                currentHeight = nodeHeight;
                currentPage++;
              } else {
                currentHeight += nodeHeight;
              }

              return false;
            });

            // Update the plugin state
            const newState: PaginationState = {
              decorations: DecorationSet.create(doc, decorations),
              pageBreaks,
            };

            editorView.dispatch(
              editorView.state.tr.setMeta(paginationPluginKey, newState)
            );
          };

          const scheduleCalculation = () => {
            if (timeoutId) clearTimeout(timeoutId);
            timeoutId = setTimeout(calculatePageBreaks, 100);
          };

          setTimeout(calculatePageBreaks, 300);

          return {
            update(view, prevState) {
              // Recalculate on any document change
              if (!view.state.doc.eq(prevState.doc)) {
                scheduleCalculation();
              }
            },
            destroy() {
              if (timeoutId) clearTimeout(timeoutId);
            },
          };
        },
      }),
    ];
  },
});
