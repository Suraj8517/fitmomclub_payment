export const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView(); };
