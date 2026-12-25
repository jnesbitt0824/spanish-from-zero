/* Lesson text format, one block per line:
   ## heading   - bullet   | table | row (first row = header)   > Spanish = English (tap to hear)
   A: Spanish = English (dialogue line)   !why / !tip / !warn callout   anything else = paragraph
   Inline: **bold**, {Spanish you can tap to hear}
   Checks: ? prompt | right | wrong | wrong | wrong || why     ~ prompt | typed answer / other answer || why
           & Spanish to hear | right meaning | wrong | wrong | wrong || why */
window.LESSONS = [
{id:'L01',stage:1,title:'Spanish sounds and spelling',sum:'Five vowels, a few tricky consonants, and where the stress falls',topics:['greetings'],body:`
!why Spanish is written almost exactly as it sounds. Learn the rules in this lesson and you can read any word aloud correctly, even one you have never seen.
## The five vowels never change
English vowels slide around. Spanish has five short, clean vowels that sound the same in every word. If you get only one thing right in your accent, make it these.
| Vowel | Sounds like | Example
| a | "ah" in father | {casa} (house)
| e | "eh" in met | {mesa} (table)
| i | "ee" in see | {sí} (yes)
| o | "oh", cut short | {ojo} (eye)
| u | "oo" in food | {uno} (one)
Say them clipped, with no glide at the end. English speakers tend to say "noh-oo" for {no}. Spanish {no} stops dead on the "oh".
## Consonants that work differently
Most consonants are close to English. These are the ones to learn:
| Letter | Sound | Example
| h | always silent | {hola} (hello)
| j | strong "h" from the throat | {jugo} (juice)
| g before e, i | same as j | {gente} (people)
| g elsewhere | hard g as in go | {gato} (cat)
| ll | "y" in most places | {calle} (street)
| ñ | "ny" in canyon | {mañana} (tomorrow)
| rr, or r at the start | rolled | {perro} (dog)
| single r in the middle | quick tap, like the tt in American "butter" | {pero} (but)
| v and b | the same soft b sound | {vino} (wine)
| qu | "k", the u is silent | {queso} (cheese)
| z, and c before e, i | "s" in Latin America, "th" in most of Spain | {cerveza} (beer)
!tip In {gue} and {gui} the u is silent and only keeps the g hard: {guitarra}. Two dots mean you do say the u: {pingüino}.
## Where the stress goes
Every word has one strong syllable. Three rules cover all of them:
- Ends in a vowel, **n** or **s**: stress the second-to-last syllable. {ca-sa}, {ha-blan}, {lu-nes}
- Ends in any other consonant: stress the last syllable. {ho-tel}, {ha-blar}, {ciu-dad}
- Has a written accent: ignore both rules and stress the accented vowel. {ca-fé}, {te-lé-fo-no}, {a-diós}
So an accent mark is not decoration. It tells you where to push. It can also separate two words that sound alike:
| With accent | Without accent
| {sí} = yes | {si} = if
| {tú} = you | {tu} = your
| {él} = he | {el} = the
| {qué} = what? | {que} = that
## Upside-down punctuation
Questions and exclamations open with an inverted mark, so a reader knows the tone from the first word.
> ¿Hablas español? = Do you speak Spanish?
> ¡Qué bueno! = How great!
!warn {pero} (but) and {perro} (dog) differ only by the rolled r. {año} (year) and {ano} (anus) differ only by the tilde. Say and write the ñ.
## Read these aloud
Tap each one, listen, then copy it out loud twice.
> Hola, me llamo Ana. = Hi, my name is Ana.
> El perro come queso. = The dog eats cheese.
> Mañana hablo con José. = Tomorrow I'm talking with José.
`,check:`
? Which letter is always silent in Spanish? | h | j | ll | ñ || {hola} is said "OH-la". The h is never pronounced on its own.
? How do you say the {j} in {jugo}? | A strong h from the throat | Like the j in jump | It is silent | Like a y || {jugo} sounds close to "HOO-go".
? Which syllable is stressed in {hablar}? | The last: ha-BLAR | The first: HA-blar | Both equally | It depends on the speaker || It ends in r, which is not a vowel, n or s, so the last syllable is strong.
? Which syllable is stressed in {casa}? | The first: CA-sa | The last: ca-SA | Both equally | Neither || Words ending in a vowel are stressed on the second-to-last syllable.
? What does an accent mark mainly tell you? | Which syllable to stress | To make the vowel longer | To raise your pitch into a question | That the word is formal || {café} is ca-FÉ. Accents also separate pairs such as {sí} and {si}.
? What does {perro} mean? | dog | but | cat | pear || Rolled rr is {perro}, dog. A single tap is {pero}, but.
~ Type the Spanish word for "tomorrow". | mañana || {mañana} needs the ñ, which sounds like the ny in canyon.
& ¿Hablas español? | Do you speak Spanish? | Are you Spanish? | I speak Spanish. | Where is Spain? || {hablas} means you speak.
`},
{id:'L02',stage:1,title:'Greetings and introducing yourself',sum:'Say hello, give your name, and choose between tú and usted',topics:['greetings','people'],body:`
!why These lines open every conversation you will ever have in Spanish. They are fixed phrases, so you can use them today without knowing any grammar.
## Saying hello
| Spanish | When
| {Hola} | any time, anyone
| {Buenos días} | morning, until about noon
| {Buenas tardes} | afternoon and early evening
| {Buenas noches} | after dark, both hello and good night
{Hola} goes with any of the others: {Hola, buenos días}. Greeting people when you walk into a small shop, a lift or a waiting room is normal and expected.
## Two words for "you"
Spanish makes you choose how close you are to someone:
- {tú} is for friends, family, children, and people your own age in casual settings.
- {usted} is for strangers, older people, officials and customers. It is written **Ud.** for short.
The verb changes with it, so the same question has two versions:
> ¿Cómo estás? = How are you? (tú)
> ¿Cómo está usted? = How are you? (usted)
!tip Not sure? Start with {usted}. If they want to be casual they will say {puedes tutearme} or simply use {tú} with you. In Argentina, Uruguay and parts of Central America you will also hear {vos} in place of {tú}.
## Asking and giving your name
{Me llamo} literally means "I call myself". It is the most common way to give your name.
> ¿Cómo te llamas? = What's your name? (tú)
> ¿Cómo se llama usted? = What's your name? (usted)
> Me llamo Daniel. = My name is Daniel.
> Soy Daniel. = I'm Daniel.
> Mucho gusto. = Nice to meet you.
> Igualmente. = Likewise.
## Saying where you are from
> ¿De dónde eres? = Where are you from? (tú)
> Soy de Canadá. = I'm from Canada.
> Vivo en Chicago. = I live in Chicago.
## How are you? Real answers
| Spanish | English
| {Muy bien, gracias} | very well, thanks
| {Bien, ¿y tú?} | good, and you?
| {Más o menos} | so-so
| {Cansado / cansada} | tired (a man / a woman says it)
## Saying goodbye
> Hasta luego. = See you later.
> Hasta mañana. = See you tomorrow.
> Nos vemos. = See you around.
> Que tengas un buen día. = Have a good day.
{Adiós} is correct but can sound final. {Hasta luego} is the everyday choice, even with a shopkeeper you may never see again.
## Put it together
A: ¡Hola! ¿Cómo te llamas? = Hi! What's your name?
B: Me llamo Lucía. ¿Y tú? = My name is Lucía. And you?
A: Soy Marcos. Mucho gusto. = I'm Marcos. Nice to meet you.
B: Igualmente. ¿De dónde eres? = Likewise. Where are you from?
A: Soy de Texas. ¿Y tú? = I'm from Texas. And you?
B: De Colombia. Bueno, ¡hasta luego! = From Colombia. Well, see you later!
!warn Don't say {Me llamo es Daniel}. {Me llamo} already contains the verb. Choose {Me llamo Daniel} or {Mi nombre es Daniel}.
`,check:`
? You walk into a bakery at 9 a.m. What fits best? | Buenos días | Buenas noches | Buenas tardes | Hasta luego || {Buenos días} is used until around noon.
? You are speaking to an elderly stranger. Which "you" do you use? | usted | tú | yo | ella || {usted} shows respect and is the safe choice with strangers.
? Which sentence is correct? | Me llamo Daniel. | Me llamo es Daniel. | Yo llamo Daniel. | Mi llamo Daniel. || {Me llamo} already means "my name is".
? Someone says {Mucho gusto}. What do you reply? | Igualmente | De nada | Por favor | Hasta mañana || {Igualmente} means likewise.
? What does {Hasta luego} mean? | See you later | Good night | See you tomorrow | Welcome || {Hasta} means until and {luego} means later.
? Which question asks where someone is from? | ¿De dónde eres? | ¿Cómo eres? | ¿Dónde vives? | ¿Quién eres? || {¿De dónde...?} is from where. {¿Dónde vives?} asks where you live.
~ Type "I'm from Canada" in Spanish. | Soy de Canadá / Yo soy de Canadá || {Soy de} plus the place gives your origin.
& ¿Cómo está usted? | How are you? (formal) | What is your name? | Where are you? | Who is it? || {usted} marks it as formal.
`},
{id:'L03',stage:1,title:'Nouns: el, la, un, una',sum:'Every noun has a gender. How to guess it, and how to make plurals',topics:['home','food'],body:`
!why Gender touches articles, adjectives and pronouns, so it appears in almost every sentence. Learning each noun **together with its article** saves you from relearning it later.
## Masculine and feminine
Every Spanish noun is masculine or feminine, including objects. This is a grammar label and says nothing about the thing itself.
| | the | a / an
| Masculine | {el libro} | {un libro}
| Feminine | {la mesa} | {una mesa}
## Guessing the gender
Endings are right most of the time:
| Usually masculine | Usually feminine
| -o: {el vaso} | -a: {la silla}
| -or: {el color} | -ción, -sión: {la canción}
| -aje: {el viaje} | -dad, -tad: {la ciudad}
| -l, -n, -r: {el papel} | -tud, -umbre: {la costumbre}
Other endings, such as **-e**, go either way: {el café}, {la leche}. Learn those with their article.
## The famous exceptions
- {el día} (day), {el mapa} (map), {el problema} (problem), {el sistema} (system): masculine even though they end in -a. Many of these are Greek words ending in **-ma**.
- {la mano} (hand), {la foto} (photo), {la moto} (motorbike): feminine even though they end in -o. {foto} is short for {fotografía} and {moto} for {motocicleta}.
!tip {el agua} (water) is feminine, but uses {el} because {la agua} is hard to say. The same goes for {el hambre} (hunger). Any adjective stays feminine: {el agua fría}. In the plural the {la} returns: {las aguas}.
## Making plurals
| Ends in | Add | Example
| a vowel | -s | {libro}, {libros}
| a consonant | -es | {papel}, {papeles}
| -z | change to -ces | {lápiz}, {lápices}
| -s, unstressed ending | nothing | {el lunes}, {los lunes}
The articles become plural too: {el} becomes {los}, {la} becomes {las}. {Unos} and {unas} mean some.
> los libros y las mesas = the books and the tables
> unas manzanas = some apples
A mixed group takes the masculine form: {los hijos} can mean sons, or sons and daughters.
## When Spanish uses "the" and English doesn't
- Talking about things in general: {Me gusta el café} is "I like coffee".
- Days of the week: {el lunes} is "on Monday".
- Titles, when talking about the person: {la señora López}.
And the reverse: drop {un} or {una} for jobs. {Soy profesor} is "I am a teacher".
> El problema es la llave. = The problem is the key.
> Necesito una silla y un vaso. = I need a chair and a glass.
!warn Don't learn {mesa} = table. Learn {la mesa} = the table. The flashcards in this app always show the article for that reason.
`,check:`
? Which article goes with {canción} (song)? | la | el | los | un || Nouns in -ción are feminine: {la canción}.
? Which article goes with {problema}? | el | la | las | una || {problema} is one of the Greek -ma words, which are masculine.
? What is the plural of {lápiz}? | lápices | lápizes | lápizs | lápiz || z changes to c before -es.
? What is the plural of {la ciudad}? | las ciudades | las ciudads | los ciudades | la ciudades || It ends in a consonant, so add -es, and {la} becomes {las}.
? How do you say "the hand"? | la mano | el mano | la mana | el mana || {la mano} is feminine despite its -o.
? {los hijos} can refer to... | sons, or sons and daughters | only daughters | only one son | parents || Mixed groups use the masculine plural.
? How do you say "I am a teacher" (a man)? | Soy profesor. | Soy un profesor. | Soy el profesor. | Estoy profesor. || Jobs after {ser} normally take no article.
~ Type "the books" in Spanish. | los libros || {el libro} becomes {los libros}.
`},
{id:'L04',stage:1,title:'Who is who: pronouns and ser',sum:'I, you, she, we, and the first verb "to be"',topics:['people','work'],body:`
!why {Ser} is the most used verb in Spanish. With it you can already say who you are, what you do, and what things are.
## The people in a sentence
| Spanish | English
| {yo} | I
| {tú} | you (one friend)
| {usted} | you (one person, formal)
| {él} / {ella} | he / she
| {nosotros} / {nosotras} | we (mixed or men / all women)
| {vosotros} / {vosotras} | you all (friends, Spain only)
| {ustedes} | you all
| {ellos} / {ellas} | they (mixed or men / all women)
In Latin America {ustedes} covers every "you all". In Spain {vosotros} is used with friends and {ustedes} is formal. You can hide {vosotros} from drills under More, Settings.
## Ser: to be, for what something is
| Person | ser
| yo | {soy}
| tú | {eres}
| él, ella, usted | {es}
| nosotros | {somos}
| vosotros | {sois}
| ellos, ustedes | {son}
{Usted} always takes the same verb form as he and she. {Ustedes} always takes the same form as they. That holds for every verb you will learn.
## You can usually drop the pronoun
The ending already shows who is meant, so {Soy Ana} is more natural than {Yo soy Ana}. Keep the pronoun when you want contrast, or when {es} could be he, she or you.
> Soy estudiante. = I'm a student.
> Somos amigos. = We're friends.
> Yo soy de Perú, pero ella es de Chile. = I'm from Peru, but she's from Chile.
## What ser is used for
- **Identity:** {Soy Marta.}
- **Origin:** {Son de México.}
- **Job:** {Es médica.}
- **What someone or something is like:** {La casa es grande.}
- **Time and date:** {Es la una.}
- **Material and owner:** {Es de madera.} {Es de Juan.}
Spanish has a second "to be", {estar}, for how and where something is. That is lesson 9. Until then, use {ser} for what something **is**.
## Saying whose it is
Spanish has no apostrophe-s. Turn it around with {de}:
> el coche de María = María's car
> la casa de mis padres = my parents' house
## Yes/no questions and "not"
Keep the word order and raise your voice at the end. For a negative put {no} right before the verb.
> ¿Eres de aquí? = Are you from here?
> No, no soy de aquí. = No, I'm not from here.
!tip The double {no} is normal. The first one answers the question, the second one makes the verb negative.
!warn There is no word for "it" as a subject. "It is easy" is just {Es fácil}.
`,check:`
? Fill in: {Nosotros ___ amigos.} | somos | son | soy | sois || {nosotros} goes with {somos}.
? Fill in: {¿Usted ___ el doctor?} | es | eres | son | soy || {usted} takes the same form as {él} and {ella}.
? How do you say "It is easy"? | Es fácil. | Lo es fácil. | Ello es fácil. | Eres fácil. || Spanish leaves out "it" as a subject.
? How do you say "María's car"? | el coche de María | María's coche | el María coche | la coche María || Ownership uses {de}.
? A group of three women. Which word means "they"? | ellas | ellos | nosotras | ustedes || All women: {ellas}. One man in the group makes it {ellos}.
? Which is the most natural way to say "I'm a student"? | Soy estudiante. | Yo soy un estudiante. | Es estudiante. | Yo estudiante. || The ending of {soy} shows the person, and jobs take no article.
~ Type "She is from Chile". (Use the pronoun.) | Ella es de Chile || {ella es} plus {de}.
& No somos de aquí. | We're not from here. | They're not from here. | I'm not from here. | We're from here. || {somos} means we are.
`},
{id:'L05',stage:1,title:'Describing people and things',sum:'Adjectives that match, where they go, and my, your, his',topics:['colors','feelings','family'],body:`
!why Adjectives turn labels into sentences. The one rule that matters is matching: the adjective copies the noun's gender and number.
## Adjectives match the noun
| | One | More than one
| Masculine | {el gato negro} | {los gatos negros}
| Feminine | {la casa negra} | {las casas negras}
How an adjective changes depends on its ending:
- Ends in **-o**: four forms. {alto, alta, altos, altas}
- Ends in **-e** or most consonants: two forms. {grande, grandes}; {fácil, fáciles}
- Nationalities ending in a consonant add **-a**: {español, española}; {inglés, inglesa}
Nationalities and languages take a small letter: {Soy canadiense}.
## The adjective goes after
English says "a red car". Spanish says "a car red".
> un coche rojo = a red car
> una persona interesante = an interesting person
Numbers and words like many go before: {tres coches}, {muchos amigos}.
A few common adjectives often go before and get shorter in front of a masculine noun:
| Full form | Before a masculine noun
| {bueno} | {un buen día}
| {malo} | {un mal día}
| {primero} | {el primer piso}
| {grande} | {un gran hombre} (also before feminine nouns)
!tip {grande} changes meaning with position. {Una casa grande} is a big house. {Una gran casa} is a great house.
## My, your, his, her, our
| Owner | One thing | Several things
| my | {mi} | {mis}
| your (tú) | {tu} | {tus}
| his, her, your (usted), their | {su} | {sus}
| our | {nuestro / nuestra} | {nuestros / nuestras}
These match **the thing owned**, and not the owner: {sus libros} is his books, her books or their books. If {su} is unclear, say {de él}, {de ella} or {de ellos} instead.
> Mi hermana es alta. = My sister is tall.
> Nuestros vecinos son simpáticos. = Our neighbours are nice.
## Very, a little, too
Put these before the adjective. They never change.
| Spanish | English
| {muy} | very
| {un poco} | a little
| {bastante} | quite
| {demasiado} | too
> El examen es demasiado difícil. = The exam is too difficult.
## Describe someone
> Mi mejor amigo es bajo, moreno y muy divertido. = My best friend is short, dark-haired and very funny.
> Tiene los ojos verdes. = He has green eyes.
!warn The matching applies after {ser} too. A woman says {Soy alta}, never {Soy alto}. {Las manzanas son rojas} matches both ways.
`,check:`
? How do you say "a red car"? | un coche rojo | un rojo coche | un coche roja | una coche roja || The adjective follows the noun and matches {coche}, which is masculine.
? Fill in: {Las casas son ___.} | blancas | blancos | blanca | blanco || Feminine plural, to match {las casas}.
? Which is right for "our house"? | nuestra casa | nuestro casa | nuestras casa | nosotros casa || {casa} is feminine and there is one of it.
? What can {sus amigos} mean? | his, her or their friends | only his friends | my friends | our friends || {sus} covers his, her, their and your (usted).
? Fill in: {Es un ___ día.} (good) | buen | bueno | buena | bien || {bueno} shortens to {buen} before a masculine noun.
? How would you say "easy books"? | libros fáciles | libros fácil | fáciles libros | libros fácils || {fácil} ends in a consonant, so its plural adds -es.
~ Type "my sister is tall" in Spanish. | Mi hermana es alta || {alta} matches {hermana}.
~ Type "very difficult" (one thing, any gender). | muy difícil || {muy} never changes.
`},
{id:'L06',stage:1,title:'Numbers, age and tener',sum:'Count to a thousand, and use "to have" for age, hunger and more',topics:['numbers','family','feelings'],body:`
!why Prices, times, addresses and ages all need numbers. {Tener} is the second verb to know by heart, because Spanish uses it where English says "I am".
## 0 to 15: learn these by heart
| | | 
| 0 {cero} | 1 {uno} | 2 {dos}
| 3 {tres} | 4 {cuatro} | 5 {cinco}
| 6 {seis} | 7 {siete} | 8 {ocho}
| 9 {nueve} | 10 {diez} | 11 {once}
| 12 {doce} | 13 {trece} | 14 {catorce}
| 15 {quince} | |
## 16 to 99: build them
- 16 to 19 are one word: {dieciséis, diecisiete, dieciocho, diecinueve}
- 20 is {veinte}, and 21 to 29 are one word: {veintiuno, veintidós, veintitrés}
- From 31 on, use three words with {y}: {treinta y uno}, {cuarenta y dos}
| 30 {treinta} | 40 {cuarenta} | 50 {cincuenta}
| 60 {sesenta} | 70 {setenta} | 80 {ochenta}
| 90 {noventa} | 100 {cien} |
!warn 60 and 70 are easy to mix up. {seSenta} has the S of {seis}. {seTenta} has the T of {siete}.
## Hundreds and beyond
{Cien} is exactly 100. From 101 it becomes {ciento}: {ciento uno}. There is no {y} after the hundreds: {ciento cincuenta}.
| 200 {doscientos} | 500 {quinientos} | 700 {setecientos}
| 900 {novecientos} | 1,000 {mil} | 1,000,000 {un millón}
Hundreds match the noun: {doscientas personas}. {Uno} shortens before a masculine noun: {un libro}, {veintiún libros}, {una mesa}.
## Tener: to have
| Person | tener
| yo | {tengo}
| tú | {tienes}
| él, ella, usted | {tiene}
| nosotros | {tenemos}
| vosotros | {tenéis}
| ellos, ustedes | {tienen}
> Tengo dos hermanos. = I have two brothers (or siblings).
> ¿Tienes hijos? = Do you have children?
> No tengo coche. = I don't have a car.
## Age: you "have" years
> ¿Cuántos años tienes? = How old are you?
> Tengo treinta años. = I'm thirty.
## More things you "have" in Spanish
| Spanish | English
| {tengo hambre} | I'm hungry
| {tengo sed} | I'm thirsty
| {tengo frío} / {calor} | I'm cold / hot
| {tengo sueño} | I'm sleepy
| {tengo miedo} | I'm scared
| {tengo prisa} | I'm in a hurry
| {tienes razón} | you're right
To say "very", use {mucho} or {mucha}, since these are nouns: {tengo mucha hambre}, {tengo mucho frío}.
!warn {Soy treinta} and {Estoy hambre} are the classic beginner mistakes. Age and hunger go with {tener}.
!tip Practise with real life. Read car plates, prices and bus numbers to yourself in Spanish. Then try the 60-second number drill in Practice.
`,check:`
? How do you say 60? | sesenta | setenta | seiscientos | dieciséis || {sesenta} has the s of {seis}.
? How do you say "I'm thirty years old"? | Tengo treinta años. | Soy treinta años. | Estoy treinta años. | Tengo trece años. || Age uses {tener}. {trece} is 13.
? What is 45? | cuarenta y cinco | cuarentacinco | catorce y cinco | cincuenta y cuatro || From 31 on: tens, {y}, units.
? How do you say 150? | ciento cincuenta | cien cincuenta | ciento y cincuenta | cientos cincuenta || {cien} becomes {ciento}, with no {y}.
? Fill in: {Tengo ___ hambre.} (very) | mucha | muy | mucho | más || {hambre} is a feminine noun, so use {mucha}.
? What does {Tengo prisa} mean? | I'm in a hurry | I'm proud | I'm right | I'm tired || {prisa} means hurry.
~ Type "We have a car" in Spanish. | Tenemos un coche / Nosotros tenemos un coche / Tenemos un carro / Tenemos un auto || {tenemos} means we have. Car is {coche}, {carro} or {auto}, depending on the country.
& ¿Cuántos años tienes? | How old are you? | How many do you have? | What time is it? | What year is it? || Literally: how many years do you have?
`},
{id:'L07',stage:2,title:'Your first regular verbs: -ar',sum:'One pattern unlocks hundreds of verbs',topics:['work','hobbies'],body:`
!why Most Spanish verbs end in -ar and follow one pattern. Learn six endings once and every regular -ar verb you meet is ready to use.
## How conjugation works
The dictionary form (the infinitive) ends in **-ar**, **-er** or **-ir**. Take off that ending, then add one that shows who is doing it.
{hablar} (to speak) minus -ar leaves **habl-**:
| Person | Ending | hablar
| yo | -o | {hablo}
| tú | -as | {hablas}
| él, ella, usted | -a | {habla}
| nosotros | -amos | {hablamos}
| vosotros | -áis | {habláis}
| ellos, ustedes | -an | {hablan}
## Verbs to use today
| Spanish | English
| {trabajar} | to work
| {estudiar} | to study
| {comprar} | to buy
| {necesitar} | to need
| {tomar} | to take, to drink
| {llegar} | to arrive
| {escuchar} | to listen to
| {mirar} | to look at, to watch
| {llamar} | to call
| {ayudar} | to help
| {buscar} | to look for
| {pagar} | to pay
!tip Some verbs swallow the English preposition. {Busco mis llaves} is "I'm looking **for** my keys". {Escucho música} is "I listen **to** music". Don't add {para} or {a}.
## One present tense does three jobs
{Trabajo} can mean I work, I am working, or I do work. Spanish also uses it for the near future:
> Trabajo en un hospital. = I work in a hospital.
> Mañana trabajo. = I'm working tomorrow.
There is no word for "do" in questions or negatives:
> ¿Trabajas los sábados? = Do you work on Saturdays?
> No trabajo los domingos. = I don't work on Sundays.
## Two verbs together
When one verb follows another, only the first is conjugated:
> Necesito comprar pan. = I need to buy bread.
> ¿Deseas tomar algo? = Would you like something to drink?
## The personal a
When the object of the verb is a specific person or a pet, put {a} before it. English has nothing like it.
> Llamo a mi madre. = I call my mother.
> Busco a Pedro. = I'm looking for Pedro.
> Busco un taxi. = I'm looking for a taxi.
## How often?
| Spanish | English
| {siempre} | always
| {a menudo} | often
| {a veces} | sometimes
| {nunca} | never
> Siempre tomo café por la mañana. = I always drink coffee in the morning.
!warn The stress shifts: {HAblo}, {HAblas}, {HAblan}, but {haBLAmos}. In {hablo} the o is weak. {habló}, with the accent, means "he or she spoke".
`,check:`
? Fill in: {Yo ___ en una oficina.} (trabajar) | trabajo | trabaja | trabajas | trabajar || The {yo} form ends in -o.
? Fill in: {Ellos ___ español.} | hablan | hablamos | habla | habláis || {ellos} takes -an.
? How do you say "I'm looking for my keys"? | Busco mis llaves. | Busco para mis llaves. | Busco a mis llaves. | Miro por mis llaves. || {buscar} already includes "for".
? Which sentence needs the personal {a}? | Llamo ___ mi hermano. | Compro ___ pan. | Miro ___ la televisión. | Necesito ___ un taxi. || A specific person as the object takes {a}: {Llamo a mi hermano}.
? How do you ask "Do you work here?" (tú) | ¿Trabajas aquí? | ¿Haces trabajar aquí? | ¿Trabaja aquí tú? | ¿Trabajar aquí? || There is no word for "do".
? How do you say "I need to buy bread"? | Necesito comprar pan. | Necesito compro pan. | Necesitar compro pan. | Necesito a comprar pan. || The second verb stays in the infinitive.
~ Type "we study" (one word is enough). | estudiamos / nosotros estudiamos || {nosotros} takes -amos.
& A veces escucho música. | Sometimes I listen to music. | I always listen to music. | I never listen to music. | Sometimes I play music. || {a veces} means sometimes.
`},
{id:'L08',stage:2,title:'‑er and ‑ir verbs, and asking questions',sum:'The other two patterns, plus who, what, where, when, why',topics:['food','greetings'],body:`
!why With these two patterns you can conjugate every regular verb in the present. Question words let you keep a conversation going.
## The endings
| Person | comer (eat) | vivir (live)
| yo | {como} | {vivo}
| tú | {comes} | {vives}
| él, ella, usted | {come} | {vive}
| nosotros | {comemos} | {vivimos}
| vosotros | {coméis} | {vivís}
| ellos, ustedes | {comen} | {viven}
The two are the same except for **nosotros** (-emos, -imos) and **vosotros** (-éis, -ís).
| -er verbs | -ir verbs
| {beber} to drink | {abrir} to open
| {aprender} to learn | {escribir} to write
| {leer} to read | {recibir} to receive
| {vender} to sell | {subir} to go up
| {creer} to believe | {decidir} to decide
> Leo antes de dormir. = I read before sleeping.
> ¿Dónde vives? = Where do you live?
> Aprendemos español. = We're learning Spanish.
## Question words
All of them carry an accent.
| Spanish | English
| {¿Qué?} | what?
| {¿Quién? / ¿Quiénes?} | who? (one / several)
| {¿Dónde?} | where?
| {¿Adónde?} | to where?
| {¿Cuándo?} | when?
| {¿Cómo?} | how?
| {¿Por qué?} | why?
| {¿Cuál? / ¿Cuáles?} | which?
| {¿Cuánto? / ¿Cuánta?} | how much?
| {¿Cuántos? / ¿Cuántas?} | how many?
The order is question word, verb, then the rest. Any preposition goes **first**, and never at the end:
> ¿Qué comes? = What are you eating?
> ¿Con quién vives? = Who do you live with?
> ¿De dónde es ella? = Where is she from?
## Qué or cuál?
{¿Qué es...?} asks for a definition. {¿Cuál es...?} asks which one, and it is what you use for names, numbers and addresses:
> ¿Qué es esto? = What is this?
> ¿Cuál es tu número de teléfono? = What is your phone number?
## Why and because
> ¿Por qué estudias español? = Why do you study Spanish?
> Porque mi familia vive en México. = Because my family lives in Mexico.
Question: two words with an accent, {por qué}. Answer: one word without, {porque}.
## Negative words come in pairs
Spanish keeps the {no} and adds the second negative after the verb:
| Spanish | English
| {No como nada.} | I don't eat anything.
| {No conozco a nadie.} | I don't know anyone.
| {No bebo nunca.} | I never drink.
| {No como carne tampoco.} | I don't eat meat either.
If the negative word comes first, drop the {no}: {Nunca bebo}.
!warn Two negatives do not cancel out in Spanish. {No tengo nada} means "I have nothing".
`,check:`
? Fill in: {Nosotros ___ en Madrid.} (vivir) | vivimos | vivemos | vivamos | viven || -ir verbs take -imos with {nosotros}.
? Fill in: {¿Tú ___ café?} (beber) | bebes | bebas | bebe | bebis || -er verbs take -es with {tú}.
? How do you ask "What is your phone number?" | ¿Cuál es tu número? | ¿Qué es tu número? | ¿Cómo es tu número? | ¿Quién es tu número? || Use {cuál} to pick one answer from many.
? "Who do you live with?" | ¿Con quién vives? | ¿Quién vives con? | ¿Quién con vives? | ¿Con qué vives? || The preposition goes first.
? How do you say "because"? | porque | por qué | para que | por || {¿Por qué?} asks. {Porque} answers.
? What does {No tengo nada} mean? | I have nothing | I have everything | I have something | I don't have to || Double negatives are standard.
~ Type "Where do you live?" (tú) | ¿Dónde vives? || {dónde} plus {vives}.
& ¿Cuándo comen ustedes? | When do you all eat? | What do you all eat? | Where do they eat? | How much do you eat? || {cuándo} means when.
`},
];
