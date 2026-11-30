// GA4 init. Lives in its own file (not inline) because the pages ship a
// Content-Security-Policy without 'unsafe-inline'. Umami stays as is.
var GA_ID = "G-2ZES7VHXMH";
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
gtag("js", new Date());
gtag("config", GA_ID);
var gaScript = document.createElement("script");
gaScript.async = true;
gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
document.head.appendChild(gaScript);
