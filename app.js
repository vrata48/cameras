{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const cz=n=>n.toLocaleString('cs-CZ',{maximumFractionDigits:1}),kc=c=>cz(c)+' Kč';
const an=b=>b?'<span class="y">ano</span>':'<span class="n">ne</span>',sg=x=>(x>0?'+':'−')+cz(Math.abs(x));
const RADY={pro:['X-Pro','Vyšší třída, styl dálkoměru. Hledáček v rohu přepíná mezi optickým a elektronickým.'],xe:['X-E','Kompaktní, střední až vyšší třída. Plochá těla s hledáčkem v rohu.'],xm:['X-M','Nejmenší těla, nižší třída, bez hledáčku.'],xa:['X-A','Vstupní řada, ukončená. Bez hledáčku, ovládaná voličem režimů.'],xt:['X-T, jednociferná','Vyšší třída. Kolečka ISO, času i kompenzace a utěsněné tělo.'],xtt:['X-T, dvouciferná','Zmenšená X-T bez utěsnění. ISO se nastavuje jinde než kolečkem.'],xt3:['X-T, trojciferná','Vstupní řada, ukončená. Vzhled X-T, ovládání blíž řadě X-A.'],xh:['X-H','Pracovní, nejvyšší třída s velkým gripem.'],xs:['X-S','Střední třída s voličem režimů a stabilizací.'],gfx:['GFX','Profesionální střední formát, jiný bajonet než řada X.'],x100:['X100','Prémiový kompakt s pevným objektivem, záběr jako 35 mm.'],x70:['Kapesní APS-C','Malý kompakt se záběrem 28 mm, ukončený.'],rf:['GFX100RF','Jediný GFX s pevným objektivem.'],eosm:['EOS M','Malé bezzrcadlovky APS-C, ukončená řada. Vlastní bajonet EF-M, objektivy na EOS R nepasují.'],rff:['EOS R, full frame','Hlavní řada Canonu s bajonetem RF. Přes redukci bere objektivy EF.'],raps:['EOS R, APS-C','Menší a levnější těla s bajonetem RF.'],dslr:['Zrcadlovka','Bajonet EF, optický hledáček.']};
// malý objektiv pro představu o hloubce: [název, mm, g]
const SKLO={eosm:['EF-M 22 mm f/2',23.7,105],rff:['RF 28 mm f/2,8',24.7,120],raps:['RF 28 mm f/2,8',24.7,120],dslr:['EF 40 mm f/2,8',22.8,130]};
const sklo=m=>m.pevny_objektiv||m.rada=='gfx'?null:SKLO[m.rada]||['XF 27 mm f/2,8',23,84];
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
fetch('data/fotaky.json').then(r=>{if(!r.ok)throw r.status;return r.json()}).then(start).catch(()=>{$('cnt').textContent='Data se nenačetla. Stránka musí běžet na webu nebo přes místní server, ne otevřená přímo ze souboru.'});
function start(M){
M.forEach((m,i)=>m.i=i);
const by=Object.fromEntries(M.map(m=>[m.id,m]));
const hv=ls('hvezdy')||{},hvezda=m=>hv[m.id]??!!m.stav;
let ref=by[ls('ref')]||by.m62||M[0],sel=[],sc=1,sd=1;
$('ref').innerHTML=['Canon','Fujifilm'].map(z=>`<optgroup label="${z}">${M.filter(m=>m.znacka==z).map(m=>`<option value="${esc(m.id)}">${esc(m.nazev)}</option>`).join('')}</optgroup>`).join('');
$('ref').value=ref.id;
const plocha=m=>Math.round((m.sirka*m.vyska/(ref.sirka*ref.vyska)-1)*100);
const ODK={nahoru:0,'do strany':1,'pevný':2,'dolů':3};
const iso=m=>m.kolecka.iso=='ano'?an(1):m.kolecka.iso=='ne'?an(0):`<span class="y">${esc(m.kolecka.iso)}</span>`;
const cena=m=>m.cena?(m.cena_pozn=='od'?'od ':'')+kc(m.cena)+(m.cena_pozn&&m.cena_pozn!='od'?` <small>${esc(m.cena_pozn)}</small>`:''):'<span class="n">bez nabídky</span>';
const stab=m=>m.stabilizace?`<span class="ib">${cz(m.stabilizace)} EV</span>`:an(0);
const C=[['Model',m=>m.i],['Porovnat, moje',m=>-hvezda(m)],['Cena v bazaru',m=>m.cena||9e9,cena],['Velikost zepředu',m=>plocha(m),m=>{const p=plocha(m);return p?sg(p)+' %':'<span class="n">stejná</span>'}],['Hmotnost',m=>m.hmotnost,m=>cz(m.hmotnost)+' g'],['Displej',m=>ODK[m.vyklapeni],m=>`<span class="${m.vyklapeni=='nahoru'?'y':'n'}">${esc(m.vyklapeni)}</span>`],['Čas',m=>-m.kolecka.cas,m=>an(m.kolecka.cas)],['Kompenzace',m=>-m.kolecka.kompenzace,m=>an(m.kolecka.kompenzace)],['ISO',m=>['ano','v kolečku času','ne'].indexOf(m.kolecka.iso),iso],['Stabilizace',m=>-m.stabilizace,stab],['Snímač',m=>-['APS-C','full frame','střední formát'].indexOf(m.snimac),m=>`${esc(m.snimac)} <small>${cz(m.mpx)} Mpx</small>`],['Hledáček',m=>m.hledacek?0:1,m=>m.hledacek?esc(m.hledacek.split(',')[0]):an(0)],['Utěsnění',m=>-m.utesneni,m=>an(m.utesneni)],['Rok',m=>-m.rok,m=>m.rok]];
$('hd').innerHTML=C.map((c,i)=>`<th scope="col" class="${i?'':'name'}"><button data-c="${i}">${c[0]}</button></th>`).join('');
const VW=[['shora','Shora'],['zepredu','Zepředu'],['zezadu','Zezadu']];
const pic=(m,[v,l])=>{const x=m.fotky[v];if(!x)return`<div class="none">${l}: volnou fotku jsem nenašel</div>`;const p=esc(x.popis||l);return`<figure><button class="zv" data-m="${esc(m.id)}" data-v="${v}" aria-label="Zvětšit: ${esc(m.nazev)}, ${p.toLowerCase()}"><img loading="lazy" src="${esc(x.soubor)}" alt="${esc(m.nazev)}, ${p.toLowerCase()}"></button><figcaption>${p}. ${x.pozn?esc(x.pozn)+' ':''}<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(x.commons.replace(/ /g,'_'))}">${esc(x.autor)}</a>, ${esc(x.licence)}</figcaption></figure>`};
const df=(a,b,u)=>{const x=Math.round((a-b)*10)/10;return x?sg(x)+' '+u:'stejně'};
const ROZ=[['Šířka','sirka','mm'],['Výška','vyska','mm'],['Hloubka','hloubka','mm'],['Hmotnost','hmotnost','g']];
const size=m=>{const H=Math.max(m.vyska,ref.vyska)+2,x2=Math.max(m.sirka,ref.sirka)+24,s=sklo(m),W=x2+Math.max(m.hloubka+(s?s[1]:0),ref.hloubka)+3,b=(c,x,w,h)=>`<rect class="${c}" x="${x}" y="${H-h}" width="${w}" height="${h}" rx="4"/>`;
return `<svg viewBox="0 0 ${W} ${H+13}" role="img" aria-label="${esc(m.nazev)} a obrys ${esc(ref.nazev)} ve stejném měřítku">${b('bd',1,m.sirka,m.vyska)}${b('rf',1,ref.sirka,ref.vyska)}${s?`<rect class="ln" x="${x2+m.hloubka-3}" y="${H-m.vyska*.5-26}" width="${s[1]+3}" height="52" rx="2"/>`:''}${b('bd',x2,m.hloubka,m.vyska)}${b('rf',x2,ref.hloubka,ref.vyska)}<text x="1" y="${H+11}">zepředu</text><text x="${x2}" y="${H+11}">z boku</text></svg><p class="key"><i></i>obrys ${esc(ref.nazev)}${s?`, světle malý ${s[0]} (+${cz(s[1])} mm, +${s[2]} g)`:''}</p>
<table><tbody>${ROZ.map(([l,k,u])=>`<tr><th>${l}</th><td>${cz(m[k])} ${u}</td><td class="y">${df(m[k],ref[k],u)}</td></tr>`).join('')}</tbody></table>`};
const PAR=[['Kolečko času',m=>an(m.kolecka.cas)],['Kolečko kompenzace',m=>an(m.kolecka.kompenzace)],['Kolečko ISO',iso],['Stabilizace těla',m=>m.stabilizace?'až '+cz(m.stabilizace)+' EV':an(0)],['Snímač',m=>esc(m.snimac)+', '+cz(m.mpx)+' Mpx'],['Procesor',m=>esc(m.procesor||'neuvedený')],['Hledáček',m=>m.hledacek?esc(m.hledacek):an(0)],['Displej',m=>esc(m.displej)],['Utěsnění',m=>an(m.utesneni)],['Blesk',m=>m.blesk=='ne'?an(0):esc(m.blesk)],['Objektiv',m=>m.pevny_objektiv?'pevný':'výměnný'],['Rok uvedení',m=>m.rok]];
const det=m=>`<div class="det"><p>${esc(m.poznamka)}</p><div class="ph">${VW.map(v=>pic(m,v)).join('')}</div><div class="cols"><div><h3>Velikost</h3>${size(m)}</div><div><h3>Parametry</h3><table><tbody>${PAR.map(([a,f])=>`<tr><th>${a}</th><td>${f(m)}</td></tr>`).join('')}</tbody></table></div><div><h3>Nabídky</h3>${m.mpb?`<table><tbody><tr><th>MPB, ${m.mpb.kusu} ks</th><th>od</th></tr>${m.mpb.ceny.map(([a,c])=>`<tr><th>${esc(a)}</th><td>${kc(c)}</td></tr>`).join('')}</tbody></table>`:''}<div class="ads">${m.mpb?`<a href="${esc(m.mpb.url)}">Kusy na MPB</a>`:''}${m.obchody.map(([a,c,u])=>`<a href="${esc(u)}">${esc(a)}, ${kc(c)}</a>`).join('')}${m.inzeraty.length?'<p class="pv">Soukromé inzeráty, bez záruky</p>'+m.inzeraty.map(([a,u])=>`<a href="${esc(u)}">${esc(a)}</a>`).join(''):''}${m.mpb||m.obchody.length||m.inzeraty.length?'':'<p>Při poslední kontrole žádná nebyla.</p>'}</div><h3>Řada ${RADY[m.rada]?.[0]||esc(m.rada)}</h3><p>${RADY[m.rada]?.[1]||''}</p></div></div>${m.simulace.length?`<div class="sim"><h3>Filmové simulace</h3><ul>${m.simulace.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><p>${m.simulaci} režimů i s filtry. ${esc(m.simulace_pozn)}</p></div>`:''}</div>`;
const T=M.map(m=>{const r=document.createElement('tr'),d=document.createElement('tr');r.className='row';d.className='dt';d.hidden=true;d.id='d-'+m.id;
r.innerHTML=`<th scope="row" class="name"><button aria-expanded="false" aria-controls="d-${esc(m.id)}">${Object.keys(m.fotky).length?`<img loading="lazy" src="img/thumb/${esc(m.id)}.jpg" alt="">`:'<span class="ni"></span>'}<span>${esc(m.nazev)}${m.stav?`<em>${esc(m.stav)}</em>`:''}</span></button></th><td class="pick"><div><label><input type="checkbox" aria-label="Porovnat ${esc(m.nazev)}"></label><button aria-label="${esc(m.nazev)} mezi moje"></button></div></td>`+C.slice(2).map(()=>'<td class="num"></td>').join('');
d.innerHTML=`<td colspan="${C.length}"></td>`;
const cb=r.querySelector('input'),st=r.querySelector('.pick button'),fill=()=>[...r.cells].slice(2).forEach((c,i)=>c.innerHTML=C[i+2][2](m)),star=()=>{const h=hvezda(m);st.textContent=h?'★':'☆';st.setAttribute('aria-pressed',h)};fill();star();
r.querySelector('.pick').onclick=e=>e.stopPropagation();
cb.onchange=()=>{sel=cb.checked?[...sel,m]:sel.filter(x=>x!=m);bar()};
st.onclick=()=>{hv[m.id]=!hvezda(m);ls('hvezdy',hv);star()};
r.onclick=()=>{const o=d.hidden;if(o)d.firstChild.innerHTML=det(m);d.hidden=!o;r.classList.toggle('open',o);r.querySelector('button').setAttribute('aria-expanded',o)};
return{m,r,d,cb,fill}});
const bar=()=>{$('bar').hidden=!sel.length;$('bn').textContent=sel.map(m=>m.nazev).join(', ')+(sel.length<2?': přidej ještě jeden':'');$('bg').disabled=sel.length<2;T.forEach(x=>{x.cb.checked=sel.includes(x.m);x.cb.disabled=sel.length>3&&!x.cb.checked})};
$('bx').onclick=()=>{sel=[];bar()};
const cmp=()=>{const H=Math.max(...sel.map(m=>m.vyska))+2,x2=Math.max(...sel.map(m=>m.sirka))+24,W=x2+Math.max(...sel.map(m=>m.hloubka))+3;
const rows=[['Cena v bazaru',cena],...ROZ.map(([l,k,u])=>[l+(k=='hloubka'||k=='hmotnost'?(sel.every(m=>m.pevny_objektiv)?'':', výměnná těla bez objektivu'):''),m=>cz(m[k])+' '+u]),...PAR,['Malý objektiv navíc',m=>{const s=sklo(m);return s?`${s[0]}: +${cz(s[1])} mm, +${s[2]} g`:'<span class="n">neuvádím</span>'}],['Shrnutí',m=>esc(m.poznamka)]];
const lab=t=>`<tr class="lab"><td colspan="${sel.length}"><span>${t}</span></td></tr>`;
$('cmp').innerHTML=`<table class="ct" style="--n:${sel.length}"><tbody><tr class="hd">${sel.map(m=>`<td>${esc(m.nazev)}</td>`).join('')}</tr>${VW.map(v=>`<tr>${sel.map(m=>`<td>${pic(m,v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
<div class="ov"><h3>Velikost ve stejném měřítku</h3><svg viewBox="0 0 ${W} ${H+13}" role="img" aria-label="Obrysy těl přes sebe">${sel.map((m,i)=>[[1,m.sirka],[x2,m.hloubka]].map(([x,w])=>`<rect class="c${i}" x="${x}" y="${H-m.vyska}" width="${w}" height="${m.vyska}" rx="4"/>`).join('')).join('')}<text x="1" y="${H+11}">zepředu</text><text x="${x2}" y="${H+11}">z boku</text></svg><p>${sel.map((m,i)=>`<span><i class="k${i}"></i>${esc(m.nazev)}</span>`).join('')}</p></div>
<table class="ct" style="--n:${sel.length}"><tbody>${rows.map(([l,f])=>{const v=sel.map(f),dif=l!='Shrnutí'&&new Set(v).size>1;return lab(l)+`<tr class="val${dif?' dif':''}">${v.map(x=>`<td>${x}</td>`).join('')}</tr>`}).join('')}</tbody></table>`};
$('bg').onclick=()=>{cmp();$('dlg').showModal();$('dlg').scrollTop=0};$('dx').onclick=()=>$('dlg').close();
// zvětšená fotka: hned ukáže místní soubor a pak ho nahradí větší verzí z Wikimedia Commons
let lm=null,lv='',tah=0;
const lupa=(m,v)=>{lm=m;lv=v;const x=m.fotky[v],n=encodeURIComponent(x.commons.replace(/ /g,'_')),im=$('li'),l=VW.find(w=>w[0]==v)[1],t=++tah;
im.src=x.soubor;im.alt=`${m.nazev}, ${(x.popis||l).toLowerCase()}`;$('ls').textContent='Načítám větší verzi…';
$('lt').innerHTML=`<b>${esc(m.nazev)}</b> ${esc(x.popis||l)}. ${esc(x.autor)}, ${esc(x.licence)}. <a href="https://commons.wikimedia.org/wiki/Special:FilePath/${n}" target="_blank" rel="noopener">Plná velikost</a>, <a href="https://commons.wikimedia.org/wiki/File:${n}" target="_blank" rel="noopener">stránka na Commons</a>`;
const big=new Image();big.onload=()=>{if(t==tah){im.src=big.src;$('ls').textContent=''}};big.onerror=()=>{if(t==tah)$('ls').textContent='Větší verze se nenačetla, tohle je zmenšená.'};
big.src=`https://commons.wikimedia.org/wiki/Special:FilePath/${n}?width=1920`;
const jen=Object.keys(m.fotky).length<2;$('lp').hidden=$('ln').hidden=jen;
if(!$('lup').open){$('lup').showModal();$('lx').focus()}};
const krok=d=>{const k=VW.map(w=>w[0]).filter(v=>lm.fotky[v]);lupa(lm,k[(k.indexOf(lv)+d+k.length)%k.length])};
document.addEventListener('click',e=>{const b=e.target.closest('.zv');if(b)lupa(by[b.dataset.m],b.dataset.v)});
$('lp').onclick=()=>krok(-1);$('ln').onclick=()=>krok(1);$('lx').onclick=()=>$('lup').close();
$('lup').onclick=e=>{if(e.target==$('lup')||e.target.className=='lf')$('lup').close()};
$('lup').onkeydown=e=>{if(e.key=='ArrowLeft')krok(-1);if(e.key=='ArrowRight')krok(1)};
$('lup').onclose=()=>{if($('lup').open)return;tah++;$('li').removeAttribute('src')};
const F={fuji:m=>m.znacka=='Fujifilm',canon:m=>m.znacka=='Canon',hv:hvezda,kol:m=>m.kolecka.cas&&m.kolecka.kompenzace,ev:m=>m.kolecka.kompenzace,iso:m=>m.kolecka.iso!='ne',dis:m=>m.vyklapeni=='nahoru',stab:m=>m.stabilizace,ut:m=>m.utesneni,hl:m=>m.hledacek,ff:m=>m.snimac=='full frame',cena:m=>m.cena&&m.cena<=15000,mal:m=>m.sirka<=ref.sirka+1&&m.vyska<=ref.vyska+1,vym:m=>!m.pevny_objektiv,pev:m=>m.pevny_objektiv};
const nz=s=>s.toLowerCase().replace(/mark/g,'mk').replace(/[\s-]/g,'').replace('mk2','mkii').replace('mk3','mkiii');
const run=()=>{const pr=[...document.querySelectorAll('[data-f][aria-pressed=true]')],on=pr.map(b=>F[b.dataset.f]),q=nz($('q').value),n=pr.filter(b=>b.closest('.more')).length;
$('fn').textContent=n?` (${n})`:'';document.querySelectorAll('.rn').forEach(e=>e.textContent=ref.nazev);
const L=T.filter(x=>on.every(f=>f(x.m))&&nz(x.m.znacka+x.m.nazev).includes(q)).sort((a,b)=>{const k=C[sc][1],x=k(a.m),y=k(b.m);return (x==9e9)-(y==9e9)||(x-y)*sd||a.m.i-b.m.i});
$('tb').replaceChildren(...L.flatMap(x=>[x.r,x.d]));
[...$('hd').children].forEach((h,i)=>i==sc?h.setAttribute('aria-sort',sd>0?'ascending':'descending'):h.removeAttribute('aria-sort'));
$('cnt').textContent=L.length?`Zobrazeno ${L.length} z ${M.length} modelů`:'Nic neodpovídá. Zruš některý filtr nebo hledání.'};
$('hd').onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=+b.dataset.c;sd=c==sc?-sd:1;sc=c;run()};
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-pressed')!='true';if(o&&b.dataset.g)document.querySelectorAll(`[data-g=${b.dataset.g}]`).forEach(x=>x.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',o);run()});
$('ref').onchange=e=>{ref=by[e.target.value];ls('ref',ref.id);T.forEach(x=>{x.fill();if(!x.d.hidden)x.d.firstChild.innerHTML=det(x.m)});run()};
$('q').oninput=run;run();
}
}
