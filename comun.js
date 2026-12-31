{
// Cada página define CFG: equipos (V), filtros (F), etiquetas cortas (L), íconos del botón de copas y textos
const {V,F,L}=CFG;
// Dibujos propios: trofeo con corona, pelota de estrellas y pelota de básquet
const I={copa:'M8 5.2 7.2.8 9.9 2.6 12 .3l2.1 2.3L16.8.8 16 5.2ZM6 6.5h12v1.3h4c0 4.300-1.800 6.700-5.200 7-.9 1.300-2 2.100-3.300 2.500v2.200h3v1.800H18v2.200H6v-2.200h1.500v-1.800h3v-2.200c-1.300-.4-2.400-1.200-3.300-2.500C3.800 14.500 2 12.100 2 7.800h4ZM4 9.600c.2 1.700.9 2.800 2.300 3.200C6.100 11.800 6 10.700 6 9.600ZM18 9.600c0 1.100-.1 2.200-.3 3.200 1.400-.4 2.100-1.500 2.300-3.200Z',champions:'M12 .5a11.5 11.5 0 1 0 0 23a11.5 11.5 0 1 0 0-23ZM12.0 7.0L13.2 10.3L16.8 10.5L14.0 12.6L14.9 16.0L12.0 14.1L9.1 16.0L10.0 12.6L7.2 10.5L10.8 10.3ZM18.6 2.9L17.9 5.3L19.9 6.9L17.4 7.0L16.5 9.3L15.7 7.0L13.2 6.9L15.1 5.3L14.5 2.9L16.5 4.3ZM22.7 15.5L20.2 15.6L19.3 17.9L18.5 15.6L16.0 15.5L17.9 13.9L17.3 11.5L19.3 12.9L21.4 11.5L20.7 13.9ZM12.0 23.2L11.1 20.9L8.7 20.8L10.6 19.2L9.9 16.9L12.0 18.2L14.1 16.9L13.4 19.2L15.3 20.8L12.9 20.9ZM1.3 15.5L3.3 13.9L2.6 11.5L4.7 12.9L6.7 11.5L6.1 13.9L8.0 15.5L5.5 15.6L4.7 17.9L3.8 15.6ZM5.4 2.9L7.5 4.3L9.5 2.9L8.9 5.3L10.8 6.9L8.3 7.0L7.5 9.3L6.6 7.0L4.1 6.9L6.1 5.3Z',euroliga:'M11.200 .600A11.500 11.500 0 0 0 4.900 3.100C6.900 5.200 8.200 8 8.400 11.200H11.200ZM12.800 .600V11.200H15.600C15.800 8 17.100 5.200 19.100 3.100A11.500 11.500 0 0 0 12.800 .600ZM3.800 4.200A11.500 11.500 0 0 0 .600 11.200H6.800C6.600 8.500 5.500 6.100 3.800 4.200ZM20.200 4.200C18.500 6.100 17.400 8.500 17.200 11.200H23.400A11.500 11.500 0 0 0 20.200 4.200ZM.600 12.800A11.500 11.500 0 0 0 3.800 19.800C5.500 17.900 6.600 15.500 6.800 12.800ZM8.400 12.800C8.200 16 6.900 18.800 4.900 20.900A11.500 11.500 0 0 0 11.200 23.400V12.800ZM12.800 12.800V23.400A11.500 11.500 0 0 0 19.100 20.900C17.100 18.800 15.800 16 15.600 12.800ZM17.200 12.800C17.400 15.500 18.500 17.900 20.200 19.800A11.500 11.500 0 0 0 23.400 12.800Z'};
const ico=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${I[n]}"/></svg>`;
const cual=m=>k(m.cat)==='c'&&Object.keys(I).find(n=>String(m.torneo||'').toLowerCase().includes(n))||'',tor=m=>cual(m)&&ico(cual(m)),col=m=>'d'+(cual(m)||k(m.cat));
const chapa=n=>`<span class="bd d${n}">${ico(n)}</span>`;
const W=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const N=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const $=i=>document.getElementById(i),z=n=>String(n).padStart(2,'0');
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const k=c=>'12345c'.includes(c)&&c?c:'c',team=m=>V[m.equipo]||[m.equipo,''];
// Nombre fijo de cada partido: no cambia aunque se mueva la fecha
const id=m=>[team(m)[0],m.rival,m.torneo||''].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const est=m=>(D.estadios||{})[m.equipo]||{},eur=n=>n+' €';
const libre=p=>p&&+p.min===0&&!p.max;
const precio=p=>!p?'<b>Entradas:</b> precio sin publicar':libre(p)?'<b>Entradas:</b> entrada libre y gratuita':`<b>Entradas:</b> ${p.max?`de ${eur(+p.min)} a ${eur(+p.max)}`:`desde ${eur(+p.min)}`}${p.tipo==='oficial'?'':' <span class="or">(orientativo)</span>'}`;
const maps=(q,dir)=>'https://www.google.com/maps/'+(dir?'dir/?api=1&origin='+encodeURIComponent('Puerta del Sol, Madrid')+'&travelmode=transit&destination=':'search/?api=1&query=')+encodeURIComponent(q);
const lk=(u,t)=>url(u)?`<a href="${url(u)}" target="_blank" rel="noopener">${t}</a>`:'';
const falta=m=>/por confirmar/i.test(m.estadio||'');
const info=m=>{const e=est(m),q=falta(m)?'':m.estadio||e.mapa,p=m.precios,z=[...(p?.zonas||[])].sort((a,b)=>a[1]-b[1]);
 return `<p class="f">${precio(p)}</p><p class="f" data-w="${id(m)}"><b>Tiempo:</b> ${clima(m)}</p><details><summary>Cómo llegar y precios</summary>${falta(m)?'<p>La sede de este partido aún no está publicada.</p>':m.estadio||!e.ruta?'<p>El partido se juega en otra sede: consulta la ruta en Google Maps.</p>':`<p><b>Desde la Puerta del Sol</b>${esc(e.ruta)}</p><p><b>Metro y Cercanías</b>${esc(e.parada)}</p>${e.aviso&&(!e.avisoHasta||m.fecha<=e.avisoHasta)?`<p><b>Aviso</b>${esc(e.aviso)}</p>`:''}`}${z.length?`<p><b>Precios, de menor a mayor</b></p><ul class="z">${z.map(([a,n])=>`<li><span>${esc(a)}</span><span>${eur(+n)}</span></li>`).join('')}</ul>`:''}${p?.nota?`<p class="or">${esc(p.nota)}</p>`:''}</details><div class="x">${libre(p)?'':lk(m.entradas||e.entradas,'Comprar entradas')||`<span class="q" style="align-self:center">${CFG.sinVenta}</span>`}${q?lk(maps(q),'Ver en Google Maps')+lk(maps(q,1),'Ruta desde Sol'):''}`};
// Previsión en directo de Open-Meteo, para los próximos 15 días
// Íconos propios del tiempo: s = sol, l = luna, n = nube, g = gotas
const nub=(y,x='')=>`<path class="wn" transform="translate(${x||0} ${y})" d="M7 18h10.200a4.200 4.200 0 0 0 .5-8.370A6.200 6.200 0 0 0 5.900 10.600 3.750 3.750 0 0 0 7 18Z"/>`;
const sol=(x,y,q)=>`<g class="ws" transform="translate(${x} ${y}) scale(${q})"><circle r="4.700" stroke="none"/><path fill="none" d="${[0,45,90,135,180,225,270,315].map(a=>{const s=Math.sin(a*Math.PI/180),c=Math.cos(a*Math.PI/180);return `M${(7.4*s).toFixed(1)} ${(7.4*c).toFixed(1)}L${(10*s).toFixed(1)} ${(10*c).toFixed(1)}`}).join('')}"/></g>`;
const luna=(x,y,q)=>`<path class="wl" transform="translate(${x} ${y}) scale(${q})" d="M2.500-8.500A8.700 8.700 0 1 0 8.500 3 7.300 7.300 0 0 1 2.500-8.500Z"/>`;
const gotas=a=>`<path class="wg" d="${a.map(([x,y])=>`M${x} ${y}l-1 2.600`).join('')}"/>`;
const WX={sol:sol(12,12,1),luna:luna(12,12,1),solnube:sol(8.5,8.5,.72)+nub(3,2),lunanube:luna(8.5,8,.72)+nub(3,2),nube:nub(-.5),
 niebla:nub(-4.5)+'<path class="wf" d="M5 17.500h14M7.500 21.500h9"/>',poca:nub(-3.5)+gotas([[9.5,17.5],[15.5,17.5]]),
 lluvia:nub(-4)+gotas([[7.5,16.8],[12.5,16.8],[17.5,16.8],[10,20.8],[15,20.8]]),
 nieve:nub(-4)+'<g class="wp"><circle cx="8" cy="17.500" r="1.300"/><circle cx="16" cy="17.500" r="1.300"/><circle cx="12" cy="20.800" r="1.300"/></g>',
 tormenta:nub(-4)+'<path class="wr" d="M13.500 12.500 8.800 18.300h3L10.500 23l5-6.300h-3.200Z"/>'};
const tipo=(c,noche)=>c<1?[noche?'luna':'sol','despejado']:c<3?[noche?'lunanube':'solnube','poco nuboso']:c<4?['nube','nublado']:c<50?['niebla','niebla']:c<60?['poca','llovizna']:[61,66,80].includes(c)?['poca','lluvia suave']:[65,67,82].includes(c)?['lluvia','lluvia fuerte']:c<68||(c>79&&c<83)?['lluvia','lluvia']:c<87?['nieve','nieve']:['tormenta','tormenta'];
const dib=i=>`<svg class="wx" viewBox="0 0 24 24" aria-hidden="true">${WX[i]}</svg>`,cielo=(c,noche)=>{const [i,x]=tipo(c,noche);return dib(i)+x};
// Tiempo de un partido para el calendario: a su hora o, si falta, el del día
const pron=m=>{const h=!m.estadio&&H[m.equipo];if(!h)return;let i=m.hora?h.hourly.time.indexOf(m.fecha+'T'+m.hora.slice(0,2)+':00'):-1;
 if(i>=0&&h.hourly.temperature_2m[i]!=null&&h.hourly.weather_code[i]!=null)return tipo(h.hourly.weather_code[i],h.hourly.is_day?.[i]===0);
 i=h.daily.time.indexOf(m.fecha);if(i>=0&&h.daily.weather_code[i]!=null)return tipo(h.daily.weather_code[i])};
// Un solo ícono por día: el del primer partido con previsión
const pintar=()=>{for(const b of document.querySelectorAll('#g button')){const f=ms[mi]+'-'+z(b.dataset.d),w=X.filter(m=>m.fecha===f).map(pron).find(Boolean);if(!w||b.querySelector('.wd'))continue;
 b.insertAdjacentHTML('beforeend',`<span class="wd" title="${w[1]}">${dib(w[0])}</span>`);b.setAttribute('aria-label',b.getAttribute('aria-label')+', tiempo: '+w[1])}};
let H={},wx='carga';
const clima=m=>{const t=new Date(),d=Math.round((new Date(m.fecha+'T12:00')-new Date(t.getFullYear(),t.getMonth(),t.getDate(),12))/864e5);
 if(d<0)return 'partido ya jugado';if(d>14)return 'previsión disponible unos 14 días antes';
 if(wx==='carga')return 'cargando previsión…';const h=H[m.equipo];
 if(falta(m))return 'previsión cuando se confirme la sede';if(m.estadio)return 'consulta la previsión de la zona';
 if(!h)return D.web&&url(D.web)?`<a href="${url(D.web)}#${id(m)}" target="_blank" rel="noopener">ver previsión en la web</a>`:'previsión no disponible ahora';
 if(m.hora){const i=h.hourly.time.indexOf(m.fecha+'T'+m.hora.slice(0,2)+':00');if(i>=0&&h.hourly.temperature_2m[i]!=null)return `${cielo(h.hourly.weather_code[i],h.hourly.is_day?.[i]===0)}, ${Math.round(h.hourly.temperature_2m[i])} °C a la hora del partido, ${h.hourly.precipitation_probability[i]??0} % de lluvia`}
 const i=h.daily.time.indexOf(m.fecha);return i<0||h.daily.temperature_2m_max[i]==null?'previsión no disponible ahora':`${cielo(h.daily.weather_code[i])}, de ${Math.round(h.daily.temperature_2m_min[i])} a ${Math.round(h.daily.temperature_2m_max[i])} °C, ${h.daily.precipitation_probability_max[i]??0} % de lluvia`};
const tiempo=()=>{const k=Object.keys(D.estadios||{});if(!k.length)return;
 fetch('https://api.open-meteo.com/v1/forecast?latitude='+k.map(x=>+D.estadios[x].lat)+'&longitude='+k.map(x=>+D.estadios[x].lon)+'&hourly=temperature_2m,precipitation_probability,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=15&timezone=Europe%2FMadrid').then(r=>r.ok?r.json():Promise.reject()).then(r=>{[].concat(r).forEach((x,i)=>H[k[i]]=x)}).catch(()=>{}).finally(()=>{wx='ok';pintar();for(const m of D.partidos){const e=document.querySelector(`[data-w="${id(m)}"]`);if(e)e.innerHTML='<b>Tiempo:</b> '+clima(m)}})};
const url=u=>/^https:\/\//.test(u||'')?esc(u):'',base=()=>D.web||location.href.split('#')[0];
let D,ms,mi,s='',eq='',X=[];
// Filtro por equipo: cuenta tanto si juega en casa como de visitante
const nom=t=>{t=String(t||'').replace(/^(RSD|CD|CF|UD|AD|CB) /,'');return t==='San Sebastián de los Reyes'?'Sanse':t};
const juega=m=>!eq||nom(team(m)[0])===eq||nom(m.rival)===eq;
const equipos=()=>{const c=[...new Set(D.partidos.map(m=>nom(team(m)[0])))].sort((a,b)=>a.localeCompare(b,'es'));
 if(!c.includes(eq))eq='';
 $('e').innerHTML='<option value="">Todos los equipos</option>'+c.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')};
const draw=()=>{
 $('e').value=eq;$('e').className=eq?'on':'';
 const [y,mo]=ms[mi].split('-').map(Number);
 $('mt').textContent=N[mo-1][0].toUpperCase()+N[mo-1].slice(1)+' '+y;$('pv').disabled=!mi;$('nx').disabled=mi===ms.length-1;
 $('f').innerHTML=F.map(([c,t])=>`<button id="f${c||'0'}" data-k="${c}" aria-pressed="${s===c}">${c==='c'?CFG.chapas.map(chapa).join(''):c?`<i class="d${c}"></i>`:''}${t}</button>`).join('');
 X=D.partidos.filter(m=>m.fecha.startsWith(ms[mi])&&(!s||m.cat===s)&&juega(m)).sort((a,b)=>(a.fecha+(a.hora||'99')).localeCompare(b.fecha+(b.hora||'99')));
 const on=d=>X.filter(m=>m.fecha===ms[mi]+'-'+z(d)),last=new Date(y,mo,0).getDate();
 let h=['L','M','X','J','V','S','D'].map(d=>`<div class="h">${d}</div>`).join('')+'<div class="c"></div>'.repeat((new Date(y,mo-1,1).getDay()+6)%7),a='';
 for(let d=1;d<=last;d++){const x=on(d),n=`<span class="n">${d}</span>`;
  if(!x.length){h+=`<div class="c">${n}</div>`;continue}
  h+=`<button class="c" data-d="${d}" aria-label="${d} de ${N[mo-1]}, ${x.length} ${x.length>1?'partidos':'partido'}${[...new Set(x.map(m=>m.torneo).filter(Boolean))].map(n=>', '+esc(n)).join('')}">${n}<span class="p">${x.map(m=>cual(m)?chapa(cual(m)):`<i class="d${k(m.cat)}"></i>`).join('')}</span>${x.map(m=>`<span class="t ${col(m)}">${tor(m)}${esc(team(m)[0])}</span>`).join('')}</button>`;
  a+=`<section id="d${d}"><h2>${W[new Date(y,mo-1,d).getDay()]} ${d}</h2>${x.map(m=>`<div class="m" id="${id(m)}">${m.hora?`<span class="n">${esc(m.hora)}</span>`:'<span class="q">Hora por confirmar</span>'}<div><b>${esc(team(m)[0])} - ${esc(m.rival)}</b><small>${esc(m.estadio||(est(m).nombre?est(m).nombre+', '+est(m).zona:team(m)[1]))}</small>${info(m)}${url(m.enlace)?`<a href="${url(m.enlace)}" target="_blank" rel="noopener">${/\.pdf$|\/temporada$|\/calendario[?/.]/.test(m.enlace)?'Calendario oficial':'Ficha oficial'}</a>`:''}<button data-id="${id(m)}">Copiar enlace</button></div></div><span class="k ${col(m)}">${tor(m)}${esc(m.torneo||L[m.cat])}</span></div>`).join('')}</section>`}
 $('g').innerHTML=h;pintar();$('a').innerHTML=a||'<p class="note">No hay partidos con estos filtros en este mes.</p>'};
const start=d=>{D=d;ms=[...new Set(d.partidos.map(m=>m.fecha.slice(0,7)))].sort();
 const t=new Date(),now=t.getFullYear()+'-'+z(t.getMonth()+1);mi=ms.findIndex(m=>m>=now);if(mi<0)mi=ms.length-1;
 const [y,m,q]=d.actualizado.split('-').map(Number);$('up').textContent=`${q} de ${N[m-1]} de ${y}`;equipos();draw();go()};
const go=()=>{const h=decodeURIComponent(location.hash.slice(1)),m=h&&D.partidos.find(p=>id(p)===h);if(!m)return;s=eq='';mi=ms.indexOf(m.fecha.slice(0,7));draw();const e=$(h);e.classList.add('on');e.querySelector('details').open=true;e.scrollIntoView({block:'center'})};
addEventListener('hashchange',go);
$('a').addEventListener('click',async e=>{const b=e.target.closest('button[data-id]');if(!b)return;const u=base()+'#'+b.dataset.id;try{await navigator.clipboard.writeText(u);b.textContent='Enlace copiado'}catch{b.textContent=u;b.style.overflowWrap='anywhere'}setTimeout(()=>{b.textContent='Copiar enlace'},4000)});
$('f').addEventListener('click',e=>{const b=e.target.closest('button');if(b){s=b.dataset.k;draw();$('f'+(s||'0')).focus()}});
$('e').addEventListener('change',e=>{eq=e.target.value;draw()});
$('pv').addEventListener('click',()=>{mi--;draw()});$('nx').addEventListener('click',()=>{mi++;draw()});
$('g').addEventListener('click',e=>{const b=e.target.closest('button');if(b)$('d'+b.dataset.d).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
fetch('partidos.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject()).then(d=>{start(d);tiempo()}).catch(()=>{if(!D)$('a').innerHTML='<p class="note">No se pudo cargar el calendario. Recarga la página en unos minutos.</p>'});
}
