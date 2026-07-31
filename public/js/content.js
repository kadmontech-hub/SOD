export const elementDefinitions = [
  { key:'tierra', name:'Tierra', glyph:'◇', color:'#9C7B4D', description:'Materia, cuerpo, límite, estructura y arraigo.' },
  { key:'agua', name:'Agua', glyph:'≈', color:'#2EA9E8', description:'Emoción, memoria, adaptación, vínculo y profundidad.' },
  { key:'viento', name:'Viento', glyph:'≋', color:'#A9E7E4', description:'Pensamiento, palabra, perspectiva, movimiento y posibilidad.' },
  { key:'fuego', name:'Fuego', glyph:'△', color:'#FF735A', description:'Voluntad, transformación, deseo, coraje y dirección.' },
  { key:'eter', name:'Éter', glyph:'Ø', color:'#9A70FF', description:'Conciencia, información, unidad, vacío y origen.' }
];

export const levelDefinitions = [
  { key:'velo', label:'Velo', quantity:12, meaning:'Lo literal, visible, simple y pragmático' },
  { key:'remez', label:'Remez · Eco', quantity:12, meaning:'Insinuación, metáfora y patrones ocultos' },
  { key:'derash', label:'Derash · Patrón', quantity:6, meaning:'Relato, historia, moraleja y narrativa cultural' },
  { key:'sod', label:'SØD · Puerta', quantity:2, meaning:'Revelación mística y arquetípica' },
  { key:'sod2', label:'SØD² · Origen', quantity:1, meaning:'Núcleo primordial y revelación absoluta' }
];

const universeSpecs = [
  ['hablar-con-sod','Hablar con SØD','Conversación reflexiva y contextual con SØD','Ø','#8B5CFF','Convertí una pregunta difusa en una comprensión aplicable.'],
  ['habitos','Hábitos','Prácticas, seguimiento y repetición consciente','↻','#5BE39D','Repetir no es volver al mismo lugar: es integrar otra capa.'],
  ['claridad','Claridad','Preguntas, orden mental y reinterpretación','◉','#00D9FF','Separá hechos, interpretaciones y decisiones.'],
  ['enfoque','Enfoque','Priorización, intención y ejecución','⌖','#247CFF','La atención es una forma de energía dirigida.'],
  ['conocimiento','Conocimiento','Biblioteca, códigos, piezas y aprendizajes','⌘','#D9A95B','La información cambia cuando encuentra contexto.'],
  ['comunidad','Comunidad','Interacción social, eventos, aportes y pertenencia','∞','#FF79C6','La conciencia individual también se prueba en relación.'],
  ['proposito','Propósito','Dirección personal, decisiones y construcción','△','#FF735A','El propósito se reconoce en las decisiones que sostenés.']
];

export const universes = universeSpecs.map((u,index)=>({
  id:`universe-${index+1}`,slug:u[0],title:u[1],shortDescription:u[2],icon:u[3],color:u[4],message:u[5],
  longDescription:`${u[2]}. Este universo propone una experiencia breve de observación, práctica e integración. No busca darte una respuesta prefabricada: busca mejorar la calidad de la pregunta desde la cual decidís.`,
  levelRequired:0,status:'active',
  practices:[
    {title:'Observación',duration:'3 min',instruction:'Nombrá sin explicar qué está ocurriendo ahora.'},
    {title:'Distinción',duration:'5 min',instruction:'Separá el hecho, tu interpretación y la acción posible.'},
    {title:'Integración',duration:'7 min',instruction:'Elegí una decisión pequeña que vuelva visible la comprensión.'}
  ],
  messages:[u[5],'Lo que no se observa suele decidir en silencio.','La comprensión se completa cuando modifica una acción.']
}));

const seedSpecs = [
  ['La atención alimenta aquello que sostiene','No todo lo que aparece merece convertirse en centro.','Elegí hoy una sola prioridad y protegela durante 25 minutos.',['atención','enfoque']],
  ['Nombrar reduce el poder de lo difuso','Una emoción sin nombre ocupa más espacio que una emoción reconocida.','Escribí: “Ahora mismo siento… porque interpreto que…”.',['claridad','emoción']],
  ['El límite también es información','Decir que no revela qué sí estás intentando preservar.','Definí una frontera concreta para las próximas 24 horas.',['límite','dirección']],
  ['La repetición construye identidad','No sos lo que intentás una vez; sos lo que practicás de forma suficiente.','Reducí un hábito a una versión de dos minutos.',['hábito','identidad']],
  ['La realidad percibida no es la realidad completa','Tu mapa puede ser útil sin ser el territorio.','Buscá una interpretación alternativa que también explique los hechos.',['perspectiva','realidad']],
  ['Toda decisión distribuye energía','Elegir algo también es dejar de alimentar otra cosa.','Anotá qué costo aceptás al elegir tu prioridad.',['decisión','energía']],
  ['El silencio no está vacío','Cuando cesa el ruido, aparecen señales antes tapadas por velocidad.','Tomá tres minutos sin estímulos y registrá qué insiste.',['silencio','señal']],
  ['El cuerpo informa antes que el relato','La tensión puede aparecer antes de que la mente admita un conflicto.','Localizá una tensión y preguntá qué decisión está evitando.',['cuerpo','información']],
  ['La claridad sin acción se convierte en decoración','Comprender y no aplicar conserva la estructura anterior.','Convertí una idea en una acción verificable de menos de diez minutos.',['integración','acción']],
  ['La pregunta organiza la búsqueda','Una pregunta pobre puede producir respuestas técnicamente correctas e inútiles.','Reescribí tu problema comenzando por “¿Qué tendría que ser verdad para…?”.',['pregunta','búsqueda']],
  ['La fricción revela diseño','Cuando algo se repite como problema, quizá no falta voluntad sino arquitectura.','Modificá el entorno antes de exigirte más disciplina.',['sistema','fricción']],
  ['La identidad puede actualizarse','Una definición antigua de vos mismo no tiene autoridad automática sobre el presente.','Identificá una frase “yo soy así” y sometela a evidencia actual.',['identidad','cambio']],
  ['Lo urgente ocupa; lo importante orienta','La urgencia trae movimiento, pero no necesariamente dirección.','Reservá un bloque primero para lo importante y después atendé lo urgente.',['prioridad','tiempo']],
  ['La integración necesita descanso','El sistema también procesa cuando deja de producir.','Cerrá una entrada de información una hora antes de dormir.',['descanso','integración']],
  ['El propósito se prueba en lo pequeño','Una gran declaración no compensa decisiones cotidianas contradictorias.','Elegí un gesto mínimo coherente con aquello que decís valorar.',['propósito','coherencia']],
  ['La incertidumbre no impide decidir','No necesitás certeza absoluta; necesitás un próximo paso reversible.','Definí la decisión más pequeña que te dé información nueva.',['incertidumbre','experimento']],
  ['La comunidad amplifica patrones','Las relaciones pueden confirmar, desafiar o transformar una identidad.','Pedí a alguien de confianza una observación concreta, no una opinión general.',['comunidad','feedback']],
  ['Ø no es ausencia: es posibilidad','El vacío previo a una forma contiene más opciones que la forma ya fijada.','Antes de responder, dejá un espacio de tres respiraciones.',['origen','posibilidad']]
];

export const seeds = seedSpecs.map((s,i)=>({id:`seed-${i+1}`,number:i+1,title:s[0],interpretation:s[1],application:s[2],keywords:s[3],glyph:i%5===0?'Ø':elementDefinitions[i%5].glyph,element:elementDefinitions[i%5].key}));

export const libraryItems = [
  {id:'lib-1',type:'Código',title:'Todo es información',description:'Marco inicial para distinguir datos, interpretación y sentido.',duration:'8 min',seedId:'seed-5'},
  {id:'lib-2',type:'Práctica',title:'La pausa entre estímulo y respuesta',description:'Un protocolo breve para recuperar capacidad de elección.',duration:'6 min',seedId:'seed-18'},
  {id:'lib-3',type:'Mapa',title:'Hecho · Interpretación · Acción',description:'Herramienta para ordenar decisiones bajo presión.',duration:'10 min',seedId:'seed-2'},
  {id:'lib-4',type:'Ensayo',title:'La realidad es fractal',description:'Patrones que reaparecen en escalas personales y colectivas.',duration:'14 min',seedId:'seed-11'},
  {id:'lib-5',type:'Audio',title:'Volver al cuerpo',description:'Recorrido guiado para detectar información somática.',duration:'9 min',seedId:'seed-8'},
  {id:'lib-6',type:'Diagrama',title:'Arquitectura de atención',description:'Cómo el entorno compite por la energía disponible.',duration:'12 min',seedId:'seed-1'},
  {id:'lib-7',type:'Práctica',title:'Diseñar una versión mínima',description:'Transformar intención en comportamiento ejecutable.',duration:'7 min',seedId:'seed-4'},
  {id:'lib-8',type:'Código',title:'Ø: puerta y origen',description:'Vacío, interrupción y posibilidad antes de la forma.',duration:'11 min',seedId:'seed-18'}
];

export const journeyDays = Array.from({length:14},(_,i)=>({
  day:i+1,
  title:['Observar','Nombrar','Separar','Respirar','Elegir','Limitar','Repetir','Revisar','Soltar','Escuchar','Reordenar','Actuar','Integrar','Originar'][i],
  question:[
    '¿Qué está ocurriendo sin agregar todavía una explicación?',
    '¿Qué emoción o tensión necesita un nombre preciso?',
    '¿Qué es hecho y qué es interpretación?',
    '¿Qué cambia cuando no respondés inmediatamente?',
    '¿Cuál es la decisión que más información produciría?',
    '¿Qué necesitás dejar afuera para proteger lo esencial?',
    '¿Qué versión mínima podrías sostener?',
    '¿Qué patrón apareció más de una vez?',
    '¿Qué definición ya no describe tu presente?',
    '¿Qué señal está quedando debajo del ruido?',
    '¿Qué parte del entorno está diseñando tu conducta?',
    '¿Qué comprensión puede convertirse hoy en una acción?',
    '¿Qué aprendiste sobre tu manera de decidir?',
    '¿Qué querés crear desde este nuevo punto de observación?'
  ][i],
  practice:['Registro sin juicio','Mapa emocional','Tres columnas','Tres respiraciones','Paso reversible','Frontera de 24 h','Hábito de 2 min','Revisión de patrones','Desidentificación','Silencio activo','Diseño de entorno','Acción de 10 min','Síntesis escrita','Declaración de origen'][i]
}));

export function createElementPieces(){
  const result=[];
  for(const element of elementDefinitions){
    let number=1;
    for(const level of levelDefinitions){
      for(let i=0;i<level.quantity;i++){
        result.push({
          id:`${element.key}-${number}`,number,element:element.key,elementName:element.name,level:level.key,levelLabel:level.label,
          title:`${element.name} ${String(number).padStart(2,'0')}`,
          phrase:`${level.meaning}: una lectura de ${element.name.toLowerCase()} en movimiento.`,
          interpretation:`Esta pieza trabaja ${element.description.toLowerCase()} desde el nivel ${level.label}. Su función es abrir una lectura, no cerrar una doctrina.`,
          practicalApplication:`Observá durante el día dónde aparece el patrón ${number}. Registrá una situación, una interpretación y una acción posible.`,
          concept:`Código ${element.glyph}${String(number).padStart(2,'0')}`,
          shortDescription:`Pieza ${number} de 33 · ${level.label}`,
          palette:[element.color,'#030711','#F3F7FB'],symbol:element.glyph,geometricMotif:['círculo','espiral','retícula','eje','fractura'][number%5],
          keywords:[element.key,level.key,'información','integración'],edition:'Genesis',rarity:level.key==='sod2'?'Origen':level.key==='sod'?'Puerta':level.key==='derash'?'Patrón':'Base',supply:null,status:'available'
        });
        number++;
      }
    }
  }
  return result;
}

export const elementPieces=createElementPieces();
export const dailyFallback={message:'No necesitás comprenderlo todo hoy. Necesitás percibir con honestidad qué información ya está pidiendo una decisión.',key:'OBSERVAR → NOMBRAR → INTEGRAR'};
