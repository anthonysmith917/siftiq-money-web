/* Presentation layer only. Existing sample-data interactions remain local. */
function moneyLineChart(id,series,labels,height=230){
 const s=setupCanvas(id,height);if(!s)return;const [x,w,h]=s,L=54,R=20,T=16,B=32,iw=w-L-R,ih=h-T-B;
 const max=Math.max(...series.flatMap(a=>a.values),1)*1.15;
 x.font="11px 'Segoe UI',sans-serif";x.textAlign='right';
 for(let i=0;i<4;i++){const v=max*i/3,y=T+ih-ih*i/3;x.strokeStyle=css('--border');x.lineWidth=1;x.beginPath();x.moveTo(L,y);x.lineTo(w-R,y);x.stroke();x.fillStyle=css('--muted2');x.fillText(v>=1000?'$'+(v/1000).toFixed(1)+'k':'$'+Math.round(v),L-10,y+4);}
 series.forEach(a=>{const points=a.values.map((v,i)=>[L+iw*i/(a.values.length-1),T+ih-v/max*ih]);
 if(series.length===1){const grad=x.createLinearGradient(0,T,0,h-B);grad.addColorStop(0,a.color+'35');grad.addColorStop(1,a.color+'00');x.beginPath();x.moveTo(points[0][0],T+ih);points.forEach(p=>x.lineTo(...p));x.lineTo(points.at(-1)[0],T+ih);x.closePath();x.fillStyle=grad;x.fill();}
 x.strokeStyle=a.color;x.lineWidth=2.5;x.lineJoin='round';x.lineCap='round';x.beginPath();points.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();const p=points.at(-1);x.fillStyle=a.color;x.beginPath();x.arc(...p,3.5,0,Math.PI*2);x.fill();});
 x.fillStyle=css('--muted2');[0,Math.floor((labels.length-1)/2),labels.length-1].forEach(i=>{x.textAlign=i===0?'left':i===labels.length-1?'right':'center';x.fillText(labels[i],L+iw*i/(labels.length-1),h-8)});
 const c=$(id);c.setAttribute('role','img');c.setAttribute('aria-label',series.map(a=>a.name+': '+a.values.map(fmt).join(', ')).join('; '));
 c.onpointermove=e=>{const r=c.getBoundingClientRect(),i=Math.max(0,Math.min(labels.length-1,Math.round(((e.clientX-r.left-L)/iw)*(labels.length-1))));let tip=document.querySelector('.chart-tooltip');if(!tip){tip=document.createElement('div');tip.className='chart-tooltip';document.body.append(tip)}tip.textContent=labels[i]+' · '+series.map(a=>a.name+' '+fmt(a.values[i])).join(' / ');tip.style.left=Math.min(e.clientX+12,innerWidth-260)+'px';tip.style.top=(e.clientY-42)+'px';};c.onpointerleave=()=>document.querySelector('.chart-tooltip')?.remove();
}
cashflow=function(){moneyLineChart('chCashflow',[{name:'Income',color:css('--blue'),values:[0,0,0,0,0,2790,0,0,0]},{name:'Spending',color:css('--purple'),values:[14,9,6,8,46,20,10,8,24]}],['Sep 01','Sep 02','Sep 03','Sep 04','Sep 08','Sep 09','Sep 10','Sep 11','Sep 12'])};
flowTrend=function(){moneyLineChart('chFlowTrend',[{name:'Income',color:css('--blue'),values:[2850,240,180,2880,60,60]},{name:'Spending',color:css('--purple'),values:[900,1860,360,1140,120,120]}],['Aug 21','Aug 27','Sep 02','Sep 08','Sep 14','Sep 20'],240)};
balTrend=function(){moneyLineChart('chBalTrend',[{name:'Balance',color:css('--blue'),values:[120,1680,1560,1440,1440,1440,1440,1320,2760,2640,2520]}],['Sep 1','Sep 4','Sep 7','Sep 10','Sep 13','Sep 16','Sep 19','Sep 22','Sep 25','Sep 28','Sep 30'],190)};
donut=function(id,legendId,segs,center){const s=setupCanvas(id,210);if(!s)return;const[x,w]=s,cx=w/2,cy=105,r=87,ir=69,colors=[css('--blue'),css('--purple'),css('--orange'),'#7a9ca6','#c8d6d2'];let a=-Math.PI/2,tot=segs.reduce((t,g)=>t+g.v,0);segs.forEach((g,i)=>{const end=a+g.v/tot*Math.PI*2;x.beginPath();x.arc(cx,cy,r,a+.016,end-.016);x.arc(cx,cy,ir,end-.016,a+.016,true);x.closePath();x.fillStyle=colors[i%colors.length];x.fill();a=end});x.fillStyle=css('--text');x.font="600 24px 'Segoe UI'";x.textAlign='center';x.fillText(center,cx,cy+2);x.font="11px 'Segoe UI'";x.fillStyle=css('--muted');x.fillText('Total spending',cx,cy+22);$(legendId).innerHTML=segs.map((g,i)=>'<div style="display:flex;align-items:center;gap:9px;padding:10px 0;font-size:12px"><span style="width:7px;height:7px;border-radius:50%;background:'+colors[i%colors.length]+'"></span><span style="flex:1">'+g.n+'</span><span style="color:var(--muted)">'+g.v+'%</span></div>').join('')};
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('#panel-settings .set-card').forEach((card,i)=>{let h=card.querySelector('h4');if(!h){h=document.createElement('h4');h.textContent='AI & Providers';card.prepend(h)}h.insertAdjacentHTML('afterbegin','<svg class="settings-icon" aria-hidden="true"><use href="#'+['i-sync','i-bulb','i-gear'][i%3]+'"/></svg>')});
 [['chCashflow',['Income','Spending']],['chFlowTrend',['Income','Spending']],['chBalTrend',['Balance']]].forEach(([id,names])=>{const c=$(id);if(c)c.insertAdjacentHTML('beforebegin','<div class="chart-legend">'+names.map((n,i)=>'<span><i style="background:var(--'+(i?'purple':'blue')+')"></i>'+n+'</span>').join('')+'</div>')});
 document.querySelectorAll('canvas.chart').forEach(c=>c.style.borderRadius='8px');
 const theme=$('themePick');if(theme){theme.value='dark';theme.addEventListener('change',()=>requestAnimationFrame(()=>document.querySelectorAll('.screen.active').forEach(s=>drawScreen(s.id.replace('screen-','')))))}
 document.querySelectorAll('.nav-item').forEach(b=>b.setAttribute('aria-label',b.textContent.trim()));
 drawScreen('home');
 const redraw=new ResizeObserver(()=>{document.querySelectorAll('.screen.active').forEach(s=>drawScreen(s.id.replace('screen-','')))});redraw.observe($('mainScroll'));
 const page=new URLSearchParams(location.search).get('page');if(['home','accounts','budget','transactions','calendar','insights','badges','bills'].includes(page))show(page);
});
