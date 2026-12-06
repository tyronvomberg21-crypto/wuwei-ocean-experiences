// A visitor who arrives from a Google advert gets a WhatsApp message whose first line says so,
// so B can count advert enquiries. Nothing is stored on the visitor's device and nothing is sent anywhere.
// ponytail: the marker rides along in the site's own links (?from=google-ad) instead of being stored;
// when the adverts stop, delete this file, its <script> tags and the wwAd line in index.html.
(function(){
  if(!/[?&](gclid|gbraid|wbraid)=|[?&]from=google-ad/.test(location.search))return;
  var HI='Hi Bernado,',NOTE='I found you through your Google advert.';
  window.wwAd=NOTE;
  [].forEach.call(document.querySelectorAll('a[href]'),function(a){
    var h=a.getAttribute('href');
    if(h.indexOf('https://wa.me/')===0){
      var m=h.match(/[?&]text=([^&]*)/),t=m?decodeURIComponent(m[1]):HI;
      t=t.indexOf(HI)===0?HI+' '+NOTE+t.slice(HI.length):NOTE+' '+t;
      a.href=h.split('?')[0]+'?text='+encodeURIComponent(t);
    }else if(/^(\.\/|[\w-]+\.html)/.test(h)){
      var p=h.split('#');
      a.href=p[0]+(p[0].indexOf('?')<0?'?':'&')+'from=google-ad'+(p.length>1?'#'+p[1]:'');
    }
  });
})();
