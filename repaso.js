const modos = [
  ['mezcla','Repaso mixto'], ['test','Tipo test'], ['fichas','Tarjetas'],
  ['tabla','Tabla de memoria'], ['tiempo','Cronología'], ['pluma','Recursos literarios']
];
let elegidos=[], modo=0, ronda=[], posicion=0, respuestas=[], orden=[];
function barajar(lista){
  const copia=[...lista];
  for(let i=copia.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [copia[i],copia[j]]=[copia[j],copia[i]];
  }
  return copia;
}
function configurar(id){
  elegidos=autores.filter(a=>!id||a.id===id);
  if(!elegidos.length) elegidos=[...autores];
  modo=0;
  ajustes();
}
function ajustes(){
  main.innerHTML=`<div class="ancho interior ajustes">${volver}
    <h1>Modo repaso</h1>
    <div class="fila"><h3>¿A quién quieres repasar?</h3><button class="enlace" id="todos" onclick="elegidos=elegidos.length===5?[]:[...autores];seleccion()"></button></div>
    <div class="seleccion">${autores.map((a,i)=>`<button onclick="elegir(${i})">${foto(i)}${a.nombre}${icon('check')}</button>`).join('')}</div>
    <h3>Tipo de ejercicio</h3>
    <div class="modos">${modos.map(([ico,t],i)=>`<button onclick="modo=${i};seleccion()">${icon(ico)}${t}</button>`).join('')}</div>
    <div class="fila final"><span id="cuenta" aria-live="polite"></span><button id="empezar" class="btn" onclick="iniciar()">Empezar ${icon('flecha')}</button></div></div>`;
  seleccion();
  window.scrollTo(0,0);
}
function elegir(i){
  const a=autores[i];
  elegidos=elegidos.includes(a)?elegidos.filter(b=>b!==a):[...elegidos,a];
  seleccion();
}
function seleccion(){
  document.querySelectorAll('.seleccion button').forEach((el,i)=>el.setAttribute('aria-pressed',String(elegidos.includes(autores[i]))));
  document.querySelectorAll('.modos button').forEach((el,i)=>el.setAttribute('aria-pressed',String(modo===i)));
  $('#todos').textContent=elegidos.length===5?'Desmarcar todos':'Seleccionar todos';
  $('#empezar').disabled=!elegidos.length;
  $('#cuenta').textContent=elegidos.length===1?'1 autor seleccionado':elegidos.length+' autores seleccionados';
}
function crear(a,m){
  if(m===1||m===2) return a.test.map(([pregunta,bien,b,c,nota])=>({a,m,pregunta,bien,opciones:barajar([bien,b,c]),nota}));
  if(m===3){
    const pares=[['Corriente',a.corriente],['Poema',a.poema],['Libro',a.libro.split(' · ')[0]],['Imagen clave',a.recursos.find(r=>r[1]==='Metáfora')[0].split('|')[0]]];
    return [{a,m,pregunta:'Completa la tabla de memoria',pares,bien:pares.map(r=>r.join(' → ')).join(' · '),nota:a.idea}];
  }
  if(m===4){
    const hitos=a.etapas.flatMap(etapa=>etapa.hitos).filter(t=>/^\d{4}$/.test(t[0]));
    return [{a,m,pregunta:'Ordena los hitos del más antiguo al más reciente',hitos,bien:hitos.map(t=>t[0]+' · '+t[1]).join(' → '),nota:'Fíjate en las fechas que separan las etapas.'}];
  }
  const etiquetas=[...new Set(autores.flatMap(b=>b.recursos.map(r=>r[1])))];
  return a.recursos.map(([cita,bien,nota])=>{
    const otras=barajar(etiquetas.filter(t=>t!==bien && tipo(t)!==tipo(bien))).slice(0,2);
    return {a,m,pregunta:'¿Qué recurso se destaca en este fragmento?',cita:cita.replaceAll('|',' … '),bien,opciones:barajar([bien,...otras]),nota};
  });
}
function iniciar(fallos){
  if(fallos) ronda=barajar(fallos);
  else if(modo===0){
    ronda=barajar(elegidos.flatMap((a,i)=>barajar(elegidos.length>2?[1+i%5,1+(i+2)%5]:[1,2,3,4,5]).map(m=>barajar(crear(a,m))[0])));
  } else ronda=barajar(elegidos.flatMap(a=>crear(a,modo)));
  posicion=0;
  respuestas=[];
  mostrarPregunta();
}
function mostrarPregunta(){
  const q=ronda[posicion];
  let cuerpo='';
  if(q.m===2) cuerpo='<button class="btn" onclick="girar()">Ver respuesta</button>';
  else if(q.m===3){
    cuerpo=`<div class="memoria">${q.pares.map(([clave,valor],i)=>`<label>${clave}<select aria-label="${clave}"><option value="">Elige una opción</option>${barajar(autores.map(a=>crear(a,3)[0].pares[i][1])).map(t=>`<option>${t}</option>`).join('')}</select></label>`).join('')}</div>
    <button class="btn" onclick="corregirTabla()">Comprobar</button>`;
  } else if(q.m===4){
    orden=barajar(q.hitos);
    if(orden.every((h,i)=>h===q.hitos[i]))orden.reverse();
    cuerpo='<div id="orden"></div><button class="btn" onclick="corregir(orden.every((h,i)=>h===ronda[posicion].hitos[i]))">Comprobar orden</button>';
  } else cuerpo=q.opciones.map((op,i)=>`<button class="opcion" onclick="corregir(ronda[posicion].opciones[${i}]===ronda[posicion].bien,this)">${op}</button>`).join('');
  main.innerHTML=`<div class="ancho interior examen">
    <div class="fila"><button class="volver" onclick="ajustes()">${icon('atras')} Configurar repaso</button><span>${posicion+1} de ${ronda.length}</span></div>
    <progress max="${ronda.length}" value="${posicion+1}"></progress>
    <article><div class="etiqueta">${q.a.nombre} · ${modos[q.m][1]}</div>
    <h2>${q.pregunta}</h2>${q.cita?`<blockquote>«${q.cita}»</blockquote>`:''}
    <div id="pregunta">${cuerpo}</div><div id="respuesta" aria-live="polite"></div></article></div>`;
  if(q.m===4) pintarOrden();
  window.scrollTo(0,0);
}
function girar(){
  const q=ronda[posicion];
  $('#pregunta').innerHTML=`<h3>${q.bien}</h3><p>${q.nota}</p><div class="fila"><button class="btn borde" onclick="corregir(false)">Seguir practicando</button><button class="btn" onclick="corregir(true)">Lo sabía</button></div>`;
}
function pintarOrden(){
  $('#orden').innerHTML=orden.map((h,i)=>`<div>${h[1]}<button class="simple" aria-label="Subir ${h[1]}" onclick="mover(${i},-1)" ${!i?'disabled':''}>${icon('subir')}</button>
    <button class="simple" aria-label="Bajar ${h[1]}" onclick="mover(${i},1)" ${i===orden.length-1?'disabled':''}>${icon('bajar')}</button></div>`).join('');
}
function mover(i,d){
  [orden[i],orden[i+d]]=[orden[i+d],orden[i]];
  pintarOrden();
}
function corregirTabla(){
  const campos=Array.from(document.querySelectorAll('.memoria select'));
  if(campos.some(c=>!c.value)) {$('#respuesta').textContent='Elige una opción en cada fila.';return}
  campos.forEach((c,i)=>c.className=c.value===ronda[posicion].pares[i][1]?'correcto':'error');
  corregir(campos.every(c=>c.className==='correcto'));
}
function corregir(ok,boton){
  if(respuestas.length>posicion)return;
  const q=ronda[posicion];
  respuestas.push({q,ok});
  if(q.m===2){siguiente();return}
  document.querySelectorAll('#pregunta button,#pregunta select').forEach(b=>b.disabled=true);
  if(boton)boton.classList.add(ok?'correcto':'error');
  document.querySelectorAll('.opcion').forEach(b=>{if(b.textContent===q.bien)b.classList.add('correcto')});
  $('#respuesta').innerHTML=`<aside class="${ok?'correcto':'error'}"><b>${ok?'¡Correcto!':'La respuesta correcta es'}</b>
    ${!ok||[3,4].includes(q.m)?'<p>'+q.bien+'</p>':''}<p>${q.nota}</p></aside>
    <button class="btn" onclick="siguiente()">${posicion+1===ronda.length?'Ver resultados':'Siguiente'} ${icon('flecha')}</button>`;
  $('#respuesta').scrollIntoView({block:'nearest'});
}
function siguiente(){
  posicion++;
  if(posicion<ronda.length){mostrarPregunta();return}
  const fallos=respuestas.filter(r=>!r.ok);
  const bien=respuestas.length-fallos.length;
  main.innerHTML=`<div class="ancho interior examen">${volver}<h1>Resultados</h1><article>
  <div class="etiqueta">Aciertos</div><h2>${Math.round(100*bien/respuestas.length)} % · ${bien} de ${respuestas.length}</h2>
  ${elegidos.map(a=>{
    const filas=respuestas.filter(r=>r.q.a===a);
    return filas.length?`<p class="fila">${a.nombre}<b>${filas.filter(r=>r.ok).length} / ${filas.length}</b></p>`:'';
  }).join('')}
  <div class="fila final"><button class="btn borde" onclick="ajustes()">Nuevo repaso</button>
  ${fallos.length?'<button class="btn" onclick="iniciar(respuestas.filter(r=>!r.ok).map(r=>r.q))">Repetir fallos</button>':''}</div>
  ${fallos.map(({q})=>`<details><summary>${q.a.nombre} · ${q.cita||q.pregunta}</summary><p>${q.bien}</p><p>${q.nota}</p></details>`).join('')}</article></div>`;
  window.scrollTo(0,0);
}
