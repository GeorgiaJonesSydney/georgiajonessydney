export const preloaderSeenKey = "georgia-jones-preloaded";

export const preloaderSeenScript = `try{if(sessionStorage.getItem("${preloaderSeenKey}"))document.documentElement.dataset.preloaded=""}catch(e){}`;
