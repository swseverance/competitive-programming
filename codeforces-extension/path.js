// Runs before the page is drawn. Exposes the URL path to content.css, so rules that hide
// ratings on a particular page apply from the first paint.
document.documentElement.dataset.cphPath = location.pathname;
