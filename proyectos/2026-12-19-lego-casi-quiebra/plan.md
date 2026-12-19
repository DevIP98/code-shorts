# Plan: Parte 1 — Cómo se salvó LEGO de la quiebra

Lo que cuenta: LEGO estuvo a meses de quebrar por intentar vender de todo (más de 13,000 piezas y $800M de deuda), y se salvó recortando su catálogo a la mitad para volver a su ladrillo simple.

## Identidad de la serie
Fondo oscuro tipo bóveda corporativa (carbón / azul noche), acento rojo `#FF3B30` para crisis y pérdidas, verde esmeralda `#22C55E` para recuperación, dorado cálido `#FACC15` para luces y énfasis, y colores vivos de ladrillos LEGO (rojo, amarillo, azul, verde). En el primer segundo entra en grande el rótulo **PARTE 1**.

## Los sitios
1. **El taller / mundo de bloques (Escena 1, Hook):** montaña 3D de ladrillos LEGO derrumbándose, avalancha de cajas y balanza del ladrillo esencial.
2. **La vitrina del caos (Escena 2a):** control de videojuegos disparando pánico y 4 productos ajenos (ropa, reloj, parque, muñeco raro) tapando el ladrillo.
3. **La fábrica de moldes y la bóveda roja (Escena 2b):** prensa metálica escupiendo 13,000+ piezas, billetes quemándose, gráfica en picada a -$800M y reloj de -$1M/día.
4. **El pasillo de la tienda (Escena 3a):** pasillo 3D saturado de cajas chillonas que confunden al comprador.
5. **La mesa del restaurante y el escaparate (Escena 3b):** menú gigante de 10 páginas desplegándose, cerebro bloqueado y escaparate que pierde foco.
6. **La plataforma en llamas y el tajo al catálogo (Escena 4a):** plataforma metálica rodeada de llamas reales (CEO de 35 años) y corte limpio a la mitad del catálogo.
7. **El podio del ladrillo simple (Escena 4b):** ladrillo rojo clásico de LEGO ensamblándose en una nave espacial y torre verde subiendo al #1 mundial.
8. **La tarjeta de la Parte 2 y vuelta al ladrillo (Escena 5):** cuenta regresiva de 90 días, haz del rival, sello PARTE 2 y regreso al ladrillo rojo clásico enlazando con el inicio.

## Las escenas
- **Escena 1 (el hook):** 0.00 – 14.48 s (`01-hook.js`)
- **Escena 2 (el caos y las pérdidas):** 14.48 – 41.68 s (`02-caos.js`, `03-fabrica.js`)
- **Escena 3 (la psicología del consumo):** 41.68 – 60.48 s (`04-tienda.js`, `05-menu.js`)
- **Escena 4 (el rescate y el ladrillo simple):** 60.48 – 85.20 s (`06-rescate.js`, `07-ladrillo.js`)
- **Escena 5 (gancho a la Parte 2 y cierre):** 85.20 – 98.96 s (`08-cierre.js`)

## Frase a frase

| # | Tiempo | Frase (clave) | Lo que se ve, de su primera palabra a la última | Lo fuerte, en | Cámara | A la siguiente |
|---|---|---|---|---|---|---|
| 1 | 0.00–5.12 | LEGO estuvo a meses de **quebrar**, y se salvó quitando la mitad de sus piezas. | Fotograma 0: montaña 3D de ladrillos LEGO desplomándose hacia la cámara + entra **PARTE 1**; en «quebrar» la torre se agrieta en rojo y cae un medidor; en «mitad» un barrido rojo elimina la mitad de las piezas. | «quebrar», «mitad» | viaja atrás mientras caen los bloques | sigue |
| 2 | 5.44–11.00 | Todos creen que para vender más hay que sacar más productos… pero a LEGO casi lo **mata**. | Cajas y bloques raros se apilan sin parar alrededor de un ladrillo rojo clásico; en «mata» la pila gigante se oscurece bajo alerta roja aplastando el centro. | «productos», «mata» | se aleja viendo crecer la pila | sigue |
| 3 | 11.28–13.60 | ¿Cómo es posible que vender **menos** lo salvara? | La pila se abre y una balanza dorada muestra un solo ladrillo brillante pesando más que una montaña apagada en «menos». Reposa 13.85–14.48. | «menos» | se acerca al ladrillo | corte en «Por» (14.48) |
| 4 | 14.48–18.40 | Por miedo a los videojuegos, LEGO entró en **pánico** y empezó a hacer de todo. | Control de videojuegos enorme entra lanzando ondas eléctricas que sacuden al ladrillo en «pánico»; estalla en líneas hacia afuera en «todo». | «pánico», «todo» | se corre para encuadrar el choque | sigue |
| 5 | 18.80–24.48 | Sacó ropa, relojes, parques de diversiones y hasta **muñecos** que ni siquiera parecían LEGO. | Llegan y se quedan cuatro objetos grandes iluminados (camiseta, reloj, rueda de feria, muñeco raro) rodeando y tapando al pequeño ladrillo. Reposa 24.55–24.96. | «ropa», «relojes», «parques», «muñecos» | se aleja para que quepan los cuatro | corte en «Sus» (24.96) |
| 6 | 24.96–30.28 | Sus piezas distintas se dispararon a más de **13,000**, muchas usadas una sola vez. | Prensa metálica industrial escupiendo cascada de piezas raras; contador corre a **13,000+**; en «sola vez» piezas caen a un cajón y se apagan. | «13,000», «vez» | entra a la prensa | sigue |
| 7 | 30.56–36.12 | Cada molde nuevo costaba una **fortuna** en fábricas y bodegas, y la empresa empezó a desangrarse. | Estanterías de bodega llenas de moldes grises; billetes salen volando y se tiñen de rojo en «fortuna» y caen como gotas rojas en «desangrarse». | «fortuna», «desangrarse» | baja por la bodega | sigue |
| 8 | 36.40–41.36 | La deuda llegó a **800** millones de dólares y perdían un millón cada día. | Gráfica roja se desploma hasta **-$800M** en «800»; reloj/calendario gira rápido soltando sellos **-$1M / DÍA**. Reposa 41.40–41.68. | «800», «millón» | quieta encuadrando la caída | corte en «Pero» (41.68) |
| 9 | 41.68–47.76 | Pero había otro problema de psicología del consumo: en la tienda, tantas cajas **confundían** al comprador. | Pasillo de tienda 3D lleno hasta el techo de cajas chillonas que se cierran sobre un comprador en silueta con signos de duda girando en «confundían». Reposa 47.75–48.00. | «tienda», «confundían» | avanza por el pasillo | corte en «Es» (48.00) |
| 10 | 48.00–55.00 | Es como un menú de restaurante de diez páginas: cuando tu cerebro ve demasiadas opciones, se **bloquea** y no compra nada. | Menú enorme se despliega en diez hojas sobre mesa cálida; silueta de cerebro se satura de opciones y se frena con X roja en «bloquea»; el menú se cierra de golpe en «nada». | «páginas», «bloquea», «nada» | entra al menú y al cerebro | sigue |
| 11 | 55.28–59.84 | Cuando una marca intenta vender de todo, la gente deja de entender qué la hace **especial**. | Escaparate confuso lleno de objetos distintos que pierden color y se vuelven borrosos con una gran «?» en «especial». Reposa 59.95–60.48. | «especial» | se aleja del escaparate | corte en «Entonces» (60.48) |
| 12 | 60.48–66.72 | Entonces llegó un nuevo jefe de 35 años y dijo la verdad: estaban sobre una plataforma en **llamas**. | Plataforma metálica oscura con la insignia **35 AÑOS**; llamas vivas rodean y iluminan la base desde abajo en «llamas». | «35», «llamas» | se eleva viendo el fuego | sigue |
| 13 | 67.28–72.96 | Hizo lo impensable: cortó el catálogo a la **mitad**, vendió los parques y borró lo que sobraba. | Cuadrícula enorme de piezas; una línea de luz blanca-dorada parte el catálogo en «mitad» y barre fuera parques, relojes y extras en «sobraba». Reposa 73.05–73.44. | «mitad», «sobraba» | se aleja viendo el corte limpio | corte en «Volvió» (73.44) |
| 14 | 73.44–79.44 | Volvió a lo único que la gente amaba: el **ladrillo** simple, sumado a mundos gigantes como Star Wars. | Gran ladrillo rojo clásico 3D baja brillando en «ladrillo»; bloques oscuros se ensamblan alrededor formando una nave espacial entre estrellas en «Star Wars». | «ladrillo», «Star Wars» | orbita suave alrededor del ladrillo | sigue |
| 15 | 80.00–84.56 | En dos años volvió a ganar dinero, y hoy es la juguetera más **grande** del mundo. | Columna de ladrillos verdes y dorados sube como gráfica imparable en «ganar» hasta coronar **#1 MUNDIAL** con destello en «grande». Reposa 84.70–85.20. | «ganar», «grande» | sube acompañando la torre | corte en «Pero» (85.20) |
| 16 | 85.20–94.16 | Pero hubo una marca aún más famosa que estuvo a 90 días de quedarse sin un dólar, y la salvó su peor **enemigo**: eso va en la parte 2. | Tarjeta oscura con reloj **90 DÍAS** en rojo agrietándose; haz brillante del «enemigo» la rescata; entra el sello **PARTE 2** en «parte 2». | «90», «enemigo», «parte 2» | se acerca a la tarjeta | sigue |
| 17 | 94.80–98.16 | Envíaselo a ese amigo que siempre dice que va a **emprender** algún día. | Vuelve el ladrillo rojo clásico brillante rodeado de bloques flotantes, latiendo suave en «emprender» (enlaza con el inicio). | «emprender» | se aleja suave | fin |
