// footer-inject.js (hosted on your domain / GitHub Pages)
(function(){
  var footerHtml = &quot;<div data-sf='1' id='sf-footer'>Design by - <a href='https://www.sithufilms.lk/' id='probtemplates'>SITHU FILMS LK</a> | Powered by <a href='https://codez.sithufilms.lk'>SITHU CODEZ</a></div>&quot;;

  function ensureFooter(){
    if(!document.getElementById(&#39;sf-footer&#39;)){
      var el = document.createElement(&#39;div&#39;);
      el.innerHTML = footerHtml;
      el.id = &#39;sf-footer-wrapper&#39;;
      document.body.appendChild(el);
    }
  }

  // initial inject
  ensureFooter();

  // Observe DOM &#8212; somebody removes it? put back
  var mo = new MutationObserver(function(muts){
    if(!document.getElementById(&#39;sf-footer&#39;)){
      ensureFooter();
    }
  });
  mo.observe(document.documentElement || document.body, {childList:true, subtree:true});
})();