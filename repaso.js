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
    ${accesoJuego()}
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

// Los pares de cada autor van de los títulos más conocidos a los menos habituales.
const obrasPorNivel = {
  dario: [
    ['Azul…', 'Prosas profanas y otros poemas'],
    ['Venus', 'Sonatina'],
    ['Cantos de vida y esperanza', 'El canto errante'],
    ['Tierras solares', 'La caravana pasa']
  ],
  machado: [
    ['Soledades', 'Campos de Castilla'],
    ['Yo voy soñando caminos', 'A un olmo seco'],
    ['Nuevas canciones', 'Juan de Mairena'],
    ['La guerra', 'La tierra de Alvargonzález y Canciones del Alto Duero']
  ],
  jimenez: [
    ['Platero y yo', 'Diario de un poeta recién casado'],
    ['Vino, primero, pura', 'La soledad sonora'],
    ['Arias tristes', 'Piedra y cielo'],
    ['El zaratán', 'Laberinto']
  ],
  cernuda: [
    ['La realidad y el deseo', 'Los placeres prohibidos'],
    ['No decía palabras', 'Donde habite el olvido'],
    ['Perfil del aire', 'Las nubes'],
    ['El joven marino', 'Vivir sin estar viviendo']
  ],
  biedma: [
    ['Poemas póstumos', 'Compañeros de viaje'],
    ['Píos deseos al empezar el año', 'Moralidades'],
    ['Las personas del verbo', 'En favor de Venus'],
    ['Según sentencia del tiempo', 'El pie de la letra']
  ]
};
const dificultades = ['Fácil', 'Intermedio', 'Difícil', 'Experto'];
const partidas = [];
const enlaceJuego = '#repaso/quien-es-quien';
function accesoJuego(){
  return `<a class="reto" href="${enlaceJuego}">
    <span class="miniaturas" aria-hidden="true">${autores.map((a,i)=>foto(i)).join('')}</span>
    <span><strong>¿Quién es quién?</strong><small>10 obras · 5 autores · 4 niveles</small></span>
    ${icon('flecha')}
  </a>`;
}
function nuevaPartida(nivel,obras){
  const lista=obras || autores.flatMap(a=>obrasPorNivel[a.id][nivel].map(titulo=>({titulo,autor:a})));
  return {lista:barajar(lista), elecciones:[], corregida:false};
}
function jugarQuien(nivel){
  if(!Number.isInteger(nivel) || !dificultades[nivel]) nivel=0;
  const partida=partidas[nivel] ??= nuevaPartida(nivel);
  const {lista,elecciones,corregida}=partida;
  const total=lista.length;
  const aciertos=lista.filter((obra,i)=>obra.autor.id===elecciones[i]).length;
  const apellidos=['Darío','Machado','Jiménez','Cernuda','Biedma'];
  const niveles=dificultades.map((nombre,i)=>`
    <a href="${enlaceJuego}/${i+1}" ${nivel===i?'aria-current="page"':''}>
      <span>Nivel ${i+1}</span> ${nombre}
    </a>`).join('');
  const cabeceras=autores.map((a,i)=>`
    <div title="${a.nombre}">${foto(i)}<span>${a.nombre}</span><b>${apellidos[i]}</b></div>`).join('');
  const filas=lista.map(({titulo,autor},i)=>{
    const acierto=elecciones[i]===autor.id;
    const celdas=autores.map(a=>{
      const elegida=elecciones[i]===a.id;
      const correcta=a===autor;
      if(corregida){
        if(correcta) return `<span class="solucion bien" aria-label="Correcto, ${a.nombre}">${icon('check')}</span>`;
        if(elegida) return `<span class="solucion mal" aria-label="Elegiste ${a.nombre}">${icon('cerrar')}</span>`;
        return '<span></span>';
      }
      return `<label title="${a.nombre}">
        <input type="radio" name="obra-${i}" value="${a.id}" aria-label="${a.nombre}" ${elegida?'checked':''}>
      </label>`;
    }).join('');
    return `<div class="autorFila" role="group" aria-labelledby="obra-${i}">
      <div id="obra-${i}"><cite>${titulo}</cite>
        ${corregida?`<small class="${acierto?'bien':'mal'}">${acierto?'Acierto':'Respuesta correcta'} · ${autor.nombre}</small>`:''}
      </div>${celdas}
    </div>`;
  }).join('');
  main.innerHTML=`<div class="ancho interior quien">
    <a class="volver" href="#repaso">${icon('atras')} Modo repaso</a>
    <h1>¿Quién es quién?</h1>
    <div class="niveles">${niveles}</div>
    <div class="fila estadoJuego">
      <h2 tabindex="-1">${corregida?`Has acertado ${aciertos} de ${total}`:'¿Quién escribió cada obra?'}</h2>
      <span id="avanceJuego" role="status"></span>
    </div>
    <form id="obrasJuego">
      <div class="autorFila autoresJuego"><strong>Obra</strong>${cabeceras}</div>
      ${filas}
      <div class="fila accionesJuego">
        ${corregida?`
          <button type="button" class="btn borde" id="repetir">Repetir nivel</button>
          ${aciertos<total?'<button type="button" class="btn borde" id="fallosJuego">Repetir fallos</button>':''}
          ${nivel<3?`<a class="btn" href="${enlaceJuego}/${nivel+2}">Siguiente nivel ${icon('flecha')}</a>`:'<a class="btn" href="#repaso">Volver al repaso</a>'}
        `:'<button class="btn" id="corregirJuego" type="submit">Corregir respuestas</button>'}
      </div>
    </form>
  </div>`;
  function actualizarAvance(){
    const contestadas=elecciones.filter(Boolean).length;
    $('#avanceJuego').textContent=contestadas+' de '+total+' respondidas';
    $('#corregirJuego').disabled=contestadas!==total;
  }
  function reiniciar(obras){
    partidas[nivel]=nuevaPartida(nivel,obras);
    jugarQuien(nivel);
  }
  if(corregida){
    $('#repetir').onclick=()=>reiniciar();
    if(aciertos<total) $('#fallosJuego').onclick=()=>reiniciar(lista.filter((obra,i)=>obra.autor.id!==elecciones[i]));
  }else{
    actualizarAvance();
    const formulario=$('#obrasJuego');
    formulario.onchange=event=>{
      const campo=event.target;
      const i=Number(campo.name.slice(5));
      elecciones[i]=campo.value;
      actualizarAvance();
    };
    formulario.onsubmit=event=>{
      event.preventDefault();
      if(elecciones.filter(Boolean).length!==total)return;
      partida.corregida=true;
      jugarQuien(nivel);
    };
  }
  $('.estadoJuego h2').focus({preventScroll:true});
  window.scrollTo(0,0);
}
