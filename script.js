
(function(){
  var p=document.getElementById('petals');
  for(var i=0;i<16;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.animationDuration=(9+Math.random()*10)+'s';e.style.animationDelay=(-Math.random()*14)+'s';e.style.transform='scale('+(.7+Math.random()*.8)+')';p.appendChild(e);}
  var t=new Date('2027-01-29T10:00:00+05:30').getTime();
  function pad(n){return n<10?'0'+n:''+n}
  function tick(){
    var x=Math.max(0,t-Date.now());
    document.getElementById('d').textContent=Math.floor(x/864e5);
    document.getElementById('h').textContent=pad(Math.floor(x%864e5/36e5));
    document.getElementById('m').textContent=pad(Math.floor(x%36e5/6e4));
    document.getElementById('s').textContent=pad(Math.floor(x%6e4/1e3));
  }
  tick();setInterval(tick,1000);
  var ov=document.getElementById('invite'),op=document.getElementById('open'),cl=document.getElementById('close');
  op.addEventListener('click',function(){ov.classList.remove('closing');ov.hidden=false;ov.scrollTop=0;document.body.style.overflow='hidden';cl.focus({preventScroll:true});});
  cl.addEventListener('click',function(){ov.classList.add('closing');setTimeout(function(){ov.hidden=true;ov.classList.remove('closing');document.body.style.overflow='';op.focus();},300);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)cl.click();});
})();
