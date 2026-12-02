/* Evaluate this expression in the current rendered page. Read-only; no navigation.
 * Captures text including collapsed content in the DOM, not CSS visibility.
 * Capture conditional states separately. Does not export entered form values.
 */
(() => {
  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const excluded = node => node.closest('script,style,noscript,[aria-hidden="true"],[data-design-preview]');
  const nodes = selector => [...document.querySelectorAll(selector)].filter(node => !excluded(node));
  const attributes = (node, names) => Object.fromEntries(names.map(name => [name, node.getAttribute(name)]));
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!excluded(node.parentElement) && clean(node.textContent)) texts.push(clean(node.textContent));
  }
  return {
    text: texts,
    headings: nodes('h1,h2,h3,h4,h5,h6').map(node => ({tag: node.tagName, text: clean(node.textContent), id: node.id})),
    links: nodes('a').map(node => ({text: clean(node.textContent), ...attributes(node, ['href','target','rel','download','aria-label'])})),
    controls: nodes('button,summary').map(node => ({text: clean(node.textContent), ...attributes(node, ['type','aria-label','aria-controls','aria-expanded','aria-pressed'])})),
    forms: nodes('form').map(node => ({...attributes(node, ['action','method','enctype']), fields: [...node.querySelectorAll('input,select,textarea')].filter(field => field.type !== 'hidden').map(field => ({...attributes(field, ['name','type','required','pattern','min','max','minlength','maxlength','autocomplete','aria-label','aria-describedby']), labels: [...(field.labels || [])].map(label => clean(label.textContent)), options: field.tagName === 'SELECT' ? [...field.options].map(option => ({text: clean(option.text), value: option.value})) : undefined}))})),
    images: nodes('img').map(node => attributes(node, ['alt'])),
    metadata: {title: document.title, meta: [...document.head.querySelectorAll('meta[name],meta[property]')].map(node => attributes(node, ['name','property','content'])), canonical: [...document.querySelectorAll('link[rel="canonical"]')].map(node => node.getAttribute('href')), structured: [...document.querySelectorAll('script[type="application/ld+json"]')].map(node => {try {return JSON.parse(node.textContent)} catch {return node.textContent}})},
  };
})()
