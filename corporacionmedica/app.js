(function(){
  var $=function(id){return document.getElementById(id)};
  var fmt=function(n){return '$'+Math.round(n).toLocaleString('es-AR')};
  var isSub=document.body.classList.contains('sub');

  /* título del hero, palabra por palabra */
  var heroT=$('heroT');
  if(heroT){var i=0;
    (function walk(n){[].slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}var s=document.createElement('span');s.className='w';s.style.transitionDelay=(0.08*i++)+'s';s.textContent=p;f.appendChild(s)});c.parentNode.replaceChild(f,c)}
      else if(c.nodeType===1){walk(c)}})})(heroT);
    setTimeout(function(){heroT.classList.add('in')},150)}

  /* barra superior y progreso */
  var tb=$('topbar'),pg=$('progress');
  if(tb&&pg){
    var onS=function(){var d=document.documentElement,y=d.scrollTop,h=d.scrollHeight-d.clientHeight;pg.style.width=(h>0?y/h*100:0)+'%';if(!isSub)tb.classList.toggle('scrolled',y>window.innerHeight*.6)};
    window.addEventListener('scroll',onS,{passive:true});onS()}

  /* puntos de navegación */
  var dots=$('dots');
  if(dots&&window.IntersectionObserver){
    var secs=[].slice.call(document.querySelectorAll('section[data-label]'));
    secs.forEach(function(s){var a=document.createElement('a');a.href='#'+s.id;a.innerHTML='<span>'+s.dataset.label+'</span>';dots.appendChild(a);s._d=a});
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){secs.forEach(function(s){s._d.classList.remove('active')});e.target._d.classList.add('active');dots.classList.toggle('on-light',e.target.classList.contains('paper'))}})},{threshold:.25});
    secs.forEach(function(s){io2.observe(s)})}

  /* aparición al scrollear */
  var revealSel='.r,.rl,.rr,.zoom,.stack,.map,.curve,.scene';
  if(window.IntersectionObserver){
    var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.12});
    [].forEach.call(document.querySelectorAll(revealSel),function(el){ro.observe(el)});
  }else{[].forEach.call(document.querySelectorAll(revealSel),function(el){el.classList.add('in')})}

  /* trivia en la pantalla de la portada */
  var tvl=$('tvlive');
  if(tvl){
    var Q=[{s:'Pediatría',q:'¿Qué protege a los chicos de muchas enfermedades?',o:['Las vacunas','Los caramelos','La tele','Dormir poco'],a:0,e:'¡Las vacunas! Aurora te recuerda el calendario.'},
           {s:'Sala general',q:'¿En qué año abrió el Sanatorio en San Martín?',o:['1937','1962','1985','2001'],a:0,e:'El 2 de abril de 1937. En 2027 cumple 90 años.'},
           {s:'Sala general',q:'Alguien se desmaya y no responde. ¿Qué hacés primero?',o:['Darle agua','Pedir ayuda y llamar a emergencias','Esperar','Moverlo'],a:1,e:'Pedir ayuda y llamar a emergencias. Después, RCP si sabés.'}];
    var qi=0,qb=$('tvq'),qt=$('tvQt'),op=$('tvOp'),ex=$('tvEx'),tm=$('tvTimer'),sc=$('tvSec');
    /* calce en perspectiva: esquinas medidas sobre la foto (% de la escena) */
    (function(){var Q4=[[71.40,19.78],[96.31,18.76],[71.30,42.33],[96.00,42.64]],scn=$('scene');
      function adj(m){return[m[4]*m[8]-m[5]*m[7],m[2]*m[7]-m[1]*m[8],m[1]*m[5]-m[2]*m[4],m[5]*m[6]-m[3]*m[8],m[0]*m[8]-m[2]*m[6],m[2]*m[3]-m[0]*m[5],m[3]*m[7]-m[4]*m[6],m[1]*m[6]-m[0]*m[7],m[0]*m[4]-m[1]*m[3]]}
      function mm(a,b){var c=[];for(var i=0;i<3;i++)for(var j=0;j<3;j++){var t=0;for(var k=0;k<3;k++)t+=a[3*i+k]*b[3*k+j];c[3*i+j]=t}return c}
      function mv(m,v){return[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]]}
      function basis(x1,y1,x2,y2,x3,y3,x4,y4){var m=[x1,x2,x3,y1,y2,y3,1,1,1],v=mv(adj(m),[x4,y4,1]);return mm(m,[v[0],0,0,0,v[1],0,0,0,v[2]])}
      function fit(){var W=scn.clientWidth,H=scn.clientHeight;if(!W)return;
        var P=Q4.map(function(q){return[q[0]/100*W,q[1]/100*H]});
        var w=P[1][0]-P[0][0],h=P[2][1]-P[0][1];tvl.style.width=w+'px';tvl.style.height=h+'px';
        var src=basis(0,0,w,0,0,h,w,h),dst=basis(P[0][0],P[0][1],P[1][0],P[1][1],P[2][0],P[2][1],P[3][0],P[3][1]),t=mm(dst,adj(src));
        t=t.map(function(x){return x/t[8]});
        tvl.style.transform='matrix3d('+[t[0],t[3],0,t[6],t[1],t[4],0,t[7],0,0,1,0,t[2],t[5],0,1].join(',')+')'}
      fit();window.addEventListener('resize',fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(scn)})();
    var show=function(){var d=Q[qi];qb.style.opacity=0;setTimeout(function(){tvl.classList.toggle('kid',d.s==='Pediatría');sc.textContent=d.s;qt.textContent=d.q;op.innerHTML=d.o.map(function(x){return '<span>'+x+'</span>'}).join('');ex.textContent=d.e;ex.classList.remove('show');qb.style.opacity=1;
      tm.style.transition='none';tm.style.transform='scaleX(1)';void tm.offsetWidth;tm.style.transition='transform 5s linear';tm.style.transform='scaleX(0)';
      setTimeout(function(){op.children[d.a].classList.add('ok');ex.classList.add('show')},5100);setTimeout(function(){qi=(qi+1)%Q.length;show()},9300)},450)};
    show()}

  /* QR decorativo */
  var qr=$('qr');
  if(qr){var pat='1111111100000110111011010101101000110111011000001111111';for(var k=0;k<49;k++){var c=document.createElement('i');if(pat[k%pat.length]==='0')c.className='o';qr.appendChild(c)}}

  /* videos */
  var lb=$('lb'),lbin=$('lbin');
  if(lb&&lbin){
    [].forEach.call(document.querySelectorAll('[data-yt]'),function(b){b.addEventListener('click',function(){var id=b.dataset.yt;
      if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v='+id,'_blank','noopener');return}
      lbin.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';lb.classList.add('on')})});
    var closeLb=function(){lb.classList.remove('on');lbin.innerHTML=''};
    $('lbx').onclick=closeLb;lb.addEventListener('click',function(e){if(e.target===lb)closeLb()})}

  var setMail=function(body){var hr='mailto:florencia@somospopcorn.com?cc=demianlinet@somospopcorn.com&subject='+encodeURIComponent('Propuesta Corporación Médica Sanatorio')+'&body='+encodeURIComponent(body);
    ['mailto','mailto2'].forEach(function(id){var el=$(id);if(el)el.href=hr})};

  /* armado de la inversión · valores del Cotizador */
  var ops=[].slice.call(document.querySelectorAll('.svc-op'));
  if(!ops.length){setMail('Hola Florencia,\n\nQueremos conversar la propuesta de Popcorn para Corporación Médica Sanatorio.\n\nSaludos.\n');return}
  var SVC={pant:'Pantallas · Corpo TV',prod:'Producción audiovisual',redes:'Gestión de redes',mail:'Mailing'};
  var SET=[{full:1977345,ant:1918025,n:'Arranque general'},{full:1986801,ant:1927197,n:'Start up de Pantallas',pant:1}];
  var COMBOS={chico:{pant:'1',prod:'1',redes:'1',mail:null},mediano:{pant:'2',prod:'1',redes:'2',mail:'1'},grande:{pant:'3',prod:'1',redes:'3',mail:'2'}};
  var pays=[].slice.call(document.querySelectorAll('[data-pay]')),cbs=[].slice.call(document.querySelectorAll('.combo'));
  var st={pant:null,prod:null,redes:null,mail:null,pay:'ant'};
  var card=function(svc,id){return ops.filter(function(o){return o.dataset.svc===svc&&o.dataset.id===id})[0]};
  var comboTotal=function(k){var c=COMBOS[k],t=0;Object.keys(c).forEach(function(s){if(c[s]){t+=+card(s,c[s]).dataset.v}});return t};
  ['chico','mediano','grande'].forEach(function(k){var el=$('cb'+k.charAt(0).toUpperCase()+k.slice(1));if(el)el.textContent=fmt(comboTotal(k))+' por mes'});
  ops.forEach(function(o){o.addEventListener('click',function(){var s=o.dataset.svc,id=o.dataset.id;
    st[s]=(st[s]===id)?null:id;
    if(s==='redes'&&st.redes)st.prod='1';
    if(s==='prod'&&!st.prod)st.redes=null;
    render()})});
  cbs.forEach(function(b){b.addEventListener('click',function(){var c=COMBOS[b.dataset.combo];Object.keys(c).forEach(function(s){st[s]=c[s]});render()})});
  pays.forEach(function(p){p.addEventListener('click',function(){st.pay=p.dataset.pay;render()})});
  /* si llegan desde un combo de la portada (inversion.html#mediano) */
  var h=(location.hash||'').replace('#','');if(COMBOS[h]){Object.keys(COMBOS[h]).forEach(function(s){st[s]=COMBOS[h][s]})}
  function render(){
    ops.forEach(function(o){o.classList.toggle('sel',st[o.dataset.svc]===o.dataset.id)});
    cbs.forEach(function(b){var c=COMBOS[b.dataset.combo];b.classList.toggle('sel',Object.keys(c).every(function(s){return st[s]===c[s]||(!c[s]&&(!st[s]||st[s]==='0'))}))});
    pays.forEach(function(x){x.classList.toggle('sel',x.dataset.pay===st.pay)});
    var ant=st.pay==='ant',sf=0,sa=0;SET.forEach(function(x,i){sf+=x.full;sa+=x.ant;var el=$('st'+(i+1));if(el)el.textContent=fmt(ant?x.ant:x.full)});
    $('setupAnt').textContent=fmt(sa)+' + IVA';$('setupFull').textContent=fmt(sf)+' + IVA';
    var m=0,items=[];
    ['pant','prod','redes','mail'].forEach(function(s){if(st[s]&&st[s]!=='0'){var c=card(s,st[s]),x=+c.dataset.v,nm=c.querySelector('.nm').textContent;m+=x;items.push({t:SVC[s]+' · '+nm,v:x})}});
    var hasMonthly=items.length>0,hasPant=!!(st.pant&&st.pant!=='0'),uni=[];
    if(hasMonthly)SET.forEach(function(x){if(!x.pant||hasPant)uni.push({t:x.n,v:ant?x.ant:x.full})});
    var setup=uni.reduce(function(a,x){return a+x.v},0);
    var h='';
    if(uni.length){h+='<li class="g">1 · Pago único ('+(ant?'100% anticipado':'50% + 50%')+')</li>';uni.forEach(function(it){h+='<li><span>'+it.t+'</span><b>'+fmt(it.v)+'</b></li>'})}
    if(hasMonthly){h+='<li class="g">2 · Por mes</li>';items.forEach(function(it){h+='<li><span>'+it.t+'</span><b>'+fmt(it.v)+'</b></li>'})}
    $('sumList').innerHTML=h;$('sumEmpty').style.display=hasMonthly?'none':'block';
    $('sumMonth').innerHTML=fmt(m)+' <small>+ IVA</small>';
    $('sumSetup').innerHTML=hasMonthly?fmt(setup)+' <small>+ IVA</small>':'$0';
    $('sumUsd').textContent=m?'Referencia: ≈ USD '+Math.round(m/1500).toLocaleString('es-AR')+' por mes a $1.500 por dólar.':'';
    var body='Hola Florencia,\n\nQueremos avanzar con la propuesta de Popcorn para Corporación Médica Sanatorio (trimestre de prueba desde marzo de 2027):\n\n';
    if(uni.length){body+='PAGO ÚNICO ('+(ant?'100% anticipado':'50% al inicio + 50% al finalizar')+')\n';uni.forEach(function(it){body+='• '+it.t+': '+fmt(it.v)+' + IVA\n'});body+='\n'}
    if(hasMonthly){body+='POR MES\n';items.forEach(function(it){body+='• '+it.t+': '+fmt(it.v)+' + IVA\n'});body+='\n'}
    body+='Quedamos atentos para coordinar el kickoff.\n';
    setMail(body)}
  render();
})();
