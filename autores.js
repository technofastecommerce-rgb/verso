const autores = [
{
  id: "dario", nombre: "Rubén Darío", vida: "1867 – 1916", corriente: "Modernismo", paginas: [1,2,3],
  poema: "Venus", libro: "Azul… · 2.ª edición, 1890", fuente: "https://www.gutenberg.org/files/52894/52894-h/52894-h.htm",
  entrada: "El modernismo de Darío busca un ritmo nuevo para el verso en español. Del parnasianismo toma el cuidado de la forma y el gusto por lo exótico. Del simbolismo, las imágenes que sugieren lo que siente el poeta.",
  idea: "El jardín ofrece refugio al yo lírico. Al levantar la vista, convierte el astro en una amada y sueña con alcanzarla. La mirada triste del final lo devuelve a la soledad del comienzo.",
  forma: "Soneto de catorce versos de diecisiete sílabas. La cesura separa dos partes de siete y diez sílabas. Las conjunciones aceleran el primer terceto y las dos oraciones finales devuelven la pausa.",
  extra: "https://www.cervantes.es/bibliotecas_documentacion_espanol/creadores/dario_ruben_cronologia.htm",
  comentario: [[2],[3]],
  sobreLibro: [[1,1,2],[1,4]],
  etapas: [
    {
      nombre: "Azul… y el primer modernismo", periodo: "1888–1895",
      clave: "Renovación del ritmo, símbolos y búsqueda de la belleza. En «Venus», el astro se convierte en una amada inalcanzable.",
      hitos: [
        ["1888","Azul…","La primera edición reúne cuentos y poemas y marca el arranque del modernismo en los apuntes."],
        ["1889","Venus","El poema aparece en la revista El Repertorio Salvadoreño."],
        ["1890","Azul… · segunda edición","Venus queda en el centro de los Sonetos áureos, entre Caupolicán y De invierno."]
      ]
    },
    {
      nombre: "Plenitud modernista", periodo: "1896–1904",
      clave: "La musicalidad y el gusto por escenarios exóticos y aristocráticos expresan el deseo de evasión.",
      hitos: [
        ["1896","Prosas profanas","En Sonatina, la princesa sueña con la libertad en medio de un palacio lleno de riquezas."],
        ["1901","Peregrinaciones","Las crónicas de viaje trasladan la mirada modernista a ciudades y paisajes europeos."]
      ]
    },
    {
      nombre: "Poesía existencial", periodo: "1905–1916",
      clave: "Aparecen la angustia, el desengaño, la muerte y la pregunta por el sentido de la vida.",
      hitos: [
        ["1905","Cantos de vida y esperanza","Lo fatal contrapone el dolor de ser consciente a la tranquilidad de la piedra y el árbol."],
        ["1907","El canto errante","Darío vuelve sobre el papel del poeta y su relación con el mundo."]
      ]
    }
  ],
  otras: [
    ["Poesía", [
      [1887,"Abrojos"],
      [1887,"Rimas"],
      [1887,"Canto épico a las glorias de Chile"],
      [1896,"Prosas profanas y otros poemas"],
      [1905,"Cantos de vida y esperanza"],
      [1906,"Oda a Mitre"],
      [1907,"El canto errante"],
      [1910,"Poema del otoño y otros poemas"],
      [1914,"Canto a la Argentina y otros poemas"]
    ]],
    ["Crónicas, retratos y memorias", [
      [1896,"Los raros"],
      [1901,"España contemporánea"],
      [1901,"Peregrinaciones"],
      [1902,"La caravana pasa"],
      [1904,"Tierras solares"],
      [1906,"Opiniones"],
      [1909,"El viaje a Nicaragua e Intermezzo tropical"],
      [1912,"Todo al vuelo"],
      [1913,"La vida de Rubén Darío escrita por él mismo"]
    ]]
  ],
  texto: `En la tranquila noche, mis nostalgias amargas sufría.
En busca de quietud bajé al fresco y callado jardín.
En el oscuro cielo Venus bella temblando lucía,
como incrustado en ébano un dorado y divino jazmín.

A mi alma enamorada, una reina oriental parecía,
que esperaba a su amante, bajo el techo de su camarín,
o que, llevada en hombros, la profunda extensión recorría,
triunfante y luminosa, recostada sobre un palanquín.

«¡Oh, reina rubia! —díjele—, mi alma quiere dejar su crisálida
y volar hacia ti, y tus labios de fuego besar;
y flotar en el nimbo que derrama en tu frente luz pálida,
y en siderales éxtasis no dejarte un momento de amar».

El aire de la noche refrescaba la atmósfera cálida.
Venus, desde el abismo, me miraba con triste mirar.`,
  recursos: [
    ["mis nostalgias amargas sufría","Aliteración","La repetición de la s prolonga el silencio de la escena y sugiere la soledad del hablante."],
    ["En busca|En el oscuro","Anáfora","Los versos 2 y 3 repiten «En» y desplazan la mirada desde el jardín hacia el cielo."],
    ["como incrustado en ébano un dorado y divino jazmín","Símil","El brillo del astro se compara con el de una flor dorada sobre madera oscura. El contraste hace visible la luz."],
    ["una reina oriental","Metáfora","Venus se convierte en una reina. La imagen reúne el ideal amoroso y la fascinación modernista por Oriente."],
    ["palanquín","Símbolo","El asiento que otros transportan en hombros evoca el lujo aristocrático y el gusto por lo exótico."],
    ["¡Oh, reina rubia!","Apóstrofe","El hablante deja de describir a Venus y se dirige a ella. La exclamación marca el punto de mayor intensidad."],
    ["crisálida","Metáfora","El cuerpo se presenta como la envoltura que impide al alma volar hacia la amada."],
    ["y volar|y flotar|y en siderales","Polisíndeton","La acumulación de «y» enlaza los deseos del hablante y acelera el ritmo."],
    ["tus labios de fuego besar","Hipérbaton","El complemento se adelanta al infinitivo. El orden habitual sería «besar tus labios de fuego»."],
    ["abismo","Símbolo","La distancia entre el jardín y el cielo representa la imposibilidad de alcanzar a la amada."],
    ["miraba con triste mirar","Políptoton","«Miraba» y «mirar» repiten el verbo en dos formas. El cierre recupera la tristeza inicial."] ],
  test:[
    ["¿En qué sección de Azul… se incorporó «Venus»?","Sonetos áureos","El año lírico","Cuentos en prosa","Ocupa la posición central entre Caupolicán y De invierno."],
    ["¿Dónde cae la cesura de «Venus»?","Tras la séptima sílaba","Tras la octava sílaba","Tras la décima sílaba","Cada verso se divide en 7 y 10 sílabas."],
    ["¿Qué libro abre la etapa existencial?","Cantos de vida y esperanza","Azul…","Prosas profanas","En 1905 cobran importancia la muerte, el sentido de la vida y el desengaño."],
    ["¿Qué representa la crisálida?","El límite corporal del alma","La noche en el jardín","La luz de la estrella","El alma quiere salir de su envoltura y volar hacia Venus."] ]
},
{
  id: "machado", nombre: "Antonio Machado", vida: "1875 – 1939", corriente: "Generación del 98", paginas: [4,5,6],
  poema: "Yo voy soñando caminos", libro: "Soledades. Galerías. Otros poemas · 1907", fuente: "https://poemas.uned.es/poema/yo-voy-sonando-caminos-antonio-machado/",
  entrada: "Los apuntes presentan el modernismo y el 98 como dos respuestas a una crisis común. Machado pasa de explorar sus recuerdos a preguntarse por España. El diálogo consigo mismo, con los demás y con Dios atraviesa ambas etapas.",
  idea: "El viajero se ha librado del dolor amoroso y descubre que ha perdido también la capacidad de sentir. Al oscurecer, desea que la espina vuelva a clavarse en su corazón.",
  forma: "Seis estrofas de cuatro octosílabos combinan cuartetas y redondillas. El canto del viajero interrumpe dos veces la descripción del paisaje, primero para contar la pérdida y después para pedir que vuelva el amor.",
  extra: "https://www.cervantes.es/bibliotecas_documentacion_espanol/biografias/pekin_antonio_machado_1.htm",
  comentario: [[5,3],[6]],
  sobreLibro: [[4,4],[5,2,3]],
  fuenteAdicional: ["https://pro.cervantes.es/es/web/pekin/bibliotecas-espanol","Teatro de los hermanos Machado"],
  etapas: [
    {
      nombre: "Soledades y el intimismo", periodo: "1903–1911",
      clave: "El poeta dialoga consigo mismo. La tarde, el camino y el sueño dan forma al recuerdo, la soledad y el paso del tiempo.",
      hitos: [
        ["1903","Soledades","Primer libro. El simbolismo, la musicalidad y la introspección lo acercan al modernismo intimista."],
        ["1907","Soledades. Galerías. Otros poemas","La edición ampliada incorpora Yo voy soñando caminos, identificado en la libreta con el título anterior Ensueños."]
      ]
    },
    {
      nombre: "Campos de Castilla y la mirada a España", periodo: "1912–1923",
      clave: "El paisaje castellano lleva al poeta a pensar en la historia, la sociedad y el porvenir de España.",
      hitos: [
        ["1912","Campos de Castilla","La reflexión sobre España adopta una perspectiva crítica y regeneracionista próxima al 98."],
        ["1917","Poesías completas","Recoge la trayectoria anterior y amplía el conjunto de Campos de Castilla."]
      ]
    },
    {
      nombre: "Nuevas canciones y la reflexión filosófica", periodo: "1924–1939",
      clave: "Ganan espacio las formas populares, las sentencias breves, el pensamiento y la poesía amorosa y social.",
      hitos: [
        ["1924","Nuevas canciones","Los proverbios y cantares condensan una reflexión en pocos versos."],
        ["1936","Juan de Mairena","En prosa, Machado pone sus reflexiones en boca de un profesor imaginario."]
      ]
    }
  ],
  otras: [
    ["Poesía, antologías y prosa", [
      [1912,"Campos de Castilla"],
      [1917,"Páginas escogidas"],
      [1917,"Poesías completas"],
      [1917,"Poemas"],
      [1924,"Nuevas canciones"],
      [1936,"Juan de Mairena"],
      [1937,"La guerra"],
      [1938,"La tierra de Alvargonzález y Canciones del Alto Duero"]
    ]],
    ["Teatro con Manuel Machado", [
      [1926,"Desdichas de la fortuna o Julianillo Valcárcel"],
      [1927,"Juan de Mañara"],
      [1928,"Las adelfas"],
      [1929,"La Lola se va a los puertos"],
      [1931,"La prima Fernanda"],
      [1932,"La duquesa de Benamejí"],
      [1941,"El hombre que murió en la guerra · estreno"]
    ]]
  ],
  texto: `Yo voy soñando caminos
de la tarde. ¡Las colinas
doradas, los verdes pinos,
las polvorientas encinas!…

¿Adónde el camino irá?
Yo voy cantando, viajero,
a lo largo del sendero…
—La tarde cayendo está—.

«En el corazón tenía
la espina de una pasión;
logré arrancármela un día:
ya no siento el corazón».

Y todo el campo un momento
se queda, mudo y sombrío,
meditando. Suena el viento
en los álamos del río.

La tarde más se oscurece;
y el camino se serpea
y débilmente blanquea,
se enturbia y desaparece.

Mi cantar vuelve a plañir:
«Aguda espina dorada,
quién te volviera a sentir
en el corazón clavada».`,
  recursos: [
    ["Yo voy soñando|Yo voy cantando","Anáfora","Los versos 1 y 6 recuperan «Yo voy». Caminar, recordar y cantar forman parte del mismo recorrido interior."],
    ["caminos|el camino","Símbolo","El trayecto del viajero representa la vida y su paso irreversible. Es el tópico del homo viator."],
    ["doradas, los verdes pinos","Cromatismo","Los colores luminosos de la primera estrofa contrastan con el final sombrío."],
    ["La tarde cayendo está|La tarde más se oscurece|se enturbia y desaparece","Gradación","La luz disminuye por etapas hasta que el camino se pierde. La tarde hace visible el paso del tiempo, tempus fugit."],
    ["la espina de una pasión|Aguda espina dorada","Metáfora","La espina encarna la pasión. Es aguda porque hiere y dorada porque el viajero valora poder sentir."],
    ["arrancármela","Contraste sonoro","El sonido fuerte de la erre rompe la suavidad anterior y da relieve al dolor de arrancarse la espina."],
    ["mudo y sombrío,\nmeditando","Personificación","El campo medita como el viajero. El paisaje refleja su estado de ánimo."],
    ["serpea\ny débilmente blanquea","Encabalgamiento","La frase continúa en el verso siguiente. El avance de la lectura acompaña las curvas del camino."] ],
  test:[
    ["¿Qué simboliza el camino?","La vida y el paso del tiempo","La perfección de la forma","El deseo de exilio","El viajero avanza mientras la tarde se apaga."],
    ["¿Qué desea el viajero al final?","Volver a sentir la pasión","Olvidar para siempre el amor","Regresar a la infancia","Pide sentir de nuevo la espina, aun con el dolor que supone."],
    ["¿Qué libro lleva la reflexión hacia España?","Campos de Castilla","Soledades","Nuevas canciones","La mirada crítica y regeneracionista gana presencia en 1912."],
    ["¿Qué medida tienen los versos del poema?","Ocho sílabas","Once sílabas","Catorce sílabas","Los octosílabos y las estrofas de arte menor aportan un tono popular."] ]
},
{
  id: "jimenez", nombre: "Juan Ramón Jiménez", vida: "1881 – 1958", corriente: "Novecentismo", paginas: [7,8,9,10],
  poema: "Mar", libro: "Diario de un poeta recién casado · 1917", fuente: "https://www.profedelengua.es/antologia_JRJ.pdf#page=22",
  extra: "https://www.cervantes.es/bibliotecas_documentacion_espanol/biografias/nueva_delhi_juan_ramon_jimenez_1.htm",
  entrada: "Juan Ramón conecta el modernismo con el novecentismo y sirve de guía a la generación del 27. Su búsqueda de la palabra exacta pasa por tres etapas. El color y la música dan paso a la depuración del lenguaje y después a una visión espiritual de la creación.",
  idea: "El poeta observa un mar que parece luchar por encontrarse. El agua crea y vuelve a crear su forma, igual que el poeta busca su identidad en las palabras.",
  forma: "Verso libre y poesía pura. Los sustantivos concretan la visión del mar. La elipsis evita lo accesorio y las repeticiones de «mar» y «mismo» crean ritmo. Los versos 3 y 15 enmarcan la búsqueda.",
  comentario: [[9,2],[10,1,2]],
  sobreLibro: [[8,1,3],[8,4]],
  fuenteAdicional: ["https://cvc.cervantes.es/literatura/escritores/jrj/bibliografia/","Bibliografía · Centro Virtual Cervantes"],
  etapas: [
    {
      nombre: "Época sensitiva", periodo: "Hasta 1915",
      clave: "La influencia de Bécquer y del simbolismo se percibe en la musicalidad, los colores y la nostalgia de la infancia.",
      hitos: [
        ["1900","Ninfeas y Almas de violeta","La intensidad de las sensaciones caracteriza los inicios modernistas."],
        ["1911","La soledad sonora","El título une la soledad y el sonido. Los apuntes lo relacionan con el lenguaje sensorial."],
        ["1914","Platero y yo","Primera edición. La prosa poética une el paisaje de Moguer con la sensibilidad del narrador."]
      ]
    },
    {
      nombre: "Época intelectual", periodo: "1916–1936",
      clave: "La poesía pura busca la palabra exacta. La reducción de adjetivos y el verso libre acercan al poeta a la esencia de las cosas.",
      hitos: [
        ["1916","Estío","En el umbral de la etapa intelectual, la expresión se va depurando."],
        ["1917","Diario de un poeta recién casado","El viaje y el mar abren el verso a nuevos ritmos. El libro reúne prosa, verso libre y materiales cotidianos."],
        ["1918","Eternidades","Vino, primero, pura repasa la evolución de su poesía."]
      ]
    },
    {
      nombre: "Época suficiente o verdadera", periodo: "1937–1958",
      clave: "En el exilio, la poesía se vuelve más hermética. La visión panteísta acerca al poeta a la figura de un dios creador.",
      hitos: [
        ["1946","La estación total","Reúne composiciones anteriores al exilio que exploran la búsqueda de la plenitud."],
        ["En el exilio","En el otro costado · Dios deseado y deseante","Los apuntes destacan estos dos títulos para estudiar la dimensión espiritual de la última etapa."]
      ]
    }
  ],
  otras: [
    ["Primeros libros", [
      [1900,"Almas de violeta"],
      [1900,"Ninfeas"],
      [1902,"Rimas"],
      [1903,"Arias tristes"],
      [1904,"Jardines lejanos"],
      [1908,"Elegías puras"],
      [1909,"Elegías intermedias"],
      [1910,"Baladas de primavera"],
      [1911,"La soledad sonora"],
      [1911,"Pastorales"],
      [1911,"Poemas mágicos y dolientes"],
      [1912,"Melancolía"],
      [1913,"Laberinto"]
    ]],
    ["Poesía y prosa posteriores", [
      [1914,"Platero y yo"],
      [1916,"Estío"],
      [1917,"Sonetos espirituales"],
      [1918,"Eternidades"],
      [1919,"Piedra y cielo"],
      [1923,"Belleza"],
      [1937,"El zaratán"],
      [1946,"La estación total"],
      [1958,"Olvidos de Granada"],
      [1964,"Dios deseado y deseante"],
      [1967,"En el otro costado"]
    ]]
  ],
  fragmentos:true,
  texto:`Parece, mar, que luchas
¡oh desorden sin fin, hierro incesante!
por encontrarte o porque yo te encuentre.
[…]
Estás, como en un parto,
dándote a luz […]
[…]
plenitud de plenitudes`,
  recursos:[
    ["Parece, mar, que luchas","Personificación","El mar lucha y busca una identidad propia. El poeta reconoce en él su propio esfuerzo creador."],
    ["hierro incesante","Metáfora","El hierro convierte la resistencia y la fuerza del agua en algo sólido. En esta exclamación se sobreentiende el verbo ser."],
    ["por encontrarte o porque yo te encuentre","Paralelismo","El mismo verso regresa al final. Las dos búsquedas, la del mar y la del hablante, se reflejan una en otra."],
    ["como en un parto","Símil","La comparación presenta el movimiento del agua como un nacimiento."],
    ["dándote a luz","Metáfora","El mar se crea a sí mismo, de la misma manera que el poeta se construye con palabras."],
    ["plenitud de plenitudes","Políptoton","El sustantivo reaparece en singular y plural. La variación intensifica la idea de totalidad."] ],
  test:[
    ["¿A qué etapa pertenece «Mar»?","Intelectual","Sensitiva","Suficiente o verdadera","El Diario de 1917 es una obra central en la búsqueda de la poesía pura."],
    ["¿Qué categoría gana peso al depurar el lenguaje?","El sustantivo","El adjetivo ornamental","El adverbio de modo","El sustantivo permite nombrar la esencia de las cosas."],
    ["¿Dónde se sitúa el paisaje de Platero y yo?","Moguer","Soria","Collioure","La prosa poética transmite la armonía entre el narrador y la naturaleza de Moguer."],
    ["¿Qué figura mezcla sensaciones de distintos sentidos?","Sinestesia","Anáfora","Asíndeton","La sinestesia es característica de su etapa sensitiva."] ]
},
{
  id: "cernuda", nombre: "Luis Cernuda", vida: "1902 – 1963", corriente: "Generación del 27", paginas: [10,11,12,13],
  poema: "No decía palabras", libro: "Los placeres prohibidos · 1931", fuente: "https://ciudadseva.com/texto/no-decia-palabras/",
  extra: "https://www.cervantes.es/bibliotecas_documentacion_espanol/creadores/cernuda_bidon_luis_cronologia.htm",
  entrada: "En 1927 el homenaje a Góngora en Sevilla reúne a varios poetas unidos por la amistad, las revistas y la admiración por Juan Ramón. El grupo combina formas tradicionales y vanguardias. Cernuda se acerca al surrealismo y explora el conflicto entre realidad y deseo.",
  idea: "El cuerpo se acerca sin hablar. La incertidumbre del deseo se expresa en imágenes que recorren los huesos, las venas y la piel. La pregunta vuelve en el cierre y deja abierta la respuesta.",
  forma: "Versos de extensión irregular y sin rima fija. La epífora, los paralelismos y las estructuras de dos miembros sostienen el ritmo. Los imperfectos alargan el acercamiento, mientras el presente generaliza la experiencia.",
  comentario: [[10,2],[13,1]],
  sobreLibro: [[12,3,4]],
  etapas: [
    {
      nombre: "Aprendizaje", periodo: "1927–1928",
      clave: "La poesía pura de Juan Ramón y las formas de la tradición clásica guían los primeros ejercicios del poeta.",
      hitos: [
        ["1927","Perfil del aire","La observación del mundo y la búsqueda de una expresión precisa marcan su primer libro."],
        ["1928","Égloga, elegía y oda","Los títulos recuperan tres formas de la tradición poética."]
      ]
    },
    {
      nombre: "Juventud", periodo: "1929–1935",
      clave: "El surrealismo abre paso al verso libre, a la afirmación del deseo y a la frustración ante el amor no correspondido.",
      hitos: [
        ["1929","Un río, un amor","La experiencia del viaje a Francia coincide con el acercamiento al surrealismo."],
        ["1931","Los placeres prohibidos","En No decía palabras el cuerpo formula una pregunta que queda sin respuesta."],
        ["1934","Donde habite el olvido","La experiencia del desamor se transforma en deseo de olvido."]
      ]
    },
    {
      nombre: "Madurez", periodo: "1936–1956",
      clave: "La guerra y el exilio hacen del recuerdo de la patria perdida un tema central.",
      hitos: [
        ["1936","La realidad y el deseo","Primera reunión de su poesía. El autor la revisará y ampliará en sucesivas ediciones."],
        ["1942","Ocnos","La memoria de la infancia se reconstruye en prosa poética."],
        ["1943","Las nubes","Edición independiente. El conflicto y la lejanía de España atraviesan los poemas."],
        ["1947","Como quien espera el alba","La distancia del exilio convive con la expectativa del fin de la guerra."]
      ]
    },
    {
      nombre: "Últimos años en México", periodo: "1956–1963",
      clave: "El reencuentro con el castellano convive con la soledad, el dolor del exilio y la reflexión sobre la propia trayectoria.",
      hitos: [
        ["1957","Poemas para un cuerpo","La experiencia amorosa vuelve a ocupar el centro de la escritura."],
        ["1962","Desolación de la quimera","La mirada retrospectiva alcanza tanto a la propia vida como a la literatura."]
      ]
    }
  ],
  otras: [
    ["Poesía", [
      [1927,"Perfil del aire"],
      [1928,"Égloga, elegía y oda"],
      [1929,"Un río, un amor"],
      [1934,"Donde habite el olvido"],
      [1935,"Invocaciones"],
      [1936,"La realidad y el deseo"],
      [1943,"Las nubes"],
      [1947,"Como quien espera el alba"],
      [1949,"Vivir sin estar viviendo"],
      [1956,"Con las horas contadas"],
      [1957,"Poemas para un cuerpo"],
      [1962,"Desolación de la quimera"]
    ]],
    ["Prosa y crítica literaria", [
      [1936,"El joven marino"],
      [1942,"Ocnos"],
      [1948,"Tres narraciones"],
      [1952,"Variaciones sobre tema mexicano"],
      [1958,"Pensamiento poético en la lírica inglesa"],
      [1960,"Poesía y literatura I"],
      [1964,"Poesía y literatura II"]
    ]]
  ],
  fragmentos:true,
  texto:`No decía palabras,
Acercaba tan sólo su cuerpo interrogante,
[…]
Cuya respuesta no existe,
Una hoja cuya rama no existe,
Un mundo cuyo cielo no existe.
[…]
Surtidores de sueño
[…]
Un roce al paso,
Una mirada fugaz […]`,
  recursos:[
    ["decía|Acercaba","Imperfecto","La acción se prolonga en el tiempo. La tercera persona crea distancia respecto a una vivencia íntima."],
    ["cuerpo interrogante","Metáfora","El cuerpo adopta la forma de una pregunta. El gesto expresa lo que las palabras callan."],
    ["no existe","Epífora","La misma expresión cierra tres versos sucesivos e insiste en la ausencia de respuesta."],
    ["Una hoja cuya rama|Un mundo cuyo cielo","Paralelismo","Se repite la secuencia de artículo, sustantivo, relativo y sustantivo. Las dos imágenes muestran algo privado de su apoyo."],
    ["Surtidores de sueño","Metáfora","La imagen convierte el deseo en un impulso que brota. Los apuntes la relacionan con el ciprés de Gerardo Diego."],
    ["Un roce al paso|Una mirada fugaz","Asíndeton","Los gestos se enumeran sin conjunción. Los artículos indefinidos hacen que la escena pueda pertenecer a cualquiera."] ],
  test:[
    ["¿A quién se homenajeó en Sevilla en 1927?","A Góngora","A Machado","A Bécquer","El homenaje conmemoraba el tercer centenario de la muerte de Góngora."],
    ["¿Qué corriente marca Los placeres prohibidos?","Surrealismo","Futurismo","Parnasianismo","Las imágenes del deseo y el verso libre corresponden a su juventud."],
    ["¿Bajo qué título reúne su poesía en 1936?","La realidad y el deseo","Perfil del aire","Las nubes","Revisa y amplía el conjunto en distintas ediciones."],
    ["¿Qué recorrido sigue la angustia en el poema?","Huesos, venas, piel","Piel, venas, huesos","Venas, piel, huesos","El movimiento va desde el interior del cuerpo hasta su superficie."] ]
},
{
  id: "biedma", nombre: "Jaime Gil de Biedma", vida: "1929 – 1990", corriente: "Generación del 50", paginas: [14,15],
  poema: "Píos deseos al empezar el año", libro: "Poemas póstumos · 1968", fuente:"https://xtrapapers.co/papers/caie/igcse/spanish-literature-0488/2006-nov/0488_w06_qp_3.pdf/raw#page=2",
  extra:"https://www.cervantes.es/bibliotecas_documentacion_espanol/creadores/gil_de_biedma_jaime_cronologia.htm",
  entrada: "Tras la Guerra Civil, la poesía arraigada convive con la angustia de la desarraigada. En los cincuenta, la poesía social denuncia las injusticias. Gil de Biedma, del grupo de Barcelona, parte de vivencias cotidianas para hablar del tiempo, la infancia, el amor y la madurez.",
  idea: "Al comenzar el año, el hablante imagina una madurez más tranquila. El giro final pone en duda hasta qué punto puede cumplir su propósito. La reflexión sobre la edad nace de una experiencia reconocible.",
  forma: "El tono de conversación acerca al lector a los propósitos de año nuevo. Una imagen de paisaje organiza el comienzo. El último verso, muy breve, obliga a releer esos buenos propósitos con ironía.",
  comentario: [[15,2]],
  sobreLibro: [[14,1,3],[15,0,2]],
  notaEtapas: "Agrupación para estudiar a partir de sus tres poemarios principales. La libreta ordena el contexto de posguerra por décadas.",
  notaComentario: "La libreta menciona «Píos deseos al empezar el año» y explica la poesía de la experiencia. El análisis del poema que sigue a los apuntes es complementario.",
  etapas: [
    {
      nombre: "Primeros poemas y vida cotidiana", periodo: "Años 50",
      clave: "La memoria personal, la amistad y la vida cotidiana entran en el poema con un tono de conversación.",
      hitos: [
        ["1953","Según sentencia del tiempo","Primeras composiciones en las que el paso del tiempo ya ocupa un lugar central."],
        ["1959","Compañeros de viaje","Ese año se consolida el grupo en el homenaje a Machado en Collioure. Fue el 20.º aniversario de su muerte. La hoja 15 anota 30.º."]
      ]
    },
    {
      nombre: "Amor y conciencia social", periodo: "1960–1966",
      clave: "El poeta combina la intimidad con la mirada crítica sobre su vida y el ambiente social del que procede.",
      hitos: [
        ["1965","En favor de Venus","Los poemas exploran la experiencia del deseo."],
        ["1966","Moralidades","La voz personal se cruza con la crítica de la sociedad y de la propia posición del poeta."]
      ]
    },
    {
      nombre: "Madurez y balance de la vida", periodo: "Desde 1967",
      clave: "La edad y la pérdida de la juventud llevan al poeta a examinar con ironía su propia identidad.",
      hitos: [
        ["1968","Poemas póstumos","En Píos deseos al empezar el año, el hablante imagina cómo quiere vivir la madurez."],
        ["1975","Las personas del verbo","El libro reúne su obra poética."]
      ]
    }
  ],
  otras: [
    ["Poesía y recopilaciones", [
      [1950,"Versos a Carlos Barral"],
      [1953,"Según sentencia del tiempo"],
      [1959,"Compañeros de viaje"],
      [1965,"En favor de Venus"],
      [1966,"Moralidades"],
      [1969,"Colección particular"],
      [1975,"Las personas del verbo"],
      [1988,"Antología personal"]
    ]],
    ["Ensayo, diarios y correspondencia", [
      [1960,"Cántico. El mundo y la poesía de Jorge Guillén"],
      [1974,"Diario del artista seriamente enfermo"],
      [1980,"El pie de la letra"],
      [1991,"Retrato del artista en 1956"],
      [2006,"Leer poesía, escribir poesía"],
      [2010,"El argumento de la obra. Correspondencia (1951–1989)"],
      [2017,"Diarios 1956–1985"]
    ]]
  ],
  fragmentos:true,
  texto:`Pasada ya la cumbre de la vida,
[…]
en los días de sol, pero en invierno inhóspito.
[…]
cuando el tiempo convida […]
[…]
reino de juventud.`,
  recursos:[
    ["la cumbre de la vida","Metáfora","La trayectoria vital se vuelve una montaña. El hablante imagina que ha pasado su punto más alto."],
    ["días de sol, pero en invierno inhóspito","Antítesis","El paisaje cambia con las estaciones y permite imaginar las dos caras de la madurez."],
    ["el tiempo convida","Personificación","El tiempo actúa como un anfitrión que invita al hablante a la reflexión."],
    ["reino de juventud","Ironía","La juventud acaba adueñándose incluso del placer de pensar, justo el refugio que se había reservado para la madurez."] ],
  test:[
    ["¿Con qué grupo se vincula Gil de Biedma?","Barcelona","Madrid","Sevilla","Comparte el entorno universitario y editorial de Barcelona con Carlos Barral."],
    ["¿Qué prima en la poesía social de los cincuenta?","El compromiso y la denuncia","El escapismo aristocrático","La búsqueda de la palabra pura","Los apuntes destacan solidaridad, justicia e igualdad."],
    ["¿Qué acto consolidó al grupo de la experiencia?","El homenaje a Machado en Collioure","El homenaje a Góngora en Sevilla","La fundación de la revista Litoral","Los poetas se reunieron para recordar a Antonio Machado."],
    ["¿Cómo conecta la poesía de la experiencia con el lector?","Parte de vivencias y reflexiona sobre temas universales","Elimina cualquier referencia temporal","Evita la vida cotidiana","La infancia, el amor y la madurez permiten que el lector reconozca experiencias compartidas."] ]
}
];
