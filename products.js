// Dashboard se add kiye gaye products homepage par dikhata hai.
(function(){
  var wrap=document.getElementById('dashboard-products');
  if(!wrap)return;
  var url='https://firestore.googleapis.com/v1/projects/anarat-naturals/databases/(default)/documents/products?pageSize=50&key=AIzaSyCMtdjXG0wlf18LcEnImUsYJIene57Je_U';
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  fetch(url).then(function(r){return r.ok?r.json():null;}).then(function(data){
    if(!data||!data.documents||!data.documents.length)return;
    var items=data.documents.map(function(d){
      var f=d.fields||{},g=function(k){return f[k]?(f[k].stringValue||f[k].integerValue||f[k].doubleValue||''):'';};
      return {id:d.name.split('/').pop(),name:g('name'),price:g('price'),desc:g('description'),img:g('image'),active:!(f.active&&f.active.booleanValue===false)};
    }).filter(function(p){return p.active&&p.name;});
    if(!items.length)return;
    wrap.hidden=false;
    wrap.querySelector('.dp-grid').innerHTML=items.map(function(p){
      var wa='https://wa.me/923094114121?text='+encodeURIComponent('Assalam-o-Alaikum! I want to order '+p.name+'. Please confirm price and delivery details.');
      return '<article class="dp-card">'+(p.img?'<img src="'+esc(p.img)+'" alt="'+esc(p.name)+'" loading="lazy">':'')+
      '<h3>'+esc(p.name)+'</h3>'+(p.desc?'<p>'+esc(p.desc)+'</p>':'')+
      (p.price?'<strong class="dp-price">Rs. '+esc(p.price)+'</strong>':'')+
      '<div class="dp-actions"><a href="/product/'+encodeURIComponent(p.id)+'">Details</a><a class="dp-buy" href="'+wa+'" target="_blank" rel="noopener">Order on WhatsApp</a></div></article>';
    }).join('');
  }).catch(function(){});
})();
