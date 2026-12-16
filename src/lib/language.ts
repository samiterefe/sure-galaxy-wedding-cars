export const LANG_STORAGE_KEY = "sure-galaxy-lang";

/**
 * Runs in <head> before the first paint. When Amharic is saved, it hides the
 * English static HTML until React has switched the copy, so returning visitors
 * don't see a flash of English. The timeout reveals the page if React never loads.
 */
export const LANG_INIT_SCRIPT = `try{if(localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY)})==="am"){var d=document.documentElement;d.lang="am";d.dataset.langPending="";setTimeout(function(){delete d.dataset.langPending},2500)}}catch(e){}`;
