// Inlined in <head> so it runs before first paint: marks JS as available (for
// scroll-reveal) and applies the saved theme so it never flashes.
export const themeInitScript = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
