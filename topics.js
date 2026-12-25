/* Practice categories. words: "Spanish = English" per line ("/" separates accepted Spanish alternatives).
   phrases: same format, used for the sentence builder. talk: a short dialogue.
   A line starting with # begins a titled part. lat: spoken with a Latin American accent unless switched off. qa: questions to answer. */
window.TOPIC_GROUPS = ['Everyday life','Out and about','People and feelings','Work, study and free time'];
window.TOPICS = [
{id:'greetings',g:0,title:'Greetings and small talk',sum:'Hello, thanks, sorry, and keeping it going',words:`
hola = hello
buenos días = good morning
buenas tardes = good afternoon
buenas noches = good evening, good night
adiós = goodbye
hasta luego = see you later
hasta mañana = see you tomorrow
por favor = please
gracias = thank you
de nada = you're welcome
perdón = sorry, pardon
lo siento = I'm very sorry
disculpe = excuse me (formal)
sí = yes
no = no
quizás = maybe
claro = of course
de acuerdo = okay, agreed
mucho gusto = nice to meet you
bienvenido = welcome
el nombre = the name
el apellido = the surname
`,phrases:`
¿Cómo estás? = How are you?
Muy bien, gracias. = Very well, thanks.
¿Cómo te llamas? = What's your name?
¿De dónde eres? = Where are you from?
Hablo un poco de español. = I speak a little Spanish.
¿Puedes hablar más despacio? = Can you speak more slowly?
No entiendo. ¿Puedes repetir? = I don't understand. Can you repeat?
¿Cómo se dice esto en español? = How do you say this in Spanish?
¡Que tengas un buen día! = Have a good day!
`,talk:`
A: ¡Hola, buenos días! ¿Qué tal? = Hi, good morning! How's it going?
B: Muy bien, ¿y tú? = Very well, and you?
A: Bien, gracias. ¿Eres nuevo aquí? = Good, thanks. Are you new here?
B: Sí, llegué la semana pasada. = Yes, I arrived last week.
A: ¡Bienvenido! Soy Carmen, tu vecina. = Welcome! I'm Carmen, your neighbour.
B: Mucho gusto, Carmen. Me llamo Tom. = Nice to meet you, Carmen. My name is Tom.
A: Si necesitas algo, estoy al lado. = If you need anything, I'm next door.
B: Muchas gracias. ¡Hasta luego! = Thank you very much. See you later!
`},
{id:'routine',g:0,title:'Daily routine',sum:'From the alarm clock to bedtime',words:`
despertarse = to wake up
levantarse = to get up
ducharse = to shower
vestirse = to get dressed
desayunar = to have breakfast
almorzar = to have lunch
cenar = to have dinner
cepillarse los dientes = to brush your teeth
salir de casa = to leave the house
volver a casa = to go back home
descansar = to rest
acostarse = to go to bed
dormirse = to fall asleep
el despertador = the alarm clock
el desayuno = the breakfast
el almuerzo = the lunch
la cena = the dinner
la ducha = the shower
temprano = early
tarde = late
siempre = always
nunca = never
`,phrases:`
Me levanto a las siete. = I get up at seven.
Primero me ducho y después desayuno. = First I shower and then I have breakfast.
Salgo de casa a las ocho. = I leave the house at eight.
¿A qué hora te acuestas? = What time do you go to bed?
Siempre tomo café por la mañana. = I always drink coffee in the morning.
Vuelvo a casa muy tarde. = I get home very late.
Los domingos me levanto tarde. = On Sundays I get up late.
Leo un poco antes de dormir. = I read a bit before sleeping.
`,talk:`
A: ¿A qué hora te levantas? = What time do you get up?
B: A las seis y media. ¿Y tú? = At half past six. And you?
A: ¡Qué temprano! Yo, a las ocho. = So early! Me, at eight.
B: Es que trabajo lejos. = It's because I work far away.
A: ¿Desayunas en casa? = Do you have breakfast at home?
B: No, tomo un café en el trabajo. = No, I have a coffee at work.
A: ¿Y a qué hora te acuestas? = And what time do you go to bed?
B: A las diez. ¡Siempre estoy cansado! = At ten. I'm always tired!
`},
{id:'home',g:0,title:'Home and chores',sum:'Rooms, furniture, cleaning and repairs',words:`
la casa = the house
el apartamento / el piso = the flat, apartment
la cocina = the kitchen
el baño = the bathroom
el dormitorio = the bedroom
la sala / el salón = the living room
la puerta = the door
la ventana = the window
la cama = the bed
la mesa = the table
la silla = the chair
el sofá = the sofa
la nevera / el refrigerador = the fridge
la lavadora = the washing machine
la llave = the key
la luz = the light
la basura = the rubbish, trash
limpiar = to clean
cocinar = to cook
barrer = to sweep
lavar los platos = to wash the dishes
lavar la ropa = to do the laundry
`,phrases:`
¿Dónde están las llaves? = Where are the keys?
Tengo que limpiar la cocina. = I have to clean the kitchen.
¿Puedes sacar la basura? = Can you take out the rubbish?
La lavadora no funciona. = The washing machine doesn't work.
Cierra la ventana, por favor. = Close the window, please.
Vivo en un apartamento pequeño. = I live in a small apartment.
Hoy me toca cocinar. = It's my turn to cook today.
Se fue la luz. = The power went out.
`,talk:`
A: Oye, la cocina está muy sucia. = Hey, the kitchen is very dirty.
B: Ya lo sé. Ahora lavo los platos. = I know. I'll wash the dishes now.
A: Gracias. Yo barro el suelo. = Thanks. I'll sweep the floor.
B: ¿Quién saca la basura? = Who's taking out the rubbish?
A: Te toca a ti. = It's your turn.
B: ¿Otra vez? ¡La saqué ayer! = Again? I took it out yesterday!
A: Bueno, hoy la saco yo. = Okay, I'll take it out today.
`},
{id:'food',g:0,title:'Food and groceries',sum:'Fruit, vegetables, staples and the market',words:`
el pan = the bread
la leche = the milk
el queso = the cheese
el huevo = the egg
el arroz = the rice
la carne = the meat
el pollo = the chicken
el pescado = the fish (to eat)
la verdura = the vegetables
la fruta = the fruit
la manzana = the apple
el plátano = the banana
la naranja = the orange
el tomate = the tomato
la cebolla = the onion
la papa / la patata = the potato
la lechuga = the lettuce
el aceite = the oil
la sal = the salt
el azúcar = the sugar
el agua = the water
el jugo / el zumo = the juice
`,phrases:`
Necesito comprar leche y huevos. = I need to buy milk and eggs.
¿Cuánto cuesta un kilo de tomates? = How much is a kilo of tomatoes?
Medio kilo de queso, por favor. = Half a kilo of cheese, please.
¿Tiene pan integral? = Do you have wholemeal bread?
Estas manzanas están muy ricas. = These apples are delicious.
No queda leche en la nevera. = There's no milk left in the fridge.
¿Me da una bolsa, por favor? = Can you give me a bag, please?
Como mucha fruta y verdura. = I eat a lot of fruit and vegetables.
`,talk:`
A: Buenos días. ¿Qué le pongo? = Good morning. What can I get you?
B: Un kilo de naranjas, por favor. = A kilo of oranges, please.
A: Muy bien. ¿Algo más? = Very good. Anything else?
B: Sí, medio kilo de tomates. ¿Están maduros? = Yes, half a kilo of tomatoes. Are they ripe?
A: Están perfectos para ensalada. = They're perfect for salad.
B: Pues me los llevo. ¿Cuánto es? = I'll take them, then. How much is it?
A: Son cuatro con veinte. = That's four twenty.
B: Aquí tiene. Gracias. = Here you are. Thank you.
`},
{id:'shopping',g:0,title:'Shopping and money',sum:'Prices, paying, returning things',words:`
la tienda = the shop
el supermercado = the supermarket
el mercado = the market
el precio = the price
el dinero = the money
el efectivo = the cash
la tarjeta = the card
el cambio = the change (money)
el recibo = the receipt
la bolsa = the bag
la oferta = the special offer
el descuento = the discount
el cajero automático = the cash machine, ATM
el banco = the bank
barato = cheap
caro = expensive
abierto = open
cerrado = closed
comprar = to buy
vender = to sell
pagar = to pay
gastar = to spend (money)
`,phrases:`
¿Cuánto cuesta esto? = How much does this cost?
Solo estoy mirando, gracias. = I'm just looking, thanks.
¿Puedo pagar con tarjeta? = Can I pay by card?
Es demasiado caro para mí. = It's too expensive for me.
¿Tiene algo más barato? = Do you have something cheaper?
Quiero devolver esto. = I want to return this.
¿A qué hora cierran? = What time do you close?
¿Me da el recibo, por favor? = Can you give me the receipt, please?
Me lo llevo. = I'll take it.
`,talk:`
A: Hola, ¿le puedo ayudar? = Hello, can I help you?
B: Sí, busco un regalo para mi madre. = Yes, I'm looking for a present for my mother.
A: Estos bolsos están de oferta. = These handbags are on offer.
B: Este es muy bonito. ¿Cuánto cuesta? = This one is very pretty. How much is it?
A: Treinta y cinco. = Thirty-five.
B: Perfecto, me lo llevo. ¿Aceptan tarjeta? = Perfect, I'll take it. Do you accept cards?
A: Claro. ¿Quiere una bolsa? = Of course. Would you like a bag?
B: Sí, y el recibo, por favor. = Yes, and the receipt, please.
`},
{id:'clothes',g:0,title:'Clothes and sizes',sum:'What you wear, trying on, sizes',words:`
la ropa = the clothes
la camisa = the shirt
la camiseta = the T-shirt
el pantalón = the trousers, pants
los vaqueros / los jeans = the jeans
la falda = the skirt
el vestido = the dress
el abrigo = the coat
la chaqueta = the jacket
el suéter / el jersey = the sweater
los zapatos = the shoes
las botas = the boots
los calcetines = the socks
la ropa interior = the underwear
el sombrero = the hat
la bufanda = the scarf
las gafas de sol = the sunglasses
la talla = the size (clothes)
el probador = the fitting room
llevar = to wear, to carry
ponerse = to put on
quitarse = to take off
`,phrases:`
¿Me lo puedo probar? = Can I try it on?
¿Lo tiene en otra talla? = Do you have it in another size?
Me queda un poco grande. = It's a bit big on me.
Esta camisa te queda muy bien. = That shirt looks great on you.
¿Dónde están los probadores? = Where are the fitting rooms?
Necesito unos zapatos cómodos. = I need some comfortable shoes.
Hace frío, ponte el abrigo. = It's cold, put your coat on.
Busco un vestido para una boda. = I'm looking for a dress for a wedding.
`,talk:`
A: ¿Qué te parece esta chaqueta? = What do you think of this jacket?
B: Me gusta, pero te queda grande. = I like it, but it's big on you.
A: ¿Hay una talla más pequeña? = Is there a smaller size?
B: Sí, aquí está la mediana. = Yes, here's the medium.
A: A ver... ¡Esta me queda perfecta! = Let's see... This one fits perfectly!
B: Y el color te queda muy bien. = And the colour really suits you.
A: ¿Cuánto cuesta? = How much is it?
B: Sesenta, pero tiene un descuento. = Sixty, but there's a discount on it.
`},
{id:'time',g:0,title:'Time, days and plans',sum:'Clock, calendar and making a date',words:`
el día = the day
la semana = the week
el mes = the month
el año = the year
la hora = the hour, time
el minuto = the minute
hoy = today
mañana = tomorrow
ayer = yesterday
ahora = now
luego = later
el lunes = Monday
el martes = Tuesday
el miércoles = Wednesday
el jueves = Thursday
el viernes = Friday
el sábado = Saturday
el domingo = Sunday
el fin de semana = the weekend
la mañana = the morning
la tarde = the afternoon
la noche = the night
el cumpleaños = the birthday
la cita = the appointment, date
`,phrases:`
¿Qué hora es? = What time is it?
Son las tres y media. = It's half past three.
¿Qué día es hoy? = What day is it today?
¿Cuándo es tu cumpleaños? = When is your birthday?
Nos vemos el viernes a las ocho. = See you on Friday at eight.
Llego en diez minutos. = I'll be there in ten minutes.
No puedo hoy. ¿Qué tal mañana? = I can't today. How about tomorrow?
Tengo una cita el martes por la tarde. = I have an appointment on Tuesday afternoon.
Lo siento, llego tarde. = Sorry, I'm late.
`,talk:`
A: ¿Estás libre este fin de semana? = Are you free this weekend?
B: El sábado no puedo, pero el domingo sí. = I can't on Saturday, but I can on Sunday.
A: ¿Comemos juntos? = Shall we have lunch together?
B: ¡Buena idea! ¿A qué hora? = Good idea! What time?
A: ¿A las dos te va bien? = Does two o'clock work for you?
B: Mejor a las dos y media. = Half past two is better.
A: Perfecto. Hasta el domingo. = Perfect. See you on Sunday.
`},
{id:'weather',g:0,title:'Weather and seasons',sum:'Sun, rain, and what to bring',words:`
el tiempo / el clima = the weather
el sol = the sun
la lluvia = the rain
la nieve = the snow
el viento = the wind
la nube = the cloud
la tormenta = the storm
el calor = the heat
el frío = the cold
el cielo = the sky
el paraguas = the umbrella
el grado = the degree
la primavera = the spring
el verano = the summer
el otoño = the autumn, fall
el invierno = the winter
llover = to rain
nevar = to snow
húmedo = humid, damp
nublado = cloudy
`,phrases:`
¿Qué tiempo hace hoy? = What's the weather like today?
Hace mucho calor. = It's very hot.
Hace un poco de frío. = It's a bit cold.
Está lloviendo mucho. = It's raining a lot.
Mañana va a hacer sol. = It's going to be sunny tomorrow.
Lleva un paraguas, va a llover. = Take an umbrella, it's going to rain.
En invierno nieva en las montañas. = In winter it snows in the mountains.
Me encanta el verano. = I love summer.
`,talk:`
A: ¡Qué frío hace! = It's so cold!
B: Sí, y mañana va a nevar. = Yes, and it's going to snow tomorrow.
A: ¿En serio? ¡Pero si es primavera! = Really? But it's spring!
B: Aquí el tiempo cambia mucho. = The weather changes a lot here.
A: Pues no tengo abrigo. = Well, I don't have a coat.
B: Te presto uno. = I'll lend you one.
A: ¡Gracias! Prefiero el calor. = Thanks! I prefer the heat.
`},
{id:'numbers',g:0,title:'Numbers and amounts',sum:'Counting, ordinals and quantities',words:`
uno = one
dos = two
tres = three
cuatro = four
cinco = five
seis = six
siete = seven
ocho = eight
nueve = nine
diez = ten
once = eleven
doce = twelve
trece = thirteen
catorce = fourteen
quince = fifteen
veinte = twenty
treinta = thirty
cuarenta = forty
cincuenta = fifty
sesenta = sixty
setenta = seventy
ochenta = eighty
noventa = ninety
cien = a hundred
mil = a thousand
primero = first
segundo = second
tercero = third
medio = half
la docena = the dozen
`,phrases:`
¿Cuántos años tienes? = How old are you?
Tengo veinticinco años. = I'm twenty-five.
¿Cuál es tu número de teléfono? = What's your phone number?
Vivo en el tercer piso. = I live on the third floor.
Somos cuatro personas. = There are four of us.
Quiero una docena de huevos. = I want a dozen eggs.
Cuesta ciento veinte. = It costs a hundred and twenty.
Solo tengo un billete de cincuenta. = I only have a fifty note.
`,talk:`
A: ¿Me das tu número? = Will you give me your number?
B: Claro. Es el seis, cero, cinco... = Sure. It's six, zero, five...
A: Seis, cero, cinco... ¿y después? = Six, zero, five... and then?
B: Veintidós, cuarenta y siete, trece. = Twenty-two, forty-seven, thirteen.
A: ¿Trece o tres? = Thirteen or three?
B: Trece: uno, tres. = Thirteen: one, three.
A: Perfecto, te llamo y así tienes el mío. = Perfect, I'll call you and then you'll have mine.
`},
{id:'tacos',g:1,lat:true,title:'Taco truck',sum:'Order, ask about the food, answer the taquero',words:`
el camión de tacos = the taco truck
el taquero = the taco maker
la fila = the line, queue
la tortilla de maíz = the corn tortilla
la tortilla de harina = the flour tortilla
la carne asada = the grilled beef
al pastor = spit-roasted pork
las carnitas = the slow-cooked pork
la barbacoa = the slow-steamed beef
la birria = the beef stewed with chile
el pollo asado = the grilled chicken
el chorizo = the spicy sausage
la lengua = the beef tongue
la tripa = the beef intestine
la torta = the Mexican sandwich
la cebolla = the onion
el cilantro = the cilantro, coriander
el limón = the lime
el rábano = the radish
la piña = the pineapple
el aguacate = the avocado
los frijoles = the beans
la salsa verde = the green salsa
la salsa roja = the red salsa
picar = to be spicy, to sting
el consomé = the broth for dipping
la horchata = the sweet rice drink
el agua de jamaica = the hibiscus drink
el refresco = the soda, soft drink
con todo = with everything
sin cebolla = without onion
aparte = on the side
para aquí = for here
para llevar = to go
el efectivo = the cash
el cambio = the change (money back)
`,phrases:`
# To order
¿Me da tres tacos de asada, por favor? = Can I have three carne asada tacos, please?
Quiero dos de pastor y uno de lengua. = I want two al pastor and one tongue.
Uno con todo y uno sin cebolla. = One with everything and one without onion.
En tortilla de maíz, por favor. = On corn tortillas, please.
La salsa aparte, por favor. = The salsa on the side, please.
También quiero una horchata grande. = I'd also like a large horchata.
Eso es todo, gracias. = That's all, thanks.
# To ask
¿Qué carnes tiene hoy? = What meats do you have today?
¿Qué me recomienda? = What do you recommend?
¿Esta salsa pica mucho? = Is this salsa very spicy?
¿Cuál salsa pica menos? = Which salsa is less spicy?
¿Tiene algo sin carne? = Do you have anything without meat?
¿Cuánto cuesta cada taco? = How much is each taco?
¿Aceptan tarjeta? = Do you take cards?
¿Cuánto le debo? = How much do I owe you?
¿Me da más limones, por favor? = Can I have more limes, please?
¿Hasta qué hora están abiertos? = How late are you open?
# What you will hear
¿Qué le damos? = What can we get you?
¿De qué los quiere? = What kind do you want?
¿Con todo? = With everything? (onion and cilantro)
¿Maíz o harina? = Corn or flour?
¿Para aquí o para llevar? = For here or to go?
¿Algo de tomar? = Anything to drink?
¿Algo más? = Anything else?
¿A nombre de quién? = What name is it for?
Se nos acabó la barbacoa. = We've run out of barbacoa.
Ahorita sale. = Coming right up.
# To answer
Con todo, pero sin cilantro. = With everything, but no cilantro.
Para llevar, por favor. = To go, please.
No, gracias, así está bien. = No, thanks, it's fine like that.
Entonces, deme uno de pollo. = Then give me a chicken one.
Pago en efectivo. = I'm paying cash.
Quédese con el cambio. = Keep the change.
¡Están buenísimos! = They're delicious!
`,talk:`
# Placing an order
A: Buenas noches, ¿qué le damos? = Good evening, what can we get you?
B: Buenas noches. ¿Me da cuatro tacos, por favor? = Good evening. Can I have four tacos, please?
A: Claro. ¿De qué los quiere? = Sure. What kind do you want?
B: Dos de asada y dos de pastor. = Two carne asada and two al pastor.
A: ¿Con todo? = With everything?
B: Sí, con todo. La salsa aparte, por favor. = Yes, with everything. The salsa on the side, please.
A: ¿Algo de tomar? = Anything to drink?
B: Una horchata grande. ¿Cuánto le debo? = A large horchata. How much do I owe you?
A: Son catorce dólares. Ahorita sale. = That's fourteen dollars. Coming right up.
B: Aquí tiene. Quédese con el cambio. = Here you go. Keep the change.
# Asking about the food
B: Disculpe, ¿qué carnes tiene hoy? = Excuse me, what meats do you have today?
A: Tengo asada, pastor, pollo, lengua y birria. = I have carne asada, al pastor, chicken, tongue and birria.
B: ¿Cómo es la birria? = What's the birria like?
A: Es carne de res con chile. Viene con consomé. = It's beef with chile. It comes with broth for dipping.
B: Suena bien. ¿Pica mucho? = Sounds good. Is it very spicy?
A: No, pica poquito. La salsa roja sí pica. = No, just a little. The red salsa is the hot one.
B: Entonces, deme tres de birria con salsa verde. = Then give me three birria tacos with green salsa.
A: ¿Para aquí o para llevar? = For here or to go?
B: Para aquí, gracias. = For here, thanks.
# When they run out
A: ¡El siguiente! ¿Qué va a llevar? = Next! What are you having?
B: Tres tacos de barbacoa, por favor. = Three barbacoa tacos, please.
A: Híjole, se nos acabó la barbacoa. = Oh no, we've run out of barbacoa.
B: No pasa nada. ¿Qué me recomienda? = No problem. What do you recommend?
A: Las carnitas están muy buenas. = The carnitas are very good.
B: Perfecto. Tres de carnitas, sin cebolla. = Perfect. Three carnitas, without onion.
A: ¿A nombre de quién? = What name is it for?
B: A nombre de Sam. ¿Aceptan tarjeta? = For Sam. Do you take cards?
A: No, solo efectivo. = No, cash only.
B: Está bien, pago en efectivo. = That's fine, I'll pay cash.
`,
/* qa: what the taquero says > a reply that fits > replies that do not */
qa:`
¿Qué le damos? = What can we get you? > ¿Me da tres tacos de asada, por favor? = Can I have three carne asada tacos, please? > Muy bien, ¿y usted? > A las ocho y media.
¿Cuántos quiere? = How many do you want? > Cuatro, por favor. = Four, please. > De harina, por favor. > Pago en efectivo.
¿De qué los quiere? = What kind do you want? > Dos de pastor y uno de pollo. = Two al pastor and one chicken. > Para llevar, gracias. > A nombre de Sam.
¿Con todo? = With everything? > Sí, pero sin cilantro. = Yes, but no cilantro. > Tres, por favor. > A nombre de Sam.
¿Maíz o harina? = Corn or flour? > De maíz, por favor. = Corn, please. > La verde, por favor. > Para aquí, gracias.
¿Para aquí o para llevar? = For here or to go? > Para llevar, por favor. = To go, please. > Con cebolla, por favor. > No, gracias, así está bien.
¿Algo de tomar? = Anything to drink? > Una horchata grande, por favor. = A large horchata, please. > Dos de lengua, por favor. > Sí, con todo.
¿Le pongo salsa? = Shall I put salsa on it? > Sí, pero poquita, por favor. = Yes, but just a little, please. > De maíz, por favor. > Cuatro dólares.
¿Cuál salsa quiere? = Which salsa do you want? > La verde, la que pica menos. = The green one, the less spicy one. > La horchata, por favor. > Es para llevar.
¿Algo más? = Anything else? > No, eso es todo, gracias. = No, that's all, thanks. > A nombre de Sam. > Sí, está abierto.
¿A nombre de quién? = What name is it for? > A nombre de Sam. = For Sam. > Es para llevar. > De asada, por favor.
Son doce dólares. = That's twelve dollars. > Aquí tiene. Quédese con el cambio. = Here you go. Keep the change. > Doce tacos, por favor. > A las doce.
¿Con tarjeta o en efectivo? = Card or cash? > En efectivo, por favor. = Cash, please. > Con todo, por favor. > Con limón, por favor.
Se nos acabó la lengua. = We've run out of tongue. > Entonces, deme uno de pollo. = Then give me a chicken one. > Sí, con lengua, por favor. > Quédese con el cambio.
¿Qué tal están los tacos? = How are the tacos? > ¡Están buenísimos! = They're delicious! > Son cuatro dólares. > Para llevar, por favor.
`},
{id:'restaurant',g:1,title:'Restaurants and cafés',sum:'Book, order, ask, pay',words:`
el restaurante = the restaurant
la carta = the menu
la cuenta = the bill, check
la propina = the tip
el camarero / el mesero = the waiter
el plato = the plate, dish
el vaso = the glass (for water)
la copa = the wine glass
la taza = the cup
el tenedor = the fork
el cuchillo = the knife
la cuchara = the spoon
la servilleta = the napkin
el postre = the dessert
la ensalada = the salad
la sopa = the soup
el café con leche = the coffee with milk
la cerveza = the beer
el vino tinto = the red wine
picante = spicy
pedir = to order, ask for
reservar = to book
`,phrases:`
Una mesa para dos, por favor. = A table for two, please.
¿Me trae la carta, por favor? = Could you bring me the menu, please?
¿Qué me recomienda? = What do you recommend?
Para mí, la sopa. = The soup for me.
Soy alérgico a los frutos secos. = I'm allergic to nuts.
¿Este plato lleva carne? = Does this dish have meat in it?
Está muy rico. = It's delicious.
La cuenta, por favor. = The bill, please.
¿Está incluida la propina? = Is the tip included?
`,talk:`
A: Hola, tengo una reserva a nombre de Smith. = Hello, I have a booking under the name Smith.
B: Sí, síganme, por favor. ¿Qué desean tomar? = Yes, follow me, please. What would you like to drink?
A: Una botella de agua y dos cervezas. = A bottle of water and two beers.
B: ¿Ya saben qué van a comer? = Do you know what you're going to eat?
A: ¿Qué nos recomienda? = What do you recommend?
B: El pescado de hoy está muy fresco. = Today's fish is very fresh.
A: Entonces, pescado para los dos. = Then fish for both of us.
B: Muy bien. ¡Buen provecho! = Very good. Enjoy your meal!
`},
{id:'directions',g:1,title:'Directions and getting around',sum:'Find your way, buses, taxis, tickets',words:`
la calle = the street
la esquina = the corner
el semáforo = the traffic light
la plaza = the square
el mapa = the map
la parada = the bus stop
la estación = the station
el autobús = the bus
el metro = the underground, subway
el tren = the train
el taxi = the taxi
el coche / el carro = the car
la bicicleta = the bicycle
el boleto / el billete = the ticket
la derecha = the right
la izquierda = the left
todo recto / derecho = straight on
cerca = near
lejos = far
girar = to turn
cruzar = to cross
caminar = to walk
`,phrases:`
Disculpe, ¿dónde está la estación? = Excuse me, where is the station?
Siga todo recto. = Go straight on.
Gire a la derecha en la esquina. = Turn right at the corner.
Está a la izquierda. = It's on the left.
¿Está lejos de aquí? = Is it far from here?
¿Qué autobús va al centro? = Which bus goes to the centre?
Un boleto de ida y vuelta, por favor. = A return ticket, please.
Estoy perdido. ¿Me puede ayudar? = I'm lost. Can you help me?
¿Me puede llevar a esta dirección? = Can you take me to this address?
`,talk:`
A: Disculpe, ¿cómo llego al museo? = Excuse me, how do I get to the museum?
B: Siga todo recto hasta el semáforo. = Go straight on to the traffic light.
A: Hasta el semáforo, vale. = To the traffic light, okay.
B: Luego gire a la izquierda y cruce la plaza. = Then turn left and cross the square.
A: ¿Está lejos? = Is it far?
B: No, a unos diez minutos a pie. = No, about ten minutes on foot.
A: Muchas gracias. Muy amable. = Thank you very much. Very kind of you.
`},
{id:'travel',g:1,title:'Airports and hotels',sum:'Check in, luggage, rooms, sightseeing',words:`
el viaje = the trip
el aeropuerto = the airport
el vuelo = the flight
el pasaporte = the passport
la maleta = the suitcase
el equipaje = the luggage
la puerta de embarque = the boarding gate
la aduana = the customs
el retraso = the delay
el hotel = the hotel
la habitación = the room
la reserva = the booking
la recepción = the reception
el ascensor / el elevador = the lift, elevator
la toalla = the towel
la playa = the beach
la montaña = the mountain
el museo = the museum
la entrada = the entrance ticket
el turista = the tourist
viajar = to travel
quedarse = to stay
`,phrases:`
Tengo una reserva para tres noches. = I have a booking for three nights.
¿A qué hora sale el vuelo? = What time does the flight leave?
Mi maleta no ha llegado. = My suitcase hasn't arrived.
¿Está incluido el desayuno? = Is breakfast included?
¿Cuál es la contraseña del wifi? = What's the wifi password?
¿Puedo dejar mi equipaje aquí? = Can I leave my luggage here?
Estoy aquí de vacaciones. = I'm here on holiday.
El aire acondicionado no funciona. = The air conditioning doesn't work.
¿Nos puede sacar una foto? = Can you take a photo of us?
`,talk:`
A: Buenas tardes, tengo una reserva. = Good afternoon, I have a booking.
B: ¿A nombre de quién? = Under what name?
A: García. Una habitación doble. = García. A double room.
B: Sí, tres noches. ¿Me deja su pasaporte? = Yes, three nights. May I have your passport?
A: Aquí tiene. ¿Está incluido el desayuno? = Here you are. Is breakfast included?
B: Sí, de siete a diez. Su habitación es la doscientos cinco. = Yes, from seven to ten. Your room is two hundred and five.
A: ¿Hay ascensor? = Is there a lift?
B: Sí, al fondo a la derecha. = Yes, at the end on the right.
`},
{id:'health',g:1,title:'Health and pharmacy',sum:'Say what hurts and get help',words:`
el médico / el doctor = the doctor
el hospital = the hospital
la farmacia = the pharmacy
la medicina = the medicine
la pastilla = the pill, tablet
la receta = the prescription, recipe
el dolor = the pain
la fiebre = the fever
la tos = the cough
el resfriado = the cold (illness)
la gripe = the flu
la alergia = the allergy
la herida = the wound
la tirita / la curita = the plaster, band-aid
la sangre = the blood
el embarazo = the pregnancy
el seguro médico = the health insurance
enfermo = ill, sick
sano = healthy
mareado = dizzy
doler = to hurt
toser = to cough
`,phrases:`
No me siento bien. = I don't feel well.
Me duele la cabeza. = My head hurts.
Tengo fiebre desde ayer. = I've had a fever since yesterday.
Necesito ver a un médico. = I need to see a doctor.
Soy alérgica a la penicilina. = I'm allergic to penicillin.
¿Tiene algo para la tos? = Do you have something for a cough?
¿Cuántas veces al día? = How many times a day?
¿Hay una farmacia cerca? = Is there a pharmacy nearby?
¡Que te mejores! = Get well soon!
`,talk:`
A: Buenos días. ¿Qué le pasa? = Good morning. What's the matter?
B: Me duele mucho la garganta. = My throat hurts a lot.
A: ¿Tiene fiebre? = Do you have a fever?
B: Sí, un poco, desde anoche. = Yes, a little, since last night.
A: ¿Es alérgico a alguna medicina? = Are you allergic to any medicine?
B: No, a ninguna. = No, none.
A: Tome estas pastillas y descanse. = Take these tablets and rest.
B: Gracias, doctora. = Thank you, doctor.
`},
{id:'emergency',g:1,title:'Emergencies and problems',sum:'Help, theft, breakdowns, lost things',words:`
la ayuda = the help
la emergencia = the emergency
la policía = the police
la ambulancia = the ambulance
los bomberos = the firefighters
el accidente = the accident
el fuego = the fire
el robo = the theft
el ladrón = the thief
el peligro = the danger
la embajada = the embassy
la salida = the exit
la denuncia = the police report
la avería = the breakdown (car)
socorro = help! (in danger)
cuidado = careful, watch out
perdido = lost
roto = broken
urgente = urgent
perder = to lose
robar = to steal
llamar = to call
`,phrases:`
¡Ayuda, por favor! = Help, please!
Llame a una ambulancia. = Call an ambulance.
Me han robado el bolso. = My bag has been stolen.
He perdido mi pasaporte. = I've lost my passport.
¿Dónde está la comisaría? = Where is the police station?
Ha habido un accidente. = There has been an accident.
Necesito hablar con mi embajada. = I need to speak to my embassy.
¿Hay alguien que hable inglés? = Is there anyone who speaks English?
No fue mi culpa. = It wasn't my fault.
`,talk:`
A: Buenas tardes. ¿En qué puedo ayudarle? = Good afternoon. How can I help you?
B: Me han robado la mochila. = My backpack has been stolen.
A: ¿Dónde y cuándo? = Where and when?
B: En el metro, hace una hora. = On the underground, an hour ago.
A: ¿Qué había dentro? = What was inside?
B: Mi cartera, mi teléfono y mi pasaporte. = My wallet, my phone and my passport.
A: Tranquilo. Vamos a hacer la denuncia. = Don't worry. Let's file the report.
`},
{id:'family',g:2,title:'Family',sum:'Relatives, partners, and talking about them',words:`
la familia = the family
la madre = the mother
el padre = the father
los padres = the parents
el hermano = the brother
la hermana = the sister
el hijo = the son
la hija = the daughter
el abuelo = the grandfather
la abuela = the grandmother
el nieto = the grandson
el tío = the uncle
la tía = the aunt
el primo = the cousin (male)
el sobrino = the nephew
el esposo / el marido = the husband
la esposa / la mujer = the wife
el novio = the boyfriend
la novia = the girlfriend
la suegra = the mother-in-law
el bebé = the baby
casado = married
soltero = single
`,phrases:`
¿Tienes hermanos? = Do you have brothers or sisters?
Tengo una hermana mayor. = I have an older sister.
Estoy casado y tengo dos hijos. = I'm married and I have two children.
Mis abuelos viven en el campo. = My grandparents live in the countryside.
Mi hermano se parece a mi padre. = My brother looks like my father.
Somos una familia muy grande. = We're a very big family.
Este es mi novio, Andrés. = This is my boyfriend, Andrés.
¿Cómo está tu madre? = How is your mother?
`,talk:`
A: ¿Quién es la chica de la foto? = Who is the girl in the photo?
B: Es mi hermana menor, Elena. = She's my younger sister, Elena.
A: Se parece mucho a ti. = She looks a lot like you.
B: Sí, todos lo dicen. = Yes, everyone says so.
A: ¿Tienes más hermanos? = Do you have any more siblings?
B: Un hermano mayor. Está casado y tiene un bebé. = An older brother. He's married and has a baby.
A: ¡Entonces eres tío! = So you're an uncle!
`},
{id:'people',g:2,title:'Describing people',sum:'Looks, character, nationality',words:`
el hombre = the man
la mujer = the woman
el niño = the boy, child
la chica = the girl, young woman
el amigo = the friend (male)
el vecino = the neighbour (male)
la gente = the people
alto = tall
bajo = short (height)
joven = young
viejo = old
guapo = good-looking
delgado = slim
rubio = blond
moreno = dark-haired
simpático = nice, friendly
antipático = unfriendly
divertido = fun, funny
tímido = shy
inteligente = intelligent
amable = kind
trabajador = hard-working
perezoso = lazy
`,phrases:`
¿Cómo es tu hermana? = What is your sister like?
Es alta y tiene el pelo largo. = She's tall and has long hair.
Tiene los ojos azules. = He has blue eyes.
Lleva gafas y barba. = He wears glasses and has a beard.
Mi jefa es muy amable. = My boss is very kind.
Es un poco tímido al principio. = He's a bit shy at first.
La gente de aquí es muy simpática. = The people here are very friendly.
¿Quién es ese chico? = Who is that boy?
`,talk:`
A: ¿Conoces a mi amigo Raúl? = Do you know my friend Raúl?
B: Creo que no. ¿Cómo es? = I don't think so. What's he like?
A: Es alto, moreno y lleva gafas. = He's tall, dark-haired and wears glasses.
B: ¿Y es simpático? = And is he nice?
A: Muy simpático, pero un poco tímido. = Very nice, but a bit shy.
B: ¡Ah, sí! Lo vi en tu fiesta. = Oh, yes! I saw him at your party.
`},
{id:'feelings',g:2,title:'Feelings and opinions',sum:'Say how you are and what you think',words:`
feliz = happy
triste = sad
cansado = tired
enojado / enfadado = angry
preocupado = worried
nervioso = nervous
tranquilo = calm
aburrido = bored
emocionado = excited
sorprendido = surprised
orgulloso = proud
solo = alone
el amor = the love
el miedo = the fear
la sonrisa = the smile
la verdad = the truth
la mentira = the lie
reír = to laugh
llorar = to cry
sentir = to feel
creer = to believe, think
esperar = to hope, to wait
`,phrases:`
¿Qué te pasa? = What's wrong?
Estoy un poco preocupada. = I'm a bit worried.
¡Qué buena noticia! = What good news!
Creo que tienes razón. = I think you're right.
No estoy de acuerdo. = I don't agree.
Te echo de menos. = I miss you.
Estoy muy orgulloso de ti. = I'm very proud of you.
No te preocupes. = Don't worry.
Me da igual. = I don't mind.
`,talk:`
A: ¿Qué te pasa? Estás muy callada. = What's wrong? You're very quiet.
B: Estoy nerviosa. Mañana tengo una entrevista. = I'm nervous. I have an interview tomorrow.
A: Tranquila, seguro que sale bien. = Relax, I'm sure it'll go well.
B: ¿Tú crees? = Do you think so?
A: ¡Claro! Eres muy buena en tu trabajo. = Of course! You're very good at your job.
B: Gracias. Ya me siento mejor. = Thanks. I feel better already.
`},
{id:'body',g:2,title:'The body',sum:'Head to toe',words:`
el cuerpo = the body
la cabeza = the head
el pelo = the hair
la cara = the face
el ojo = the eye
la nariz = the nose
la boca = the mouth
la oreja = the ear
el diente = the tooth
la garganta = the throat
el cuello = the neck
el hombro = the shoulder
el brazo = the arm
la mano = the hand
el dedo = the finger
la espalda = the back
el pecho = the chest
el estómago = the stomach
la pierna = the leg
la rodilla = the knee
el pie = the foot
la piel = the skin
el corazón = the heart
`,phrases:`
Me duele la espalda. = My back hurts.
Me duelen los pies. = My feet hurt.
Me lavo las manos. = I wash my hands.
Tengo el pelo corto. = I have short hair.
Me rompí el brazo. = I broke my arm.
Abre la boca, por favor. = Open your mouth, please.
Levanta la mano. = Raise your hand.
Tienes las manos frías. = You have cold hands.
`,talk:`
A: ¿Qué te pasó en la pierna? = What happened to your leg?
B: Me caí jugando al fútbol. = I fell playing football.
A: ¿Te duele mucho? = Does it hurt a lot?
B: Me duele la rodilla cuando camino. = My knee hurts when I walk.
A: ¿Fuiste al médico? = Did you go to the doctor?
B: Sí, no está rota. Solo necesito descansar. = Yes, it's not broken. I just need to rest.
`},
{id:'colors',g:2,title:'Colours and describing things',sum:'Colours, opposites, size and shape',words:`
rojo = red
azul = blue
verde = green
amarillo = yellow
negro = black
blanco = white
gris = grey
marrón / café = brown
rosa / rosado = pink
naranja / anaranjado = orange (colour)
morado = purple
grande = big
pequeño = small
largo = long
corto = short (length)
nuevo = new
viejo = old
bonito = pretty, nice
feo = ugly
limpio = clean
sucio = dirty
lleno = full
vacío = empty
fácil = easy
difícil = difficult
`,phrases:`
¿De qué color es tu coche? = What colour is your car?
Mi color favorito es el verde. = My favourite colour is green.
Prefiero la camisa azul. = I prefer the blue shirt.
La caja está vacía. = The box is empty.
Es más fácil de lo que piensas. = It's easier than you think.
Tu casa es muy bonita. = Your house is very pretty.
Mis zapatos están sucios. = My shoes are dirty.
¿Tiene uno más grande? = Do you have a bigger one?
`,talk:`
A: Voy a pintar el dormitorio. = I'm going to paint the bedroom.
B: ¿De qué color? = What colour?
A: Azul claro, o quizás verde. = Light blue, or maybe green.
B: El azul es más tranquilo. = Blue is calmer.
A: ¿Y la puerta? = And the door?
B: Blanca. Así la habitación parece más grande. = White. That way the room looks bigger.
`},
{id:'work',g:3,title:'Work and the office',sum:'Jobs, meetings, emails',words:`
el trabajo = the work, job
la oficina = the office
la empresa = the company
el jefe = the boss (male)
el compañero = the colleague (male)
la reunión = the meeting
el correo electrónico = the email
el horario = the schedule
el sueldo = the salary
la entrevista = the interview
el contrato = the contract
las vacaciones = the holidays, vacation
el médico = the doctor
la enfermera = the nurse (female)
el abogado = the lawyer (male)
el cocinero = the cook (male)
el ingeniero = the engineer (male)
la profesora = the teacher (female)
trabajar = to work
ganar = to earn, to win
enviar = to send
ocupado = busy
`,phrases:`
¿A qué te dedicas? = What do you do for a living?
Trabajo en una empresa pequeña. = I work for a small company.
Tengo una reunión a las diez. = I have a meeting at ten.
Te envío un correo esta tarde. = I'll send you an email this afternoon.
Estoy buscando trabajo. = I'm looking for work.
Trabajo desde casa los viernes. = I work from home on Fridays.
¿Podemos hablar un momento? = Can we talk for a moment?
Estoy de vacaciones hasta el lunes. = I'm on holiday until Monday.
`,talk:`
A: ¿A qué te dedicas? = What do you do?
B: Soy enfermera. Trabajo en un hospital. = I'm a nurse. I work in a hospital.
A: ¡Qué interesante! ¿Te gusta? = How interesting! Do you like it?
B: Sí, pero el horario es difícil. ¿Y tú? = Yes, but the hours are difficult. And you?
A: Soy cocinero. También trabajo de noche. = I'm a cook. I work nights too.
B: Entonces me entiendes. = Then you understand me.
`},
{id:'school',g:3,title:'School and learning',sum:'Class, study, asking for help',words:`
la escuela = the school
la universidad = the university
la clase = the class
el estudiante = the student (male)
el profesor = the teacher (male)
el libro = the book
el cuaderno = the notebook
el lápiz = the pencil
el bolígrafo = the pen
la mochila = the backpack
la tarea / los deberes = the homework
el examen = the exam
la nota = the grade, note
la pregunta = the question
la respuesta = the answer
la palabra = the word
el idioma = the language
aprender = to learn
estudiar = to study
enseñar = to teach
leer = to read
escribir = to write
`,phrases:`
Estudio español por las tardes. = I study Spanish in the afternoons.
¿Qué significa esta palabra? = What does this word mean?
Tengo un examen el jueves. = I have an exam on Thursday.
¿Puedo hacer una pregunta? = Can I ask a question?
No sé la respuesta. = I don't know the answer.
¿Cómo se escribe? = How do you spell it?
Se me olvidó la tarea. = I forgot my homework.
Aprendo un poco cada día. = I learn a little every day.
`,talk:`
A: ¿Cuánto tiempo llevas estudiando español? = How long have you been studying Spanish?
B: Tres meses. Todavía es difícil. = Three months. It's still difficult.
A: ¡Pues hablas muy bien! = Well, you speak very well!
B: Gracias, pero cometo muchos errores. = Thanks, but I make a lot of mistakes.
A: No importa. Así se aprende. = It doesn't matter. That's how you learn.
B: ¿Practicamos juntos? = Shall we practise together?
`},
{id:'phone',g:3,title:'Phone and internet',sum:'Calls, messages, tech trouble',words:`
el teléfono = the telephone
el celular / el móvil = the mobile phone
la computadora / el ordenador = the computer
la pantalla = the screen
el cargador = the charger
la batería = the battery
el mensaje = the message
la llamada = the call
la contraseña = the password
la red = the network
la aplicación = the app
la foto = the photo
el enlace = the link
el archivo = the file
descargar = to download
borrar = to delete
buscar = to look for
encender = to switch on
apagar = to switch off
contestar = to answer
colgar = to hang up
compartir = to share
`,phrases:`
¿Me das tu número? = Will you give me your number?
Te llamo más tarde. = I'll call you later.
Me quedé sin batería. = My battery died.
No tengo señal. = I have no signal.
¿Quién habla? = Who's calling?
Te mando la dirección por mensaje. = I'll text you the address.
¿Tienes un cargador? = Do you have a charger?
No me funciona internet. = My internet isn't working.
Se cortó la llamada. = The call got cut off.
`,talk:`
A: ¿Hola? ¿Está Miguel? = Hello? Is Miguel there?
B: No, ahora no está. ¿De parte de quién? = No, he's not here now. Who's calling?
A: Soy Laura, una compañera de clase. = It's Laura, a classmate.
B: ¿Quieres dejar un mensaje? = Do you want to leave a message?
A: Sí, ¿le puede decir que me llame? = Yes, can you tell him to call me?
B: Claro, se lo digo. = Of course, I'll tell him.
A: Muchas gracias. ¡Hasta luego! = Thanks a lot. Bye!
`},
{id:'hobbies',g:3,title:'Hobbies and sports',sum:'Free time, music, going out',words:`
el tiempo libre = the free time
el deporte = the sport
el fútbol = the football, soccer
el partido = the match, game
el equipo = the team
el gimnasio = the gym
la película = the film, movie
la música = the music
la canción = the song
la fiesta = the party
el juego = the game
la guitarra = the guitar
el parque = the park
jugar = to play (a game)
tocar = to play (an instrument), to touch
bailar = to dance
cantar = to sing
nadar = to swim
correr = to run
leer = to read
pintar = to paint
salir = to go out
`,phrases:`
¿Qué haces en tu tiempo libre? = What do you do in your free time?
Me gusta escuchar música. = I like listening to music.
Juego al fútbol los sábados. = I play football on Saturdays.
¿Tocas algún instrumento? = Do you play any instrument?
¿Quieres ir al cine? = Do you want to go to the cinema?
Mi equipo ganó el partido. = My team won the match.
No sé bailar. = I can't dance.
¿Qué tipo de música te gusta? = What kind of music do you like?
`,talk:`
A: ¿Qué te gusta hacer los fines de semana? = What do you like doing at weekends?
B: Me gusta correr y ver películas. ¿Y a ti? = I like running and watching films. And you?
A: A mí me encanta bailar. = I love dancing.
B: ¿Bailar salsa? = Dancing salsa?
A: ¡Sí! Hay una clase los sábados. ¿Vienes? = Yes! There's a class on Saturdays. Are you coming?
B: Bueno, pero no sé bailar. = Okay, but I can't dance.
A: No importa. ¡Yo te enseño! = It doesn't matter. I'll teach you!
`}
];
