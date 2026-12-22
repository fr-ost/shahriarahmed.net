/**
 * Runs inline at the end of <body>, before React has loaded: shows whatever
 * is already on screen, so the first screen never waits for JavaScript. An
 * observer rather than measuring, so it does not force an extra layout; its
 * first report covers every element, and then it is done.
 */
export const revealInitScript = `(function(){try{var o=new IntersectionObserver(function(s){o.disconnect();s.forEach(function(e){if(e.isIntersecting)e.target.setAttribute("data-shown","")})},{rootMargin:"0px 0px -10% 0px"});document.querySelectorAll("[data-reveal],[data-reveal-group]").forEach(function(e){o.observe(e)})}catch(e){}})()`;
