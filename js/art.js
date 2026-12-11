/* Procedural art: agent portraits and prototype covers, drawn once into canvases.
   Swap any of these for real media by filling LLD.MEDIA in data.js. */
(function(){
const rng=s=>()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};
const rr=(x,X,Y,W,H,R,c)=>{x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath();if(c){x.fillStyle=c;x.fill()}};
const hex=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const light=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return (r*299+g*587+b*114)/1000>150};
const grain=(x,w,h,a)=>{const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const n=(Math.random()-.5)*a;p[i]+=n;p[i+1]+=n;p[i+2]+=n}x.putImageData(d,0,0)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

/* Chrome sphere / cube / ring sculpture on a colour field */
function portrait(a,w=600,h=720){
 const c=mk(w,h),x=c.getContext('2d'),R=rng(a.seed*977+13),C=LLD.C,bg=a.color,lt=light(bg);
 const g0=x.createLinearGradient(0,0,0,h);g0.addColorStop(0,bg);g0.addColorStop(1,lt?'#c9cfd8':C.ink);x.fillStyle=g0;x.fillRect(0,0,w,h);
 // floor glow and horizon
 const fl=x.createRadialGradient(w/2,h*.86,10,w/2,h*.86,w*.7);fl.addColorStop(0,hex(lt?C.ink:'#ffffff',.22));fl.addColorStop(1,hex(lt?C.ink:'#ffffff',0));x.fillStyle=fl;x.fillRect(0,0,w,h);
 // big orbit lines
 x.strokeStyle=hex(lt?C.ink:'#ffffff',.18);x.lineWidth=2;for(let i=0;i<3;i++){x.beginPath();x.ellipse(w/2,h*.45,w*(.34+i*.1),w*(.1+i*.035),-.25+R()*.5,0,Math.PI*2);x.stroke()}
 const cx=w/2,cy=h*.45,r=w*.24,kind=a.seed%3;
 // shadow
 const sh=x.createRadialGradient(cx,h*.82,4,cx,h*.82,r*1.1);sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sh;x.beginPath();x.ellipse(cx,h*.82,r*1.1,r*.25,0,0,7);x.fill();
 const chrome=(X0,Y0,X1,Y1)=>{const g=x.createLinearGradient(X0,Y0,X1,Y1);g.addColorStop(0,'#ffffff');g.addColorStop(.22,lt?'#9aa6b8':bg);g.addColorStop(.48,C.ink);g.addColorStop(.62,lt?bg:C.lime);g.addColorStop(.8,'#ffffff');g.addColorStop(1,lt?'#5b6576':bg);return g};
 if(kind===0){x.fillStyle=chrome(cx-r,cy-r,cx+r,cy+r);x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  const hl=x.createRadialGradient(cx-r*.4,cy-r*.45,2,cx-r*.4,cy-r*.45,r*.7);hl.addColorStop(0,'rgba(255,255,255,.95)');hl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=hl;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
 else if(kind===1){x.save();x.translate(cx,cy);x.rotate(.6+R()*.3);rr(x,-r*.85,-r*.85,r*1.7,r*1.7,r*.32);x.fillStyle=chrome(-r,-r,r,r);x.fill();
  x.globalAlpha=.6;rr(x,-r*.6,-r*.6,r*.7,r*.35,r*.15,'rgba(255,255,255,.7)');x.restore()}
 else{x.lineWidth=r*.42;x.strokeStyle=chrome(cx-r,cy-r,cx+r,cy+r);x.beginPath();x.ellipse(cx,cy,r*1.02,r*1.02,0,0,7);x.stroke();
  x.lineWidth=r*.08;x.strokeStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(cx,cy,r*1.12,3.6,4.6);x.stroke()}
 // satellites
 for(let i=0;i<5;i++){const t=R()*Math.PI*2,d=r*(1.5+R()*.6),s=4+R()*9;x.fillStyle=i===0?C.lime:hex(lt?C.ink:'#ffffff',.8);x.beginPath();x.arc(cx+Math.cos(t)*d,cy+Math.sin(t)*d*.4,s,0,7);x.fill()}
 grain(x,w,h,22);
 return c;
}

/* Mini interface covers for prototypes (1024 x 640 drawing space) */
const F={sora:'Syne, sans-serif',inter:'Inter, sans-serif'};
const COV={
 pulse(x,t){for(let i=0;i<4;i++){rr(x,40+i*240,40,220,120,18,'#fff');x.fillStyle='#5a626d';x.font=`500 22px ${F.inter}`;x.fillText(['Visitors','Sign-ups','Conversion','Session'][i],62+i*240,80);x.fillStyle='#0b0c10';x.font=`700 42px ${F.sora}`;x.fillText(['1,284','86','4.8%','3m 12s'][i],62+i*240,134)}
  rr(x,40,184,940,416,22,'#fff');x.strokeStyle='#1b2cff';x.lineWidth=6;x.beginPath();for(let i=0;i<=60;i++){const X=70+i*14.8,Y=470-Math.sin(i*.28+t)*70-Math.sin(i*.11+t*.5)*50-i*1.8;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.lineTo(958,580);x.lineTo(70,580);x.closePath();x.fillStyle='rgba(27,44,255,.12)';x.fill()},
 flow(x,t){const tg=['#1b2cff','#ff6a3d','#2fd5a5','#d4ff3f'];for(let c=0;c<3;c++){rr(x,40+c*322,40,300,560,22,'#e9ebef');x.fillStyle='#0b0c10';x.font=`600 26px ${F.inter}`;x.fillText(['To do','Doing','Done'][c],62+c*322,84);
  for(let k=0;k<3-c%2;k++){const b=c===1&&k===0?Math.sin(t*2)*10:0;rr(x,56+c*322,110+k*150+b,268,128,16,'#fff');rr(x,72+c*322,128+k*150+b,96,28,9,tg[(c+k)%4]);x.fillStyle='#c9ced6';x.fillRect(72+c*322,176+k*150+b,200,16);x.fillRect(72+c*322,204+k*150+b,140,16)}}},
 slot(x,t){rr(x,40,40,560,560,22,'#fff');const sel=12+Math.floor(t/1.5)%5;x.font=`600 20px ${F.inter}`;for(let i=0;i<35;i++){const X=66+(i%7)*76,Y=70+Math.floor(i/7)*100;rr(x,X,Y,64,76,14,i===sel?'#2fd5a5':'#f1f3f5');x.fillStyle='#0b0c10';x.fillText(String(i+1),X+(i<9?26:20),Y+46)}
  for(let i=0;i<6;i++){const on=i===Math.floor(t/1.5)%6;rr(x,628,40+i*94,356,76,16,on?'#0b0c10':'#fff');x.fillStyle=on?'#fff':'#0b0c10';x.font=`600 26px ${F.inter}`;x.fillText(['9:00','10:30','12:00','14:00','15:30','17:00'][i],660,88+i*94)}},
 route(x,t){x.fillStyle='#e9ebef';x.fillRect(0,0,1024,640);x.strokeStyle='#fff';x.lineWidth=26;for(let i=0;i<6;i++){x.beginPath();x.moveTo(0,60+i*110);x.lineTo(1024,30+i*120);x.stroke();x.beginPath();x.moveTo(80+i*180,0);x.lineTo(40+i*190,640);x.stroke()}
  const P=[[120,520],[260,500],[300,330],[560,300],[620,150],[880,120]];x.strokeStyle='#ff6a3d';x.lineWidth=10;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();
  const f=(t*.15)%1,s=f*(P.length-1),i=Math.floor(s),q=s-i,a=P[i],b=P[i+1]||a;x.fillStyle='#0b0c10';x.beginPath();x.arc(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,20,0,7);x.fill();
  x.fillStyle='#ff6a3d';x.beginPath();x.arc(880,120,16,0,7);x.fill();rr(x,40,40,340,110,20,'#fff');x.fillStyle='#0b0c10';x.font=`700 40px ${F.sora}`;x.fillText('12 min',66,108)},
 forma(x,t){rr(x,40,40,460,560,22,'#fff');rr(x,540,40,444,560,22,'#fff');['Name','Email','Choice','Rating'].forEach((n,i)=>{rr(x,64,70+i*120,412,96,14,i===Math.floor(t)%4?'#dfe8ff':'#f1f3f5');x.fillStyle='#0b0c10';x.font=`600 24px ${F.inter}`;x.fillText(n+' field',90,126+i*120)});
  for(let i=0;i<4;i++){x.fillStyle='#5a626d';x.font=`500 20px ${F.inter}`;x.fillText(['Name','Email','Plan','Rating'][i],570,96+i*116);rr(x,570,108+i*116,384,52,12,'#f1f3f5')}},
 aura(x,t){const cs=['#1b2cff','#ff6a3d','#0b0c10','#2fd5a5'],c=cs[Math.floor(t/1.4)%4];rr(x,40,40,460,560,26,'#e9ebef');rr(x,214,70,112,500,42,c);rr(x,170,190,200,260,56,'#1b1f26');rr(x,188,208,164,224,44,'#07090c');
  x.strokeStyle=c;x.lineWidth=14;x.beginPath();x.arc(270,320,58,-1.57,-1.57+(t%6.28));x.stroke();x.fillStyle='#0b0c10';x.font=`700 50px ${F.sora}`;x.fillText('Aura',540,120);
  cs.forEach((k,i)=>{x.fillStyle=k;x.beginPath();x.arc(568+i*70,220,26,0,7);x.fill()});rr(x,540,420,440,84,20,'#0b0c10');x.fillStyle='#fff';x.font=`600 28px ${F.inter}`;x.fillText('Add to cart',680,472)},
 ledger(x,t){const v=[.36,.2,.12,.12,.2],c=['#1b2cff','#ff6a3d','#2fd5a5','#7fb2ff','#d4ff3f'];let a=-1.57+Math.sin(t*.5)*.15;for(let i=0;i<5;i++){x.beginPath();x.arc(300,320,200,a,a+v[i]*6.283);x.lineWidth=80;x.strokeStyle=c[i];x.stroke();a+=v[i]*6.283}
  for(let i=0;i<5;i++){rr(x,580,60+i*108,400,80,16,'#fff');rr(x,610,92+i*108,220*(.3+.6*Math.abs(Math.sin(t*.6+i))),16,8,c[i])}},
 tutor(x,t){rr(x,140,60,744,520,30,'#fff');x.fillStyle='#0b0c10';x.font=`700 44px ${F.sora}`;x.fillText('Which gas do plants',200,170);x.fillText('give off?',200,226);
  ['Oxygen','Nitrogen','Carbon dioxide'].forEach((n,i)=>{rr(x,200,280+i*92,620,72,18,i===0&&Math.floor(t)%2?'#2fd5a5':'#f1f3f5');x.fillStyle='#0b0c10';x.font=`600 28px ${F.inter}`;x.fillText(n,232,326+i*92)})},
 chord(x,t){x.fillStyle='#0b0c10';x.fillRect(0,0,1024,640);for(let i=0;i<48;i++){const h=40+Math.abs(Math.sin(i*.5+t*3)*Math.cos(i*.13+t))*300;rr(x,40+i*20.5,520-h,14,h,7,i%7===0?'#d4ff3f':'#1b2cff')}
  x.fillStyle='#fff';x.font=`700 46px ${F.sora}`;x.fillText('Night Drive',40,90);x.fillStyle='#9aa3ad';x.font=`500 26px ${F.inter}`;x.fillText('LLD Sessions',40,132);rr(x,40,566,944,10,5,'#2a2e36');rr(x,40,566,944*((t*.05)%1),10,5,'#d4ff3f')},
 lens(x,t){const g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,'#ff9b6a');g.addColorStop(.55,'#ffd2a8');g.addColorStop(.56,'#1b2cff');g.addColorStop(1,'#0b0c10');x.fillStyle=g;x.fillRect(0,0,1024,640);
  x.fillStyle='#fff6d8';x.beginPath();x.arc(620,330,70,0,7);x.fill();x.fillStyle='#3a2a5a';x.beginPath();x.moveTo(0,360);x.lineTo(220,220);x.lineTo(420,352);x.lineTo(1024,352);x.lineTo(1024,360);x.fill();
  const s=512+Math.sin(t)*180;x.fillStyle='rgba(11,12,16,.35)';x.fillRect(s,0,1024-s,640);x.fillStyle='#fff';x.fillRect(s-3,0,6,640);x.beginPath();x.arc(s,320,26,0,7);x.fill()},
 menu(x,t){const tabs=['Starters','Mains','Desserts','Drinks'];tabs.forEach((n,i)=>{const on=i===Math.floor(t/1.2)%4;rr(x,40+i*170,36,156,56,28,on?'#0b0c10':'#fff');x.fillStyle=on?'#fff':'#0b0c10';x.font=`600 22px ${F.inter}`;x.fillText(n,64+i*170,72)});
  for(let i=0;i<4;i++){const X=40+(i%2)*330,Y=120+Math.floor(i/2)*250;rr(x,X,Y,310,230,22,'#fff');const g=['#d4ff3f','#ff6a3d','#2fd5a5','#7fb2ff'][i];x.fillStyle=g;x.beginPath();x.arc(X+80,Y+90,52,0,7);x.fill();x.fillStyle='#fff8';x.beginPath();x.arc(X+64,Y+74,18,0,7);x.fill();
   x.fillStyle='#0b0c10';x.font=`700 26px ${F.sora}`;x.fillText(['Masala fries','Paneer wrap','Brownie','Cold coffee'][i],X+24,Y+180);x.font=`600 22px ${F.inter}`;x.fillText(['₹149','₹229','₹179','₹159'][i],X+24,Y+212)}
  rr(x,720,36,264,568,24,'#0b0c10');x.fillStyle='#fff';x.font=`700 30px ${F.sora}`;x.fillText('Your order',748,92);for(let i=0;i<3;i++){x.fillStyle='#ffffff26';x.fillRect(748,130+i*60,208,2)}
  x.font=`600 22px ${F.inter}`;x.fillStyle='#d4ff3f';x.fillText('Total ₹'+(388+Math.floor(t)%3*159),748,520)},
 tables(x,t){x.fillStyle='#e9ebef';x.fillRect(0,0,1024,640);rr(x,40,40,944,560,26,'#fff');const sel=Math.floor(t/1.3)%9;
  for(let i=0;i<9;i++){const X=150+(i%3)*300,Y=150+Math.floor(i/3)*160,c=i===sel?'#ff6a3d':i%4===1?'#e9ebef':'#d9dfff';
   if(i%2){rr(x,X-70,Y-36,140,72,18,c)}else{x.fillStyle=c;x.beginPath();x.arc(X,Y,44,0,7);x.fill()}
   x.fillStyle='#0b0c10';x.font=`700 22px ${F.inter}`;x.fillText('T'+(i+1),X-14,Y+8)}},
 queue(x,t){rr(x,40,40,440,560,26,'#0b0c10');x.fillStyle='#9aa3ad';x.font=`600 26px ${F.inter}`;x.fillText('Now serving',80,110);x.fillStyle='#2fd5a5';x.font=`800 160px ${F.sora}`;x.fillText('A'+(12+Math.floor(t/2)%5),80,300);
  x.fillStyle='#fff';x.font=`500 24px ${F.inter}`;x.fillText('Dr Rao · Room 3',80,360);for(let i=0;i<5;i++){rr(x,520,40+i*114,464,96,18,'#fff');x.fillStyle='#0b0c10';x.font=`700 34px ${F.sora}`;x.fillText('A'+(13+i+Math.floor(t/2)%5),550,100+i*114);x.fillStyle='#5a626d';x.font=`500 22px ${F.inter}`;x.fillText((i+1)*6+' min',860,98+i*114)}},
 nest(x,t){x.fillStyle='#e9ebef';x.fillRect(0,0,1024,640);x.strokeStyle='#fff';x.lineWidth=18;for(let i=0;i<5;i++){x.beginPath();x.moveTo(420,40+i*140);x.lineTo(1024,10+i*150);x.stroke();x.beginPath();x.moveTo(470+i*130,0);x.lineTo(440+i*140,640);x.stroke()}
  for(let i=0;i<6;i++){const on=i===Math.floor(t/1.2)%6,X=500+(i*137)%460,Y=90+(i*211)%480;rr(x,X-44,Y-24,88,44,22,on?'#0b0c10':'#fff');x.fillStyle=on?'#fff':'#0b0c10';x.font=`700 20px ${F.inter}`;x.fillText(['₹62L','₹85L','₹1.1Cr','₹48L','₹73L','₹95L'][i],X-34,Y+7)}
  for(let i=0;i<3;i++){rr(x,40,40+i*190,360,170,22,'#fff');rr(x,58,58+i*190,130,134,14,['#7fb2ff','#ff6a3d','#2fd5a5'][i]);x.fillStyle='#0b0c10';x.font=`700 26px ${F.sora}`;x.fillText(['2 BHK','3 BHK','Villa'][i],210,110+i*190);x.fillStyle='#5a626d';x.font=`500 20px ${F.inter}`;x.fillText(['Madhapur','Kondapur','Gachibowli'][i],210,146+i*190)}},
 emi(x,t){rr(x,40,40,400,560,26,'#fff');for(let i=0;i<3;i++){x.fillStyle='#5a626d';x.font=`500 22px ${F.inter}`;x.fillText(['Amount','Rate','Years'][i],70,110+i*140);rr(x,70,140+i*140,340,12,6,'#e9ebef');const v=.3+.5*Math.abs(Math.sin(t*.5+i));rr(x,70,140+i*140,340*v,12,6,'#1b2cff');x.fillStyle='#1b2cff';x.beginPath();x.arc(70+340*v,146+i*140,16,0,7);x.fill()}
  rr(x,470,40,514,560,26,'#fff');for(let i=0;i<14;i++){const h=60+i*18,p=h*(.25+i*.05);rr(x,500+i*34,560-h,24,h-p,6,'#ff6a3d');rr(x,500+i*34,560-p,24,p,6,'#1b2cff')}x.fillStyle='#0b0c10';x.font=`800 50px ${F.sora}`;x.fillText('₹43,391',500,110)},
 invoice(x,t){rr(x,170,30,684,580,16,'#fff');x.fillStyle='#0b0c10';x.font=`800 54px ${F.sora}`;x.fillText('Invoice',210,110);x.font=`500 22px ${F.inter}`;x.fillStyle='#5a626d';x.fillText('No. LLD-0042',210,146);
  for(let i=0;i<4;i++){x.fillStyle=i===0?'#0b0c10':'#e9ebef';x.fillRect(210,200+i*64,604,i===0?3:2);if(i){x.fillStyle='#0b0c10';x.font=`500 22px ${F.inter}`;x.fillText(['Design sprint','Prototype','Hosting'][i-1],210,244+i*64-64);x.fillText(['₹40,000','₹65,000','₹6,000'][i-1],690,244+i*64-64)}}
  x.font=`800 40px ${F.sora}`;x.fillText('₹1,30,980',560,500);if(Math.floor(t)%2){x.save();x.translate(320,480);x.rotate(-.2);x.strokeStyle='#2fd5a5';x.lineWidth=6;rr(x,-90,-40,180,80,12);x.stroke();x.fillStyle='#2fd5a5';x.font=`800 40px ${F.sora}`;x.fillText('PAID',-50,14);x.restore()}},
 clause(x,t){rr(x,40,40,330,560,24,'#fff');['Confidentiality','Payment','Termination','Jurisdiction','Non-compete'].forEach((n,i)=>{const on=(i+Math.floor(t))%3!==0;rr(x,64,70+i*100,60,34,17,on?'#1b2cff':'#e9ebef');x.fillStyle='#fff';x.beginPath();x.arc(on?107:81,87+i*100,13,0,7);x.fill();x.fillStyle='#0b0c10';x.font=`600 22px ${F.inter}`;x.fillText(n,140,95+i*100)});
  rr(x,400,40,584,560,24,'#fff');x.fillStyle='#0b0c10';x.font=`800 34px ${F.sora}`;x.fillText('Service agreement',436,100);for(let i=0;i<11;i++){x.fillStyle=i%4===0?'#0b0c10':'#d6dae1';x.fillRect(436,140+i*40,i%4===0?220:480-(i*37)%140,i%4===0?14:10)}},
 seats(x,t){rr(x,300,20,424,600,120,'#fff');for(let r=0;r<9;r++)for(let c=0;c<4;c++){const X=360+c*78+(c>1?36:0),Y=120+r*54,k=(r*4+c)%7,on=r*4+c===Math.floor(t*1.5)%36;rr(x,X,Y,58,42,10,on?'#7fb2ff':k===2||k===5?'#d6dae1':'#eef1ff');if(on){x.fillStyle='#0b0c10';x.font=`700 18px ${F.inter}`;x.fillText(r+1+'ABCD'[c],X+14,Y+28)}}
  rr(x,40,200,220,240,20,'#0b0c10');x.fillStyle='#fff';x.font=`800 40px ${F.sora}`;x.fillText('HYD',64,270);x.fillText('GOI',64,330);x.fillStyle='#7fb2ff';x.font=`600 20px ${F.inter}`;x.fillText('Boarding 18:40',64,400)},
 trip(x,t){for(let d=0;d<3;d++){rr(x,40+d*322,40,300,560,24,'#fff');x.fillStyle='#ff6a3d';x.font=`800 34px ${F.sora}`;x.fillText('Day '+(d+1),66+d*322,96);for(let i=0;i<3;i++){const b=d===1&&i===Math.floor(t)%3?-8:0;rr(x,62+d*322,130+i*140+b,256,116,16,'#f1f3f5');x.fillStyle='#0b0c10';x.font=`600 22px ${F.inter}`;x.fillText(['Beach walk','Old quarter','Sunset cruise','Spice farm','Fort','Market'][(d*2+i)%6],84+d*322,176+i*140+b);x.fillStyle='#5a626d';x.font=`500 18px ${F.inter}`;x.fillText(['Morning','Afternoon','Evening'][i],84+d*322,206+i*140+b)}}},
 desk(x,t){rr(x,40,40,380,560,24,'#fff');for(let i=0;i<5;i++){const on=i===Math.floor(t/1.2)%5;rr(x,56,56+i*106,348,92,14,on?'#fff1ec':'#fff');x.fillStyle=['#ff6a3d','#d4ff3f','#2fd5a5','#7fb2ff','#ff6a3d'][i];x.beginPath();x.arc(84,102+i*106,10,0,7);x.fill();x.fillStyle='#0b0c10';x.font=`600 22px ${F.inter}`;x.fillText(['Order not arrived','Wrong size','Refund status','Discount code','Damaged box'][i],108,96+i*106);x.fillStyle='#5a626d';x.font=`500 18px ${F.inter}`;x.fillText(['WhatsApp · 2h left','Email · 5h left','Chat · 1d left','Chat · 6h left','Email · 1h left'][i],108,124+i*106)}
  rr(x,450,40,534,560,24,'#fff');rr(x,480,90,330,70,18,'#f1f3f5');rr(x,620,190,330,70,18,'#ff6a3d');rr(x,480,290,280,70,18,'#f1f3f5');rr(x,480,500,474,70,18,'#0b0c10');x.fillStyle='#fff';x.font=`600 22px ${F.inter}`;x.fillText('Resolve',680,544)},
 habit(x,t){rr(x,40,40,944,560,26,'#fff');for(let c=0;c<20;c++)for(let r=0;r<7;r++){const v=Math.abs(Math.sin(c*1.7+r*2.3+(c===19?t:0)));x.fillStyle=v>.8?'#2fd5a5':v>.55?'#8ee8cd':v>.3?'#cdf4e7':'#eef1f4';rr(x,80+c*44,80+r*44,36,36,8);x.fill()}
  ['Water','Read','Walk'].forEach((n,i)=>{x.fillStyle='#0b0c10';x.font=`700 26px ${F.sora}`;x.fillText(n,80+i*300,450);x.fillStyle='#5a626d';x.font=`500 20px ${F.inter}`;x.fillText((6+i*3)+' day streak',80+i*300,486)})},
 focus(x,t){rr(x,40,40,944,560,26,'#0b0c10');const p=(t*.08)%1;x.lineWidth=22;x.strokeStyle='#2a2e36';x.beginPath();x.arc(360,320,200,0,7);x.stroke();x.strokeStyle='#d4ff3f';x.beginPath();x.arc(360,320,200,-1.57,-1.57+p*6.283);x.stroke();
  const m=24-Math.floor(p*25);x.fillStyle='#fff';x.font=`800 90px ${F.sora}`;x.fillText(String(m).padStart(2,'0')+':00',220,350);for(let i=0;i<4;i++){x.fillStyle=i<2?'#d4ff3f':'#2a2e36';x.beginPath();x.arc(660+i*60,160,18,0,7);x.fill()}
  ['Write proposal','Reply to Priya','Plan sprint'].forEach((n,i)=>{rr(x,640,240+i*100,300,76,16,i===0?'#fff':'#16181f');x.fillStyle=i===0?'#0b0c10':'#c7ccd6';x.font=`600 22px ${F.inter}`;x.fillText(n,664,286+i*100)})}
};
function cover(id,t=1,w=1024,h=640,c){c=c||mk(w,h);const x=c.getContext('2d');x.setTransform(w/1024,0,0,h/640,0,0);x.fillStyle='#f1f3f5';x.fillRect(0,0,1024,640);x.textBaseline='alphabetic';(COV[id]||COV.pulse)(x,t);return c}

LLD.art={portrait,cover,COV,hasCover:id=>!!COV[id]};
})();
