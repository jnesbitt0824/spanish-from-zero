/* Verb list, conjugator, number words and cheat sheets */
{
const V = [
 ['hablar','to speak'],['trabajar','to work'],['estudiar','to study'],['comprar','to buy'],['tomar','to take, to drink'],['llamar','to call'],
 ['necesitar','to need'],['mirar','to look at'],['escuchar','to listen to'],['ayudar','to help'],['caminar','to walk'],['cocinar','to cook'],
 ['buscar','to look for'],['llegar','to arrive'],['pagar','to pay'],['viajar','to travel'],['esperar','to wait, to hope'],['terminar','to finish'],
 ['comer','to eat'],['beber','to drink'],['aprender','to learn'],['vender','to sell'],['vivir','to live'],['escribir','to write'],['abrir','to open'],['recibir','to receive'],
 ['ser','to be (what)',{pres:'soy eres es somos sois son',pret:'fui fuiste fue fuimos fuisteis fueron',imp:'era eras era éramos erais eran'}],
 ['estar','to be (how, where)',{pres:'estoy estás está estamos estáis están',ps:'estuv'}],
 ['tener','to have',{sc:'e>ie',yo:'tengo',ps:'tuv',fs:'tendr'}],
 ['ir','to go',{pres:'voy vas va vamos vais van',pret:'fui fuiste fue fuimos fuisteis fueron',imp:'iba ibas iba íbamos ibais iban'}],
 ['hacer','to do, to make',{yo:'hago',ps:'hic',fs:'har'}],
 ['poder','can, to be able to',{sc:'o>ue',ps:'pud',fs:'podr'}],
 ['querer','to want',{sc:'e>ie',ps:'quis',fs:'querr'}],
 ['venir','to come',{sc:'e>ie',yo:'vengo',ps:'vin',fs:'vendr'}],
 ['decir','to say, to tell',{sc:'e>i',yo:'digo',ps:'dij',fs:'dir'}],
 ['poner','to put',{yo:'pongo',ps:'pus',fs:'pondr'}],
 ['salir','to go out, to leave',{yo:'salgo',fs:'saldr'}],
 ['ver','to see',{pres:'veo ves ve vemos veis ven',pret:'vi viste vio vimos visteis vieron',imp:'veía veías veía veíamos veíais veían'}],
 ['dar','to give',{pres:'doy das da damos dais dan',pret:'di diste dio dimos disteis dieron'}],
 ['saber','to know (facts)',{yo:'sé',ps:'sup',fs:'sabr'}],
 ['conocer','to know (people, places)',{yo:'conozco'}],
 ['traer','to bring',{yo:'traigo',ps:'traj'}],
 ['pensar','to think',{sc:'e>ie'}],['empezar','to begin',{sc:'e>ie'}],['entender','to understand',{sc:'e>ie'}],['cerrar','to close',{sc:'e>ie'}],
 ['volver','to return',{sc:'o>ue'}],['encontrar','to find',{sc:'o>ue'}],['jugar','to play',{sc:'u>ue'}],
 ['dormir','to sleep',{sc:'o>ue'}],['pedir','to ask for, to order',{sc:'e>i'}],['sentir','to feel',{sc:'e>ie'}],['preferir','to prefer',{sc:'e>ie'}],
 ['leer','to read',{pret:'leí leíste leyó leímos leísteis leyeron'}],
 ['oír','to hear',{pres:'oigo oyes oye oímos oís oyen',pret:'oí oíste oyó oímos oísteis oyeron',imp:'oía oías oía oíamos oíais oían',fs:'oir'}]
];
const END = {
 pres:{ar:['o','as','a','amos','áis','an'],er:['o','es','e','emos','éis','en'],ir:['o','es','e','imos','ís','en']},
 pret:{ar:['é','aste','ó','amos','asteis','aron'],er:['í','iste','ió','imos','isteis','ieron'],ir:['í','iste','ió','imos','isteis','ieron']},
 imp:{ar:['aba','abas','aba','ábamos','abais','aban'],er:['ía','ías','ía','íamos','íais','ían'],ir:['ía','ías','ía','íamos','íais','ían']},
 fut:['é','ás','á','emos','éis','án']
};
const swap = (stem, sc) => { const [a, b] = sc.split('>'), i = stem.lastIndexOf(a); return stem.slice(0, i) + b + stem.slice(i + 1); };
const conj = (inf, t) => {
  const x = (V.find(v => v[0] === inf) || [])[2] || {};
  if (x[t]) return x[t].split(' ');
  const c = inf.slice(-2).replace('í', 'i'), stem = inf.slice(0, -2);
  if (t === 'fut') return END.fut.map(e => (x.fs || inf) + e);
  if (t === 'imp') return END.imp[c].map(e => stem + e);
  if (t === 'pres') return END.pres[c].map((e, i) => i === 0 && x.yo ? x.yo : (x.sc && ![3, 4].includes(i) ? swap(stem, x.sc) : stem) + e);
  if (x.ps) return ['e', 'iste', 'o', 'imos', 'isteis', x.ps.endsWith('j') ? 'eron' : 'ieron'].map((e, i) => (x.ps === 'hic' && i === 2 ? 'hiz' : x.ps) + e);
  return END.pret[c].map((e, i) => {
    let s = stem;
    if (i === 0 && c === 'ar') s = s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');
    if (c === 'ir' && x.sc && (i === 2 || i === 5)) s = swap(stem, x.sc[0] === 'o' ? 'o>u' : 'e>i');
    return s + e;
  });
};
window.VERBS = V.map(([inf, en, x]) => ({ inf, en, irr: !!x }));
window.conj = conj;
window.TENSES = { pres: 'Present', pret: 'Preterite (did)', imp: 'Imperfect (used to)', fut: 'Future (will)' };
window.PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];

const U = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' ');
const T = [,,, 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const H = [, 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
window.numWord = n => n < 30 ? U[n] : n < 100 ? T[n / 10 | 0] + (n % 10 ? ' y ' + U[n % 10] : '') : n === 100 ? 'cien' : H[n / 100 | 0] + (n % 100 ? ' ' + window.numWord(n % 100) : '');

window.SHEETS = [
{id:'ser-estar',title:'Ser or estar',body:`
| Use ser for | Use estar for
| who or what: {Soy Ana.} | where: {Estoy en casa.}
| origin: {Es de Cuba.} | feelings: {Está triste.}
| job: {Son médicos.} | health: {Estoy enfermo.}
| character: {Es amable.} | results: {Está roto.}
| time: {Son las dos.} | in progress: {Está lloviendo.}
| place of an event: {La boda es aquí.} | taste right now: {Está rico.}
| Person | ser | estar
| yo | {soy} | {estoy}
| tú | {eres} | {estás}
| él, ella, usted | {es} | {está}
| nosotros | {somos} | {estamos}
| vosotros | {sois} | {estáis}
| ellos, ustedes | {son} | {están}`},
{id:'pronouns',title:'All the pronouns',body:`
| Who | Object (it, him) | Indirect (to) | Reflexive | After a preposition
| yo | {me} | {me} | {me} | {mí}
| tú | {te} | {te} | {te} | {ti}
| él, ella, usted | {lo / la} | {le} | {se} | {él / ella / usted}
| nosotros | {nos} | {nos} | {nos} | {nosotros}
| vosotros | {os} | {os} | {os} | {vosotros}
| ellos, ustedes | {los / las} | {les} | {se} | {ellos / ustedes}
- Order: person, then thing. {Me lo das.}
- {le} or {les} before {lo, la, los, las} becomes {se}. {Se lo doy.}
- Before a conjugated verb, or attached to an infinitive, -ando form or positive command.
- "With me" and "with you" are {conmigo} and {contigo}.`},
{id:'endings',title:'Verb endings at a glance',body:`
## Present
| | -ar | -er | -ir
| yo | -o | -o | -o
| tú | -as | -es | -es
| él, ella | -a | -e | -e
| nosotros | -amos | -emos | -imos
| vosotros | -áis | -éis | -ís
| ellos | -an | -en | -en
## Preterite: it happened
| | -ar | -er and -ir
| yo | -é | -í
| tú | -aste | -iste
| él, ella | -ó | -ió
| nosotros | -amos | -imos
| vosotros | -asteis | -isteis
| ellos | -aron | -ieron
## Imperfect: used to, was doing
| | -ar | -er and -ir
| yo | -aba | -ía
| tú | -abas | -ías
| él, ella | -aba | -ía
| nosotros | -ábamos | -íamos
| vosotros | -abais | -íais
| ellos | -aban | -ían
## Future and conditional: add to the infinitive
| | will | would
| yo | -é | -ía
| tú | -ás | -ías
| él, ella | -á | -ía
| nosotros | -emos | -íamos
| vosotros | -éis | -íais
| ellos | -án | -ían`},
{id:'questions',title:'Question words',body:`
| Spanish | English | Example
| {¿Qué?} | what | {¿Qué quieres?}
| {¿Cuál?} | which, what | {¿Cuál es tu nombre?}
| {¿Quién?} | who | {¿Quién es?}
| {¿Dónde?} | where | {¿Dónde está el baño?}
| {¿Adónde?} | where to | {¿Adónde vamos?}
| {¿Cuándo?} | when | {¿Cuándo llegas?}
| {¿Cómo?} | how | {¿Cómo estás?}
| {¿Por qué?} | why | {¿Por qué no?}
| {¿Cuánto?} | how much | {¿Cuánto cuesta?}
| {¿Cuántos?} | how many | {¿Cuántos son?}`},
{id:'por-para',title:'Por or para',body:`
| Para looks ahead | Por looks at the cause or path
| purpose: {para aprender} | reason: {por amor}
| recipient: {para ti} | thanks: {gracias por todo}
| destination: {el tren para Sevilla} | through: {por el parque}
| deadline: {para el lunes} | duration, part of day: {por la noche}
| opinion: {para mí} | price, exchange: {por diez euros}
| | per: {dos veces por semana}`},
{id:'connectors',title:'Joining words and fillers',body:`
| Spanish | English
| {y} (e before i-) | and
| {o} (u before o-) | or
| {pero} | but
| {porque} | because
| {así que} | so
| {entonces} | then, so
| {también} | also
| {tampoco} | neither
| {además} | besides
| {aunque} | although
| {mientras} | while
| {cuando} | when
| {si} | if
| {por eso} | that's why
| {sin embargo} | however
## To buy yourself time
| Spanish | English
| {pues...} | well...
| {bueno...} | well, okay...
| {a ver...} | let's see...
| {es que...} | the thing is...
| {o sea} | I mean
| {¿verdad?} | right?`},
{id:'false-friends',title:'False friends',body:`
These look like English words and mean something else.
| Spanish | Really means | And the English word is
| {embarazada} | pregnant | embarrassed: {avergonzado}
| {éxito} | success | exit: {salida}
| {ropa} | clothes | rope: {cuerda}
| {sopa} | soup | soap: {jabón}
| {librería} | bookshop | library: {biblioteca}
| {constipado} | having a cold | constipated: {estreñido}
| {actualmente} | currently | actually: {en realidad}
| {asistir} | to attend | to assist: {ayudar}
| {realizar} | to carry out | to realise: {darse cuenta}
| {sensible} | sensitive | sensible: {sensato}
| {carpeta} | folder | carpet: {alfombra}
| {molestar} | to bother | to molest: {abusar de}`},
{id:'regions',title:'Spain and Latin America',body:`
Spanish speakers understand each other everywhere. These are the differences you will notice first.
| English | Spain | Latin America
| car | {coche} | {carro, auto}
| mobile phone | {móvil} | {celular}
| computer | {ordenador} | {computadora}
| juice | {zumo} | {jugo}
| potato | {patata} | {papa}
| ticket | {billete} | {boleto}
| flat | {piso} | {apartamento, departamento}
| you all (friends) | {vosotros} | {ustedes}
- **z** and soft **c** sound like "th" in most of Spain and "s" in Latin America.
- In Argentina and Uruguay {tú tienes} is {vos tenés}, and **ll** and **y** sound like "sh".
!warn {Coger} means to take or catch in Spain, and is vulgar in much of Latin America. {Tomar} is safe everywhere: {tomar el autobús}.`}
];
}
