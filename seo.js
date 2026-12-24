// Dashboard SEO overrides: admin panel se title/description badla jaye to yahan apply hota hai.
(function(){
  var path=window.location.pathname.replace(/\/index\.html$/,'/');
  var id=path==='/'?'home':path.replace(/^\//,'').replace(/\.html$/,'').replace(/\//g,'-');
  var url='https://firestore.googleapis.com/v1/projects/anarat-naturals/databases/(default)/documents/seo/'+encodeURIComponent(id)+'?key=AIzaSyCMtdjXG0wlf18LcEnImUsYJIene57Je_U';
  fetch(url).then(function(r){return r.ok?r.json():null;}).then(function(doc){
    if(!doc||!doc.fields)return;
    var f=doc.fields;
    var title=f.title&&f.title.stringValue;
    var desc=f.description&&f.description.stringValue;
    if(title){
      document.title=title;
      ['og:title','twitter:title'].forEach(function(n){
        var m=document.querySelector('meta[property="'+n+'"],meta[name="'+n+'"]');
        if(m)m.setAttribute('content',title);
      });
    }
    if(desc){
      ['description','og:description','twitter:description'].forEach(function(n){
        var m=document.querySelector('meta[name="'+n+'"],meta[property="'+n+'"]');
        if(m)m.setAttribute('content',desc);
      });
    }
  }).catch(function(){});
})();
