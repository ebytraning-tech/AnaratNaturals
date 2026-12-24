// Dashboard SEO overrides (manual + auto): title, description, keywords, robots, OG image, canonical.
(function(){
  var path=window.location.pathname.replace(/\/index\.html$/,'/');
  var id=path==='/'?'home':path.replace(/^\//,'').replace(/\.html$/,'').replace(/\//g,'-');
  var url='https://firestore.googleapis.com/v1/projects/anarat-naturals/databases/(default)/documents/seo/'+encodeURIComponent(id)+'?key=AIzaSyCMtdjXG0wlf18LcEnImUsYJIene57Je_U';
  function setMeta(sel,val){var m=document.querySelector(sel);if(!m){m=document.createElement('meta');var parts=sel.match(/\[(name|property)="([^"]+)"\]/);if(parts)m.setAttribute(parts[1],parts[2]);document.head.appendChild(m);}m.setAttribute('content',val);}
  fetch(url).then(function(r){return r.ok?r.json():null;}).then(function(doc){
    if(!doc||!doc.fields)return;
    var f=doc.fields,g=function(k){return f[k]&&f[k].stringValue;};
    var title=g('title'),desc=g('description'),kw=g('keywords'),robots=g('robots'),og=g('og_image'),canon=g('canonical');
    if(title){document.title=title;setMeta('meta[property="og:title"]',title);setMeta('meta[name="twitter:title"]',title);}
    if(desc){setMeta('meta[name="description"]',desc);setMeta('meta[property="og:description"]',desc);setMeta('meta[name="twitter:description"]',desc);}
    if(kw)setMeta('meta[name="keywords"]',kw);
    if(robots)setMeta('meta[name="robots"]',robots);
    if(og){setMeta('meta[property="og:image"]',og);setMeta('meta[name="twitter:image"]',og);}
    if(canon){var l=document.querySelector('link[rel="canonical"]');if(l)l.setAttribute('href',canon);}
    if(title||desc){
      var s=document.createElement('script');s.type='application/ld+json';
      s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:title||document.title,description:desc||'',url:canon||window.location.href});
      document.head.appendChild(s);
    }
  }).catch(function(){});
})();
