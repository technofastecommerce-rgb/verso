const $ = selector => document.querySelector(selector);
const main = $('#contenido');
const modal = $('#modal');
const rutas = ['contexto','obra','recursos'];
const titulos = ['Contexto','Obra','Recursos'];
const iconos = {
  libro:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
  pila:'M3 5v14M7 5v14M11 5v14M15 5l5 14M3 8h4M3 16h4',
  fichas:'M4 13 2 6l12-3 1 3M7 17 6 9l13-2 1 3M10 12h12v9H10z',
  notas:'M5 3h14v18H5zM3 7h4M3 12h4M3 17h4M10 8h6M10 12h6M10 16h4',
  luna:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
  sol:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
  lupa:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6',
  flecha:'M3 12h17m-6-6 6 6-6 6', atras:'M21 12H4m6-6-6 6 6 6',
  cerrar:'M5 5l14 14M5 19 19 5', check:'M4 12l5 5L20 6',
  tiempo:'M3 12h18M6 9v6M12 7v10M18 9v6',
  pluma:'M3 21 16 8m-8 9v-6l8-8q6-2 5 5l-4 5h-4l1 2-3 2z',
  abrir:'M13 4h7v7m0-7L10 14M9 5H4v15h15v-5',
  tabla:'M3 4h18v16H3zM3 10h18M10 4v16M3 15h18',
  test:'M4 4h16v16H4zM8 12l3 3 5-6', mezcla:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
  subir:'M12 20V4m-6 6 6-6 6 6', bajar:'M12 4v16m6-6-6 6-6-6'
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+iconos[name]+'"/></svg>';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const enlace = (url,label) => '<a class="enlace" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+icon('abrir')+'</a>';
function leer(clave, inicial) {
  try {return JSON.parse(localStorage.getItem('verso-'+clave)) ?? inicial} catch {return inicial}
}
function guardar(clave,valor) {
  try {
    localStorage.setItem('verso-'+clave,JSON.stringify(valor));
    return true;
  } catch {return false}
}
let vistos = leer('vistos',[]);
let oscuro = leer('noche',false);
let autorActual, pestaña;
const retratos = ["https://upload.wikimedia.org/wikipedia/commons/7/72/Rub%C3%A9n_Dar%C3%ADo.jpg","https://upload.wikimedia.org/wikipedia/commons/5/50/Antonio_Machado_-_Poes%C3%ADas_completas_-_bdh0000252161_%28page_8_crop%29.jpg","https://upload.wikimedia.org/wikipedia/commons/1/16/JRJimenez.JPG","https://www.poemas-del-alma.com/bios/luis-cernuda-2.jpg","https://upload.wikimedia.org/wikipedia/commons/0/0d/Jaime_Gil_de_Bieldma.jpg"];
function tema(){
  document.body.classList.toggle('oscuro',oscuro);
  $('#tema').innerHTML=icon(oscuro?'sol':'luna');
  $('#tema').title=oscuro?'Modo claro':'Modo oscuro';
  $('#tema').setAttribute('aria-label',$('#tema').title);
}
function cabecera(seccion){
  const menu = [['inicio','pila','Autores'],['repaso','fichas','Repaso'],['apuntes','notas','Apuntes']];
  $('#cabecera').innerHTML=`<div class="ancho barra">
    <a class="marca" href="#inicio">${icon('libro')}Verso</a>
    <nav>${menu.map(([id,ico,t])=>`<a href="#${id}" ${seccion===id?'aria-current="page"':''}>${icon(ico)}${t}</a>`).join('')}</nav>
    <div class="extras"><button class="simple" onclick="buscar()" aria-label="Buscar" title="Buscar en los apuntes">${icon('lupa')}</button><button class="simple" id="tema" onclick="oscuro=!oscuro;guardar('noche',oscuro);tema()"></button></div>
  </div>`;
  tema();
}
const foto=(i,cls='')=>`<img class="foto f${i} ${cls}" src="img/${i}.jpg" alt="${autores[i].nombre}">`;
function inicio(){
  main.innerHTML=`<div class="ancho">
    <section class="portada">
      <img src="img/paisaje.png" alt="">
      <div><div class="etiqueta">Literatura · Siglos XIX y XX</div>
      <h1>Antología poética</h1>
      <p>Elige un autor para explorar su contexto, obra y recursos.</p></div>
    </section>
    <section class="autores" aria-label="Autores">${autores.map((a,i)=>{
      const avance=rutas.filter(t=>vistos.includes(a.id+'/'+t)).length;
      return `<a href="#${a.id}/contexto" class="tarjeta">
        <div class="retrato">${foto(i)}${avance?`<small class="guardado">${icon('check')}${avance}/3</small>`:''}</div>
        <div class="ficha"><h2>${a.nombre}</h2><div class="vida">${a.vida}</div>
        <div class="pie">${a.corriente} ${icon('flecha')}</div></div></a>`;
    }).join('')}</section>
    <section class="banda">
      <div class="baraja" aria-hidden="true"><i></i><i></i><i>${icon('pluma')}</i></div>
      <div><h2>Modo repaso</h2><p>Combina autores y practica con tests, tarjetas y ejercicios.</p></div>
      <a class="btn crema" href="#repaso">Empezar repaso ${icon('flecha')}</a>
    </section>
    ${accesoJuego()}
    <footer><button onclick="fuentes()">Fuentes y créditos</button></footer>
  </div>`;
}
const volver = '<a class="volver" href="#inicio">'+icon('atras')+' Autores</a>';
const irHoja = (a,p=a.paginas[0])=>'#apuntes/'+a.id+'/'+p;
function autor(a,tab){
  autorActual=a;
  pestaña=tab;
  const i=autores.indexOf(a);
  main.innerHTML=`<div class="ancho interior">
    <div class="fila">${volver}<a class="btn borde" href="${irHoja(a)}">${icon('notas')} Apuntes completos</a></div>
    <div class="perfil">${foto(i)}<div><div class="etiqueta">${a.corriente} · ${a.vida}</div><h1>${a.nombre}</h1></div></div>
    <nav class="tabs">${rutas.map((t,j)=>`<a href="#${a.id}/${t}" ${t===tab?'aria-current="page"':''}>${icon(['tiempo','libro','pluma'][j])}${titulos[j]}</a>`).join('')}</nav>
    <section id="estudio" tabindex="-1">${tab==='contexto'?contexto(a):tab==='obra'?obra(a):recursos(a)}</section>
    <div class="fila final"><button id="visto" class="btn borde" onclick="marcar()"></button>
    ${tab==='recursos'?`<a class="btn" href="#repaso/${a.id}">Repasar ${icon('flecha')}</a>`:`<a class="btn" href="#${a.id}/${rutas[rutas.indexOf(tab)+1]}">Ver ${titulos[rutas.indexOf(tab)+1].toLowerCase()} ${icon('flecha')}</a>`}</div>
  </div>`;
  estadoLeido();
  if(tab==='obra') pintarPoema();
}
function estadoLeido(){
  const hecho=vistos.includes(autorActual.id+'/'+pestaña);
  $('#visto').innerHTML=icon('check')+(hecho?'Estudiado':'Marcar como estudiado');
  $('#visto').setAttribute('aria-pressed',String(hecho));
}
function marcar(){
  const k=autorActual.id+'/'+pestaña;
  vistos=vistos.includes(k)?vistos.filter(t=>t!==k):[...vistos,k];
  guardar('vistos',vistos);
  estadoLeido();
}
const ordinales = ['Primera', 'Segunda', 'Tercera', 'Cuarta'];
function contexto(a){
  const etapas = a.etapas.map((etapa,i)=>`
    <section class="etapa">
      <div class="fila"><strong>${ordinales[i]} etapa</strong><span>${etapa.periodo}</span></div>
      <h3>${etapa.nombre}</h3>
      <p>${etapa.clave}</p>
      ${etapa.hitos.map(([año,t,d])=>`
        <details><summary><span>${año}</span>${t}</summary><p>${d}</p></details>
      `).join('')}
    </section>
  `).join('');
  return `<div class="columnas">
    <div><h2>${a.corriente}</h2><p>${a.entrada}</p>
    ${a.id==='biedma'?'<p>La libreta distingue tres momentos de la posguerra. En los años cuarenta predomina la preocupación existencial, en los cincuenta la denuncia social y en los sesenta la experimentación.</p>':''}
    <aside><div class="etiqueta">Obra de estudio</div><h3>${a.libro.split(' · ')[0]}</h3><p>«${a.poema}»</p><a class="enlace" href="#${a.id}/obra">Leer y analizar ${icon('flecha')}</a></aside></div>
    <div><h2>Línea de tiempo</h2>
    ${a.notaEtapas?`<p class="aviso">${a.notaEtapas}</p>`:''}
    <div class="tiempo">${etapas}</div>
    ${enlace(a.extra,'Cronología · Instituto Cervantes')}
    ${a.id==='biedma'?enlace('https://ruidera.uclm.es/server/api/core/bitstreams/5d6d8c9e-0474-45ce-8d05-c5a45a9384e3/content#page=6','Homenaje de 1959 · UCLM'):''}</div></div>`;
}
const tipo = t => ['Anáfora','Epífora','Polisíndeton','Asíndeton'].includes(t)?1:
 ['Metáfora','Símbolo'].includes(t)?2:['Aliteración','Contraste sonoro','Políptoton'].includes(t)?3:
 ['Símil','Personificación','Apóstrofe'].includes(t)?4:['Gradación','Cromatismo','Antítesis'].includes(t)?5:6;
// Las referencias seleccionan párrafos de la transcripción, sin duplicar su texto.
// [página, primer párrafo, fin excluido]. Una página sola incluye todos sus párrafos.
const claveMarcas='subrayados';
function barraSubrayado(){
  return `<div class="subrayador" role="group" aria-label="Subrayar apuntes">
    <button class="btn borde" data-accion="marcar">${icon('pluma')} Subrayar</button>
    <button class="btn borde" data-accion="borrar">Quitar subrayado</button>
    <span role="status">Selecciona un fragmento de los apuntes.</span>
  </div>`;
}

// Cada párrafo conserva su posición en la hoja, incluso en los extractos de Obra.
function parrafoMarcado(texto,intervalos=[]){
  let html='', posicion=0;
  for(const [inicio,fin] of intervalos){
    html+=esc(texto.slice(posicion,inicio));
    html+='<mark class="subrayado" title="Seleccionar subrayado">'+esc(texto.slice(inicio,fin))+'</mark>';
    posicion=fin;
  }
  return (html+esc(texto.slice(posicion))).replaceAll('[¿?]','<mark>[¿?]</mark>');
}
function transcribir(pagina,desde=0,hasta){
  const guardados=leer(claveMarcas,{});
  return hojas[pagina-1].split('\n\n').slice(desde,hasta).map((texto,i)=>{
    const id=pagina+'-'+(desde+i);
    return `<p data-parrafo="${id}">${parrafoMarcado(texto,guardados[id])}</p>`;
  }).join('');
}
function pasajes(referencias){
  return referencias.map(ref=>transcribir(...ref)).join('');
}
function cambiarIntervalos(previos,inicio,fin,marcar){
  const resultado=[];
  for(const [a,b] of previos){
    if(b<inicio || a>fin) resultado.push([a,b]);
    else if(marcar){
      inicio=Math.min(a,inicio);
      fin=Math.max(b,fin);
    }else{
      if(a<inicio) resultado.push([a,inicio]);
      if(b>fin) resultado.push([fin,b]);
    }
  }
  if(marcar) resultado.push([inicio,fin]);
  return resultado.sort((a,b)=>a[0]-b[0]);
}
function fragmentosElegidos(){
  const seleccion=window.getSelection();
  if(!seleccion || seleccion.isCollapsed || !seleccion.rangeCount) return [];
  const rango=seleccion.getRangeAt(0);
  const fragmentos=[];
  for(const p of document.querySelectorAll('[data-parrafo]')){
    if(!rango.intersectsNode(p) || p.closest('details:not([open])')) continue;
    const parte=document.createRange();
    parte.selectNodeContents(p);
    if(p.contains(rango.endContainer)) parte.setEnd(rango.endContainer,rango.endOffset);
    const fin=parte.toString().length;
    if(p.contains(rango.startContainer)) parte.setStart(rango.startContainer,rango.startOffset);
    const texto=parte.toString();
    if(texto.trim()) fragmentos.push([p.dataset.parrafo,fin-texto.length,fin]);
  }
  return fragmentos;
}
function aplicarSubrayado(fragmentos,marcar){
  const estado=$('.subrayador [role="status"]');
  if(!fragmentos.length){
    estado.textContent='Selecciona texto o pulsa una marca para editarla.';
    return;
  }
  const marcas=leer(claveMarcas,{});
  for(const [id,inicio,fin] of fragmentos){
    const nuevos=cambiarIntervalos(marcas[id]||[],inicio,fin,marcar);
    if(nuevos.length) marcas[id]=nuevos;
    else delete marcas[id];
  }
  if(!guardar(claveMarcas,marcas)){
    estado.textContent='El navegador no ha podido guardar el cambio.';
    return;
  }
  window.getSelection().removeAllRanges();
  for(const [id] of fragmentos){
    const p=$('[data-parrafo="'+id+'"]');
    p.innerHTML=parrafoMarcado(p.textContent,marcas[id]);
  }
  estado.textContent=marcar?'Subrayado guardado en este navegador.':'Subrayado quitado.';
}

// En pantallas táctiles el navegador puede perder la selección al enfocar el botón.
let seleccionPendiente=null;
document.addEventListener('pointerdown',e=>{
  seleccionPendiente=e.target.closest('.subrayador button')?fragmentosElegidos():null;
});
document.addEventListener('click',e=>{
  const boton=e.target.closest('.subrayador button');
  if(boton){
    const fragmentos=e.detail && seleccionPendiente ? seleccionPendiente : fragmentosElegidos();
    seleccionPendiente=null;
    aplicarSubrayado(fragmentos,boton.dataset.accion==='marcar');
    return;
  }
  const marca=e.target.closest('mark.subrayado');
  if(marca && window.getSelection().isCollapsed){
    const seleccion=window.getSelection();
    seleccion.selectAllChildren(marca);
    $('.subrayador [role="status"]').textContent='Pulsa «Quitar subrayado» para borrar esta marca.';
  }
});
function comentario(a){
  const [titulo,fecha]=a.libro.split(' · ');
  const paginas=[...new Set([...a.comentario,...a.sobreLibro].map(ref=>ref[0]))].sort((a,b)=>a-b);
  return `<section class="obraPrincipal">
    <div class="fila">
      <div><h2>${titulo}</h2><p>«${a.poema}» · ${fecha}</p></div>
      <div class="grupobotones">
        <button class="btn borde" onclick="irSeccion('lectura')">${icon('libro')}Ir al poema</button>
        <button class="btn borde" onclick="irSeccion('otras')">Otras obras ${icon('bajar')}</button>
      </div>
    </div>
    ${barraSubrayado()}
    <div class="comentario">
      <article class="textoCuaderno">
        <div class="etiqueta">${a.notaComentario?'Contexto de los apuntes':'Comentario de los apuntes'}</div>
        ${a.notaComentario?`<small>${a.notaComentario}</small>`:''}
        ${pasajes(a.comentario)}
      </article>
      <aside>
        <h3>En la libreta</h3>
        <div class="grupobotones">${paginas.map(p=>`<a class="btn borde" href="${irHoja(a,p)}">Pág. ${p}</a>`).join('')}</div>
        <small>[¿?] señala una lectura dudosa.</small>
        <details><summary>${a.notaComentario?'La posguerra':'El libro en los apuntes'}</summary>
          <div class="textoCuaderno">${pasajes(a.sobreLibro)}</div>
        </details>
      </aside>
    </div>
  </section>`;
}
function irSeccion(id){
  const nodo=document.getElementById(id);
  nodo.focus({preventScroll:true});
  nodo.scrollIntoView({block:'start'});
}
function otrasObras(a){
  return `<section class="otras" id="otras" tabindex="-1">
    <div class="fila"><h2>Otras obras de ${a.nombre}</h2>
      <button class="enlace" onclick="irSeccion('estudio')">Volver arriba ${icon('subir')}</button>
    </div>
    <div class="catalogo">${a.otras.map(([grupo,lista])=>`
      <section><h3>${grupo}</h3>
        <ul>${lista.map(([fecha,titulo])=>`<li><time>${fecha}</time><cite>${titulo}</cite></li>`).join('')}</ul>
      </section>
    `).join('')}</div>
    ${enlace(a.extra,'Bibliografía · Instituto Cervantes')}
    ${a.fuenteAdicional?enlace(...a.fuenteAdicional):''}
  </section>`;
}
function obra(a){
  return `${comentario(a)}<div class="fila tituloObra" id="lectura" tabindex="-1"><div><h2>${a.poema}</h2><p>${a.libro} ${a.fragmentos?'· Fragmentos seleccionados':''}</p></div>
    <button class="btn borde" id="colores" aria-pressed="true" onclick="alternar()">Ocultar colores</button></div>
    <div class="lectura"><article><div id="poema"></div>
      ${enlace(a.fuente,a.fragmentos?'Leer el poema completo':'Consultar edición')}
      ${a.fragmentos?`<details class="pegar"><summary>Analizar mi copia completa</summary><p>Pega el poema para resaltar las expresiones estudiadas. Se guarda en este navegador.</p><textarea id="copia" aria-label="Texto del poema" rows="8">${esc(leer(a.id,''))}</textarea><button class="btn" onclick="actualizarTexto(true)">Aplicar</button> <button class="btn borde" onclick="actualizarTexto(false)">Volver a fragmentos</button></details>`:''}
    </article>
    <div><aside class="analisis"><div class="etiqueta">Lectura guiada</div><div id="detalle" aria-live="polite"></div><div id="leyenda"></div></aside>
    <h3>Tema</h3><p>${a.idea}</p><h3>Forma y ritmo</h3><p>${a.forma}</p>
    ${a.id==='biedma'?'<small>Comentario complementario. Las hojas 14 y 15 desarrollan el contexto de posguerra.</small>':''}</div></div>${otrasObras(a)}`;
}
function actualizarTexto(usar){
  guardar(autorActual.id,usar?$('#copia').value.trim():'');
  autor(autorActual,'obra');
  irSeccion('lectura');
}
function alternar(){
  const b=$('#colores'), ocultar=b.getAttribute('aria-pressed')==='true';
  b.setAttribute('aria-pressed',String(!ocultar));
  b.textContent=ocultar?'Mostrar colores':'Ocultar colores';
  $('#poema').classList.toggle('oculto',ocultar);
  $('#leyenda').hidden=ocultar;
  explicar(-1);
}
function explicar(j){
  const datos=autorActual.recursos[j];
  $('#detalle').innerHTML=datos?`<h3><span class="tono c${tipo(datos[1])}">${datos[1]}</span></h3><p>${datos[2]}</p>`:
    '<p>Pulsa un fragmento para ver el recurso y su efecto en el poema.</p>';
  document.querySelectorAll('#poema [data-i]').forEach(n=>n.classList.toggle('elegido',Number(n.dataset.i)===j));
  if(j>=0 && matchMedia('(max-width: 760px)').matches) ventana(datos[1],'<p>'+datos[2]+'</p>');
}
function pintarPoema(){
  const a=autorActual;
  const copia=a.fragmentos && leer(a.id,'');
  const texto=copia || a.texto;
  if(copia) $('.tituloObra p').textContent=a.libro+' · Mi copia';
  const patrones=new Map();
  a.recursos.forEach(([cita],i)=>cita.split('|').forEach(t=>patrones.set(t.toLowerCase().replace(/\s+/g,' '),i)));
  const patron = Array.from(patrones.keys()).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+')).join('|');
  const re=new RegExp(patron,'giu');
  let pos=0,html='';
  const activos=new Set();
  for(const match of texto.matchAll(re)){
    const j=patrones.get(match[0].toLowerCase().replace(/\s+/g,' '));
    if(j<0) continue;
    activos.add(j);
    html+=esc(texto.slice(pos,match.index))+`<span tabindex="0" role="button" class="tono c${tipo(a.recursos[j][1])}" data-i="${j}" onclick="explicar(${j})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}">${esc(match[0])}</span>`;
    pos=match.index+match[0].length;
  }
  $('#poema').innerHTML=html+esc(texto.slice(pos));
  $('#leyenda').innerHTML=Array.from(activos).map(j=>`<button class="tono c${tipo(a.recursos[j][1])}" onclick="explicar(${j})">${a.recursos[j][1]}</button>`).join('');
  explicar(-1);
  if(!activos.size) $('#detalle').textContent='No hay coincidencias con los fragmentos estudiados. Comprueba el texto pegado.';
}
function recursos(a){
  return `<h2>Recursos de «${a.poema}»</h2><p>${a.forma}</p><div class="recursos">${a.recursos.map(([cita,t,descripcion])=>`<article><b class="tono c${tipo(t)}">${t}</b><h3>«${cita.replaceAll('|','» · «')}»</h3><p>${descripcion}</p></article>`).join('')}</div>`;
}
let modoHoja='limpio';
function apuntes(a,p){
  if(!a){
    main.innerHTML=`<div class="ancho interior">${volver}<h1>Apuntes completos</h1>
      <p>Consulta la transcripción y las fotografías de las 15 páginas.</p><div class="indice">${autores.map((b,i)=>`<a href="${irHoja(b)}">${foto(i)}<div><h3>${b.nombre}</h3>Páginas ${b.paginas[0]}–${b.paginas.at(-1)}</div>${icon('flecha')}</a>`).join('')}</div></div>`;
    return;
  }
  if(!a.paginas.includes(p)) p=a.paginas[0];
  const pagina=a.paginas.indexOf(p);
  const ir=(k,n)=>a.paginas[k]?`<a class="btn borde" href="${irHoja(a,a.paginas[k])}" aria-label="${n==='atras'?'Anterior':'Siguiente'}">${icon(n)}</a>`:'<span></span>';
  main.innerHTML=`<div class="ancho interior">
    <div class="fila"><a class="volver" href="#${a.id}/${a===autorActual?pestaña:'contexto'}">${icon('atras')}${a.nombre}</a><a href="#apuntes" class="enlace">Índice de apuntes</a></div>
    <h1>Apuntes completos</h1>
    <div class="fila"><div class="grupobotones">${a.paginas.map(n=>`<a href="${irHoja(a,n)}" class="btn borde" aria-pressed="${n===p}">Pág. ${n}</a>`).join('')}</div>
    <div class="grupobotones">${['limpio','original','ambos'].map((m,i)=>`<button class="btn borde" aria-pressed="${m===modoHoja}" onclick="modoHoja='${m}';ruta()">${['En limpio','Original','Comparar'][i]}</button>`).join('')}</div></div>
    <p class="aviso">[¿?] indica una lectura dudosa. [Texto cortado] señala un borde incompleto.${p===10?' Hoja compartida por Jiménez y Cernuda.':''}</p>
    ${modoHoja!=='original'?barraSubrayado():''}
    <div class="hojas ${modoHoja}">
    ${modoHoja!=='original'?`<article class="papel">${transcribir(p)}</article>`:''}
    ${modoHoja!=='limpio'?`<a href="hojas/p${p}.jpg" target="_blank" title="Ampliar foto"><img src="hojas/p${p}.jpg" alt="Hoja manuscrita ${p}"></a>`:''}</div>
    <div class="fila final">${ir(pagina-1,'atras')}Página ${p} de 15${ir(pagina+1,'flecha')}</div></div>`;
}
function ventana(titulo,contenido){
  modal.innerHTML=`<div class="fila"><h2>${titulo}</h2><button class="simple" onclick="modal.close()" aria-label="Cerrar">${icon('cerrar')}</button></div>${contenido}`;
  if(!modal.open) modal.showModal();
}
function fuentes(){
  ventana('Fuentes y créditos',`<p>Las 15 páginas de Photo.pdf son la base de las fichas y los ejercicios. Las ediciones y cronologías enlazadas amplían los apuntes. El comentario de Gil de Biedma es complementario.</p>
    ${autores.map((a,i)=>`<h3>${a.nombre}</h3>${enlace(a.fuente,a.poema)} ${enlace(retratos[i],i===3?'Retrato · Poemas del Alma':'Retrato · Wikimedia Commons')}${a.extra?enlace(a.extra,'Cronología · Instituto Cervantes'):''}`).join('')}
    <p>Ilustración de portada generada con ImageGen. Tipografías DM Sans y Source Serif 4.</p>`);
}
const normalizar=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function buscar(){
  ventana('Buscar en los apuntes','<input autofocus type="search" placeholder="Autor, obra o concepto…" aria-label="Buscar en los apuntes"><div id="resultados"></div>');
  const campo=$('#modal input');
  campo.focus();
  campo.oninput=()=>{
    const q=normalizar(campo.value.trim());
    const links=[];
    if(q) autores.forEach(a=>{
      if(normalizar(a.nombre+' '+a.poema+' '+a.corriente+' '+a.libro).includes(q))links.push(`<a href="#${a.id}/obra">${a.nombre} · ${a.poema}</a>`);
      for(const [,lista] of a.otras){
        for(const [año,titulo] of lista){
          if(normalizar(titulo).includes(q))links.push(`<a href="#${a.id}/obra/otras">${titulo} (${año}) · ${a.nombre}</a>`);
        }
      }
      for(const p of a.paginas){
        const index=normalizar(hojas[p-1]).indexOf(q);
        if(index<0 || (p===10 && a.id==='jimenez'))continue;
        links.push(`<a href="${irHoja(a,p)}"><b>Pág. ${p} · ${p===10?'Jiménez y Cernuda':a.nombre}</b><br>…${esc(hojas[p-1].slice(Math.max(0,index-32),index+65))}…</a>`);
      }
    });
    $('#resultados').innerHTML=links.join('')||(q?'<p>Sin resultados.</p>':'');
  };
}
modal.addEventListener('click',e=>{if(e.target.closest('a'))modal.close()});
function ruta(){
  modal.close();
  const [id,sub,num]=location.hash.slice(1).split('/');
  const a=autores.find(b=>b.id===id);
  cabecera(['apuntes','repaso'].includes(id)?id:'inicio');
  if(id==='apuntes') apuntes(autores.find(b=>b.id===sub),Number(num));
  else if(id==='repaso' && sub==='quien-es-quien') jugarQuien(Number(num)-1);
  else if(id==='repaso') configurar(sub);
  else if(a) autor(a,rutas.includes(sub)?sub:'contexto');
  else inicio();
  document.title=(a?.nombre||({repaso:sub==='quien-es-quien'?'¿Quién es quién?':'Repaso',apuntes:'Apuntes completos'}[id]||'Antología poética'))+' · Verso';
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
  if(a && sub==='obra' && num==='otras') irSeccion('otras');
}
window.addEventListener('hashchange',ruta);
document.addEventListener('DOMContentLoaded',ruta);
