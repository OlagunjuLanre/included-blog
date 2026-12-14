// Places an article's checklist (front matter `checklist`, filled in through Pages CMS) just before
// its second "##" heading, so it sits after the first section as in the approved mockup.
// With one section or none, it goes at the end. Markup matches design-system/components/SignsChecklist.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function checklistHtml({ title, items }) {
  return (
    `<section class="ob-checklist"><h3 class="ob-checklist__title">${esc(title)}</h3><ul>` +
    items.map((i) => `<li>${esc(i)}</li>`).join('') +
    `</ul><p class="ob-checklist__foot">Noting signs helps when you talk to a teacher or assessor. It is not a test.</p></section>`
  );
}

export default function remarkChecklist() {
  return (tree, file) => {
    const c = file.data?.astro?.frontmatter?.checklist;
    const items = (c?.items ?? []).filter((i) => typeof i === 'string' && i.trim());
    if (!c?.title || items.length === 0) return;
    const node = { type: 'html', value: checklistHtml({ title: c.title, items }) };
    const h2s = tree.children.map((n, i) => (n.type === 'heading' && n.depth === 2 ? i : -1)).filter((i) => i >= 0);
    if (h2s.length >= 2) tree.children.splice(h2s[1], 0, node);
    else tree.children.push(node);
  };
}
