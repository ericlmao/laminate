// Wraps every <h2> and the content after it in a <section> whose class names the
// heading (sec-before, sec-now, sec-how-to-use, ...). Lets entry pages style the
// "Before" / "Now" pair side by side and give each part its own treatment.
const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

export function rehypeSections() {
  return (tree) => {
    const out = [];
    let current = null;
    for (const node of tree.children) {
      if (node.type === 'element' && node.tagName === 'h2') {
        const name = slug(textOf(node));
        current = {
          type: 'element',
          tagName: 'section',
          properties: { className: ['sec', `sec-${name}`] },
          children: [node],
        };
        out.push(current);
      } else if (current) {
        current.children.push(node);
      } else {
        out.push(node);
      }
    }
    // Pair a "Before" section with the "Now" section right after it.
    const paired = [];
    for (let i = 0; i < out.length; i++) {
      const a = out[i];
      const cls = a.properties?.className ?? [];
      if (cls.includes('sec-before')) {
        let j = i + 1;
        while (j < out.length && out[j].type === 'text' && !out[j].value.trim()) j++;
        const b = out[j];
        if (b?.properties?.className?.includes('sec-now')) {
          paired.push({
            type: 'element',
            tagName: 'div',
            properties: { className: ['compare'] },
            children: [a, b],
          });
          i = j;
          continue;
        }
      }
      paired.push(a);
    }
    tree.children = paired;
  };
}
