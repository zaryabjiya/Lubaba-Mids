(function(){
  var root=document.documentElement;
  // Theme toggle
  document.getElementById('themeBtn').onclick=function(){
    var dark=getComputedStyle(root).colorScheme==='dark';
    root.setAttribute('data-theme',dark?'light':'dark');
  };
  // Mobile menu
  var menu=document.getElementById('menu');
  document.getElementById('menuBtn').onclick=function(){menu.classList.toggle('open')};
  menu.addEventListener('click',function(e){if(e.target.tagName==='A')menu.classList.remove('open')});
  document.getElementById('yr').textContent=new Date().getFullYear();

  // Typing roles
  var roles=['SEO specialist','Social media marketer','Meta and Google Ads','Graphic designer'],ri=0,ci=0,del=false,t=document.getElementById('typed');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){t.textContent=roles.join(' | ')}
  else(function tick(){
    var w=roles[ri];
    t.textContent=w.slice(0,ci);
    if(!del&&ci===w.length){del=true;return setTimeout(tick,1400)}
    if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
    ci+=del?-1:1;
    setTimeout(tick,del?40:80);
  })();

  // Skill bars animate when visible
  var bars=document.querySelectorAll('.bar i');
  function fill(){bars.forEach(function(b){b.style.width=b.dataset.w+'%'})}
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es,o){if(es[0].isIntersecting){fill();o.disconnect()}},{threshold:.3}).observe(document.getElementById('bars'));
  }else fill();

  // Project filter
  var fb=document.querySelectorAll('.filters button'),cards=document.querySelectorAll('.pcard');
  fb.forEach(function(b){b.onclick=function(){
    fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    cards.forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f)});
  }});

  // CV download: apni real CV file ka link yahan lagayen, e.g. cvLink = 'cv.pdf'
  var cvLink='';
  document.getElementById('cvBtn').onclick=function(e){
    e.preventDefault();
    if(cvLink){window.open(cvLink,'_blank');return}
    var txt='ABU LUBABA KIYANI\nSEO & Social Media Marketer\nKarachi, Sindh, Pakistan\nlubabakiyani10@gmail.com\nLinkedIn: linkedin.com/in/abu-lubaba-kiyani-ba042330a\n\nEDUCATION\nBBA - Iqra University, Karachi\n\nSKILLS\nSEO, Social Media Marketing, Meta Ads, Google Ads, Graphic Design\n';
    try{
      var a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));
      a.download='Abu-Lubaba-Kiyani-CV.txt';document.body.appendChild(a);a.click();a.remove();
    }catch(err){window.print()}
  };

  // Contact form: opens the visitor's email app with the message filled in
  document.getElementById('cform').addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('n').value.trim(),em=document.getElementById('e').value.trim(),m=document.getElementById('m').value.trim(),msg=document.getElementById('msg');
    if(!n||!m||!/^\S+@\S+\.\S+$/.test(em)){msg.textContent='Please enter your name, a valid email and a message.';return}
    msg.textContent='Opening your email app…';
    location.href='mailto:lubabakiyani10@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+n)+'&body='+encodeURIComponent(m+'\n\nFrom: '+n+' ('+em+')');
  });
})();
