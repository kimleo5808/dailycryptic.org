import fs from "fs";
import path from "path";

const START_DATE = "2026-10-27"; // 45 published by 2026-12-10 + 45 scheduled ahead

function toBase64(str) {
  return Buffer.from(str, "utf8").toString("base64");
}

function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().split("T")[0];
}

/**
 * 90 handcrafted Spanish cryptic puzzles ("crípticos"), interleaved across
 * clue types and difficulty levels so every week feels varied.
 */
const ANAGRAMS = [
  {
    clue: "Cereal mezclado en un grito (5)",
    answer: "TRIGO",
    difficulty: "easy",
    hintLevels: [
      "La definición está al principio: «Cereal».",
      "Es un anagrama señalado por «mezclado».",
      "Reordena las 5 letras de «grito».",
      "Empieza por T y sirve para hacer harina.",
    ],
    explanation: "Definición: «Cereal» (TRIGO). Anagrama («mezclado») de GRITO → TRIGO.",
  },
  {
    clue: "Fruta de un ramo revuelto (4)",
    answer: "MORA",
    difficulty: "easy",
    hintLevels: [
      "Busca una fruta de cuatro letras.",
      "«Revuelto» indica un anagrama.",
      "Reordena las letras de «ramo».",
      "Empieza por M y es un fruto del bosque.",
    ],
    explanation: "Definición: «Fruta» (MORA). Anagrama («revuelto») de RAMO → MORA.",
  },
  {
    clue: "Flor hecha con aros desordenados (4)",
    answer: "ROSA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Flor».",
      "«Desordenados» indica un anagrama.",
      "Reordena las letras de «aros».",
      "Empieza por R y suele tener espinas.",
    ],
    explanation: "Definición: «Flor» (ROSA). Anagrama («desordenados») de AROS → ROSA.",
  },
  {
    clue: "Cofre antiguo en una cara alterada (4)",
    answer: "ARCA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Cofre antiguo».",
      "«Alterada» indica un anagrama.",
      "Reordena las cuatro letras de «cara».",
      "Empieza por A, como la de Noé.",
    ],
    explanation: "Definición: «Cofre antiguo» (ARCA). Anagrama («alterada») de CARA → ARCA.",
  },
  {
    clue: "Movimiento del mar agitado, sola (4)",
    answer: "OLAS",
    difficulty: "easy",
    hintLevels: [
      "La definición está al inicio: algo que se mueve en el mar.",
      "«Agitado» señala un anagrama.",
      "Reordena las letras de «sola».",
      "Empieza por O y rompen en la orilla.",
    ],
    explanation: "Definición: «Movimiento del mar» (OLAS). Anagrama («agitado») de SOLA → OLAS.",
  },
  {
    clue: "Embarcación confundida con cobra (5)",
    answer: "BARCO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Embarcación».",
      "«Confundida» indica un anagrama.",
      "Reordena las cinco letras de «cobra».",
      "Empieza por B y navega por el agua.",
    ],
    explanation: "Definición: «Embarcación» (BARCO). Anagrama («confundida») de COBRA → BARCO.",
  },
  {
    clue: "Aroma mezclado de loro (4)",
    answer: "OLOR",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Aroma».",
      "«Mezclado» señala un anagrama.",
      "Reordena las letras de «loro».",
      "Empieza por O y se percibe con la nariz.",
    ],
    explanation: "Definición: «Aroma» (OLOR). Anagrama («mezclado») de LORO → OLOR.",
  },
  {
    clue: "Arrecife marino con calor trastocado (5)",
    answer: "CORAL",
    difficulty: "medium",
    hintLevels: [
      "La definición está al principio: «Arrecife marino».",
      "«Trastocado» indica un anagrama.",
      "Reordena las cinco letras de «calor».",
      "Empieza por C y forma arrecifes tropicales.",
    ],
    explanation: "Definición: «Arrecife marino» (CORAL). Anagrama («trastocado») de CALOR → CORAL.",
  },
  {
    clue: "Fruta roja en una frase rota (5)",
    answer: "FRESA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Fruta roja».",
      "«Rota» señala un anagrama.",
      "Reordena las letras de «frase».",
      "Empieza por F y también se llama frutilla en Sudamérica.",
    ],
    explanation: "Definición: «Fruta roja» (FRESA). Anagrama («rota») de FRASE → FRESA.",
  },
  {
    clue: "Pastel hecho tras un trato revuelto (5)",
    answer: "TORTA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Pastel».",
      "«Revuelto» indica un anagrama.",
      "Reordena las cinco letras de «trato».",
      "Empieza por T y se sirve en cumpleaños.",
    ],
    explanation: "Definición: «Pastel» (TORTA). Anagrama («revuelto») de TRATO → TORTA.",
  },
  {
    clue: "Objeto misterioso en el cielo por vino alterado (4)",
    answer: "OVNI",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Objeto misterioso en el cielo».",
      "«Alterado» indica un anagrama.",
      "Reordena las cuatro letras de «vino».",
      "Empieza por O; son las siglas de objeto volador no identificado.",
    ],
    explanation: "Definición: «Objeto misterioso en el cielo» (OVNI). Anagrama («alterado») de VINO → OVNI.",
  },
  {
    clue: "Felino doméstico bajo toga desordenada (4)",
    answer: "GATO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Felino doméstico».",
      "«Desordenada» indica un anagrama.",
      "Reordena las cuatro letras de «toga».",
      "Empieza por G y maúlla.",
    ],
    explanation: "Definición: «Felino doméstico» (GATO). Anagrama («desordenada») de TOGA → GATO.",
  },
  {
    clue: "Parte delantera del buque con ropa agitada (4)",
    answer: "PROA",
    difficulty: "medium",
    hintLevels: [
      "La definición está al principio: «Parte delantera del buque».",
      "«Agitada» indica un anagrama.",
      "Reordena las letras de «ropa».",
      "Empieza por P y es lo opuesto a la popa.",
    ],
    explanation: "Definición: «Parte delantera del buque» (PROA). Anagrama («agitada») de ROPA → PROA.",
  },
  {
    clue: "Arma blanca que resulta pesada al moverse (6)",
    answer: "ESPADA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Arma blanca».",
      "«Al moverse» señala un anagrama.",
      "Reordena las seis letras de «pesada».",
      "Empieza por E y la usan los esgrimistas.",
    ],
    explanation: "Definición: «Arma blanca» (ESPADA). Anagrama («al moverse») de PESADA → ESPADA.",
  },
  {
    clue: "Idioma oriental en una esponja exprimida (7)",
    answer: "JAPONES",
    difficulty: "hard",
    hintLevels: [
      "La definición es «Idioma oriental».",
      "«Exprimida» funciona como indicador de anagrama.",
      "Reordena las siete letras de «esponja».",
      "Empieza por J y se habla en Tokio.",
    ],
    explanation: "Definición: «Idioma oriental» (JAPONÉS). Anagrama («exprimida») de ESPONJA → JAPONES.",
  },
  {
    clue: "Charla animada que conserva variación (8)",
    answer: "CONVERSA",
    difficulty: "hard",
    hintLevels: [
      "La definición está al inicio: «Charla» o acción de hablar.",
      "«Variación» señala un anagrama.",
      "Reordena las ocho letras de «conserva».",
      "Empieza por C y viene del verbo conversar.",
    ],
    explanation: "Definición: «Charla» / acción de dialogar (CONVERSA). Anagrama («variación») de CONSERVA → CONVERSA.",
  },
  {
    clue: "Cítrico de Argentina revuelta (9)",
    answer: "TANGERINA",
    difficulty: "hard",
    hintLevels: [
      "La definición es «Cítrico».",
      "«Revuelta» indica un anagrama.",
      "Reordena las nueve letras de «Argentina».",
      "Empieza por T y se parece mucho a la mandarina.",
    ],
    explanation: "Definición: «Cítrico» (TANGERINA). Anagrama («revuelta») de ARGENTINA → TANGERINA.",
  },
  {
    clue: "País sudamericano nacido de un acuerdo roto (7)",
    answer: "ECUADOR",
    difficulty: "medium",
    hintLevels: [
      "La definición es «País sudamericano».",
      "«Roto» señala un anagrama.",
      "Reordena las siete letras de «acuerdo».",
      "Empieza por E y su capital es Quito.",
    ],
    explanation: "Definición: «País sudamericano» (ECUADOR). Anagrama («roto») de ACUERDO → ECUADOR.",
  },
  {
    clue: "Oculta tras un rescate caótico (7)",
    answer: "SECRETA",
    difficulty: "medium",
    hintLevels: [
      "La definición está al principio: «Oculta».",
      "«Caótico» indica un anagrama.",
      "Reordena las siete letras de «rescate».",
      "Empieza por S y describe algo confidencial.",
    ],
    explanation: "Definición: «Oculta» (SECRETA). Anagrama («caótico») de RESCATE → SECRETA.",
  },
  {
    clue: "Suerte futura con sentido alterado (7)",
    answer: "DESTINO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Suerte futura».",
      "«Alterado» señala un anagrama.",
      "Reordena las siete letras de «sentido».",
      "Empieza por D y también significa meta de un viaje.",
    ],
    explanation: "Definición: «Suerte futura» (DESTINO). Anagrama («alterado») de SENTIDO → DESTINO.",
  },
  {
    clue: "Utensilio de cocina con rentas mezcladas (6)",
    answer: "SARTEN",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Utensilio de cocina».",
      "«Mezcladas» indica un anagrama.",
      "Reordena las seis letras de «rentas».",
      "Empieza por S y sirve para freír.",
    ],
    explanation: "Definición: «Utensilio de cocina» (SARTÉN). Anagrama («mezcladas») de RENTAS → SARTEN.",
  },
  {
    clue: "Vivienda construida con armado distinto (6)",
    answer: "MORADA",
    difficulty: "hard",
    hintLevels: [
      "La definición es «Vivienda».",
      "«Distinto» indica un anagrama.",
      "Reordena las seis letras de «armado».",
      "Empieza por M y es sinónimo literario de hogar.",
    ],
    explanation: "Definición: «Vivienda» (MORADA). Anagrama («distinto») de ARMADO → MORADA.",
  },
  {
    clue: "Muro levantado por padre confundido (5)",
    answer: "PARED",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Muro».",
      "«Confundido» señala un anagrama.",
      "Reordena las cinco letras de «padre».",
      "Empieza por P y divide habitaciones.",
    ],
    explanation: "Definición: «Muro» (PARED). Anagrama («confundido») de PADRE → PARED.",
  },
  {
    clue: "Entrada facial en un cabo torcido (4)",
    answer: "BOCA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Entrada facial».",
      "«Torcido» indica un anagrama.",
      "Reordena las cuatro letras de «cabo».",
      "Empieza por B y sirve para hablar y comer.",
    ],
    explanation: "Definición: «Entrada facial» (BOCA). Anagrama («torcido») de CABO → BOCA.",
  },
  {
    clue: "Cubierta de frasco con pata agitada (4)",
    answer: "TAPA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Cubierta de frasco».",
      "«Agitada» indica un anagrama.",
      "Reordena las cuatro letras de «pata».",
      "Empieza por T y cierra ollas o botellas.",
    ],
    explanation: "Definición: «Cubierta de frasco» (TAPA). Anagrama («agitada») de PATA → TAPA.",
  },
  {
    clue: "Depredador del bosque en un bolo suelto (4)",
    answer: "LOBO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Depredador del bosque».",
      "«Suelto» indica un anagrama.",
      "Reordena las cuatro letras de «bolo».",
      "Empieza por L y aúlla a la luna.",
    ],
    explanation: "Definición: «Depredador del bosque» (LOBO). Anagrama («suelto») de BOLO → LOBO.",
  },
  {
    clue: "Res de granja en una cava revuelta (4)",
    answer: "VACA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Res de granja».",
      "«Revuelta» señala un anagrama.",
      "Reordena las letras de «cava».",
      "Empieza por V y da leche.",
    ],
    explanation: "Definición: «Res de granja» (VACA). Anagrama («revuelta») de CAVA → VACA.",
  },
  {
    clue: "Fruto tropical de aspecto magno cambiado (5)",
    answer: "MANGO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Fruto tropical».",
      "«Cambiado» indica un anagrama.",
      "Reordena las cinco letras de «magno».",
      "Empieza por M y es dulce y amarillo por dentro.",
    ],
    explanation: "Definición: «Fruto tropical» (MANGO). Anagrama («cambiado») de MAGNO → MANGO.",
  },
  {
    clue: "Firmamento azul en un liceo transformado (5)",
    answer: "CIELO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Firmamento azul».",
      "«Transformado» indica un anagrama.",
      "Reordena las cinco letras de «liceo».",
      "Empieza por C y allí brillan las nubes y estrellas.",
    ],
    explanation: "Definición: «Firmamento azul» (CIELO). Anagrama («transformado») de LICEO → CIELO.",
  },
  {
    clue: "Bosque tropical con velas agitadas (5)",
    answer: "SELVA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Bosque tropical».",
      "«Agitadas» señala un anagrama.",
      "Reordena las cinco letras de «velas».",
      "Empieza por S, como la Amazónica.",
    ],
    explanation: "Definición: «Bosque tropical» (SELVA). Anagrama («agitadas») de VELAS → SELVA.",
  },
  {
    clue: "Litoral marítimo de actos desordenados (5)",
    answer: "COSTA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Litoral marítimo».",
      "«Desordenados» indica un anagrama.",
      "Reordena las cinco letras de «actos».",
      "Empieza por C y bordea el océano.",
    ],
    explanation: "Definición: «Litoral marítimo» (COSTA). Anagrama («desordenados») de ACTOS → COSTA.",
  },
  {
    clue: "Aguacate en el sur, plata mezclada (5)",
    answer: "PALTA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Aguacate en el sur».",
      "«Mezclada» indica un anagrama.",
      "Reordena las cinco letras de «plata».",
      "Empieza por P; así se llama al aguacate en Argentina, Chile y Perú.",
    ],
    explanation: "Definición: «Aguacate en el sur» (PALTA). Anagrama («mezclada») de PLATA → PALTA.",
  },
  {
    clue: "Aeronave preparada para novia inquieta (5)",
    answer: "AVION",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Aeronave».",
      "«Inquieta» indica un anagrama.",
      "Reordena las cinco letras de «novia».",
      "Empieza por A y despega desde un aeropuerto.",
    ],
    explanation: "Definición: «Aeronave» (AVIÓN). Anagrama («inquieta») de NOVIA → AVION.",
  },
  {
    clue: "Instrumento de teclas que opina distinto (5)",
    answer: "PIANO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Instrumento de teclas».",
      "«Distinto» señala un anagrama.",
      "Reordena las cinco letras de «opina».",
      "Empieza por P y tiene teclas blancas y negras.",
    ],
    explanation: "Definición: «Instrumento de teclas» (PIANO). Anagrama («distinto») de OPINA → PIANO.",
  },
  {
    clue: "Infusión rioplatense en un tema revuelto (4)",
    answer: "MATE",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Infusión rioplatense».",
      "«Revuelto» indica un anagrama.",
      "Reordena las cuatro letras de «tema».",
      "Empieza por M y se toma con bombilla.",
    ],
    explanation: "Definición: «Infusión rioplatense» (MATE). Anagrama («revuelto») de TEMA → MATE.",
  },
  {
    clue: "Temor nacido de un medio confuso (5)",
    answer: "MIEDO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Temor».",
      "«Confuso» indica un anagrama.",
      "Reordena las cinco letras de «medio».",
      "Empieza por M y es sinónimo de susto o pavor.",
    ],
    explanation: "Definición: «Temor» (MIEDO). Anagrama («confuso») de MEDIO → MIEDO.",
  },
  {
    clue: "Cuarto mes del año, libra alterada (5)",
    answer: "ABRIL",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Cuarto mes del año».",
      "«Alterada» indica un anagrama.",
      "Reordena las cinco letras de «libra».",
      "Empieza por A y sigue a marzo.",
    ],
    explanation: "Definición: «Cuarto mes del año» (ABRIL). Anagrama («alterada») de LIBRA → ABRIL.",
  },
  {
    clue: "Tranquilidad que clama cambio (5)",
    answer: "CALMA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Tranquilidad».",
      "«Cambio» indica un anagrama.",
      "Reordena las cinco letras de «clama».",
      "Empieza por C y es lo opuesto al nerviosismo.",
    ],
    explanation: "Definición: «Tranquilidad» (CALMA). Anagrama («cambio») de CLAMA → CALMA.",
  },
];

const HIDDEN_WORDS = [
  {
    clue: "Mueble oculto donde se come sal (4)",
    answer: "MESA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Mueble».",
      "«Oculto» indica que la respuesta está escondida entre las palabras de la pista.",
      "Mira las letras seguidas en «coME SAl».",
      "Empieza por M y se rodea de sillas.",
    ],
    explanation: "Definición: «Mueble» (MESA). Palabra oculta en «co[ME SA]l» → MESA.",
  },
  {
    clue: "Ferrocarril que cruza entre nubes (4)",
    answer: "TREN",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Ferrocarril».",
      "Es una palabra oculta dentro de la propia frase.",
      "Fíjate en las letras seguidas de «enTRE Nubes».",
      "Empieza por T y circula sobre rieles.",
    ],
    explanation: "Definición: «Ferrocarril» (TREN). Palabra oculta en «en[TRE N]ubes» → TREN.",
  },
  {
    clue: "Vivienda escondida: nunca sabes dónde (4)",
    answer: "CASA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Vivienda».",
      "«Escondida» indica una palabra oculta en la pista.",
      "Busca cuatro letras seguidas dentro de «nunCA SAbes».",
      "Empieza por C y es sinónimo de hogar.",
    ],
    explanation: "Definición: «Vivienda» (CASA). Palabra oculta en «nun[CA SA]bes» → CASA.",
  },
  {
    clue: "Anfibio que aparece para nada (4)",
    answer: "RANA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Anfibio».",
      "La respuesta está escondida de forma continua en la frase.",
      "Mira entre «paRA NAda».",
      "Empieza por R y croa en el estanque.",
    ],
    explanation: "Definición: «Anfibio» (RANA). Palabra oculta en «pa[RA NA]da» → RANA.",
  },
  {
    clue: "Torre costera dentro de un sofá rojo (4)",
    answer: "FARO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Torre costera».",
      "«Dentro de» señala una palabra oculta.",
      "Combina el final de «soFÁ» y el inicio de «ROjo».",
      "Empieza por F y guía a los barcos con su luz.",
    ],
    explanation: "Definición: «Torre costera» (FARO). Palabra oculta en «so[FÁ RO]jo» → FARO.",
  },
  {
    clue: "Lecho que se oculta en busca mañana (4)",
    answer: "CAMA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Lecho».",
      "«Se oculta en» indica una palabra escondida.",
      "Une el final de «busCA» con el principio de «MAñana».",
      "Empieza por C y sirve para dormir.",
    ],
    explanation: "Definición: «Lecho» (CAMA). Palabra oculta en «bus[CA MA]ñana» → CAMA.",
  },
  {
    clue: "Tierra rodeada de mar en un país largo (4)",
    answer: "ISLA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Tierra rodeada de mar».",
      "«En» señala una palabra oculta dentro de la frase.",
      "Busca las letras seguidas en «paÍS LArgo».",
      "Empieza por I y está rodeada de agua por todas partes.",
    ],
    explanation: "Definición: «Tierra rodeada de mar» (ISLA). Palabra oculta en «pa[ÍS LA]rgo» → ISLA.",
  },
  {
    clue: "Extremidad escondida en suma notas (4)",
    answer: "MANO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Extremidad».",
      "«Escondida en» indica una palabra oculta.",
      "Mira el cruce entre «suMA» y «NOtas».",
      "Empieza por M y tiene cinco dedos.",
    ],
    explanation: "Definición: «Extremidad» (MANO). Palabra oculta en «su[MA NO]tas» → MANO.",
  },
  {
    clue: "Cabello que asoma en un golpe loco (4)",
    answer: "PELO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Cabello».",
      "«Asoma en» indica una palabra oculta.",
      "Une las letras de «golPE LOco».",
      "Empieza por P y crece en la cabeza.",
    ],
    explanation: "Definición: «Cabello» (PELO). Palabra oculta en «gol[PE LO]co» → PELO.",
  },
  {
    clue: "Pala de bote oculta si corre mojado (4)",
    answer: "REMO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Pala de bote».",
      "«Oculta» indica que las letras están seguidas en la pista.",
      "Fíjate en «corRE MOjado».",
      "Empieza por R y se usa para impulsar una barca.",
    ],
    explanation: "Definición: «Pala de bote» (REMO). Palabra oculta en «cor[RE MO]jado» → REMO.",
  },
  {
    clue: "Calzado alto en un lobo tarde (4)",
    answer: "BOTA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Calzado alto».",
      "«En» señala una palabra oculta.",
      "Mira entre «loBO» y «TArde».",
      "Empieza por B y cubre el pie y el tobillo.",
    ],
    explanation: "Definición: «Calzado alto» (BOTA). Palabra oculta en «lo[BO TA]rde» → BOTA.",
  },
  {
    clue: "Satélite nocturno contenido en mil una noches (4)",
    answer: "LUNA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Satélite nocturno».",
      "«Contenido en» indica una palabra oculta.",
      "Fíjate en las letras seguidas de «miL UNA».",
      "Empieza por L y brilla de noche.",
    ],
    explanation: "Definición: «Satélite nocturno» (LUNA). Palabra oculta en «mi[L UNA]» → LUNA.",
  },
  {
    clue: "Vaso con pie escondido en poco pan (4)",
    answer: "COPA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Vaso con pie».",
      "«Escondido en» señala una palabra oculta.",
      "Une las letras seguidas de «poCO PAn».",
      "Empieza por C y también es un trofeo deportivo.",
    ],
    explanation: "Definición: «Vaso con pie» (COPA). Palabra oculta en «po[CO PA]n» → COPA.",
  },
  {
    clue: "Bovino bravo oculto tras esto rojo (4)",
    answer: "TORO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Bovino bravo».",
      "«Oculto tras» señala una palabra escondida.",
      "Busca cuatro letras seguidas en «esTO ROjo».",
      "Empieza por T y tiene cuernos.",
    ],
    explanation: "Definición: «Bovino bravo» (TORO). Palabra oculta en «es[TO RO]jo» → TORO.",
  },
  {
    clue: "Caldo caliente que cabe en vaso para todos (4)",
    answer: "SOPA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Caldo caliente».",
      "«Cabe en» indica una palabra oculta.",
      "Mira el cruce entre «vaSO» y «PAra».",
      "Empieza por S y se toma con cuchara.",
    ],
    explanation: "Definición: «Caldo caliente» (SOPA). Palabra oculta en «va[SO PA]ra» → SOPA.",
  },
  {
    clue: "Séptimo arte oculto en bici negra (4)",
    answer: "CINE",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Séptimo arte».",
      "«Oculto en» señala una palabra escondida.",
      "Fíjate en las letras seguidas de «biCI NEgra».",
      "Empieza por C y allí se proyectan películas.",
    ],
    explanation: "Definición: «Séptimo arte» (CINE). Palabra oculta en «bi[CI NE]gra» → CINE.",
  },
  {
    clue: "Masa de agua dulce que encierra el habla gordo (4)",
    answer: "LAGO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Masa de agua dulce».",
      "«Encierra» señala una palabra oculta.",
      "Mira el cruce entre «habLA» y «GOrdo».",
      "Empieza por L y es más grande que una laguna.",
    ],
    explanation: "Definición: «Masa de agua dulce» (LAGO). Palabra oculta en «hab[LA GO]rdo» → LAGO.",
  },
  {
    clue: "Vehículo de dos ruedas en como todos (4)",
    answer: "MOTO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Vehículo de dos ruedas».",
      "«En» indica una palabra oculta en la frase.",
      "Mira las letras seguidas en «coMO TOdos».",
      "Empieza por M y es forma corta de motocicleta.",
    ],
    explanation: "Definición: «Vehículo de dos ruedas» (MOTO). Palabra oculta en «co[MO TO]dos» → MOTO.",
  },
  {
    clue: "Lona náutica oculta en nave larga (4)",
    answer: "VELA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Lona náutica».",
      "«Oculta en» indica una palabra escondida.",
      "Une el final de «naVE» y el principio de «LArga».",
      "Empieza por V y también ilumina con cera.",
    ],
    explanation: "Definición: «Lona náutica» (VELA). Palabra oculta en «na[VE LA]rga» → VELA.",
  },
  {
    clue: "Vapor del cielo escondido en menú belga (4)",
    answer: "NUBE",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Vapor del cielo».",
      "«Escondido en» señala una palabra oculta.",
      "Busca cuatro letras seguidas en «meNÚ BElga».",
      "Empieza por N y trae la lluvia.",
    ],
    explanation: "Definición: «Vapor del cielo» (NUBE). Palabra oculta en «me[NÚ BE]lga» → NUBE.",
  },
];

const DOUBLE_DEFINITIONS = [
  {
    clue: "Asiento del parque o entidad financiera (5)",
    answer: "BANCO",
    difficulty: "easy",
    hintLevels: [
      "Esta pista tiene dos definiciones directas de la misma palabra.",
      "Primera definición: asiento público en una plaza o parque.",
      "Segunda definición: lugar donde se guarda dinero.",
      "Empieza por B y tiene cinco letras.",
    ],
    explanation:
      "Doble definición: un BANCO es tanto un asiento de parque como una entidad financiera.",
  },
  {
    clue: "Fuego vivo y animal andino (5)",
    answer: "LLAMA",
    difficulty: "easy",
    hintLevels: [
      "Se trata de una doble definición.",
      "Primera pista: lengua de fuego.",
      "Segunda pista: camélido típico de los Andes.",
      "Empieza por L (doble L).",
    ],
    explanation:
      "Doble definición: LLAMA designa una lengua de fuego y también al animal andino.",
  },
  {
    clue: "Juguete infantil y articulación del brazo (6)",
    answer: "MUÑECA",
    difficulty: "medium",
    hintLevels: [
      "Es una doble definición con una letra muy española.",
      "Primera definición: figura con la que juegan los niños.",
      "Segunda definición: unión entre la mano y el antebrazo.",
      "Empieza por M e incluye la letra Ñ.",
    ],
    explanation:
      "Doble definición: MUÑECA es un juguete infantil y también la articulación que une la mano con el brazo.",
  },
  {
    clue: "Tallo azucarado o vara para pescar (4)",
    answer: "CAÑA",
    difficulty: "medium",
    hintLevels: [
      "Dos significados distintos para una misma palabra de 4 letras.",
      "Primera pista: planta de la que se extrae azúcar.",
      "Segunda pista: utensilio largo usado en la pesca.",
      "Empieza por C e incluye la letra Ñ.",
    ],
    explanation:
      "Doble definición: CAÑA es tanto el tallo azucarado como la vara usada para pescar.",
  },
  {
    clue: "Herramienta dentada y cadena montañosa (6)",
    answer: "SIERRA",
    difficulty: "easy",
    hintLevels: [
      "Busca una palabra con dos significados muy comunes.",
      "Primera definición: utensilio para cortar madera.",
      "Segunda definición: cordillera o conjunto de montañas.",
      "Empieza por S y tiene seis letras.",
    ],
    explanation:
      "Doble definición: SIERRA es una herramienta para cortar y también una cadena de montañas.",
  },
  {
    clue: "Parte verde del árbol o página de cuaderno (4)",
    answer: "HOJA",
    difficulty: "easy",
    hintLevels: [
      "Es una doble definición muy directa.",
      "Primera pista: lo que cae de los árboles en otoño.",
      "Segunda pista: lámina de papel de un libro o cuaderno.",
      "Empieza por H.",
    ],
    explanation:
      "Doble definición: HOJA se refiere tanto a la lámina vegetal de un árbol como a una página de papel.",
  },
  {
    clue: "Pieza metálica de carpintero y especia aromática (5)",
    answer: "CLAVO",
    difficulty: "medium",
    hintLevels: [
      "Doble definición: carpintería por un lado, cocina por el otro.",
      "Primera pista: se golpea con un martillo.",
      "Segunda pista: especia llamada «de olor».",
      "Empieza por C.",
    ],
    explanation:
      "Doble definición: CLAVO es la pieza que se martilla en la madera y también una especia culinaria.",
  },
  {
    clue: "Instrumento de percusión y pila recargable (7)",
    answer: "BATERIA",
    difficulty: "medium",
    hintLevels: [
      "Dos significados muy actuales para la misma palabra.",
      "Primera pista: conjunto de tambores y platillos.",
      "Segunda pista: componente que da energía al celular o al auto.",
      "Empieza por B.",
    ],
    explanation:
      "Doble definición: BATERÍA es un instrumento musical de percusión y también una fuente de energía eléctrica.",
  },
  {
    clue: "Astro luminoso o celebridad famosa (8)",
    answer: "ESTRELLA",
    difficulty: "easy",
    hintLevels: [
      "Es una doble definición de ocho letras.",
      "Primera pista: punto brillante en el cielo nocturno.",
      "Segunda pista: artista muy reconocido del cine o deporte.",
      "Empieza por E.",
    ],
    explanation:
      "Doble definición: ESTRELLA es un cuerpo celeste luminoso y también una figura célebre.",
  },
  {
    clue: "Emisora de sonido y hueso del antebrazo (5)",
    answer: "RADIO",
    difficulty: "medium",
    hintLevels: [
      "Dos significados de cinco letras: comunicación y anatomía.",
      "Primera pista: medio donde escuchas música y noticias.",
      "Segunda pista: hueso paralelo al cúbito (o mitad del diámetro).",
      "Empieza por R.",
    ],
    explanation:
      "Doble definición: RADIO designa el medio de radiodifusión y también un hueso del antebrazo.",
  },
  {
    clue: "Aderezo para comidas y ritmo bailable caribeño (5)",
    answer: "SALSA",
    difficulty: "easy",
    hintLevels: [
      "Es una doble definición: gastronomía y música.",
      "Primera pista: acompañamiento líquido de un plato.",
      "Segunda pista: género musical bailable muy popular en América Latina.",
      "Empieza por S.",
    ],
    explanation:
      "Doble definición: SALSA es tanto un condimento culinario como el famoso género musical bailable.",
  },
  {
    clue: "Vegetal con raíces o base del pie (6)",
    answer: "PLANTA",
    difficulty: "easy",
    hintLevels: [
      "Doble definición de seis letras.",
      "Primera pista: ser vivo que hace fotosíntesis.",
      "Segunda pista: parte inferior del pie (o piso de un edificio).",
      "Empieza por P.",
    ],
    explanation:
      "Doble definición: PLANTA se refiere a un vegetal y también a la parte inferior del pie.",
  },
  {
    clue: "Cima afilada de montaña y boca del ave (4)",
    answer: "PICO",
    difficulty: "easy",
    hintLevels: [
      "Palabra corta con dos definiciones claras.",
      "Primera pista: cumbre puntiaguda.",
      "Segunda pista: parte dura con la que comen los pájaros.",
      "Empieza por P.",
    ],
    explanation:
      "Doble definición: PICO designa tanto la cumbre de una montaña como la boca de un ave.",
  },
  {
    clue: "Color cálido y fruta cítrica dulce (7)",
    answer: "NARANJA",
    difficulty: "easy",
    hintLevels: [
      "Doble definición muy conocida.",
      "Primera pista: tono entre el rojo y el amarillo.",
      "Segunda pista: fruta con la que se prepara jugo en el desayuno.",
      "Empieza por N.",
    ],
    explanation:
      "Doble definición: NARANJA es al mismo tiempo un color y una fruta cítrica.",
  },
  {
    clue: "Mensaje enviado por correo o naipe de baraja (5)",
    answer: "CARTA",
    difficulty: "easy",
    hintLevels: [
      "Dos acepciones cotidianas de cinco letras.",
      "Primera pista: escrito dentro de un sobre.",
      "Segunda pista: ficha de cartulina para jugar al póker o truco.",
      "Empieza por C.",
    ],
    explanation:
      "Doble definición: CARTA es una correspondencia escrita y también un naipe de baraja.",
  },
  {
    clue: "Diadema real o parte visible del diente (6)",
    answer: "CORONA",
    difficulty: "medium",
    hintLevels: [
      "Doble definición: realeza y odontología.",
      "Primera pista: adorno que lleva un monarca en la cabeza.",
      "Segunda pista: parte blanca del diente o funda dental.",
      "Empieza por C.",
    ],
    explanation:
      "Doble definición: CORONA es el símbolo real en la cabeza y también la parte visible de una pieza dental.",
  },
];

const REVERSALS = [
  {
    clue: "Cariño profundo cuando Roma da la vuelta (4)",
    answer: "AMOR",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Cariño profundo».",
      "«Da la vuelta» indica una inversión (leer al revés).",
      "Lee «Roma» de derecha a izquierda.",
      "Empieza por A y es el sentimiento opuesto al odio.",
    ],
    explanation: "Definición: «Cariño profundo» (AMOR). Inversión («da la vuelta») de ROMA → AMOR.",
  },
  {
    clue: "Ser vivo visto en una lámina al revés (6)",
    answer: "ANIMAL",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Ser vivo».",
      "«Al revés» señala una inversión completa de letras.",
      "Escribe «lámina» empezando por la última letra.",
      "Empieza por A y comprende fauna de todo tipo.",
    ],
    explanation: "Definición: «Ser vivo» (ANIMAL). Inversión («al revés») de LÁMINA → ANIMAL.",
  },
  {
    clue: "Grano blanco que aparece si zorra retrocede (5)",
    answer: "ARROZ",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Grano blanco».",
      "«Retrocede» indica leer una palabra al revés.",
      "Invierte las letras de «zorra».",
      "Empieza por A y es base de la paella y el sushi.",
    ],
    explanation: "Definición: «Grano blanco» (ARROZ). Inversión («retrocede») de ZORRA → ARROZ.",
  },
  {
    clue: "Roedor urbano tras atar en sentido inverso (4)",
    answer: "RATA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Roedor urbano».",
      "«En sentido inverso» indica invertir las letras.",
      "Lee «atar» de atrás hacia adelante.",
      "Empieza por R y se parece a un ratón grande.",
    ],
    explanation: "Definición: «Roedor urbano» (RATA). Inversión («en sentido inverso») de ATAR → RATA.",
  },
  {
    clue: "Salón amplio al girar alas (4)",
    answer: "SALA",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Salón amplio».",
      "«Al girar» indica leer una palabra al revés.",
      "Invierte «alas».",
      "Empieza por S y es una habitación de la casa o cine.",
    ],
    explanation: "Definición: «Salón amplio» (SALA). Inversión («al girar») de ALAS → SALA.",
  },
  {
    clue: "Querer con devoción al voltear una rama (4)",
    answer: "AMAR",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Querer con devoción».",
      "«Al voltear» indica una inversión.",
      "Lee «rama» desde el final hasta el principio.",
      "Empieza por A y es un verbo en infinitivo.",
    ],
    explanation: "Definición: «Querer con devoción» (AMAR). Inversión («al voltear») de RAMA → AMAR.",
  },
  {
    clue: "Casualidad pura si la raza se invierte (4)",
    answer: "AZAR",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Casualidad pura».",
      "«Se invierte» indica leer al revés.",
      "Dale la vuelta a «raza».",
      "Empieza por A y rige los juegos de dados.",
    ],
    explanation: "Definición: «Casualidad pura» (AZAR). Inversión («se invierte») de RAZA → AZAR.",
  },
  {
    clue: "Vacío absoluto cuando Adán vuelve atrás (4)",
    answer: "NADA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Vacío absoluto».",
      "«Vuelve atrás» indica una inversión.",
      "Lee «Adán» de derecha a izquierda.",
      "Empieza por N y equivale a cero o ninguna cosa.",
    ],
    explanation: "Definición: «Vacío absoluto» (NADA). Inversión («vuelve atrás») de ADÁN → NADA.",
  },
];

const ACROSTICS = [
  {
    clue: "Compañero fiel en iniciales: algunas mañanas inspiran grandes obras (5)",
    answer: "AMIGO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Compañero fiel».",
      "«Iniciales» indica tomar la primera letra de cada palabra siguiente.",
      "Toma la primera letra de «Algunas Mañanas Inspiran Grandes Obras».",
      "Empieza por A y es alguien cercano de confianza.",
    ],
    explanation:
      "Definición: «Compañero fiel» (AMIGO). Iniciales de Algunas Mañanas Inspiran Grandes Obras → A-M-I-G-O.",
  },
  {
    clue: "Volumen impreso con iniciales: lecturas inteligentes brindan riqueza oculta (5)",
    answer: "LIBRO",
    difficulty: "easy",
    hintLevels: [
      "La definición es «Volumen impreso».",
      "«Iniciales» señala un acróstico.",
      "Junta la primera letra de «Lecturas Inteligentes Brindan Riqueza Oculta».",
      "Empieza por L y se lee en bibliotecas.",
    ],
    explanation:
      "Definición: «Volumen impreso» (LIBRO). Iniciales de Lecturas Inteligentes Brindan Riqueza Oculta → L-I-B-R-O.",
  },
  {
    clue: "Calor ardiente por principios: flamas unidas encienden grandes ollas (5)",
    answer: "FUEGO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Calor ardiente».",
      "«Principios» indica tomar la letra inicial de cada palabra.",
      "Extrae la primera letra de «Flamas Unidas Encienden Grandes Ollas».",
      "Empieza por F y produce llamas y brasas.",
    ],
    explanation:
      "Definición: «Calor ardiente» (FUEGO). Principios de Flamas Unidas Encienden Grandes Ollas → F-U-E-G-O.",
  },
  {
    clue: "Cubierta ligera del ave en iniciales: pájaros libres usan muchas alas (5)",
    answer: "PLUMA",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Cubierta ligera del ave».",
      "«Iniciales» indica tomar la primera letra de las palabras finales.",
      "Toma las iniciales de «Pájaros Libres Usan Muchas Alas».",
      "Empieza por P y también servía para escribir con tinta.",
    ],
    explanation:
      "Definición: «Cubierta ligera del ave» (PLUMA). Iniciales de Pájaros Libres Usan Muchas Alas → P-L-U-M-A.",
  },
  {
    clue: "Abre puertas según iniciales: largas líneas abren varias entradas (5)",
    answer: "LLAVE",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Abre puertas».",
      "«Iniciales» señala tomar la primera letra de cada palabra.",
      "Lee la primera letra de «Largas Líneas Abren Varias Entradas».",
      "Empieza por L (doble L) y encaja en la cerradura.",
    ],
    explanation:
      "Definición: «Abre puertas» (LLAVE). Iniciales de Largas Líneas Abren Varias Entradas → L-L-A-V-E.",
  },
  {
    clue: "Planta leñosa en principios: altas ramas buscan oscura luz (5)",
    answer: "ARBOL",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Planta leñosa».",
      "«Principios» indica tomar la inicial de cada palabra siguiente.",
      "Junta las primeras letras de «Altas Ramas Buscan Oscura Luz».",
      "Empieza por A y tiene tronco, ramas y hojas.",
    ],
    explanation:
      "Definición: «Planta leñosa» (ÁRBOL). Principios de Altas Ramas Buscan Oscura Luz → A-R-B-O-L.",
  },
  {
    clue: "Galería cultural en iniciales: muchas urnas suelen exhibir obras (5)",
    answer: "MUSEO",
    difficulty: "medium",
    hintLevels: [
      "La definición es «Galería cultural».",
      "«Iniciales» señala un acróstico.",
      "Toma la primera letra de «Muchas Urnas Suelen Exhibir Obras».",
      "Empieza por M y guarda cuadros y esculturas.",
    ],
    explanation:
      "Definición: «Galería cultural» (MUSEO). Iniciales de Muchas Urnas Suelen Exhibir Obras → M-U-S-E-O.",
  },
  {
    clue: "Urbe poblada por iniciales: calles iluminadas unen distintos ámbitos diarios (6)",
    answer: "CIUDAD",
    difficulty: "hard",
    hintLevels: [
      "La definición es «Urbe poblada».",
      "«Iniciales» indica tomar la primera letra de cada palabra siguiente.",
      "Une la inicial de «Calles Iluminadas Unen Distintos Ámbitos Diarios».",
      "Empieza por C y tiene barrios y avenidas.",
    ],
    explanation:
      "Definición: «Urbe poblada» (CIUDAD). Iniciales de Calles Iluminadas Unen Distintos Ámbitos Diarios → C-I-U-D-A-D.",
  },
];

// Interleave pools in round-robin order so daily puzzles have rich variety
const pools = [
  ANAGRAMS.map((p) => ({ ...p, clueType: "anagram" })),
  HIDDEN_WORDS.map((p) => ({ ...p, clueType: "hidden-word" })),
  DOUBLE_DEFINITIONS.map((p) => ({ ...p, clueType: "double-definition" })),
  REVERSALS.map((p) => ({ ...p, clueType: "reversal" })),
  ACROSTICS.map((p) => ({ ...p, clueType: "charade" })),
];

const combined = [];
let remaining = true;
while (remaining) {
  remaining = false;
  for (const pool of pools) {
    if (pool.length > 0) {
      combined.push(pool.shift());
      remaining = true;
    }
  }
}

const TODAY = new Date().toISOString().split("T")[0];

const puzzles = combined.map((item, idx) => {
  const printDate = addDays(START_DATE, idx);
  return {
    id: idx + 1,
    printDate,
    publishDate: printDate,
    status: printDate <= TODAY ? "published" : "scheduled",
    clue: item.clue,
    answer: toBase64(item.answer),
    clueType: item.clueType,
    difficulty: item.difficulty,
    hintLevels: item.hintLevels.map(toBase64),
    explanation: toBase64(item.explanation),
  };
});

const outPath = path.join("data", "criptico-es", "puzzles.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(
  outPath,
  JSON.stringify(
    {
      lastUpdated: new Date().toISOString(),
      puzzles,
    },
    null,
    2
  ) + "\n",
  "utf8"
);

console.log(
  `[build-criptico-es] Wrote ${puzzles.length} puzzles (${puzzles[0].printDate}..${puzzles[puzzles.length - 1].printDate}) to ${outPath}`
);
