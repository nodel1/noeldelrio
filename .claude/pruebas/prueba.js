async (page) => {
  const br = page.context().browser(); const U='http://localhost:4178/'; const out={};
  const largo='Una canción con un nombre larguísimo que no se acaba nunca y sigue y sigue Supercalifragilisticoespialidosootravezsinparar';
  async function caso(nombre,{tz='Europe/Madrid',w=1024,codigo=0,hora,corta=false,cancion=null,tema='light',url=U}={}){
    const c=await br.newContext({timezoneId:tz,viewport:{width:w,height:800},colorScheme:tema,locale:'es-ES'});
    const p=await c.newPage();const err=[];
    p.on('pageerror',e=>err.push('JS '+e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text().slice(0,90))});
    if(hora)await p.clock.install({time:new Date(hora)});
    await p.route(/open-meteo\.com\/v1/,r=>corta?r.abort():r.fulfill({json:{current:{temperature_2m:5,weather_code:codigo}},headers:{'access-control-allow-origin':'*'}}));
    if(corta)await p.route(/api\.(github|chess)\.com/,r=>r.abort());
    await p.routeWebSocket(/lanyard/,ws=>{if(corta){ws.close();return}
      ws.send(JSON.stringify({op:1,d:{heartbeat_interval:30000}}));
      ws.onMessage(m=>{if(JSON.parse(m).op===2)ws.send(JSON.stringify({op:0,t:'INIT_STATE',d:{spotify:cancion}}))})});
    await p.goto(url);if(hora){await p.waitForTimeout(1500);await p.clock.runFor(5000);await p.waitForTimeout(500)}else await p.waitForTimeout(4600);
    const r=await p.evaluate(()=>({desborda:document.documentElement.scrollWidth-innerWidth,ancho:innerWidth,gadget:document.querySelector('.datos')?.innerText,musica:document.querySelector('.cancion')?.innerText,ajedrez:document.body.innerText.match(/.*Chess\.com.*/)?.[0],huecos:document.body.innerText.match(/\[[^\]]+\]/g)}));
    r.err=[...new Set(err)];out[nombre]=r;
    await p.screenshot({path:'.playwright-mcp/f_'+nombre+'.png',clip:{x:0,y:0,width:w,height:w<500?480:470}});
    return [c,p];
  }
  const fin=async x=>{const[c]=await x;await c.close()};
  const son={song:largo,artist:largo,album:'x',album_art_url:null,track_id:'a',timestamps:{start:Date.now()-60000,end:Date.now()+90000}};
  await Promise.all([
    fin(caso('tokio',{tz:'Asia/Tokyo'})),
    fin(caso('cortado',{corta:true})),
    fin(caso('largo360',{w:360,cancion:son})),
    fin(caso('creditos360',{w:360,url:U+'creditos.html'})),
  ]);
  await Promise.all([
    fin(caso('dia',{hora:'2026-06-20T12:00:00Z',codigo:0})),
    fin(caso('lluvia',{hora:'2026-06-20T12:00:00Z',codigo:63,tema:'dark'})),
    fin(caso('nieve',{hora:'2026-01-20T12:00:00Z',codigo:73})),
    fin(caso('noche',{hora:'2026-01-20T23:00:00Z',codigo:0,tema:'dark'})),
  ]);
  const [c,p]=await caso('teclado');const foco=[];
  for(let i=0;i<40;i++){await p.keyboard.press('Tab');const f=await p.evaluate(()=>{const e=document.activeElement;if(e===document.body)return null;const s=getComputedStyle(e),b=e.getBoundingClientRect();return (e.getAttribute('aria-label')||e.innerText||e.querySelector('img')?.alt||e.tagName).trim().slice(0,28)+(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0?'':' SIN FOCO')+(b.width<24||b.height<20?' peque '+Math.round(b.width)+'x'+Math.round(b.height):'')});if(!f)break;foco.push(f)}
  out.foco=foco;
  const b=p.locator('.fotos button:visible').first();await b.focus();await p.keyboard.press('Enter');await p.waitForTimeout(500);
  const ab=await p.evaluate(()=>document.querySelector('dialog').open);await p.keyboard.press('ArrowRight');await p.waitForTimeout(400);await p.keyboard.press('Escape');await p.waitForTimeout(500);
  out.visor=[ab,await p.evaluate(()=>[document.querySelector('dialog').open,document.activeElement.closest('.fotos')!==null])];
  await c.close();out.horaReal=new Date().toLocaleTimeString('es',{timeZone:'Europe/Madrid'});
  return out;
}
