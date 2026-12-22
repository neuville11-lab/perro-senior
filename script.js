const products = [
  {
    id: 'eheyciga-xl', name: 'Cama ortopédica XL', category: 'Descanso', type: 'bed', asin: 'B0BNLWVPHD', image: 'assets/catalogo/eheyciga-xl.webp', affiliateUrl: 'https://www.amazon.es/dp/B0BNLWVPHD?tag=neuville11-21',
    summary: 'Cama tipo sofá de 112 × 81 cm con núcleo de espuma reversible y funda extraíble.',
    ideal: 'Perros grandes que agradecen una superficie amplia y un borde donde apoyar la cabeza.',
    details: { 'Medidas': '112 × 81 cm (XL)', 'Tipo': 'Sofá con bordes en tres lados', 'Núcleo': 'Espuma reversible: viscoelástica y perfil tipo huevera', 'Limpieza': 'Funda extraíble y lavable; consultar etiqueta', 'A tener en cuenta': 'Mide al perro estirado y revisa la altura del borde y el acceso.' },
    source: 'Ficha de producto', sourceUrl: 'https://todopetshop.com/productos/cama-eheyciga-sofa-ortopedica-xl', rank: 1
  },
  {
    id: 'bedsure-l', name: 'Colchón ortopédico L', category: 'Descanso', type: 'mattress', asin: 'B0859YRVFG', image: 'assets/catalogo/bedsure-colchon-l.webp', affiliateUrl: 'https://www.amazon.es/dp/B0859YRVFG?tag=neuville11-21',
    summary: 'Colchón de espuma con superficie de tipo huevera, funda extraíble y base antideslizante.',
    ideal: 'Perros medianos que prefieren una cama de perfil bajo y una superficie abierta. Confirma la variante y la talla.',
    details: { 'Medidas': 'Talla L; confirma variante en Amazon', 'Tipo': 'Colchón plano', 'Núcleo': 'Espuma de perfil tipo huevera', 'Limpieza': 'Funda extraíble; retirar la espuma antes del lavado', 'A tener en cuenta': 'Las fichas pueden agrupar varias tallas y colores.' },
    source: 'Ficha de producto', sourceUrl: 'https://todopetshop.com/productos/bedsure-colchon-ortopedico-l', rank: 2
  },
  {
    id: 'cozy-kiss-xl', name: 'Cama con bordes XL', category: 'Descanso', type: 'bed', asin: 'B0FR41X6JQ', image: 'assets/catalogo/cozy-kiss-xl-wide.png', affiliateUrl: 'https://www.amazon.es/dp/B0FR41X6JQ?tag=neuville11-21',
    summary: 'Cama de formato XL con bordes elevados. Comprueba en Amazon las medidas, materiales y variante antes de elegir.',
    ideal: 'Perros que suelen apoyar la cabeza en un borde y disponen de espacio suficiente para una cama XL.',
    details: { 'Formato': 'XL (confirma las medidas exactas de la variante)', 'Diseño': 'Superficie de descanso con bordes elevados', 'A tener en cuenta': 'La imagen de Vida Perruna es ilustrativa; confirma la ficha, medidas, limpieza y acceso antes de comprar.' },
    source: 'Ficha de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0FR41X6JQ?tag=neuville11-21', rank: 14
  },
  {
    id: 'trixie-ramp', name: 'Rampa telescópica', category: 'Movilidad', type: 'ramp', asin: 'B08B32YPQH', image: 'assets/catalogo/trixie-rampa.webp', affiliateUrl: 'https://www.amazon.es/dp/B08B32YPQH?tag=neuville11-21',
    summary: 'Rampa telescópica de aluminio y TPR para facilitar el acceso al coche. Medidas indicadas: 40 × 78–175 cm; 6,8 kg; hasta 90 kg.',
    ideal: 'Perros que pueden caminar por la rampa, pero necesitan evitar el salto al maletero.',
    details: { 'Medidas': '40 × 78–175 cm', 'Peso': '6,8 kg', 'Capacidad indicada': 'Hasta 90 kg', 'Superficie': 'TPR antideslizante', 'A tener en cuenta': 'Mide la altura del maletero; la longitud determina la pendiente.' },
    source: 'Ficha oficial TRIXIE', sourceUrl: 'https://www.trixie.es/Rampa-Telescopica-3-Pasos-aluminio/TPR', rank: 3
  },
  {
    id: 'petsafe-carelift', name: 'Arnés de soporte integral', category: 'Movilidad', type: 'harness', asin: 'B008EX52NU', image: 'assets/catalogo/petsafe-carelift.webp', affiliateUrl: 'https://www.amazon.es/dp/B008EX52NU?tag=neuville11-21',
    summary: 'Arnés de soporte de cuerpo completo con asas y correa de hombro en tallas compatibles.',
    ideal: 'Perros que requieren ayuda para levantarse o desplazarse, siguiendo orientación veterinaria.',
    details: { 'Tipo': 'Soporte de cuerpo completo', 'Ajuste': 'Tallas y modelos distintos', 'Asistencia': 'Asas; algunos modelos incluyen correa de hombro', 'Limpieza': 'Lavable a máquina según fabricante', 'A tener en cuenta': 'Escoge modelo y talla por las medidas del perro; no levantar si le causa dolor.' },
    source: 'Ficha oficial PetSafe', sourceUrl: 'https://support.petsafe.net/product-support/carelift-support-harness/', rank: 4
  },
  {
    id: 'ruffwear-webmaster', name: 'Arnés con asa de apoyo', category: 'Movilidad', type: 'harness', asin: 'B0B355XMH5', image: 'assets/catalogo/ruffwear-web-master.webp', affiliateUrl: 'https://www.amazon.es/dp/B0B355XMH5?tag=neuville11-21',
    summary: 'Arnés ajustable con asa dorsal reforzada y varios puntos de sujeción.',
    ideal: 'Paseos y ayuda ligera en obstáculos para perros que mantienen movilidad. No sustituye a un arnés de elevación.',
    details: { 'Tipo': 'Arnés multiuso de tres correas', 'Ajuste': 'Cuatro puntos; tallas por contorno torácico', 'Asistencia': 'Asa acolchada para apoyo equilibrado', 'Materiales': 'Panel posterior acolchado y transpirable', 'A tener en cuenta': 'No sustituye a un arnés de elevación; ajusta sin rozar.' },
    source: 'Ficha oficial Ruffwear', sourceUrl: 'https://ruffwear.com/products/web-master-harness', rank: 5
  },
  {
    id: 'yumove-senior', name: 'Complemento articular para perros mayores', category: 'Articulaciones', type: 'supplement', asin: 'B003W5RRGU', image: 'assets/catalogo/yumove-articulaciones.webp', affiliateUrl: 'https://www.amazon.es/dp/B003W5RRGU?tag=neuville11-21',
    summary: 'Complemento masticable; la fórmula, los ingredientes y la ración dependen de la variante y deben revisarse en la etiqueta.',
    ideal: 'Solo si el veterinario considera que un suplemento es apropiado para ese perro.',
    details: { 'Formato': 'Comprimidos masticables', 'Variantes': 'Adulto, sénior y distintos tamaños de envase', 'Ingredientes': 'Revisa la etiqueta de la variante concreta', 'Ración': 'Según peso e instrucciones del envase', 'A tener en cuenta': 'Consulta al veterinario por medicación, dieta y situación clínica.' },
    source: 'Web oficial YuMOVE', sourceUrl: 'https://es.yumove.com/', rank: 6
  },
  {
    id: 'simple-solution-diaper', name: 'Pañal lavable para perras', category: 'Higiene', type: 'diaper', asin: 'B0009YUDTU', image: 'assets/catalogo/simple-solution-panal.webp', affiliateUrl: 'https://www.amazon.es/dp/B0009YUDTU?tag=neuville11-21',
    summary: 'Pañal reutilizable para perras con forro absorbente y ajuste regulable.',
    ideal: 'Gestión de escapes ocasionales cuando la causa ya se ha valorado con el veterinario.',
    details: { 'Tipo': 'Pañal lavable para perras', 'Tallas': 'Varias; mide la cintura junto a las patas traseras', 'Cierre': 'Bandas ajustables', 'Limpieza': 'Lavable; seguir indicaciones del fabricante', 'A tener en cuenta': 'Cambiarlo con frecuencia y mantener la piel limpia y seca.' },
    source: 'Ficha oficial Simple Solution', sourceUrl: 'https://simplesolution.com/products/washable-female-dog-diaper', rank: 7
  },
  {
    id: 'feandrea-escalera-espuma', name: 'Escalera de espuma', category: 'Movilidad', type: 'ramp', asin: 'B0GYZGBT6R', image: 'assets/catalogo/feandrea-escalera-espuma.webp', affiliateUrl: 'https://www.amazon.es/dp/B0GYZGBT6R?tag=neuville11-21',
    summary: 'Escalera acolchada para sofá o cama, con funda extraíble y base antideslizante. Confirma la altura y la variante antes de elegir.',
    ideal: 'Perros pequeños o medianos que todavía pueden subir escalones bajos; la pendiente y altura deben ser adecuadas para el perro.',
    details: { 'Tipo': 'Escalera acolchada', 'Funda': 'Extraíble', 'Base': 'Antideslizante', 'A tener en cuenta': 'Mide la altura del mueble y comprueba en Amazon las medidas y el número de peldaños de la variante.' },
    source: 'Catálogo Vida Perruna', sourceUrl: 'https://www.amazon.es/dp/B0GYZGBT6R?tag=neuville11-21', rank: 8
  },
  {
    id: 'trixie-escalera-plegable', name: 'Escalera plegable de 3 peldaños', category: 'Movilidad', type: 'ramp', asin: 'B07D5VWMQF', image: 'assets/catalogo/trixie-escalera-plegable.webp', affiliateUrl: 'https://www.amazon.es/dp/B07D5VWMQF?tag=neuville11-21',
    summary: 'Escalera rígida plegable de tres peldaños con superficie antideslizante. Comprueba medidas, carga máxima y compatibilidad.',
    ideal: 'Perros pequeños o medianos que necesitan peldaños para acceder a una superficie elevada.',
    details: { 'Tipo': 'Escalera rígida plegable', 'Peldaños': '3', 'Superficie': 'Antideslizante', 'A tener en cuenta': 'Comprueba dimensiones y peso máximo admitido para la variante concreta.' },
    source: 'Catálogo Vida Perruna', sourceUrl: 'https://www.amazon.es/dp/B07D5VWMQF?tag=neuville11-21', rank: 9
  },
  {
    id: 'genia-soporte-trasero', name: 'Arnés de soporte trasero talla L', category: 'Movilidad', type: 'harness', asin: 'B00T25450U', image: 'assets/catalogo/genia-soporte-trasero.webp', affiliateUrl: 'https://www.amazon.es/dp/B00T25450U?tag=neuville11-21',
    summary: 'Soporte para ayudar a sostener la parte trasera del perro; la variante del catálogo corresponde a la talla L.',
    ideal: 'Perros que necesitan apoyo en las patas traseras. Consulta al veterinario para valorar uso y ajuste.',
    details: { 'Tipo': 'Soporte trasero', 'Talla': 'L (variante indicada en el catálogo)', 'A tener en cuenta': 'Comprueba contorno y ajuste antes de comprar; el veterinario puede orientar sobre el uso.' },
    source: 'Catálogo Vida Perruna', sourceUrl: 'https://www.amazon.es/dp/B00T25450U?tag=neuville11-21', rank: 10
  },
  {
    id: 'calcetines-antideslizantes', name: 'Calcetines antideslizantes', category: 'Movilidad', type: 'harness', asin: 'B0BNMVS45Y', image: 'assets/catalogo/calcetines-antideslizantes.webp', affiliateUrl: 'https://www.amazon.es/dp/B0BNMVS45Y?tag=neuville11-21',
    summary: 'Calcetines con agarre en la suela y correas de ajuste. Revisa la tabla de tallas; algunos perros no los toleran.',
    ideal: 'Perros que resbalan en suelos lisos; comprueba el agarre y el ajuste.',
    details: { 'Sujeción': 'Correas de ajuste', 'Agarre': 'Suela antideslizante', 'Tallas': 'Consulta la tabla del producto', 'A tener en cuenta': 'Vigila la comodidad y retíralos si el perro intenta quitárselos o camina peor.' },
    source: 'Catálogo Vida Perruna', sourceUrl: 'https://www.amazon.es/dp/B0BNMVS45Y?tag=neuville11-21', rank: 11
  },
  {
    id: 'empapador-lavable', name: 'Empapador lavable antideslizante', category: 'Higiene', type: 'bed', asin: 'B0G4W273Z9', image: 'assets/catalogo/empapador-lavable.webp', affiliateUrl: 'https://www.amazon.es/dp/B0G4W273Z9?tag=neuville11-21',
    summary: 'Protector reutilizable y lavable para cama, transportín o zona de descanso. Comprueba medidas, absorción y base antideslizante.',
    ideal: 'Para proteger superficies ante escapes o durante la recuperación; los cambios en la continencia deben consultarse con el veterinario.',
    details: { 'Tipo': 'Protector reutilizable y lavable', 'Uso': 'Cama, transportín o zona de descanso', 'A tener en cuenta': 'Confirma tamaño y capacidad de absorción de la variante seleccionada.' },
    source: 'Catálogo Vida Perruna', sourceUrl: 'https://www.amazon.es/dp/B0G4W273Z9?tag=neuville11-21', rank: 12
  },
  {
    id: 'faja-lavable-macho', name: 'Faja lavable para perro macho', category: 'Higiene', type: 'diaper', asin: 'B0F8VXZCL7', image: 'assets/catalogo/faja-lavable-macho.webp', affiliateUrl: 'https://www.amazon.es/dp/B0F8VXZCL7?tag=neuville11-21',
    summary: 'Banda absorbente reutilizable para perros machos. Comprueba el contorno, el ajuste y las instrucciones de lavado.',
    ideal: 'Para gestionar escapes puntuales después de valorar la causa con el veterinario; no sustituye paseos ni atención clínica.',
    details: { 'Tipo': 'Faja absorbente reutilizable', 'Ajuste': 'Mide el contorno antes de elegir talla', 'Limpieza': 'Sigue las instrucciones de lavado', 'A tener en cuenta': 'Mantén la piel limpia y seca y consulta al veterinario por cambios en la continencia.' },
    source: 'Catálogo Vida Perruna', sourceUrl: 'https://www.amazon.es/dp/B0F8VXZCL7?tag=neuville11-21', rank: 13
  },
  {
    id: 'carrito-paseo-grande', name: 'Carrito de paseo para perros grandes', category: 'Movilidad', type: 'stroller', asin: 'B0G5MHH55P', image: 'assets/catalogo/carrito-paseo-perro-mayor.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0G5MHH55P?tag=neuville11-21',
    summary: 'Carrito plegable para perros medianos y grandes. Comprueba el espacio interior, el límite de carga y las medidas del perro antes de elegir.',
    ideal: 'Perros que disfrutan de salir, pero pueden necesitar descansar durante paseos largos.',
    details: { 'Tipo': 'Carrito de paseo plegable', 'Tamaño': 'Para perros medianos y grandes; verifica las medidas interiores', 'Uso': 'Paseos y salidas', 'A tener en cuenta': 'Comprueba carga máxima, dimensiones, ruedas y accesos en la variante seleccionada.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0G5MHH55P?tag=neuville11-21', rank: 15
  },
  {
    id: 'silla-ruedas-ajustable-xl', name: 'Silla de ruedas ajustable 2 ruedas XL', category: 'Movilidad', type: 'wheelchair', asin: 'B0DP21YFCJ', image: 'assets/catalogo/silla-ruedas-perro.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0DP21YFCJ?tag=neuville11-21',
    summary: 'Silla plegable de dos ruedas con apoyo trasero ajustable. Revisa las medidas y la compatibilidad con el perro antes de comprar.',
    ideal: 'Perros que necesitan apoyo en la parte trasera, con valoración previa de su veterinario.',
    details: { 'Tipo': 'Silla de ruedas para mascotas', 'Ruedas': '2', 'Talla': 'XL (según el título de la ficha compartida)', 'Ajuste': 'Ajustable y plegable', 'A tener en cuenta': 'Confirma medidas, peso admitido y ajuste; consulta al veterinario para valorar su uso.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0DP21YFCJ?tag=neuville11-21', rank: 16
  },
  {
    id: 'alfombra-antideslizante-fcsdetail', name: 'Alfombra antideslizante absorbente', category: 'Movilidad', type: 'mat', asin: 'B0BZCSJB78', image: 'assets/catalogo/alfombra-antideslizante-fcsdetail.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0BZCSJB78?tag=neuville11-21',
    summary: 'Felpudo de microfibra absorbente y lavable a máquina para la entrada, la puerta o el pasillo.',
    ideal: 'Hogares que buscan una superficie con agarre en una zona de paso habitual del perro.',
    details: { 'Material': 'Microfibra absorbente', 'Limpieza': 'Lavable en lavadora según la ficha compartida', 'Uso': 'Entrada, puerta y pasillo', 'A tener en cuenta': 'Comprueba medidas y que la base se agarre bien al tipo de suelo de casa.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0BZCSJB78?tag=neuville11-21', rank: 17
  },
  {
    id: 'petproved-lima-unas', name: 'Lima eléctrica silenciosa para uñas', category: 'Higiene', type: 'nail-grinder', asin: 'B0C2CRCVW7', image: 'assets/catalogo/lima-unas-petproved.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0C2CRCVW7?tag=neuville11-21',
    summary: 'Lima eléctrica recargable de bajo ruido para el cuidado de las uñas. Introduce el aparato poco a poco si el perro es sensible al sonido o la vibración.',
    ideal: 'Personas que prefieren limar las uñas de forma gradual y pueden hacerlo sin estresar al perro.',
    details: { 'Tipo': 'Lima eléctrica para uñas', 'Color': 'Púrpura', 'Uso': 'Limado gradual', 'A tener en cuenta': 'Sigue las instrucciones del fabricante y detente si el perro muestra incomodidad.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0C2CRCVW7?tag=neuville11-21', rank: 18
  },
  {
    id: 'feandrea-manta-autocalentable', name: 'Manta autocalentable lavable 90 × 65 cm', category: 'Descanso', type: 'blanket', asin: 'B0C4GJK6F5', image: 'assets/catalogo/manta-feandrea-autocalentable.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0C4GJK6F5?tag=neuville11-21',
    summary: 'Manta lavable de 90 × 65 cm para perros y gatos, pensada para conservar parte del calor corporal sin conexión eléctrica.',
    ideal: 'Perros que prefieren una superficie mullida y cálida para descansar.',
    details: { 'Medidas': '90 × 65 cm', 'Tipo': 'Manta autocalentable', 'Limpieza': 'Lavable; confirma las instrucciones de la ficha', 'A tener en cuenta': 'Comprueba el tamaño y los cuidados de la variante seleccionada.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0C4GJK6F5?tag=neuville11-21', rank: 19
  },
  {
    id: 'alfombra-olfativa-petgens', name: 'Alfombra olfativa grande', category: 'Enriquecimiento', type: 'snuffle-mat', asin: 'B0D5YBBL53', image: 'assets/catalogo/alfombra-olfativa-petgens.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0D5YBBL53?tag=neuville11-21',
    summary: 'Alfombra olfativa de 64,5 × 43 cm con nueve zonas para esconder comida o premios; plegable y lavable según la ficha consultada.',
    ideal: 'Perros que pueden disfrutar buscando parte de su ración en casa, con una actividad tranquila y supervisada.',
    details: { 'Medidas': '64,5 × 43 cm (según ficha)', 'Diseño': 'Nueve zonas de búsqueda', 'Limpieza': 'Lavable; confirma las instrucciones de la variante', 'Uso': 'Esconde parte de su ración diaria', 'A tener en cuenta': 'Supervisa el juego y retírala si el perro intenta morder o arrancar la tela.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0D5YBBL53?tag=neuville11-21', rank: 20
  },
  {
    id: 'juego-estrategia-trixie', name: 'Juego de estrategia para perros', category: 'Enriquecimiento', type: 'snuffle-mat', asin: 'B076BMCMB1', image: 'assets/catalogo/juego-estrategia-trixie.jpg', affiliateUrl: 'https://www.amazon.es/dp/B076BMCMB1?tag=neuville11-21',
    summary: 'Tablero de estrategia de 50 × 34 cm con compartimentos para esconder premios y varios niveles de dificultad indicados por la marca.',
    ideal: 'Perros que disfrutan resolviendo juegos de olfato sencillos dentro de casa.',
    details: { 'Medidas': '50 × 34 cm', 'Tipo': 'Tablero de estrategia', 'Dificultad': 'Varios niveles indicados por la marca', 'Uso': 'Esconde premios en los compartimentos', 'A tener en cuenta': 'Empieza con el nivel fácil y vigila que no mastique las piezas.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B076BMCMB1?tag=neuville11-21', rank: 21
  },
  {
    id: 'alfombra-olfativa-mxtimwan', name: 'Alfombra olfativa plegable', category: 'Enriquecimiento', type: 'snuffle-mat', asin: 'B0D1Y1K3HZ', image: 'assets/catalogo/alfombra-olfativa-mxtimwan.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0D1Y1K3HZ?tag=neuville11-21',
    summary: 'Alfombra de búsqueda con varias capas de tela, plegable y con un elemento sonoro según la ficha consultada.',
    ideal: 'Perros que prefieren encontrar comida usando el hocico y toleran bien los juguetes con sonido.',
    details: { 'Tipo': 'Alfombra olfativa plegable', 'Diseño': 'Varias capas y escondites', 'Limpieza': 'Consulta las instrucciones de lavado de la ficha', 'A tener en cuenta': 'El sonido puede no gustar a perros sensibles; supervisa el uso y retírala si la muerde.' },
    source: 'Ficha vinculada de Amazon', sourceUrl: 'https://www.amazon.es/dp/B0D1Y1K3HZ?tag=neuville11-21', rank: 22
  },
  {
    id: 'pawhut-bandeja-cesped', name: 'Bandeja sanitaria con césped 76 × 50,5 cm', category: 'Higiene', type: 'toilet-tray', asin: 'B0GWLN4QTP', image: 'assets/catalogo/pawhut-bandeja-escena-ia.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0GWLN4QTP?tag=neuville11-21',
    summary: 'Bandeja de tres capas con césped artificial, rejilla de drenaje y base recogedora. La ficha indica 76 × 50,5 × 3,5 cm; confirma la variante antes de comprar.',
    ideal: 'Hogares que necesitan una zona interior o de balcón para las necesidades del perro; es un complemento, no un sustituto de los paseos.',
    details: { 'Formato': 'Bandeja sanitaria de tres capas', 'Medidas indicadas': '76 × 50,5 × 3,5 cm', 'Superficie': 'Césped artificial', 'Drenaje': 'Rejilla y base recogedora', 'Uso': 'Interior o exterior protegido; confirmar variante', 'A tener en cuenta': 'Enseñanza gradual y limpieza frecuente. Si aparecen cambios de continencia, consulta al veterinario.' },
    source: 'Ficha de Amazon compartida por el usuario', sourceUrl: 'https://www.amazon.es/dp/B0GWLN4QTP?tag=neuville11-21', rank: 23
  },
  {
    id: 'embellbatt-bandeja-cesped', name: 'Bandeja sanitaria amplia con césped 60 × 90 cm', category: 'Higiene', type: 'toilet-tray', asin: 'B0C33986P9', image: 'assets/catalogo/embellbatt-bandeja-escena-ia.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0C33986P9?tag=neuville11-21',
    summary: 'Sistema amplio de césped artificial con bandeja y capas de drenaje reutilizables. La ficha indica aproximadamente 60 × 90 cm; comprueba el contenido exacto y el montaje de la variante.',
    ideal: 'Perros que necesitan más superficie y hogares con espacio para colocar y limpiar una bandeja grande.',
    details: { 'Formato': 'Bandeja amplia con césped artificial y capas de drenaje', 'Medidas indicadas': 'Aproximadamente 60 × 90 cm', 'Peso indicado': 'Aproximadamente 2,5 kg', 'Uso': 'Interior o exterior; confirma las condiciones de la variante', 'A tener en cuenta': 'Requiere espacio y rutina de limpieza. No sustituye paseos; consulta al veterinario ante cambios de continencia.' },
    source: 'Ficha de Amazon compartida por el usuario', sourceUrl: 'https://www.amazon.es/dp/B0C33986P9?tag=neuville11-21', rank: 24
  },
  {
    id: 'trixie-bebedero-viaje', name: 'Bebedero de viaje TRIXIE 500 ml', category: 'Movilidad', type: 'travel-bowl', asin: 'B0009585TO', image: 'assets/catalogo/bebedero-viaje-escena.jpg', affiliateUrl: 'https://www.amazon.es/dp/B0009585TO?tag=neuville11-21',
    summary: 'Botella de plástico con cuenco desplegable de 500 ml para llevar agua en las salidas. Modelo 2461; imagen ilustrativa.',
    ideal: 'Paseos y viajes en los que conviene llevar agua potable y ofrecerla en las pausas.',
    details: { 'Capacidad': '500 ml', 'Material': 'Plástico', 'Formato': 'Botella con cuenco desplegable', 'A tener en cuenta': 'Lleva agua de reserva según la salida; comprueba el cierre y si el hocico entra cómodamente.' },
    source: 'Ficha oficial TRIXIE 2461', sourceUrl: 'https://www.trixie.de/es/mundo-de-productos/perro/comederos-bebederos/bebederos-y-cuencos-de-viaje/botella-bebedero-de-viaje-1001435603-1001441479?cHash=3afacdfef6ca2c734539a07a2831f8a0&itemNo=2459', rank: 25
  },
  {
    id: 'kong-senior', name: 'KONG Senior morado · talla M', category: 'Enriquecimiento', type: 'stuffable-toy', asin: 'B000S6O49O', image: 'assets/catalogo/kong-juego-escena.jpg', affiliateUrl: 'https://www.amazon.es/dp/B000S6O49O?tag=neuville11-21',
    summary: 'Juguete rellenable de goma blanda, KONG Senior modelo KN2 talla M; imagen ilustrativa.', ideal: 'Mordedores suaves con interés por sacar alimento de un juguete.',
    details: {'Talla': 'M (KN2)', 'Material': 'Goma blanda', 'Uso': 'Rellenable', 'A tener en cuenta': 'Supervisar el juego y elegir en función de mordida y tamaño.'},
    source: 'Ficha oficial KONG Senior', sourceUrl: 'https://www.kongcompany.com/kong-senior/', rank: 26
  }
];

let currentFilter = 'Todos';
const grid = document.querySelector('#product-grid');
const comparisonOutput = document.querySelector('#comparison-output');
const comparisonPicker = document.querySelector('#comparison-picker');
const comparisonCount = document.querySelector('#comparison-count');
const selectionStorageKey = 'perroSenior.compareSelection';
const selectedProducts = new Set();
try {
  const savedSelection = JSON.parse(localStorage.getItem(selectionStorageKey) || '[]');
  savedSelection.filter(id => products.some(product => product.id === id)).forEach(id => selectedProducts.add(id));
} catch { /* local comparison still works if storage is unavailable */ }
const incomingProduct = new URLSearchParams(window.location.search).get('producto');
if (comparisonPicker && selectedProducts.size < 4 && products.some(product => product.id === incomingProduct)) selectedProducts.add(incomingProduct);
if (comparisonPicker && incomingProduct) window.history.replaceState(null, '', `${window.location.pathname}#comparador`);
function saveSelection() {
  try { localStorage.setItem(selectionStorageKey, JSON.stringify([...selectedProducts])); } catch { /* selection remains in memory for this visit */ }
}
saveSelection();

function art(type) {
  if (type === 'harness') return '<div class="illustration harness-illo"><span class="strap"></span><span class="strap s2"></span><span class="ring"></span><span class="support"></span></div>';
  if (type === 'ramp') return '<div class="illustration ramp-illo"><span class="ramp-board"></span><span class="ramp-leg"></span><span class="ramp-dash"></span></div>';
  if (type === 'mattress') return '<div class="illustration mattress-illo"><span class="mattress"></span><span class="mattress-top"></span><span class="mattress-stitch"></span></div>';
  if (type === 'supplement') return '<div class="illustration supplement-illo"><span class="jar"></span><span class="jar-lid"></span><span class="jar-label">+</span><span class="leaf">✳</span></div>';
  if (type === 'diaper') return '<div class="illustration diaper-illo"><span class="diaper"></span><span class="diaper-belt"></span><span class="diaper-mark">♡</span></div>';
  return '<div class="illustration bed-illo"><span class="bed-shape"></span><span class="bed-pillow"></span><span class="bed-fold"></span></div>';
}

function amazonProduct(product) {
  const value = product.affiliateUrl || "";
  if (/^https:\/\/www\.amazon\.es\/dp\/[A-Z0-9]{10}\?tag=neuville11-21$/.test(value)) return value;
  return "";
}

function amazonButton(product, className, arrow = "") {
  const href = amazonProduct(product);
  return href ? `<small class="affiliate-disclosure">Enlace de afiliado</small><a class="${className}" href="${href}" target="_blank" rel="sponsored nofollow noopener noreferrer">Ver en Amazon${arrow}</a>` : "";
}

function productPhotoAlt(product) {
  const label = product.name;
  return `Imagen generada que representa ${label.toLowerCase()}`;
}

let amazonPrices = { asOf: null, items: {} };

function currentPrice(product) {
  const entry = amazonPrices.items?.[product.asin];
  if (!entry?.displayAmount || !amazonPrices.asOf) return 'Precio: consultar en Amazon';
  const checked = new Intl.DateTimeFormat('es-ES', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Madrid' }).format(new Date(amazonPrices.asOf));
  return `Precio: ${entry.displayAmount} · actualizado ${checked}`;
}

async function loadAmazonPrices() {
  try {
    const response = await fetch(`prices.json?v=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) return;
    amazonPrices = await response.json();
    if (grid) renderProducts();
    if (comparisonPicker) renderComparison();
  } catch { /* Keep the Amazon link as the price fallback if the feed is unavailable. */ }
}

function renderProducts() {
  if (!grid) return;
  const visibleProducts = products.filter(product => currentFilter === 'Todos' || product.category === currentFilter);
  grid.innerHTML = visibleProducts.map((product, index) => `<article class="product-card" style="--delay:${index * 35}ms">
    <div class="product-art"><img class="product-photo" src="${product.image}" alt="${productPhotoAlt(product)}" style="${['pawhut-bandeja-cesped','embellbatt-bandeja-cesped'].includes(product.id) ? 'object-fit:cover;object-position:center;padding:0' : product.id === 'cozy-kiss-xl' ? 'width:100%;height:100%;object-fit:contain;object-position:center;padding:0;transform:none' : ''}" loading="lazy" decoding="async"></div>
    <div class="product-info"><h3>${product.name}</h3><p class="product-summary">${product.summary}</p>${amazonButton(product, "product-link product-button")}</div>
  </article>`).join('');
}

function renderComparison() {
  if (!comparisonPicker || !comparisonCount || !comparisonOutput) return;

  const chosen = products.filter(product => selectedProducts.has(product.id));
  comparisonCount.textContent = `${chosen.length} de 4 seleccionados`;

  if (chosen.length < 2) {
    comparisonOutput.className = 'comparison-empty';
    comparisonOutput.innerHTML = `<span class="compare-empty-icon">⇄</span><b>${chosen.length === 0 ? 'Elige dos productos para empezar' : 'Añade un producto más'}</b><small>Selecciona al menos dos productos y verás sus características en paralelo.</small>`;
    return;
  }

  const rows = ['Categoría', 'Descripción', 'Ideal para', ...new Set(chosen.flatMap(product => Object.keys(product.details || {})))];
  const valueFor = (product, row) => {
    if (row === 'Categoría') return product.category;
    if (row === 'Descripción') return product.summary;
    if (row === 'Ideal para') return product.ideal;
    return product.details?.[row] || '—';
  };

  comparisonOutput.className = 'comparison-results';
  comparisonOutput.innerHTML = `<div class="comparison-products-wrap"><div class="comparison-products" style="--compare-columns:${chosen.length}">${chosen.map(product => `<article class="comparison-product"><div class="comparison-product-image"><img class="product-photo" src="${product.image}" alt="${productPhotoAlt(product)}" style="${product.id === 'cozy-kiss-xl' ? 'object-fit:cover;object-position:center;padding:0;transform:scale(1.12)' : ''}" loading="lazy" decoding="async"></div><div class="comparison-product-info"><span class="table-category">${product.category}</span><h3>${product.name}</h3><p class="compare-price">${currentPrice(product)}</p>${amazonButton(product, "amazon-button", " <span>↗</span>")}<button class="remove-product" type="button" data-remove-product="${product.id}" aria-label="Quitar ${product.name} de la comparación">Quitar</button></div></article>`).join('')}</div></div><div class="comparison-table-wrap"><table class="comparison-table"><thead><tr><th scope="col">Características</th>${chosen.map(product => `<th scope="col"><span class="table-category">${product.category}</span><b>${product.name}</b></th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row}</th>${chosen.map(product => `<td>${valueFor(product, row)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="comparison-footnote">Comprueba en Amazon la talla, la variante, el precio y la disponibilidad. Para productos de movilidad o suplementos, consulta al veterinario cuando sea necesario.</p>`;
}

function renderPicker() {
  comparisonPicker.innerHTML = products.map(product => {
    const isSelected = selectedProducts.has(product.id);
    const isFull = selectedProducts.size >= 4 && !isSelected;
    return `<article class="picker-card ${isSelected ? 'is-selected' : ''}"><div class="picker-image art-${product.type}"><img class="product-photo" src="${product.image}" alt="${productPhotoAlt(product)}" style="${['pawhut-bandeja-cesped','embellbatt-bandeja-cesped'].includes(product.id) ? 'object-fit:cover;object-position:center;padding:0' : product.id === 'cozy-kiss-xl' ? 'object-fit:cover;object-position:center;padding:0;transform:scale(1.12)' : ''}" loading="lazy" decoding="async"></div><div class="picker-info"><span class="table-category">${product.category}</span><b>${product.name}</b><button type="button" class="picker-action" data-picker-product="${product.id}" ${isFull ? 'disabled' : ''}>${isSelected ? 'Añadido ✓' : 'Añadir +'}</button></div></article>`;
  }).join('');
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  currentFilter = button.dataset.filter;
  renderProducts();
}));

if (comparisonPicker) comparisonPicker.addEventListener('click', event => {
  const button = event.target.closest('[data-picker-product]');
  if (!button || button.disabled) return;
  const id = button.dataset.pickerProduct;
  if (selectedProducts.has(id)) selectedProducts.delete(id);
  else if (selectedProducts.size < 4) selectedProducts.add(id);
  saveSelection();
  renderPicker();
  renderComparison();
});

if (comparisonOutput) comparisonOutput.addEventListener('click', event => {
  const button = event.target.closest('[data-remove-product]');
  if (!button) return;
  selectedProducts.delete(button.dataset.removeProduct);
  saveSelection();
  renderPicker();
  renderComparison();
});

document.querySelector('#clear-comparison')?.addEventListener('click', () => {
  selectedProducts.clear();
  saveSelection();
  renderPicker();
  renderComparison();
});

const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {
  const opened = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!opened));
  document.querySelector('#main-nav').classList.toggle('nav-open', !opened);
});
document.querySelectorAll('#main-nav a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  document.querySelector('#main-nav').classList.remove('nav-open');
}));

if (grid) renderProducts();
if (comparisonPicker) {
  renderPicker();
  renderComparison();
}
loadAmazonPrices();



(() => {
  const scene = document.querySelector('.hero-dog-scene');
  if (!scene) return;
  const dog = scene.querySelector('.hero-dog');
  const alertImage = scene.querySelector('.dog-alert');
  const bone = scene.querySelector('.hero-bone');
  let touchTimer;
  let touchPinned = false;

  function setPoint(clientX, clientY) {
    const rect = scene.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const noseX = rect.width * .56;
    const noseY = rect.height * .44;
    const distance = Math.hypot(x - noseX, y - noseY);
    const interest = Math.max(0, Math.min(1, (215 - distance) / 135));
    const turn = Math.max(-1, Math.min(1, (x - noseX) / 170));
    const nod = Math.max(-1, Math.min(1, (y - noseY) / 145));
    dog.style.setProperty('--dog-interest', interest.toFixed(2));
    dog.style.transform = 'translateX(' + (turn * 5) + 'px) rotate(' + (turn * .7) + 'deg)';
    alertImage.style.transform = 'translateY(' + (-3 - nod * 2) + 'px) rotate(' + (turn * -.6) + 'deg) scale(1.01)';
    bone.style.left = x + 'px';
    bone.style.top = y + 'px';
    bone.classList.add('is-visible');
  }

  function reset() {
    touchPinned = false;
    bone.classList.remove('is-visible');
    dog.style.setProperty('--dog-interest', '0');
    dog.style.transform = 'none';
    alertImage.style.transform = '';
  }

  scene.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    clearTimeout(touchTimer);
    setPoint(event.clientX, event.clientY);
  });

  scene.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch' && touchPinned) return;
    reset();
  });

  scene.addEventListener('pointerdown', event => {
    setPoint(event.clientX, event.clientY);
    if (event.pointerType === 'touch') {
      touchPinned = true;
      clearTimeout(touchTimer);
      touchTimer = setTimeout(reset, 1000);
    }
  });

  scene.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    const rect = scene.getBoundingClientRect();
    setPoint(rect.left + rect.width * .6, rect.top + rect.height * .44);
    clearTimeout(touchTimer);
    touchTimer = setTimeout(reset, 1000);
  });
})();


