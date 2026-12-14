// Stories: places the pull quote (front matter `pullQuote`, filled in through Pages CMS) after the
// body's second paragraph, as on the design canvas. With fewer paragraphs, it goes at the end.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export default function remarkPullQuote() {
  return (tree, file) => {
    const path = String(file.path ?? file.history?.[0] ?? '');
    if (!/[\\/]content[\\/]stories[\\/]/.test(path)) return;
    const quote = file.data?.astro?.frontmatter?.pullQuote;
    if (typeof quote !== 'string' || !quote.trim()) return;
    const node = { type: 'html', value: `<blockquote class="pull-quote"><p>${esc(quote.trim())}</p></blockquote>` };
    const paras = tree.children.map((n, i) => (n.type === 'paragraph' ? i : -1)).filter((i) => i >= 0);
    if (paras.length >= 3) tree.children.splice(paras[1] + 1, 0, node);
    else tree.children.push(node);
  };
}
