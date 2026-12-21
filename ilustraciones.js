const pictureSegments = new Intl.Segmenter("ja",{granularity:"grapheme"});
const pictogramPositions = new Map(minnaPictograms.map((symbol,index) => [symbol,index]));
const hasKanji = text => /[\p{Script=Han}々]/u.test(text);

const trainPictures = {
  local: [0,[1,1,1,1,1],"Tren verde con todas las estaciones marcadas como paradas."],
  express: [1,[1,0,1,0,1],"Tren lila. Se detiene en la primera, la tercera y la última estación."],
  limited: [2,[1,0,0,0,1],"Tren dorado. En este ejemplo solo se detiene en los extremos."],
  bullet: [3,[],"Tren blanco y azul con un morro largo y puntiagudo."],
  electric: [0,[],"Tren de pasajeros conectado a una línea eléctrica."],
  metro: [-1,[],"Tren entrando por la boca de un túnel bajo los edificios."]
};

const counters = {
  people1: ["🧍",1,"Una persona.","Imagina que la raya de 一 equivale a un asiento ocupado por una persona (人). En este caso, las dos partes se leen juntas de forma especial."],
  people2: ["🧍",2,"Dos personas.","Imagina las dos rayas de 二 como dos asientos, uno para cada persona (人). La lectura de este par es especial, igual que la de una sola persona."],
  people: ["🧍",3,"Tres personas en fila.","Imagina que cada figura ocupa una casilla. Coloca 人 después del número para indicar que cuentas personas. Uno y dos tienen lecturas especiales."],
  machines: ["🚙🖨️",2,"Un auto y una impresora en dos casillas.","Imagina que cada vehículo o máquina tiene su propia base (台). Cuenta una base por silueta."],
  flat: ["📄",3,"Tres hojas en tres casillas.","Imagina una hoja, foto o plato en cada casilla plana. Acuérdate de 枚 al ir contando una superficie por casilla."],
  cup: ["☕",2,"Una taza servida y una segunda taza ofrecida.","杯 cuenta tazas, vasos y su contenido. 一杯 es いっぱい, 二杯 es にはい y 三杯 es さんばい."],
  times: ["🔁",3,"El mismo giro se repite tres veces.","Imagina que el trazo de 回 encierra una vuelta. Cada vez que completas otra vuelta, sumas una repetición."],
  manyTimes: ["🔁",5,"Una vuelta repetida varias veces.","何 pregunta «cuántas» y 回 cuenta repeticiones. Con も, 何回も significa «muchas veces»."],
  once: ["🔁",1,"Una sola vuelta.","Imagina una sola raya (一) por cada ocasión (度). En el dibujo, marcas solo una vuelta."],
  never: ["🔁",0,"Ninguna vuelta, marcado con cero.","一度も va con una forma negativa para expresar «ni una sola vez»."],
  durationHours: ["🕒",2,"Dos relojes en dos casillas.","Imagina que entre (間) dos marcas del reloj transcurre un tramo de tiempo (時). El intervalo es la parte que estás contando."],
  durationWeeks: ["🗓️",2,"Dos semanas en dos páginas de calendario.","Imagina una página por semana (週) y una llave que abarca todo el intervalo (間) entre el inicio y el final."],
  durationMonths: ["🗓️",3,"Tres páginas de calendario.","Imagina varias páginas de mes (月) puestas en fila. Cuenta cuántas transcurren en lugar de señalar una página concreta del calendario."],
  durationYears: ["🗓️",2,"Dos años, cada uno en su calendario.","Imagina que cada agenda entera representa un año (年). Cuando hablas de duración, cuenta cuántas agendas pasaron."],
  itemsQuestion: ["🍎","?","Manzanas junto a un signo de interrogación.","Usa いくつ para preguntar cuántos objetos hay con el contador general つ."],
  itemsRange: ["🍎","2–3","Dos o tres objetos dibujados en casillas.","Coloca dos números seguidos antes de un contador para expresar una cantidad aproximada."],
  daysRange: ["🗓️","2–3","Dos o tres días en casillas del calendario.","Imagina que en el calendario estás dejando margen para dos o tres casillas (日). Los dos números seguidos proponen una duración aproximada."],
  meter: ["📏",3,"Tres tramos de una regla.","メートル se escribe en katakana. Cuenta la longitud en metros: ３メートル."],
  ordinal: ["🏁",3,"Tres turnos numerados en una fila.","Imagina que le cuelgas una etiqueta a la posición que ocupa cada persona en la fila. Esa es la idea de 番."],
  ordinalEye: ["🟣",3,"Tres marcas numeradas con la tercera resaltada.","Imagina que 目 es el ojo que se fija en una marca concreta de la fila. Después del contador, señala la posición."],
};

const standaloneNotes = {
  "11-27":"切 es «cortar» y 手 es «mano». Para memorizar 切手 imagina separar un sello perforado con la mano, antes de pegarlo en el sobre.",
  "12-8":"暖 aparece con el radical 日 y se usa para clima o ambiente cálido. 温 aparece con 氵, agua, y se usa para algo tibio al tacto, como una taza.",
  "16-3":"乗 es «subir a un vehículo» y 換 es «cambiar una cosa por otra». La escena muestra el cambio de una línea a otra.",
  "22-12":"眼 significa «ojo» y 鏡, «espejo». Para memorizar 眼鏡, imagina las dos lentes delante de los ojos.",
  "23-17":"信 alude a un mensaje o señal y 号 a una señal o número. Juntos forman la palabra del semáforo."
};

const positionPictures = {
  above: [2,0,2,1,"Un gato arriba de una caja."],
  under: [2,2,2,1,"Un gato debajo de una caja."],
  front: [2,2,2,1,"El gato está delante de la caja, en primer plano."],
  behind: [2,1,2,1,"El gato asoma por detrás de una caja."],
  right: [4,1,2,1,"El gato está a la derecha de una caja."],
  left: [0,1,2,1,"El gato está a la izquierda de una caja."],
  inside: [2,1,2,1,"El gato aparece dentro de una caja."],
  outside: [4,1,1,1,"El gato está fuera de la caja, separado de ella."],
  beside: [3,1,2,1,"El gato está pegado al lado de la caja."],
  near: [3,1,1,1,"El gato está cerca de la caja."],
  between: [2,1,0,1,"El gato está en medio de dos cajas."]
};

const calendarKinds = {
  day: ["☀️",5], week: ["🗓️",3], month: ["🗓️",3], year: ["🎆",3]
};
const numeralPictures = {thousand:"1.000",tenThousand:"10.000",hundredMillion:"100.000.000",hour:"3:00",minute:"3:05"};

// The atlas cells follow the vocabulary IDs in reading order, 16 per sheet.
const minnaLessonTwoDescriptions = [
  "La persona que habla señala la taza que tiene junto al pecho.",
  "La persona que habla señala la taza que sostiene su interlocutora.",
  "Dos personas señalan una taza que está lejos de ambas.",
  "Quien habla toca el libro rosa que tiene delante.",
  "Quien habla indica el libro rosa que está junto a la otra persona.",
  "Dos personas señalan un libro rosa que está lejos, en un estante.",
  "Un libro de tapa dura descansa entreabierto sobre una mesa.",
  "Una mano consulta un diccionario abierto con columnas y pestañas.",
  "Una revista abierta muestra una doble página de moda.",
  "Un periódico doblado muestra columnas de noticias.",
  "Un cuaderno abierto tiene espiral y hojas rayadas.",
  "Una mano abre una agenda de bolsillo con una cuadrícula semanal.",
  "Una persona entrega su tarjeta de visita con las dos manos.",
  "Una mano sostiene una tarjeta de plástico con chip.",
  "Un lápiz de madera muestra la punta de grafito y un borrador.",
  "Un bolígrafo traza una línea de tinta azul.",
  "Una mano presiona el botón de un portaminas junto a sus minas de repuesto.",
  "Una llave metálica está unida a un aro.",
  "Un reloj de pared tiene dos manecillas.",
  "Un paraguas rosa abierto protege de la lluvia.",
  "Una persona recoge un bolso de asas y correa.",
  "Una mano sostiene un disco compacto brillante junto a su caja.",
  "Un televisor muestra un paisaje.",
  "Una radio tiene una rejilla, un dial y una antena.",
  "Una cámara fotográfica con lente y correa descansa sobre una mesa.",
  "Una computadora de escritorio tiene pantalla, teclado y ratón.",
  "Un automóvil azul está estacionado en la calle.",
  "Un escritorio de madera tiene cajones y una lámpara.",
  "Una silla de madera tiene un cojín rosa.",
  "Una barra de chocolate abierta deja ver varios trozos.",
  "Una taza de café humea junto a unos granos.",
  "Una persona que vuelve de viaje entrega un regalo junto a su equipaje.",
  "Una estudiante usa auriculares y un libro con banderas del Reino Unido y Estados Unidos.",
  "Una estudiante usa auriculares y un libro con la bandera de Japón.",
  "Tres libros de idiomas tienen banderas distintas y globos de diálogo.",
  "Una persona se pregunta qué hay dentro de la bolsa.",
  "Una persona sonríe y asiente para confirmar lo que dice su interlocutor.",
  "Una persona levanta tímidamente la mano para llamar la atención en recepción.",
  "Una persona abre mucho los ojos, sorprendida por lo que acaba de oír.",
  "Una anfitriona ofrece una taza a su invitada.",
  "Una persona agradece con una reverencia que le hayan devuelto su bufanda.",
  "Una persona escucha una explicación y muestra que ya entendió.",
  "Una persona niega con la cabeza e indica el bolso correcto.",
  "Una persona descubre una llave en el suelo y la señala.",
  "Una persona que acaba de incorporarse a una oficina saluda a quien la va a guiar.",
  "Dos personas que se acaban de conocer se corresponden con una reverencia."
];

const minnaLessonThreeDescriptions = [
  "Una persona señala una baldosa rosa junto a sus propios pies.",
  "Una persona señala la baldosa rosa que está junto a su interlocutor.",
  "Dos personas miran hacia una baldosa rosa al fondo del pasillo.",
  "Una visitante busca una sala en un plano del edificio.",
  "La recepcionista invita a acercarse al paso que queda junto a ella.",
  "La recepcionista indica el paso que queda junto a la otra persona.",
  "La recepcionista muestra el camino hacia un arco lejano.",
  "Una visitante pregunta cuál de los dos pasillos debe tomar.",
  "Una profesora está frente a una pizarra y varias filas de pupitres.",
  "Varias personas almuerzan con bandejas en un salón con muchas mesas.",
  "Varias personas trabajan frente a sus computadores, rodeadas de archivadores.",
  "Un grupo conversa alrededor de una mesa con cuadernos y una pizarra.",
  "Una persona recibe a una visitante detrás de un mostrador con timbre.",
  "El espacio de entrada de un hotel tiene sofás y ventanales.",
  "Un espacio privado con cama y ventana.",
  "Una puerta con un pictograma sanitario está junto a un lavamanos.",
  "Una persona sube a pie por unos peldaños con baranda.",
  "Una persona espera junto a unas puertas metálicas y un panel de botones.",
  "Una persona sube por unos peldaños móviles entre dos pasamanos.",
  "Una persona introduce una moneda en una máquina llena de bebidas.",
  "Una persona habla con un auricular conectado por un cable.",
  "Una persona señala en un globo el lugar de donde viene.",
  "Varias personas entran a trabajar en un edificio comercial.",
  "Una persona llega a una casa acogedora y la saludan desde la puerta.",
  "Un par de zapatos marrones está sobre un exhibidor.",
  "Una prenda lila anudada descansa junto al cuello de una camisa.",
  "Una botella y una copa con una bebida roja están sobre un banco.",
  "Una persona atiende detrás del mostrador de una sección de la tienda.",
  "Un corte del edificio muestra un cuarto por debajo del nivel de la calle.",
  "Un edificio muestra los números de sus niveles con uno resaltado.",
  "Una persona mira el directorio para averiguar en qué nivel queda su destino.",
  "Unas monedas japonesas acompañan una etiqueta con el símbolo ¥.",
  "Una persona señala una etiqueta de precio con un signo de interrogación.",
  "Una moneda plateada muestra el número 100.",
  "Un billete marca 1.000.",
  "Un billete marca 10.000.",
  "Una persona levanta la mano para llamar discretamente la atención de quien atiende.",
  "Una persona sonríe y hace una inclinación breve al recibir el cambio.",
  "Una persona saluda con una reverencia a una clienta que entra a la tienda.",
  "Un vendedor levanta una corbata para que una clienta pueda verla de cerca.",
  "Una persona pasa de considerar unas opciones a fijarse en otro estante.",
  "Una clienta señala el producto que el vendedor va a empacar.",
  "El Coliseo de Roma y una bandera verde, blanca y roja.",
  "El Cervino sobre un pueblo alpino y una bandera roja con cruz blanca.",
  "La torre Eiffel y una bandera azul, blanca y roja."
];

const minnaLessonTwoKanjiNotes = {
  "2-7":"Busca la línea pequeña cerca de la raíz de 木. Imagina que marca el origen de todas las páginas que ves en la escena.",
  "2-8":"Imagina que una palabra del discurso (辞) se queda congelada justo donde alguien la escribió (書).",
  "2-9":"Imagina muchos temas mezclados (雑) que terminan reunidos en una sola publicación escrita (誌).",
  "2-10":"Imagina que escuchas (聞) algo nuevo (新) y al instante esas novedades llenan columnas de tinta.",
  "2-12":"Imagina que tu mano (手) va anotando compromisos en un pequeño registro (帳) que siempre lleva consigo.",
  "2-13":"Imagina que, al presentarte, clavas con un alfiler (刺) tu nombre (名) para que el otro lo recuerde.",
  "2-15":"Imagina un pincel (筆) que cambia sus cerdas por una punta gris y pesada como el plomo (鉛).",
  "2-19":"Imagina que cada tic cuenta (計) un trocito de tiempo (時).",
  "2-20":"Imagina que el trazo de arriba es un techo inclinado. Debajo se apiñan cuatro personas para esquivar la lluvia.",
  "2-27":"Imagina las dos líneas horizontales como ruedas vistas de frente, unidas por el eje vertical.",
  "2-28":"Imagina una tablita de madera (木) apoyada en unas patas que toman la forma de 几.",
  "2-32":"Imagina que una tierra lejana (土) produce algo (産) que termina en tu maleta.",
  "2-33":"Imagina que los globos de palabras (語) del libro salen de la bandera británica (英) del dibujo.",
  "2-34":"Imagina que el sol (日) sale en el origen (本) y de él brotan globos de palabras (語).",
  "2-35":"En 語, 言 recuerda el habla. Imagina que el nombre de un país recibe al final un globo de diálogo.",
  "2-36":"Imagina que una persona (亻) ve algo que no reconoce y abre la boca (口 dentro de 可) para preguntar.",
  "2-43":"Imagina dos huellas (辶) que parten juntas y de pronto toman caminos distintos (違).",
  "2-45":"Imagina que entras en un mundo nuevo (世) y una conversación (話) con alguien de allí te ayuda a entrar en confianza.",
  "2-46":"Imagina que una petición nace de un deseo (願) y que lo expresas con respeto al estrechar un vínculo."
};

const minnaLessonTwoUsage = {
  "2-1":"Señala algo al alcance de quien habla. Puede ocupar el lugar del sustantivo.",
  "2-2":"Señala algo junto a quien escucha. Puede ocupar el lugar del sustantivo.",
  "2-3":"Señala algo lejos de ambas personas. Puede ocupar el lugar del sustantivo.",
  "2-4":"Va justo antes de un sustantivo. Lo señalado está cerca de quien habla.",
  "2-5":"Va justo antes de un sustantivo. Lo señalado está cerca de quien escucha.",
  "2-6":"Va justo antes de un sustantivo. Lo señalado está lejos de ambas personas.",
  "2-32":"Llévalo al volver de un viaje o de una visita. お hace que la expresión suene más cortés.",
  "2-35":"Prueba a colocarlo después del nombre de un país cuando cuentes qué estudias en un curso de idiomas.",
  "2-36":"Puedes usarlo en la estructura これは…ですか para preguntar por un objeto que no reconoces.",
  "2-37":"Úsalo como reacción breve cuando la otra persona acaba de identificar bien algo. Con です suena más cortés.",
  "2-38":"Sirve para iniciar la conversación con alguien, por ejemplo cuando te acercas a recepción y la persona aún no te ha visto.",
  "2-39":"Reacción espontánea a algo que te acaban de decir y que no esperabas.",
  "2-40":"Puede acompañar un gesto, como acercar una taza, ceder el turno o abrirle la puerta a una visita.",
  "2-41":"Se dice después de recibir algo o cuando alguien ya hizo algo por ti. ございます añade cortesía y どうも da énfasis.",
  "2-42":"Se dice al recibir información nueva durante una conversación. Con entonación ascendente puede sonar a confirmación.",
  "2-43":"Se usa para corregir una identificación o afirmación equivocada. ます mantiene un tono cortés.",
  "2-44":"Se te escapa al darte cuenta de algo, por ejemplo cuando ves en el suelo lo que estabas buscando.",
  "2-45":"Puedes decirlo al incorporarte a un equipo o al conocer a alguien que te acompañará durante un tiempo. Se refiere a la relación que empieza.",
  "2-46":"Se usa como respuesta cuando la otra persona cierra una presentación con よろしく. こちらこそ hace recíproco el gesto."
};

const minnaLessonThreeKanjiNotes = {
  "3-9":"Imagina que alguien enseña (教) dentro de cuatro paredes (室), con una pizarra al fondo.",
  "3-10":"Imagina un gran salón (堂) donde todos dejan lo que están haciendo para comer (食).",
  "3-11":"Piensa en un asunto pendiente (事) que te lleva a cumplir una tarea (務) en un lugar concreto (所).",
  "3-12":"Imagina que varias personas se reúnen (会) a deliberar (議) detrás de la puerta de una misma sala (室).",
  "3-13":"Imagina que alguien recibe (受) tu nombre al llegar y te coloca (付) una credencial.",
  "3-15":"Imagina que una parte (部) de la casa queda detrás de una cubierta (屋), reservada para ti.",
  "3-50":"Para recordar esta forma cortés, primero imagina tu mano (手) y luego el agua que usas para lavarla (洗).",
  "3-17":"Imagina varios niveles (階) unidos por peldaños (段), como en el dibujo.",
  "3-20":"Se mueve (動) por sí sola (自). Imagina que, al pagar, la máquina (機) vende (売) y despacha el producto (販) sin que nadie la atienda.",
  "3-21":"Imagina una corriente eléctrica (電) que lleva una conversación (話) hasta otra persona.",
  "3-22":"Imagina que el marco de 国 delimita un mapa y que dentro guardas una pequeña joya (玉) que representa tu lugar de origen.",
  "3-23":"Imagina a la gente que se reúne (会) cada mañana para trabajar como una organización (社).",
  "3-25":"Imagina que el cuero (革) cambia de forma (化) al ajustarse a tu pie.",
  "3-28":"Imagina un espacio (場) del almacén en el que alguien se dedica a vender (売) un tipo de producto.",
  "3-29":"Traza una línea en el suelo (地) e imagina que las escaleras siguen por debajo (下).",
  "3-30":"Imagina que 阝 es la subida y que, cada vez que la recorres, llegas a otro nivel de lo que ves en el dibujo.",
  "3-31":"Imagina que miras los números del panel y combinas la pregunta (何) con el nivel del edificio (階).",
  "3-32":"Imagina que al ver el marco de 円 en una etiqueta piensas en el contorno redondo de las monedas del dibujo.",
  "3-34":"Busca el trazo 一 sobre la forma de 白. Imagina que esa raya es la ranura de la alcancía y que por ahí entra la moneda de la tarjeta.",
  "3-35":"Busca el trazo inclinado sobre 十. Imagina que es la mano que desliza el billete rosa por encima de la caja.",
  "3-36":"Imagina que el primer trazo es el borde del billete y que los trazos curvos de abajo forman el pliegue al guardarlo.",
  "3-40":"Imagina un ojo (目) sobre unas piernas (儿) que se acercan al mostrador para mirar mejor lo que sostiene el vendedor (見)."
};

const minnaLessonThreeUsage = {
  "3-1":"Lo señalado está junto a quien habla.",
  "3-2":"Lo señalado está cerca de quien escucha.",
  "3-3":"Lo señalado queda lejos de las dos personas.",
  "3-4":"Úsalo cuando buscas algo en un plano o necesitas ubicar un lugar.",
  "3-5":"Gesto cortés para guiar a alguien hacia un lugar cercano a ti.",
  "3-6":"Gesto cortés hacia el lugar que queda del lado de la otra persona.",
  "3-7":"Gesto cortés para indicar un lugar lejos de ambas personas.",
  "3-8":"Sirve para preguntar cortésmente por una dirección o por una opción entre dos.",
  "3-14":"Se refiere al espacio de entrada del edificio, por ejemplo donde están los sofás. El mostrador donde te atienden se llama 受付.",
  "3-22":"Con お se usa al preguntarle con cortesía a alguien de dónde viene.",
  "3-30":"Va después de un número al hablar de un edificio.",
  "3-31":"Útil al mirar un directorio o al entrar a un ascensor.",
  "3-33":"Úsalo con el vendedor al preguntar por el precio de un producto.",
  "3-37":"Puedes decirlo para llamar la atención antes de preguntar en un local.",
  "3-38":"Funciona después de un gesto pequeño, como recibir el cambio, cuando la conversación es breve.",
  "3-39":"Lo dice quien atiende el negocio cuando llega una visita o un cliente.",
  "3-40":"Se usa cuando quieres examinar un producto que tiene el vendedor.",
  "3-41":"Introduce lo que decides o propones a partir de lo que se acaba de decir.",
  "3-42":"Úsalo para pedir el artículo que ya escogiste."
};

const minnaLessonFourDescriptions = [
  "Una persona en pijama se sienta en el borde de la cama al amanecer.",
  "Una persona duerme de lado bajo una manta lila.",
  "Una persona usa un computador en la oficina.",
  "Una persona se relaja en una silla del parque.",
  "Una estudiante toma apuntes con un libro abierto.",
  "Una persona cierra el cuaderno junto a una lista con todas las casillas marcadas.",
  "Varias plantas de una tienda muestran ropa y artículos para el hogar.",
  "Un edificio tiene ventanillas de atención y un emblema con una moneda.",
  "Hay un buzón rojo junto a la entrada y paquetes detrás de una ventanilla.",
  "Estanterías de libros rodean unas mesas de lectura.",
  "Una persona observa varios cuadros colgados en una galería.",
  "Una persona mira su reloj de pulsera.",
  "Un reloj digital marca las siete en punto.",
  "Un reloj digital marca las siete y quince.",
  "Un reloj marca las siete y treinta junto a un semicírculo.",
  "Una persona mira el reloj junto a un signo de interrogación.",
  "Un temporizador de cocina muestra un signo de interrogación.",
  "Un reloj marca las ocho junto a un desayuno iluminado por el sol.",
  "Un reloj marca las tres junto al té de la tarde.",
  "Una persona abre las cortinas y deja entrar la luz del amanecer.",
  "El sol está alto sobre una comida al aire libre.",
  "Las ventanas de la ciudad empiezan a iluminarse bajo un cielo violeta.",
  "En el calendario se retroceden dos casillas desde la fecha actual.",
  "En el calendario se retrocede una casilla desde la fecha actual.",
  "La fecha actual está resaltada en el centro del calendario.",
  "En el calendario se avanza una casilla desde la fecha actual.",
  "En el calendario se avanzan dos casillas desde la fecha actual.",
  "La fecha actual aparece junto a una taza de desayuno y la luz del amanecer.",
  "La fecha actual aparece junto a una ventana con luna y luces nocturnas.",
  "Un día marcado en el calendario acompaña una taza de té y un libro.",
  "Una persona come de su lonchera en una terraza durante una pausa.",
  "Varias personas contestan una prueba en pupitres separados.",
  "Un grupo de trabajo conversa alrededor de una mesa.",
  "Varias personas ven una proyección en una sala de cine.",
  "Tres escenas sucesivas muestran la misma taza al amanecer.",
  "Tres escenas sucesivas muestran la misma lámpara encendida de noche.",
  "Las siete casillas de una semana están marcadas.",
  "Una luna creciente acompaña la primera casilla de la semana.",
  "Una fogata acompaña la segunda casilla de la semana.",
  "Una gota de agua acompaña la tercera casilla de la semana.",
  "Un árbol acompaña la cuarta casilla de la semana.",
  "Unas monedas de oro acompañan la quinta casilla de la semana.",
  "Una planta recién brotada acompaña la sexta casilla de la semana.",
  "Un sol acompaña la séptima casilla de la semana.",
  "Una persona mira un calendario semanal con un signo de interrogación.",
  "Una línea de tiempo resalta el punto del que parte la flecha.",
  "Una línea de tiempo resalta el punto donde se detiene la flecha.",
  "Un cuaderno y un lápiz aparecen unidos por un signo de suma.",
  "Una persona escucha con empatía a un compañero agotado.",
  "La placa de una puerta muestra el número doce.",
  "Una persona mira varios casilleros numerados junto a un signo de interrogación.",
  "Una persona indica el lugar que queda del lado de su interlocutor."
];

const minnaLessonFourKanjiNotes = {
  "4-1":"Imagina que tus pies tocan el piso y te pones en marcha (走). Esa es la pista visual que puedes buscar dentro de 起.",
  "4-2":"Busca el techo 宀 en 寝. Imagina que, debajo de él, alguien se acurruca bajo la manta cuando apaga la lámpara.",
  "4-3":"Imagina que una persona (亻) se pone en movimiento (動) para ponerse al día con sus tareas.",
  "4-4":"Imagina a una persona (亻) que se recuesta un momento junto a un árbol (木).",
  "4-5":"Imagina que haces un esfuerzo (勉) con el libro abierto y, a medida que practicas, lo que sabes se vuelve más firme (強).",
  "4-6":"Imagina un hilo (糸) que se acaba al cerrar el cuaderno. Busca esa forma a la izquierda de 終.",
  "4-8":"Imagina monedas de plata (銀) que llegan y salen por los caminos (行) hacia las ventanillas del dibujo.",
  "4-9":"Imagina que una carta (郵) viaja con un envío (便) y llega a una oficina (局) con un buzón rojo en la entrada.",
  "4-10":"Imagina un edificio (館) que guarda planos e ilustraciones (図) junto con páginas escritas (書).",
  "4-11":"Imagina un edificio (館) en el que lo bello (美) toma forma gracias a la técnica (術) de cada artista.",
  "4-12":"Piensa en 今 como una señal que cae justo sobre el instante en que miras el reloj.",
  "4-13":"Busca el sol (日) a la izquierda de 時. Imagina que su sombra, como una manecilla, te marca cada vuelta importante del reloj.",
  "4-14":"Busca la cuchilla 刀 debajo de 八. Imagina que divide la vuelta del reloj en pedacitos.",
  "4-15":"Imagina que la barra de 半 divide el reloj en dos partes y la manecilla alcanza justo esa línea.",
  "4-16":"Imagina que señalas el reloj (時) y levantas la vista para preguntar qué (何) señala la manecilla corta.",
  "4-17":"Imagina que cubres la cifra de los trocitos (分) del reloj y preguntas cuántos (何) han pasado.",
  "4-18":"Sitúa el mediodía (午) como una raya. Delante de ella (前), imagina la taza del desayuno.",
  "4-19":"Usa la misma raya del mediodía (午). Detrás (後) queda la taza de la tarde.",
  "4-20":"Busca 日 y 月 juntos en 朝. Imagina que sale el primer sol mientras la luna aún se alcanza a ver.",
  "4-21":"Busca el sol (日) en la parte de abajo de 昼 e imagina que en el dibujo ya está tan alto que casi no deja sombra.",
  "4-22":"En 晩, imagina el sol (日) que se va y deja que las ventanas se enciendan. En 夜, piensa en una figura que camina bajo el cielo oscuro.",
  "4-29":"Junta el instante actual (今) con el cielo que oscurece (晩). Imagina que esa noche cae sobre la fecha marcada en tu calendario.",
  "4-30":"Imagina que una persona (亻) apunta en el calendario un día para sentarse bajo un árbol (木).",
  "4-31":"Junta el sol alto (昼) con una pausa (休). Imagina que cierras el computador y abres la lonchera.",
  "4-32":"Imagina que la prueba (試) tiene una respuesta en cada pupitre y que alguien las comprueba (験) después.",
  "4-33":"Imagina que las personas se juntan (会) alrededor de una mesa y empiezan a deliberar (議).",
  "4-34":"Imagina una imagen dibujada (画) que se proyecta (映) en una pantalla oscura.",
  "4-35":"Imagina que el amanecer (朝) repite la misma escena del desayuno en cada casilla (毎).",
  "4-36":"Imagina que se enciende la misma lámpara al anochecer (晩), una vez por cada casilla (毎).",
  "4-37":"Imagina un sol (日) idéntico en cada casilla (毎) del calendario.",
  "4-38":"Imagina que la luna (月) pone su sello en una casilla del calendario semanal (曜日).",
  "4-39":"Busca llamas en 火 e imagina que una fogata deja su marca en la casilla que lleva 曜日.",
  "4-40":"Imagina que una gota (水) cae y deja una marca redonda sobre la casilla de 曜日.",
  "4-41":"Imagina que las ramas de un árbol (木) dan sombra a una casilla del calendario semanal (曜日).",
  "4-42":"Imagina que dejas una moneda de metal (金) encima de una casilla marcada con 曜日.",
  "4-43":"Imagina que de la tierra (土) brota una plantita justo encima de una casilla de 曜日.",
  "4-44":"Imagina el sol (日) iluminando de lleno una casilla del calendario semanal (曜日).",
  "4-45":"Imagina que hay siete casillas en la semana (曜日), y que señalas el tablero para preguntar cuál (何) toca.",
  "4-49":"Imagina un cambio (変) que se hace tan grande (大) que una persona necesita sentarse a contárselo a otra.",
  "4-50":"Imagina que una posición en la fila (番) deja su marca (号) en una placa atornillada a la puerta.",
  "4-51":"Imagina que tienes varios lugares numerados (番) enfrente y preguntas cuál (何) te corresponde."
};

const minnaLessonFiveDates = [1,2,3,4,5,6,7,8,9,10,14,20,24];
const minnaLessonFiveRoutes = {"5-57":"local","5-58":"express","5-59":"limited"};

const minnaLessonFiveDescriptions = [
  "Una persona se aleja caminando hacia su destino.",
  "Una persona se acerca a quien la espera.",
  "Una persona regresa a la puerta de su casa.",
  "Varios estudiantes llegan a un edificio escolar.",
  "Entre los pasillos de una tienda hay cestas de frutas y verduras.",
  "Unas puertas de acceso reciben a los viajeros antes del andén.",
  "Una aeronave de pasajeros vuela entre las nubes.",
  "Una embarcación de pasajeros cruza el agua.",
  "Un tren de pasajeros lleva un pantógrafo conectado a los cables sobre las vías.",
  "Un tren circula por un túnel bajo las calles.",
  "Un tren blanco con franja azul y un morro puntiagudo circula por una vía elevada.",
  "Un autobús azul espera junto a una parada.",
  "Un automóvil con una luz en el techo espera en el borde de la calle.",
  "Una bicicleta lila tiene dos ruedas, pedales y una cesta.",
  "Dos zapatos avanzan a pie por la acera.",
  "Una sola persona está de pie con los brazos a los lados.",
  "Dos amigos con mochilas conversan y se ríen.",
  "Un joven con suéter lila aparece de frente.",
  "Una joven con chaqueta rosa aparece de frente.",
  "Dos adultos y un niño se sientan juntos en el sofá.",
  "Una persona con maleta espera sola en un banco.",
  "Se resalta la fila anterior a la semana de referencia.",
  "Se resalta la fila central del calendario de semanas.",
  "Se resalta la fila que sigue a la semana de referencia.",
  "Se resalta el mes anterior a la página central.",
  "Se resalta el mes de la página central.",
  "Se resalta el mes que sigue a la página central.",
  "Se resalta el año anterior al que está en el centro.",
  "Se resalta el año que está en el centro.",
  "Se resalta el año que sigue al que está en el centro.",
  "Una agenda anual muestra 2026 sobre sus cuadrículas.",
  "Un signo de interrogación señala que falta elegir un año.",
  "Un calendario marca el número del mes encima de las fechas.",
  "Un signo de interrogación ocupa el lugar del número del mes.",
  ...minnaLessonFiveDates.map(day => "Una hoja de calendario destaca el día " + day + "."),
  "Una cuadrícula mensual muestra varios días sin marcar.",
  "Un signo de interrogación señala una casilla del mes.",
  "Dos personas intentan acordar un momento mirando un calendario y un reloj.",
  "Hay velas encendidas sobre un pastel y varias personas celebran.",
  "Una persona asiente mientras escucha a su compañero.",
  "Una viajera agradece con una reverencia después de recibir ayuda.",
  "Una persona responde con una sonrisa al agradecimiento de otra.",
  "Sobre el andén cuelga un letrero con el número dos.",
  "Una persona espera al tren que se acerca al andén.",
  trainPictures.local[2],
  trainPictures.express[2],
  trainPictures.limited[2],
  "Una persona con maleta espera bajo el letrero de la vía número tres."
];

const minnaLessonFiveKanjiNotes = {
  "5-1":"Imagina un cruce (行) que recorres alejándote del punto desde el que se cuenta el viaje.",
  "5-2":"Imagina que las líneas de 来 son un camino por el que alguien se acerca hasta donde tú estás.",
  "5-3":"Fíjate en 帰 y en el cepillo 帚 de su lado derecho. Imagina que la entrada de tu casa acaba de barrerse para cuando regreses.",
  "5-4":"Junta a quien aprende (学) con el lugar de estudio (校). Imagina a los estudiantes cruzando juntos la entrada del dibujo.",
  "5-6":"Busca el caballo (馬) detrás de 駅. Imagina que en el cruce de caminos los viajeros descansan y cambian de transporte.",
  "5-7":"Imagina una máquina (機) que se pone en marcha (行) y alza el vuelo (飛) sobre las nubes.",
  "5-8":"Busca la barca (舟) en la parte izquierda de 船 e imagina el casco flotando sobre las olas.",
  "5-9":"Imagina un vehículo (車) que se mueve gracias a la electricidad (電) que recibe del cable de arriba.",
  "5-10":"Imagina unas vías de hierro (鉄) que atraviesan un túnel por debajo (下) de la tierra (地).",
  "5-11":"Imagina que inauguras una línea (線) nueva (新) que funcionará como el tronco (幹) de la red ferroviaria.",
  "5-14":"Imagina un vehículo (車) cuyas ruedas giran (転) cuando tú mismo (自) pedaleas.",
  "5-15":"Busca dos formas escalonadas en 歩 e imagina los dos pies del dibujo avanzando uno tras otro.",
  "5-16":"Imagina a alguien de pie con las dos piernas juntas arriba y separadas abajo. Esa silueta te ayuda a recordar los dos trazos de 人.",
  "5-17":"Imagina que dos amigos (友) se encuentran por el camino (辶 en 達) y siguen juntos.",
  "5-18":"En 彼, imagina que 彳 marca unos pasos. Al otro extremo del camino ves al joven del dibujo.",
  "5-19":"Imagina que los pasos (彳 en 彼) te llevan hasta la mujer (女) del dibujo.",
  "5-20":"Imagina que un grupo unido (族) se reúne bajo el techo de la misma casa (家).",
  "5-21":"Imagina una (一) sola persona (人) ocupando el banco mientras los asientos de al lado quedan libres.",
  "5-22":"Combina lo que va antes (先) con una vuelta del calendario de siete días (週). Imagina que subes una fila.",
  "5-23":"Coloca el momento actual (今) dentro de la fila de siete días (週). Quédate en la franja del centro.",
  "5-24":"Imagina que la siguiente vuelta de siete días (週) viene (来) desde la fila de abajo.",
  "5-25":"Junta lo que va antes (先) con una página mensual (月). En el dibujo, muévete una página a la izquierda.",
  "5-26":"Junta el momento actual (今) con la página del mes (月) que está en el centro.",
  "5-27":"Imagina que la página del mes (月) viene (来) desde la derecha, lista para reemplazar la que tienes abierta.",
  "5-28":"Imagina un año (年) que se marcha (去) y deja su agenda a la izquierda de la que estás usando.",
  "5-30":"Imagina que la agenda del año (年) viene (来) desde la derecha, todavía por estrenar.",
  "5-31":"Imagina que 年 se coloca después de las cifras grandes de la portada de tu agenda anual.",
  "5-32":"Junta la pregunta (何) con la portada del año (年). Imagina que falta averiguar qué cifra ponerle.",
  "5-33":"Imagina que la luna de 月 cambia de forma a lo largo de una página del calendario. El número de arriba te dice qué página es.",
  "5-34":"Junta la pregunta (何) con una página mensual (月) e imagina que el número de arriba está tapado.",
  "5-48":"Busca el sol de 日 en cada casilla del calendario. Aquí acompaña al número de la fecha. Algunas fechas tienen su propia lectura.",
  "5-49":"Imagina que colocas la pregunta (何) sobre una casilla entre todos los días (日) del calendario.",
  "5-51":"Imagina que, en el día (日) del nacimiento (誕), la vida (生) empieza con la primera vela del pastel.",
  "5-55":"Imagina que a cada línea de rieles (線) le cuelga un número de identificación (番).",
  "5-56":"Imagina la flecha que se desplaza una posición y se posa sobre lo que viene a continuación (次).",
  "5-57":"Imagina que el servicio habitual (普) pasa (通) por todas las estaciones marcadas, una tras otra.",
  "5-58":"Imagina un tren que va (行) con tanta prisa (急) que deja algunas estaciones atrás.",
  "5-59":"Imagina un servicio especial (特) que va con prisa (急) y pasa de largo por más estaciones en el dibujo.",
  "via":"Imagina que los rieles son dos hilos (糸 dentro de 線). Cuelga de ellos una etiqueta para distinguir su turno o número (番)."
};

const minnaLessonSixDescriptions = [
  "Una joven da un mordisco a una bola de arroz.",
  "Un joven toma agua de un vaso.",
  "Un cigarrillo encendido descansa sobre un cenicero al aire libre.",
  "Una joven mira la televisión desde el sofá.",
  "Un joven escucha con auriculares.",
  "Una joven lee un libro abierto.",
  "Una mano escribe con lápiz en un cuaderno.",
  "Dos personas intercambian dinero y una bolsa en un mostrador.",
  "Un joven apunta una cámara hacia las flores.",
  "Una persona ensambla una pieza de madera.",
  "Dos amigos se encuentran frente a un café.",
  "Un cuenco de cerámica está lleno de arroz cocido.",
  "Tostadas, huevo y fruta acompañan la primera luz de la mañana.",
  "Una caja de almuerzo está abierta a plena luz del día.",
  "Varios platos humean en una mesa iluminada de noche.",
  "Una cesta de panadería con rebanadas y panecillos.",
  "Huevos enteros y uno cascado en un cuenco.",
  "Un corte de carne sobre papel de carnicería.",
  "Un pescado entero, con escamas plateadas, sobre un plato.",
  "Verduras variadas dentro de una cesta.",
  "Un frutero con naranjas, manzanas, uvas y peras.",
  "Una jarra y un vaso llenos de agua transparente.",
  "Una taza japonesa sin asa con té verde y una tetera pequeña.",
  "Una taza de porcelana con asa contiene té de color ámbar.",
  "Una botella de leche al lado de un vaso lleno.",
  "Un vaso de jugo de naranja junto a fruta recién cortada.",
  "Una jarra de cerveza con espuma.",
  "Un frasco de sake junto a dos copitas de cerámica.",
  "Una cajetilla abierta deja ver varios cigarrillos sin encender.",
  "Una carta escrita a mano junto a su sobre.",
  "Un informe impreso con varias páginas y gráficos.",
  "Una foto impresa de dos amigos en un jardín.",
  "La pantalla de una videocámara muestra una grabación.",
  "Una tienda de barrio con escaparate y toldo.",
  "Un sendero serpentea por un jardín con flores.",
  "Un estudiante hace ejercicios en un cuaderno.",
  "Una raqueta y una pelota sobre una cancha con red.",
  "Un balón en una cancha de fútbol.",
  "Dos amigos contemplan los cerezos en flor desde una manta.",
  "Una persona mira con curiosidad un paquete cerrado.",
  "Dos amigos caminan uno al lado del otro.",
  "Una cantidad pequeña de jugo en el fondo de un vaso.",
  "Un calendario con marcas en todos los días.",
  "Un calendario con marcas en unos pocos días separados.",
  "Una flecha conecta dos momentos: primero el desayuno y luego la mochila lista junto a la puerta.",
  "Un joven asiente con una sonrisa leve.",
  "Dos amigos celebran una buena noticia.",
  "Una joven asiente y toma nota de las indicaciones.",
  "Un joven pregunta por un objeto que le muestra su amiga.",
  "Dos amigos se despiden con la mano.",
  "La bandera de México ondea sobre una plaza.",
];

const minnaLessonSixKanjiNotes = {
  "6-1":"En 食, imagina que el trazo de arriba es la tapa de una lonchera. Ábrela y recuerda el primer bocado del dibujo.",
  "6-2":"Une 食 con 欠 en 飲. Después de un bocado, imagina la boca abierta hacia el vaso.",
  "6-3":"Busca la boca 口 a la izquierda de 吸. Imagina el aire entrando por una pajilla, como si 及 ayudara a atraerlo hacia ti.",
  "6-4":"Pon dos patitas debajo del ojo 目 en 見. Imagina que ese ojo se acerca al televisor para seguir la escena.",
  "6-5":"En 聞, abre el portón 門 lo justo para asomar la oreja 耳. ¿Qué pasa al otro lado?",
  "6-6":"En 読, 言 va a la izquierda. Imagina que las palabras salen en silencio de las páginas cada vez que das vuelta a una hoja.",
  "6-7":"En 書, imagina que el pincel 聿 baja hasta el cuaderno y deja una fila de trazos.",
  "6-8":"Busca 貝 debajo de la parte que parece una red en 買. Imagina que llevas conchas como monedas al mostrador y sales con una bolsa.",
  "6-9":"En 撮, la mano 扌 está a un lado de 最. Imagina que el dedo espera el mejor instante y justo entonces oprime el botón.",
  "6-11":"Imagina que el tejado de 会 cubre el punto donde confluyen los caminos de dos amigos.",
  "6-13":"En 朝, imagina que la luna 月 sigue visible mientras el sol 日 empieza a asomarse. La mesa ya está puesta.",
  "6-14":"Fíjate en el sol 日 dentro de 昼. Imagina que está tan alto que la caja del dibujo casi no proyecta sombra.",
  "6-15":"En 晩, imagina el sol 日 al borde de la ventana. Cuando se esconde, solo queda la lámpara que ilumina la mesa.",
  "6-17":"Imagina que 卵 son dos mitades de una cáscara. Los puntitos quedaron dentro cuando se abrió por el centro.",
  "6-18":"En 肉, imagina dos vetas que se cruzan dentro de un mismo corte, como las que ves en el mostrador.",
  "6-19":"En 魚, imagina que 田 marca las escamas y que los cuatro puntitos de abajo son el chapoteo de una cola.",
  "6-20":"En 野, imagina un terreno abierto. En 菜, unas manos recogen lo que creció bajo 艹 y lo dejan en una cesta.",
  "6-21":"Imagina que recoges lo que creció en el árbol de 果 y lo separas de las demás cosas (物) para llenar el frutero.",
  "6-22":"En 水, imagina un chorro que cae por el centro y salpica hacia los dos lados al tocar el vaso.",
  "6-23":"En 茶, busca las hojas de 艹. Imagínalas flotando en la taza y girando cuando viertes el agua.",
  "6-24":"Junta las hojas de 茶 con el tono rojizo de 紅. Cuando sirves la taza, el color se vuelve ámbar.",
  "6-25":"En 牛乳, imagina que 牛 aporta lo que llena la botella. Asocia 乳 con la cría que se acerca a su madre.",
  "6-28":"En 酒, imagina que las gotas 氵 caen dentro de la vasija 酉. De allí pasan a la copita del dibujo.",
  "6-30":"Imagina que tu mano (手) alisa el papel (紙) antes de doblarlo y meterlo en un sobre para alguien que está lejos.",
  "6-32":"Imagina que 写 fija una copia de un instante real (真). Años después puedes volver a verlo tal como quedó.",
  "6-34":"Imagina que el techo de 店 protege un mostrador. Aunque llueva, alguien puede entrar a mirar lo que hay.",
  "6-35":"En 庭, sigue el camino de 廷 hasta el espacio junto al edificio que sugiere 广. Allí asoman flores a los dos lados.",
  "6-36":"Lleva la pregunta de 題 bajo el techo 宀 de 宿. Imagínate abriendo el cuaderno en casa para resolver lo que quedó pendiente en clase.",
  "6-39":"Une las flores (花) con el ojo de 見. Imagina que levantas la vista desde la manta para seguir los pétalos en el aire.",
  "6-40":"En 何, imagina a la persona de 亻 mirando un paquete cerrado y esperando que le den una pista.",
  "6-44":"Imagina que 々 vuelve a estampar 時 en algunas casillas del calendario y deja espacios en blanco entre las marcas.",
  "6-49":"Imagina que el personaje señala algo que nunca ha visto. Usa 何 para abrir la pregunta y deja el resto de la frase en tono cortés.",
};

const minnaLessonSevenDescriptions = [
  "Unas tijeras dividen una tira de papel rosado.",
  "Una mujer introduce un sobre en un buzón rojo.",
  "Una mujer extiende un regalo hacia su amiga.",
  "Un joven acepta un regalo con las dos manos.",
  "Una mujer pasa uno de sus libros a una amiga en la biblioteca.",
  "Un joven toma el libro que le acerca la bibliotecaria.",
  "Una docente muestra una figura geométrica desde la pizarra.",
  "Una estudiante copia en su cuaderno la figura que le muestran.",
  "Un joven habla con el teléfono junto a la oreja.",
  "Una mano abierta con la palma hacia arriba.",
  "Dos palillos sobre un soporte pequeño.",
  "Una cuchara sobre una servilleta doblada.",
  "Un cuchillo de mesa sobre una servilleta.",
  "Un tenedor de cuatro puntas sobre una servilleta.",
  "Unas tijeras cerradas descansan sobre una mesa de manualidades.",
  "Un computador portátil abierto sobre un escritorio.",
  "Un teléfono móvil sobre una mesa de madera.",
  "La pantalla de un portátil muestra un icono de sobre y una flecha.",
  "Una postal con un sol rojo, una rama de pino y el monte Fuji.",
  "Una perforadora de papel junto a una hoja perforada.",
  "Una grapadora rosa al lado de unas hojas unidas por una grapa.",
  "Un rollo de cinta transparente sobre su dispensador.",
  "Una goma de borrar al lado de un trazo de lápiz parcialmente borrado.",
  "Una hoja en blanco sobresale de un montón de papel.",
  "Una flor rosa en un florero de vidrio.",
  "Una camisa lila de cuello y botones cuelga de una percha.",
  "Un paquete rosa con un lazo.",
  "Una maleta con ruedas y un bolso junto a la entrada de una estación.",
  "Una billetera abierta con billetes y monedas.",
  "Un billete de tren con el dibujo de un vagón, junto a los torniquetes.",
  "Un árbol de Navidad iluminado con paquetes a sus pies.",
  "Un joven sostiene una foto de cuando era niño junto a su padre.",
  "Una joven sostiene una foto de cuando era niña junto a su madre.",
  "Un joven saluda al padre de su amiga frente a la casa.",
  "Una joven saluda a la madre de su amiga junto a la puerta.",
  "Una lista con todas las casillas marcadas y un lápiz a un lado.",
  "Una lista con la mayoría de las casillas vacías y un lápiz encima.",
  "Una persona con mochila está a punto de salir por la puerta.",
  "Una mujer mira con admiración la bufanda nueva de su amiga.",
  "La anfitriona saluda a los invitados que se acercan por el camino.",
  "La anfitriona señala el escalón de la entrada para invitar a pasar.",
  "Una persona hace una reverencia leve en la entrada de una oficina.",
  "La anfitriona ofrece una taza a su invitada.",
  "Una persona junta las palmas ante los platos servidos.",
  "Una persona inclina la cabeza ante los platos ya vacíos.",
  "La bandera de España ondea sobre una plaza con arcos.",
];

const minnaLessonSevenKanjiNotes = {
  "7-1":"En 切, imagina que la hoja 刀 sigue la línea marcada por 七 y deja dos tiras de papel sobre la mesa.",
  "7-2":"En 送, el trazo de 辶 es el camino que seguirá el sobre una vez que lo pierdas de vista en el buzón.",
  "7-5":"Imagina que 貝 en 貸 es una ficha que dejas con el libro. Cuando el libro vuelva a tus manos, recuperarás la ficha.",
  "7-6":"En 借, la persona 亻 cruza hoy el mostrador con un libro ajeno. Imagina que vuelve otro día para dejarlo en el mismo lugar.",
  "7-7":"En 教, imagina que el gesto de 攵 dirige la atención de 子 hacia la figura de la pizarra. Conserva el punto de vista de quien guía la actividad.",
  "7-8":"En 習, imagina que 羽 son dos alas que repiten el mismo movimiento. Muévelas al ritmo de cada intento que haces en tu cuaderno.",
  "7-10":"En 手, imagina que los trazos horizontales son dedos extendidos y que el gancho inferior curva la muñeca.",
  "7-19":"Imagina que das vuelta al calendario (年), guardas la alegría en 賀 y la dejas por escrito en 状. El sol de la postal acaba de salir.",
  "7-23":"En 消, imagina que las gotas 氵 se llevan una línea de lápiz hasta que solo quedan unas miguitas sobre la hoja.",
  "7-24":"En 紙, imagina que 糸 son fibras finas que se entrelazan hasta dejar una superficie lisa bajo el lápiz.",
  "7-25":"En 花, imagina lo que crece bajo 艹 y se transforma en 化: primero un brote cerrado, luego los pétalos que ves en el florero.",
  "7-28":"En 荷, imagina un bulto sobre los hombros de la persona 亻 que hay dentro. Junta ese bulto con las cosas de 物 antes de salir de viaje.",
  "7-29":"En 金, imagina que las dos marcas de abajo son destellos de pequeñas piezas escondidas dentro de la billetera.",
  "7-30":"En 切, imagina que 刀 separa un rectángulo de una tira más larga. En 符, ponle una marca para que lo reconozcan en el torniquete.",
  "7-32":"Imagina que 父 son dos brazos abiertos en la foto familiar que tú sostienes. Recuerda que cuentas la historia desde tu lado del marco.",
  "7-33":"Imagina que los dos puntos de 母 son el broche que reconoces en la foto de tu infancia. La historia la cuentas desde tu lado del marco.",
  "7-34":"Usa la silueta de 父 que recuerdas en tu foto familiar. Esta vez deja el marco a un lado y mira a la persona mayor a quien saludas frente a la casa.",
  "7-35":"Lleva los dos puntos de 母 desde el retrato familiar a la escena de la puerta. Imagina que ahora saludas a la persona mayor que tienes delante.",
  "7-41":"Fíjate en el trazo de 上 que se eleva sobre la línea. Imagina que la anfitriona señala ese escalón desde el interior, con los zapatos abajo.",
  "7-42":"Imagina que al abrir la puerta casi pierdes el paso (失), y que una breve inclinación (礼) te ayuda a cuidar el gesto al cruzar.",
};

const minnaLessonEightDescriptions = [
  "Un joven con chaqueta lila posa para un retrato.",
  "Una persona deja un espejo brillante junto a un florero.",
  "Un gato duerme junto a una ventana en una biblioteca vacía.",
  "Varias personas recorren un mercado al aire libre.",
  "Un artista saluda desde el escenario mientras el público aplaude.",
  "Una mujer ayuda a una persona mayor con la bolsa de las compras.",
  "Un joven estira los brazos al sol en un jardín.",
  "Una persona se acomoda a leer junto a la ventana.",
  "Las llaves, el bolso y el paraguas están a mano junto a la puerta.",
  "Una mujer admira el vestido de un escaparate.",
  "Un oso de peluche casi alcanza la estatura de la persona que tiene al lado.",
  "Un oso de peluche cabe en la palma de la mano.",
  "Un par de zapatos impecables aparece al abrir una caja.",
  "Un par de zapatos gastados descansa sobre un estante.",
  "Una persona admira una silla de madera bien ensamblada.",
  "Una persona señala la pata rota de una silla.",
  "Una persona se abanica bajo el sol mientras sale vapor de un vaso.",
  "Dos personas con bufanda tiritan en una calle helada.",
  "Unos dedos tocan el cristal de un vaso con hielo.",
  "Una persona intenta encajar las piezas de un rompecabezas de madera.",
  "Una persona coloca la última pieza en un tablero de tres figuras.",
  "Una torre sobresale del paisaje y un reloj aparece junto a varias pilas de monedas.",
  "Una cesta de frutas junto a una sola moneda en el mostrador.",
  "Una mesa queda cerca del suelo y junto a un cojín.",
  "Una lectora se queda absorta en una ilustración del sistema solar.",
  "Una persona cierra los ojos al saborear un bocado.",
  "Una persona atiende el teléfono entre sobres y papeles.",
  "Dos personas ríen mientras juegan juntas.",
  "Una tela blanca doblada sobre una mesa.",
  "Una tela negra doblada sobre una mesa.",
  "Una tela roja doblada sobre una mesa.",
  "Una tela azul doblada sobre una mesa.",
  "Flores rosadas de cinco pétalos se abren en una rama de cerezo.",
  "Tres picos sobresalen sobre el valle.",
  "Casas bajas y calles forman un cruce visto desde arriba.",
  "Pan, arroz, fruta y verduras sobre la mesa de la cocina.",
  "Dos personas miran un mapa con un punto señalado.",
  "Un edificio con habitaciones similares y viajeros con maletas.",
  "Un camarero se acerca a las mesas de un local acogedor.",
  "Una taza, unas pantuflas y una cesta de ropa acompañan la rutina en casa.",
  "Una persona trabaja entre documentos y un portátil.",
  "Una persona pregunta a su amiga por una escena de un concierto.",
  "Una clienta pregunta por tres frascos de té diferentes.",
  "Una pila enorme de panqueques deja a una persona boquiabierta.",
  "Unas pocas nubes dispersas cubren solo parte del cielo.",
  "Un lápiz y un cuaderno quedan unidos por un signo de suma.",
  "Una persona sonríe al ver las flores mientras se cubre de la lluvia.",
  "Dos personas conversan y una inclina la cabeza con curiosidad.",
  "Una persona apoya la mano en la barbilla mientras piensa su respuesta.",
  "Una anfitriona ofrece llenar de nuevo un vaso vacío.",
  "Una invitada levanta la palma ante la taza que le ofrecen.",
  "Una persona se sorprende al mirar el reloj de noche.",
  "Una visita se inclina en la puerta con el abrigo listo para salir.",
  "Una persona responde con un gesto modesto después de devolver una bufanda.",
  "La anfitriona saluda a sus invitados mientras se alejan por el camino.",
];

const minnaLessonEightKanjiNotes = {
  "8-3":"Imagina que 青 y 争 están a punto de tirar de un hilo en lados opuestos de 静. Dentro de la biblioteca, ambos aflojan el hilo para que el gato siga dormido.",
  "8-5":"En 有, imagina que alguien levanta un foco. En 名, la boca 口 se suma al público y anuncia a quien acaba de iluminarse.",
  "8-6":"Imagina que alguien deja de mirar desde lejos (見 en 親). En 切, la hoja 刀 le permite dividir la carga y llevarse una parte.",
  "8-7":"Coloca a 元 al comienzo de la mañana. Luego imagina que las líneas de 気 se expanden mientras los brazos se estiran en el jardín.",
  "8-8":"Fíjate en 日 en 暇. Imagina que una página del día se abre y los trazos de la derecha se acomodan como un sillón junto a la ventana.",
  "8-9":"Imagina que 亻 en 便 entra por la puerta con las manos ocupadas. El resto de 便 acerca el soporte y 利 coloca las llaves justo donde sus dedos las alcanzan.",
  "8-11":"Imagina que el trazo horizontal de 大 abre los brazos de un oso. Los trazos de abajo sostienen el peluche casi a la altura de la persona que tiene al lado.",
  "8-12":"En 小, haz del gancho central el cuerpo del oso y de los dos trazos de los lados sus patitas. Imagina que los tres trazos caben dentro de la palma.",
  "8-13":"Imagina que la hoja 斤 abre la caja por un costado de 新. Del otro lado, 木 te recuerda la forma rígida que conserva lo que acabas de sacar.",
  "8-14":"En 古, imagina que 十 se posa como una costura cruzada sobre 口. Recuerda el zapato que sigue en uso después de ese arreglo.",
  "8-16":"En 悪, imagina que la silla cede arriba y que 心 da un vuelco debajo cuando te acercas a sentarte.",
  "8-17":"Coloca el sol 日 sobre la calle en 暑. En 熱, deja debajo los cuatro trazos de 灬 e imagina que el vapor del vaso sube desde allí.",
  "8-18":"Mete a la persona de 寒 bajo el techo 宀 y recoge la bufanda. Los puntitos de abajo son la escarcha que dejó fuera.",
  "8-19":"En 冷, imagina que 冫 son dos gotitas que se forman junto a la huella que dejó tu dedo en el vaso.",
  "8-20":"En 難, imagina que 隹 observa desde la derecha mientras intentas acomodar todas las piezas amontonadas del otro lado.",
  "8-21":"En 易, imagina que la luz de 日 cae directamente sobre los trazos de abajo y te deja ver de inmediato dónde encaja cada pieza.",
  "8-22":"Recorre 高 de abajo hacia arriba como los pisos de una torre. Si te acuerdas del reloj, imagina que las monedas se apilan hasta alcanzar el último piso.",
  "8-23":"En 安, imagina que 女 hace la compra bajo el techo 宀 y guarda casi todas sus monedas al salir con la cesta.",
  "8-24":"En 低, imagina que 亻 tiene que agacharse hasta el puntito cerca del suelo para alcanzar lo que dejó sobre la mesa.",
  "8-27":"Coloca un corazón inquieto (忄) junto a 亡. Imagínalo dando un salto cada vez que aparece un papel nuevo o vuelve a sonar el teléfono.",
  "8-28":"En 楽, imagina que los trazos de arriba saltan como las fichas de una partida y que 木 sostiene la mesa mientras todos se ríen.",
  "8-29":"Usa el contorno de 白 como un doblez de tela por el que entra toda la luz de la ventana.",
  "8-30":"En 黒, imagina que 灬 deja hollín debajo de un fogón y que la tela se lleva la mancha de una sola pasada.",
  "8-31":"En 赤, imagina que debajo de la línea hay unas brasas cuyos destellos se reflejan en los pliegues de la tela.",
  "8-32":"En 青, imagina que los trazos altos dejan un hueco para el cielo despejado y luego tiñen con ese reflejo la tela de abajo.",
  "8-33":"Haz que las ramas de 木 sostengan los trazos sueltos de arriba en 桜. Imagina que se desprenden como los pétalos que ves en primavera.",
  "8-34":"Sigue los tres trazos verticales de 山 como si fueran cumbres. El del medio queda más arriba y el de abajo dibuja el valle.",
  "8-35":"Usa 田 en 町 para separar las manzanas de casas. Usa el gancho de 丁 como una calle que dobla al llegar al cruce.",
  "8-36":"Piensa en 食 como lo que destapas sobre la mesa y en 物 como todas las cosas de la cocina. Quédate con las que escogerías para llevar al plato.",
  "8-37":"En 所, abre la puerta 戸 y deja que el trazo largo de 斤 se pose como un señalador justo sobre ese punto del mapa.",
  "8-38":"En 寮, imagina que el techo 宀 reúne a quienes llegan con sus maletas. Los trazos de abajo se distribuyen como ventanas de habitaciones.",
  "8-40":"Une 生, al despertar, con las gotas de 氵 dentro de 活, cuando pones a calentar agua. Sigue ese hilo por las pequeñas rutinas de la casa.",
  "8-41":"En 仕, imagina a 亻 ocupando su puesto. En 事, marca con el trazo central la primera tarea de la pila de documentos.",
  "8-48":"Junta 元 con los trazos de 気 que se abren. Imagina que alguien se acerca con curiosidad para saber cómo arrancó el día la otra persona.",
  "8-50":"Imagina que 一 limita la escena a una sola porción y que 木 en 杯 recuerda un recipiente puesto sobre la mesa. La mano de la anfitriona acerca la jarra al vaso que quedó vacío.",
  "8-53":"Asocia 失 con dejar atrás el lugar donde estabas y 礼 con el gesto cuidado que haces en la puerta. Imagina que ya tienes la mano en el abrigo.",
};

const sharedMinnaScenes = {"3-50":"3-16","6-56":"6-25"};

function describeStudyScene(id, meaning) {
  // The extra platform card follows the numbered entries in the illustrated sheet.
  const [lesson,index] = id === "via" ? ["5","60"] : (sharedMinnaScenes[id] ?? id).split("-");
  const tile = Number(index) - 1;
  const descriptions = {"2":minnaLessonTwoDescriptions,"3":minnaLessonThreeDescriptions,
    "4":minnaLessonFourDescriptions,"5":minnaLessonFiveDescriptions,
    "6":minnaLessonSixDescriptions,"7":minnaLessonSevenDescriptions,
    "8":minnaLessonEightDescriptions}[lesson];
  const alt = descriptions?.[tile];
  if (alt) {
    if (id === "3-37") return {image:"minna-3-sumimasen.webp",alt};
    const sheet = "abcd"[Math.floor(tile / 16)];
    const columns = (lesson === "4" || lesson === "6") && sheet === "d" ? 2 : 4;
    const scene = {atlas:"minna-" + lesson + "-" + sheet + ".webp",tile:tile % 16,columns,alt};
    if (lesson === "5") {
      scene.date = minnaLessonFiveDates[tile - 34];
      const service = minnaLessonFiveRoutes[id];
      if (service) scene.stops = trainPictures[service][1];
    }
    return scene;
  }
  const entry = minnaIllustrations[lesson]?.[Number(index)-1];
  if (!entry) return null;
  if (!entry.startsWith("@")) return {symbols:entry, alt:"Pista visual: " + meaning};
  const kind = entry.slice(1);
  const counter = counters[kind];
  if (trainPictures[kind]) return {kind,alt:trainPictures[kind][2]};
  if (positionPictures[kind]) return {kind,alt:positionPictures[kind][4]};
  if (counter) return {kind,alt:counter[2],note:counter[3]};
  const itemCount = kind.match(/^items(\d+)$/);
  if (itemCount) return {kind,alt:itemCount[1] + " manzanas, una por casilla.",
    note:"El contador general つ tiene lecturas propias del uno al nueve, como ひとつ y ふたつ. Diez se dice とお."};
  return {kind,alt:"Pista visual: " + meaning};
}

function studyKanjiNote(id,scene) {
  const studyNote = minnaLessonTwoKanjiNotes[id] ?? minnaLessonThreeKanjiNotes[id] ?? minnaLessonFourKanjiNotes[id]
    ?? minnaLessonFiveKanjiNotes[id] ?? minnaLessonSixKanjiNotes[id] ?? minnaLessonSevenKanjiNotes[id] ?? minnaLessonEightKanjiNotes[id];
  if (studyNote) return studyNote;
  if (scene?.date) {
    return "Imagina que el sol de 日 cae sobre el número " + scene.date
      + " del calendario. Une la cifra y el día al recordar su lectura especial.";
  }
  if (standaloneNotes[id]) return standaloneNotes[id];
  if (scene?.note) return scene.note;
  if (scene?.kind?.match(/^date\d+$/)) {
    return "日 significa «día». Une el número resaltado del calendario a su lectura completa. Las fechas llevan varias lecturas especiales.";
  }
  return "";
}

function renderKanjiParts(area,card) {
  if (!card.scene || card.scene.sheet || card.scene.flag
      || minnaLessonSixKanjiNotes[card.id] || minnaLessonSevenKanjiNotes[card.id] || minnaLessonEightKanjiNotes[card.id]) {
    area.replaceChildren();
    area.hidden = true;
    return;
  }
  const entries = [...new Set(card.term.match(/\p{Script=Han}/gu) || [])]
    .map(char => [char,minnaKanji[char]]).filter(([,entry]) => entry);
  area.replaceChildren(...entries.map(([char,[radical,meaning]]) => {
    const item = document.createElement("li");
    const glyph = document.createElement("b");
    glyph.lang = "ja";
    glyph.textContent = char;
    const detail = document.createElement("span");
    const gloss = card.id === "4-9" && char === "便" ? "envío, servicio postal" : meaning;
    detail.textContent = "Radical " + radical + " · " + gloss;
    item.append(glyph,detail);
    return item;
  }));
  area.hidden = !entries.length;
}

function artElement(className,text) {
  const element = document.createElement("span");
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makePictogram(symbol) {
  const index = pictogramPositions.get(symbol);
  const icon = artElement("study-icon",index === undefined ? symbol : "");
  if (index !== undefined) {
    icon.classList.add("atlas-icon");
    icon.style.setProperty("--icon-x", -(index % 16));
    icon.style.setProperty("--icon-y", -Math.floor(index / 16));
  }
  return icon;
}

function makeCounterPicture(symbols,count,marked) {
  const grid = artElement("study-count");
  const icons = [...pictureSegments.segment(symbols)].map(part => part.segment);
  const length = typeof count === "number" ? Math.max(1,count) : 3;
  for (let i = 0; i < length; i++) {
    const cell = artElement("study-token");
    if (!count) cell.append(artElement("study-number","0"));
    else {
      cell.append(makePictogram(icons[i % icons.length]));
      cell.append(artElement("study-tally",String(i+1)));
    }
    if (marked && i === length-1) cell.classList.add("study-current");
    grid.append(cell);
  }
  if (typeof count !== "number") grid.append(artElement("study-number",count));
  return grid;
}

function makeTrainPicture(kind) {
  const [tile,stops] = trainPictures[kind];
  const picture = artElement("study-train");
  if (tile < 0) {
    picture.append(artElement("study-tunnel"),makePictogram("🚇"));
  } else {
    const train = artElement("study-train-image");
    train.style.backgroundPosition = (tile%2)*100 + "% " + Math.floor(tile/2)*100 + "%";
    picture.append(train);
    if (kind === "electric") picture.append(artElement("study-train-mark","⚡"));
  }
  if (stops.length) appendTrainRoute(picture,stops);
  return picture;
}

function appendTrainRoute(picture,stops) {
  const route = artElement("study-route");
  for (const isStop of stops) route.append(artElement(isStop ? "study-stop" : "study-pass"));
  const legend = artElement("study-route-legend");
  legend.append(artElement("","● Parada"),artElement("","○ Pasa de largo"));
  picture.append(route,legend);
}

function makePositionPicture(kind) {
  const [catX,catY,boxX,boxY] = positionPictures[kind];
  const box = artElement("study-position position-" + kind);
  const objects = [["📦",boxX,boxY],["🐈",catX,catY]];
  if (kind === "between") objects.push(["📦",4,1]);
  for (const [symbol,x,y] of objects) {
    const cell = artElement("study-position-cell");
    cell.style.gridArea = (y+1) + " / " + (x+1);
    cell.append(makePictogram(symbol));
    box.append(cell);
  }
  return box;
}

function makeCalendarPicture(kind) {
  const track = kind.match(/^(day|week|month|year)(Minus|Plus)?(\d)$/);
  const date = kind.match(/^date(\d+)?$/);
  if (track) {
    const [,unit,direction,steps] = track;
    const [icon,length] = calendarKinds[unit];
    const middle = Math.floor(length/2);
    const selected = middle + Number(steps)*(direction === "Minus" ? -1 : 1);
    const row = artElement("study-count study-timeline");
    for (let i = 0; i < length; i++) {
      const token = artElement("study-token" + (i === selected ? " study-current" : ""));
      token.append(makePictogram(icon));
      if (i === middle) token.append(artElement("study-tally","hoy"));
      row.append(token);
    }
    return row;
  }
  if (date) {
    const page = artElement("study-calendar");
    const number = Number(date[1]);
    const first = number > 21 ? 22 : number > 14 ? 15 : number > 7 ? 8 : 1;
    for (let i = first; i < first+7; i++) page.append(artElement(i === number ? "study-current" : "",String(i)));
    return page;
  }
  if (kind.endsWith("Question")) return artElement("study-number","?");
  if (kind === "month" || kind === "year") return makeCounterPicture("🗓️",3,false);
  return null;
}

function makeStudyArtwork(scene) {
  if (scene.flag) {
    const flag = document.createElement("img");
    flag.className = "mnemonic-flag";
    flag.alt = "";
    flag.src = scene.flag;
    return flag;
  }
  if (scene.image) {
    const image = document.createElement("img");
    image.className = "mnemonic-tile";
    image.alt = "";
    image.src = scene.image;
    return image;
  }
  if (scene.sheet || scene.atlas) {
    const tile = artElement("mnemonic-tile");
    const atlas = scene.atlas ?? "minna-1-" + scene.sheet + ".webp";
    tile.style.backgroundImage = 'url("' + atlas + '")';
    const columns = scene.columns ?? 4;
    const step = 100 / (columns - 1);
    tile.style.backgroundSize = columns * 100 + "% " + columns * 100 + "%";
    tile.style.backgroundPosition = (scene.tile % columns) * step + "% " + Math.floor(scene.tile / columns) * step + "%";
    if (scene.date) {
      tile.classList.add("study-date-art");
      tile.append(artElement("study-date-number",String(scene.date)));
    }
    if (scene.stops) {
      const picture = artElement("study-train");
      picture.append(tile);
      appendTrainRoute(picture,scene.stops);
      return picture;
    }
    return tile;
  }
  if (scene.symbols) {
    const tableau = artElement("study-tableau");
    for (const {segment} of pictureSegments.segment(scene.symbols)) tableau.append(makePictogram(segment));
    return tableau;
  }
  const kind = scene.kind;
  if (trainPictures[kind]) return makeTrainPicture(kind);
  if (positionPictures[kind]) return makePositionPicture(kind);
  if (counters[kind]) return makeCounterPicture(...counters[kind].slice(0,2),kind === "ordinalEye");
  if (kind.match(/^items\d+$/)) return makeCounterPicture("🍎",Number(kind.slice(5)),false);
  if (kind === "platform" || kind === "platform3") {
    const poster = artElement("study-platform");
    poster.append(artElement("study-platform-sign",kind === "platform3" ? "3" : "2"));
    poster.append(makePictogram("🚉"));
    return poster;
  }
  if (kind === "next") {
    const route = artElement("study-count");
    for (const label of ["●","→","◎"]) route.append(artElement("study-number",label));
    return route;
  }
  if (kind === "floor" || kind === "floorQuestion") {
    const building = artElement("study-building");
    for (const level of [3,2,1]) {
      building.append(artElement(level === 3 ? "study-current" : "",level === 3 && kind === "floorQuestion" ? "?" : String(level)));
    }
    return building;
  }
  if (kind === "yen") {
    const amount = artElement("study-count");
    amount.append(makePictogram("🪙"),artElement("study-number","¥100"));
    return amount;
  }
  if (numeralPictures[kind]) return artElement("study-number",numeralPictures[kind]);
  return makeCalendarPicture(kind);
}

function putStudyArtwork(container,scene) {
  const artwork = makeStudyArtwork(scene);
  artwork.setAttribute("aria-hidden","true");
  container.classList.add("illustrated");
  container.classList.toggle("study-illustration",!scene.image && !scene.sheet && !scene.atlas && !scene.flag);
  container.setAttribute("aria-label",scene.alt);
  container.replaceChildren(artwork);
}
