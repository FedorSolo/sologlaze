// Artículos del blog. Texto propio de SoloGlazes. Para agregar uno nuevo: sumar un objeto a POSTS.
// Los párrafos aceptan links en formato [texto](/ruta).

export type Block =
  | { t: "h2"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] };

export type Post = {
  slug: string;
  title: string; // H1
  metaTitle: string; // <title> (≤ 60)
  description: string; // meta description (≤ 155)
  date: string; // ISO
  minutes: number;
  excerpt: string;
  blocks: Block[];
  related: { href: string; label: string }[];
};

export const POSTS: Post[] = [
  {
    slug: "cono-5-6-a-cuantos-grados-se-cuece",
    title: "Cono 5-6: a cuántos grados se cuece el esmalte de alta temperatura",
    metaTitle: "Cono 5-6: a cuántos grados se cuece (1200 °C)",
    description:
      "Qué es el cono 5-6, a qué temperatura equivale (aprox. 1180–1200 °C) y cómo saber si tu horno llega. Guía para esmaltes de gres.",
    date: "2026-12-02",
    minutes: 4,
    excerpt: "Qué significan «cono 5-6» y «1200 °C», cómo se miden y cómo saber si tu horno llega.",
    blocks: [
      {
        t: "p",
        text: "Si estás buscando esmaltes para gres o vajilla, vas a ver siempre la misma indicación: «cono 5-6» o «1200 °C». Parecen dos datos distintos, pero hablan de lo mismo. Acá te explicamos qué significan y cómo saber si tu horno sirve.",
      },
      { t: "h2", text: "Qué es un cono pirométrico" },
      {
        t: "p",
        text: "Un cono es una pequeña pirámide de cerámica que se ablanda y se dobla con el calor. No mide solo temperatura: mide el calor acumulado a lo largo del tiempo (temperatura más tiempo). Por eso dos hornos que marcan 1200 °C en el display pueden dar resultados distintos si uno subió rápido y el otro lento.",
      },
      { t: "h2", text: "Cono 5 y cono 6: la equivalencia en grados" },
      {
        t: "ul",
        items: ["Cono 5: aproximadamente 1180 °C.", "Cono 6: aproximadamente 1200 °C."],
      },
      {
        t: "p",
        text: "Los números exactos cambian según la velocidad de calentamiento, por eso hablamos de «aprox.». Cuando decimos «1200 °C, cono 5-6» nos referimos al rango medio-alto que se usa para gres y porcelana.",
      },
      { t: "h2", text: "Qué esmaltes necesitan cono 5-6" },
      {
        t: "p",
        text: "Los esmaltes de alta temperatura, como las líneas [Cristalina](/catalogo/cristalina) y [Floating](/catalogo/floating), tienen fundentes que recién se funden bien en este rango. Si los cocés a baja temperatura (cono 06 a 04, unos 1000–1060 °C), quedan opacos, ásperos o sin madurar.",
      },
      { t: "h2", text: "Cómo saber si tu horno llega a cono 5-6" },
      {
        t: "ol",
        items: [
          "Mirá la temperatura máxima de tu horno en la ficha del fabricante. Muchos hornos eléctricos chicos de baja temperatura no pasan de 1100 °C.",
          "Revisá el estado de las resistencias y del aislamiento: un horno viejo puede no llegar aunque diga que sí.",
          "Usá conos testigo dentro del horno. Son baratos y te dicen qué calor recibió realmente la pieza.",
        ],
      },
      { t: "h2", text: "Programa de cocción orientativo" },
      {
        t: "p",
        text: "En nuestras fichas de producto indicamos, por ejemplo: 2,5 °C/min hasta 1100 °C y luego 1 °C/min hasta 1200 °C. Subir más lento al final ayuda a que el esmalte madure parejo. Todo el detalle está en la [guía del ceramista](/guia#temperaturas-y-conos).",
      },
      { t: "h2", text: "Errores frecuentes" },
      {
        t: "ul",
        items: [
          "Confiar solo en el display sin conos testigo.",
          "Cocer demasiado rápido al final de la curva.",
          "Mezclar en la misma carga esmaltes de distintos rangos.",
        ],
      },
    ],
    related: [
      { href: "/guia", label: "Guía del ceramista" },
      { href: "/esmalte-para-vajilla", label: "Esmalte para vajilla" },
      { href: "/catalogo", label: "Catálogo de esmaltes" },
    ],
  },
  {
    slug: "como-aplicar-esmalte-ceramico-en-polvo",
    title: "Cómo preparar y aplicar esmalte cerámico en polvo",
    metaTitle: "Cómo aplicar esmalte en polvo para gres paso a paso",
    description:
      "Guía práctica para preparar y aplicar esmalte cerámico en polvo: agua, modificadores, espesor, métodos de aplicación y errores comunes.",
    date: "2026-12-02",
    minutes: 5,
    excerpt: "Del polvo a la pieza: cómo mezclar, tamizar y aplicar el esmalte, con proporciones de ejemplo.",
    blocks: [
      {
        t: "p",
        text: "El esmalte en polvo es la forma más conveniente de comprar esmalte para gres: ocupa poco espacio, dura mucho y lo preparás en la cantidad que necesitás. Esta es la rutina que recomendamos.",
      },
      { t: "h2", text: "1. Preparar la pieza" },
      {
        t: "p",
        text: "Aplicá el esmalte sobre bizcocho poroso (pieza ya cocida a baja temperatura), limpia y sin polvo. Pasale una esponja apenas húmeda: así el bizcocho absorbe parejo.",
      },
      { t: "h2", text: "2. Mezclar con agua" },
      {
        t: "p",
        text: "Como ejemplo, para Floating Verde y Verde Grisáceo con modificadores incluidos:",
      },
      {
        t: "table",
        head: ["Cantidad", "Agua", "Modificador 1", "Modificador 2"],
        rows: [
          ["500 g", "225–300 ml (según método)", "60 ml", "10 ml"],
          ["1 kg", "450–600 ml (según método)", "120 ml", "20 ml"],
        ],
      },
      {
        t: "p",
        text: "Las cantidades cambian según la línea y el color: en la [tabla completa de proporciones](/guia#proporciones) están Cristalina y los demás colores de Floating. Agregá el polvo al agua, no al revés, mezclá hasta que quede homogéneo y pasalo por un tamiz fino para sacar grumos.",
      },
      { t: "h2", text: "3. Los modificadores" },
      {
        t: "p",
        text: "Cada esmalte trae dos frascos con modificadores que se suman según la cantidad preparada. Mezclá cada componente hasta lograr una consistencia homogénea antes de aplicar.",
      },
      { t: "h2", text: "4. Métodos de aplicación" },
      {
        t: "ul",
        items: [
          "Inmersión: rápido y parejo para vajilla. Sumergí la pieza 2–3 segundos.",
          "Pincel: para detalles, con varias manos finas.",
          "Soplete o pistola: para piezas grandes y degradados.",
        ],
      },
      { t: "h2", text: "5. Espesor correcto" },
      {
        t: "p",
        text: "Un esmalte muy fino queda pálido; muy grueso, puede correrse o craquelar. Debe verse una capa pareja que cubra el bizcocho. Probalo siempre en una pieza de prueba antes de esmaltar toda la tanda.",
      },
      { t: "h2", text: "6. Secado y limpieza de la base" },
      {
        t: "p",
        text: "Dejá secar por completo. Limpiá la base de la pieza con una esponja húmeda: el esmalte en la base se pega al estante del horno.",
      },
      { t: "h2", text: "Errores frecuentes" },
      {
        t: "ul",
        items: [
          "No tamizar la mezcla.",
          "Aplicar sobre una pieza sucia o muy húmeda.",
          "Cocer sin probar antes en una pieza de prueba.",
        ],
      },
    ],
    related: [
      { href: "/guia#como-aplicar", label: "Guía: cómo aplicar" },
      { href: "/catalogo/floating", label: "Esmaltes Floating" },
      { href: "/catalogo/cristalina", label: "Esmaltes Cristalina" },
    ],
  },
  {
    slug: "de-que-esta-hecho-un-esmalte-ceramico",
    title: "De qué está hecho un esmalte cerámico",
    metaTitle: "De qué está hecho un esmalte cerámico",
    description:
      "Sílice, fundentes y alúmina: los tres componentes de cualquier esmalte cerámico y qué cambia en cada uno. Entendé tu esmalte antes de cocerlo.",
    date: "2026-12-02",
    minutes: 4,
    excerpt: "Sílice, fundentes y alúmina: cómo se forma el vidrio que cubre tus piezas.",
    blocks: [
      {
        t: "p",
        text: "Un esmalte es básicamente un vidrio que se forma sobre la pieza durante la cocción. Para eso necesita tres tipos de ingredientes, y entender cada uno te ayuda a elegir mejor y a diagnosticar problemas.",
      },
      { t: "h2", text: "1. El formador de vidrio: sílice" },
      {
        t: "p",
        text: "La sílice (SiO₂) es la base. Sola se funde a temperaturas altísimas, imposibles en un horno de taller. Por eso hace falta el siguiente ingrediente.",
      },
      { t: "h2", text: "2. Los fundentes" },
      {
        t: "p",
        text: "Los fundentes bajan el punto de fusión de la sílice. Hay muchos tipos (feldespatos, carbonatos de calcio, óxidos de sodio, potasio, etc.). La combinación define la temperatura de maduración: en alta temperatura (cono 5-6) se usan fundentes que no actúan a 1000 °C.",
      },
      { t: "h2", text: "3. La alúmina" },
      {
        t: "p",
        text: "La alúmina (Al₂O₃) viene normalmente del caolín o de los feldespatos. Hace que el esmalte sea más viscoso y estable: sin ella, el vidrio chorrea por la pieza y se corre hacia el estante. Con demasiada, queda mate y áspero.",
      },
      { t: "h2", text: "Colorantes y opacificantes" },
      {
        t: "ul",
        items: [
          "Los óxidos metálicos (hierro, cobre, cobalto, etc.) dan color. El mismo óxido puede dar tonos distintos según la atmósfera del horno y la base del esmalte.",
          "Los opacificantes vuelven el esmalte blanco u opaco.",
        ],
      },
      { t: "h2", text: "Brillante, mate o satinado" },
      {
        t: "p",
        text: "La superficie depende del equilibrio entre sílice, alúmina y fundentes, y de la curva de enfriamiento. Un esmalte brillante es vidrio liso; uno mate tiene cristales microscópicos que dispersan la luz.",
      },
      { t: "h2", text: "Por qué importa" },
      {
        t: "ul",
        items: [
          "Saber por qué un esmalte chorrea o queda áspero.",
          "Elegir esmaltes compatibles con tu arcilla y tu horno.",
          "Probar mezclas de forma ordenada.",
        ],
      },
      {
        t: "p",
        text: "Si la pieza va a tener contacto con alimentos, pedí siempre la ficha técnica del esmalte. Más sobre rangos de temperatura en la [guía de conos](/guia#temperaturas-y-conos).",
      },
    ],
    related: [
      { href: "/guia", label: "Guía del ceramista" },
      { href: "/esmaltes-para-ceramica", label: "Esmaltes para cerámica" },
      { href: "/catalogo", label: "Catálogo de esmaltes" },
    ],
  },
  {
    slug: "esmalte-de-baja-media-y-alta-temperatura",
    title: "Diferencia entre esmalte de baja, media y alta temperatura",
    metaTitle: "Esmalte de baja, media y alta temperatura: diferencias",
    description:
      "Qué cambia entre esmaltes de baja, media y alta temperatura: grados, arcillas, resistencia y uso. Cuál elegir según tu horno y tus piezas.",
    date: "2026-12-02",
    minutes: 5,
    excerpt: "Grados, conos y arcillas de cada rango, y cómo elegir según tu horno.",
    blocks: [
      {
        t: "p",
        text: "Cuando empezás en cerámica, una de las primeras confusiones es la temperatura. Un esmalte pensado para 1000 °C no sirve para 1200 °C, ni al revés. Esta guía te explica las tres categorías y cómo elegir.",
      },
      { t: "h2", text: "Resumen rápido" },
      {
        t: "table",
        head: ["", "Baja temperatura", "Media temperatura", "Alta temperatura"],
        rows: [
          ["Cono aproximado", "06 a 04", "5 a 7", "8 a 10"],
          ["Grados aproximados", "1000–1060 °C", "1180–1240 °C", "1260–1300 °C"],
          ["Arcilla típica", "Loza, barro", "Gres", "Gres y porcelana"],
          ["Resistencia", "Más porosa, menos dura", "Dura y resistente", "Muy dura, muy vitrificada"],
          ["Horno", "Eléctrico chico", "Eléctrico con buena potencia", "Gas o eléctrico especial"],
        ],
      },
      {
        t: "p",
        text: "Los valores son orientativos: cambian según la velocidad de calentamiento y el fabricante. En la escala de conos, los números con cero adelante (06, 04) son más fríos que el cono 1; después de 01 siguen los números comunes (1, 2, 3…).",
      },
      { t: "h2", text: "Esmaltes de baja temperatura (cono 06–04)" },
      {
        t: "p",
        text: "Se cuecen alrededor de 1000–1060 °C. Se usan sobre loza o barro. Los colores suelen ser muy vivos y hay muchísima variedad. Como la arcilla queda porosa, las piezas son menos resistentes a golpes y al uso diario. Son los más fáciles de usar en hornos chicos.",
      },
      { t: "h2", text: "Esmaltes de media temperatura (cono 5–7)" },
      {
        t: "p",
        text: "Se cuecen entre 1180 y 1240 °C. El gres se vitrifica y queda duro y poco poroso, ideal para vajilla de uso diario. Es el rango más popular entre ceramistas de taller, y es donde están el cono 5-6 y los 1200 °C. Más en [cono 5-6: a cuántos grados se cuece](/blog/cono-5-6-a-cuantos-grados-se-cuece).",
      },
      { t: "h2", text: "Esmaltes de alta temperatura (cono 8–10)" },
      {
        t: "p",
        text: "Se cuecen alrededor de 1260–1300 °C. Dan piezas muy duras y resistentes, típicas de porcelana y gres de alta temperatura. Requieren hornos especiales y un consumo de energía mayor.",
      },
      { t: "h2", text: "Cómo se nombra en Argentina" },
      {
        t: "p",
        text: "En muchos comercios «alta temperatura» se usa para todo lo que va por encima de la baja, incluido el cono 5-6 (1200 °C). Por eso vas a ver «esmalte de alta temperatura 1200 °C» aunque técnicamente sea media. Lo que importa es el cono o los grados que indica el producto, no el nombre.",
      },
      { t: "h2", text: "Cómo elegir" },
      {
        t: "ol",
        items: [
          "Mirá hasta cuánto llega tu horno: es la primera limitación.",
          "Elegí el esmalte para el rango de tu arcilla. Una arcilla de baja temperatura se deforma o se funde si la llevás a 1200 °C.",
          "Pensá en el uso. Para vajilla de uso diario conviene gres cocido a cono 5-6.",
          "No mezcles rangos en la misma carga.",
        ],
      },
      { t: "h2", text: "Qué pasa si cocés a otra temperatura" },
      {
        t: "ul",
        items: [
          "Más baja que la indicada: el esmalte queda opaco, áspero y sin madurar.",
          "Más alta que la indicada: el esmalte chorrea, se corre al estante o se quema el color.",
        ],
      },
      {
        t: "p",
        text: "Si tu horno llega a cono 5-6, mirá nuestras líneas [Cristalina](/catalogo/cristalina), [Floating](/catalogo/floating) y GRRR, pensadas para ese rango.",
      },
    ],
    related: [
      { href: "/guia#temperaturas-y-conos", label: "Temperaturas y conos" },
      { href: "/esmaltes-para-ceramica", label: "Esmaltes para cerámica" },
      { href: "/catalogo", label: "Catálogo de esmaltes" },
    ],
  },
  {
    slug: "esmalte-cuarteado-craquelado-causas-y-soluciones",
    title: "Esmalte cuarteado o craquelado: por qué pasa y cómo evitarlo",
    metaTitle: "Esmalte cuarteado: causas y cómo evitarlo",
    description:
      "Por qué se cuartea el esmalte cerámico, qué es el cuarteo tardío y cómo corregirlo: más sílice, menos sodio y bizcocho bien cocido.",
    date: "2026-12-17",
    minutes: 5,
    excerpt: "Una red de grietas finas en el esmalte tiene una causa clara y, casi siempre, solución. Te explicamos cómo.",
    blocks: [
      {
        t: "p",
        text: "Abrís el horno y el esmalte tiene una red de grietas finas. A veces aparece de entrada y otras, días o meses después, con un pequeño «tin» cada vez que se abre una grieta nueva. Se llama cuarteo (o craquelado cuando es buscado a propósito). Es el defecto de esmalte más común y casi siempre se puede corregir.",
      },
      { t: "h2", text: "Por qué se cuartea el esmalte" },
      {
        t: "p",
        text: "Durante la cocción el esmalte se funde y se adapta perfecto a la pieza. El problema aparece al enfriar: tanto la pasta como el esmalte se contraen, pero si el esmalte se contrae más que la arcilla queda estirado, como un pantalón que le queda chico a una costura. Cuando la tensión es demasiada, se raja. La causa de fondo es siempre la misma: el esmalte tiene un coeficiente de expansión más alto que la pasta.",
      },
      { t: "h2", text: "Cuarteo tardío: cuando aparece después" },
      {
        t: "p",
        text: "Si las grietas aparecen a los días o meses, casi siempre hay humedad entrando en la pasta. Pasa sobre todo con pastas porosas, poco cocidas, o con zonas sin esmaltar (la base, por ejemplo). Un bizcocho cocido a baja temperatura (alrededor de 700–950 °C) puede además reaccionar con el agua y expandirse, y el esmalte termina cuarteándose.",
      },
      { t: "h2", text: "Cómo corregirlo" },
      {
        t: "p",
        text: "En la fórmula de un esmalte, lo que baja la expansión y evita el cuarteo es:",
      },
      {
        t: "ol",
        items: [
          "Aumentar la sílice (muchas veces alcanza con un poquito).",
          "Reducir los materiales con sodio o potasio.",
          "Aumentar el óxido de boro.",
          "Aumentar la alúmina.",
          "Cambiar fundentes alcalinos por alcalinotérreos (calcio, magnesio).",
        ],
      },
      {
        t: "p",
        text: "Con un esmalte comprado en polvo, tocar la fórmula no suele ser una opción. Lo que sí podés hacer: probar con otra pasta de gres, revisar la temperatura de bizcochado, aplicar una capa más fina y hacer una pieza de prueba antes de cargar el horno. A veces es más fácil cambiar de arcilla que de esmalte.",
      },
      { t: "h2", text: "Otras causas a descartar" },
      {
        t: "ul",
        items: [
          "Choque térmico: sacar las piezas con el horno todavía muy caliente, o usarlas sobre la llama o directo del horno a la mesa.",
          "Zonas sin esmaltar: si la pasta queda porosa y absorbe agua, en vajilla puede terminar cuarteando el esmalte. Para vajilla se busca una porosidad baja.",
          "Esmalte muy grueso: aumenta la tensión al enfriar.",
        ],
      },
      { t: "h2", text: "Y al revés: cuando el esmalte salta" },
      {
        t: "p",
        text: "Si en lugar de cuartearse el esmalte se descascara o salta en escamas, la tensión es la contraria (el esmalte se contrae poco y queda comprimido). Un esmalte levemente comprimido es lo ideal, porque resiste mejor los golpes; el problema aparece cuando la compresión es excesiva, sobre todo en paredes finas con esmalte grueso.",
      },
      {
        t: "p",
        text: "Para probar cómo se comporta un esmalte con tu pasta y tu horno, lo más sencillo es empezar con el [Pack Prueba 5×200 g](/catalogo) y hacer unas pruebas antes de esmaltar toda la tanda. En la [guía del ceramista](/guia) tenés el resto de los pasos de aplicación y cocción.",
      },
    ],
    related: [
      { href: "/guia", label: "Guía del ceramista" },
      { href: "/esmaltes-para-gres", label: "Esmaltes para gres" },
      { href: "/catalogo", label: "Catálogo de esmaltes" },
    ],
  },
  {
    slug: "esmalte-que-se-junta-o-deja-zonas-sin-cubrir",
    title: "Esmalte que se junta en gotas y deja zonas sin cubrir: causas y soluciones",
    metaTitle: "Esmalte que se junta o se corre: causas y soluciones",
    description:
      "Por qué el esmalte se junta en gotas y deja la pieza al descubierto: bizcocho sucio, capas muy húmedas o grietas en el esmalte seco. Cómo evitarlo.",
    date: "2026-12-17",
    minutes: 4,
    excerpt: "El esmalte se retira en la cocción y deja manchas sin cubrir. Casi siempre se evita desde la aplicación.",
    blocks: [
      {
        t: "p",
        text: "Hay un defecto que a todos nos pasó alguna vez: sacás la pieza del horno y el esmalte se juntó en gotas o se retiró de ciertas zonas, dejando la arcilla a la vista. En inglés se llama crawling. Casi siempre el problema está en cómo se aplicó el esmalte, no en el esmalte mismo.",
      },
      { t: "h2", text: "Por qué pasa" },
      {
        t: "p",
        text: "Para que el esmalte se funda parejo tiene que estar bien pegado a la pieza antes de entrar en fusión. Si en algún punto el contacto es malo, al calentarse esa zona se debilita, se agrieta y el esmalte se retrae en gotas, dejando un hueco. Si el hueco es chico se cierra al fundirse, pero si es grande ya no.",
      },
      { t: "h2", text: "Las causas más frecuentes" },
      {
        t: "ul",
        items: [
          "Bizcocho sucio o con grasa: huellas, polvo del taller o manos con crema impiden que el esmalte se adhiera.",
          "Capas muy húmedas: una segunda mano demasiado mojada sobre la primera la afloja. Lo mismo si el agua entra desde el interior de la pieza.",
          "Esmalte que se agrieta al secarse: algunos ingredientes (arcilla, óxido de zinc, carbonato de magnesio, colemanita) se contraen mucho al secar y dejan grietas en la capa seca.",
          "Pintura bajo esmalte o engobe muy gruesos: crean una superficie polvorienta donde el esmalte no se extiende bien.",
          "Esmalte muy grueso: tiende a ampollarse y a juntarse.",
        ],
      },
      { t: "h2", text: "Cómo evitarlo" },
      {
        t: "ol",
        items: [
          "Tocá el bizcocho lo menos posible con las manos y guardalo en un lugar sin polvo. Si se ensució, lavalo con agua y dejalo secar antes de esmaltar.",
          "Aplicá capas finas y esperá a que cada una seque. No mojes de más una capa sobre otra.",
          "Si al secar aparecen grietas en el esmalte, frotalas con el dedo hasta que se cierren antes de cocer.",
          "Con esmaltes que se agrietan al secar, ayuda agregar un aglutinante o goma a la mezcla para que el esmalte quede más pegado a la pieza durante la subida del horno.",
          "Aplicá más fino las pinturas bajo esmalte y los engobes.",
        ],
      },
      { t: "h2", text: "Esmaltes más propensos" },
      {
        t: "p",
        text: "Los esmaltes brillantes y transparentes rara vez se juntan, porque al ser fluidos «curan» los huecos al fundirse. Los más propensos son los muy mates, los muy viscosos al fundir y los que llevan mucha arcilla. Si trabajás con esmalte en polvo, la [guía de aplicación](/blog/como-aplicar-esmalte-ceramico-en-polvo) explica el espesor y los tiempos que recomendamos.",
      },
    ],
    related: [
      { href: "/blog/como-aplicar-esmalte-ceramico-en-polvo", label: "Cómo aplicar esmalte en polvo" },
      { href: "/guia", label: "Guía del ceramista" },
      { href: "/catalogo", label: "Catálogo de esmaltes" },
    ],
  },
  {
    slug: "agujeros-y-pinchazos-en-el-esmalte",
    title: "Agujeros y pinchazos en el esmalte (pinholes): causas y soluciones",
    metaTitle: "Pinholes: agujeros en el esmalte, causas y solución",
    description:
      "Por qué aparecen agujeritos y cráteres en el esmalte cerámico y cómo evitarlos: ciclo de cocción, tiempo de espera, espesor y aire en la pasta.",
    date: "2026-12-17",
    minutes: 5,
    excerpt: "Los pinholes son el defecto más difícil de eliminar, pero casi siempre se resuelven ajustando la cocción.",
    blocks: [
      {
        t: "p",
        text: "El horno se abre y la pieza está cubierta de agujeritos del tamaño de una cabeza de alfiler, o de pequeños cráteres. Son los pinholes. Entre todos los defectos de esmalte son los más difíciles de eliminar y, si volvés a cocer la pieza, suelen empeorar: más grandes y más numerosos.",
      },
      { t: "h2", text: "Por qué aparecen" },
      {
        t: "p",
        text: "Hay dos causas principales, y una es mucho más frecuente que la otra.",
      },
      {
        t: "ul",
        items: [
          "Burbujas de aire en la pasta. Pasa en piezas coladas cuando la barbotina no se mezcló bien, o en pasta amasada con aire. Las burbujas salen durante la cocción y rompen la superficie. Es la causa más fácil de corregir, pero también la menos frecuente.",
          "Gases del propio esmalte. Todos los esmaltes tienen materiales que liberan gases al calentarse y hacen «hervir» el esmalte. Es como si congelaras una olla en plena ebullición: quedan las burbujas rotas en la superficie.",
        ],
      },
      { t: "h2", text: "Dónde es peor" },
      {
        t: "p",
        text: "Los más expuestos son los esmaltes mates cuya matidez viene de una cocción corta, porque los gases pueden seguir saliendo cuando el esmalte ya se está enfriando y endureciendo. Un esmalte fluido que se funde bien casi siempre cura los agujeros; uno espeso o poco fundido, no. Y si se cuece de más (dos o tres conos por encima) puede aparecer incluso en esmaltes que no los daban.",
      },
      { t: "h2", text: "Qué probar" },
      {
        t: "ol",
        items: [
          "Alargar la cocción y dar tiempo para que salgan los gases (una subida más lenta al final).",
          "Mantener unos minutos en la temperatura máxima (sostén).",
          "Enfriar más lento entre la temperatura máxima y el punto en que el esmalte se endurece.",
          "Ajustar la temperatura: según el caso, un poco más baja o un poco más alta.",
          "Aplicar una capa más fina: las capas muy gruesas también forman ampollas y burbujas grandes.",
          "Revisar que la pasta esté bien amasada, sin aire en las paredes.",
        ],
      },
      {
        t: "p",
        text: "Quienes formulan sus propios esmaltes pueden además reducir el óxido de zinc y el rutilo, que suelen estar detrás de este defecto.",
      },
      { t: "h2", text: "Ampollas y bultos" },
      {
        t: "p",
        text: "No confundir los pinholes con las ampollas: son bultos o cúpulas que se forman por bolsas de aire justo debajo de la superficie de la arcilla, que se hinchan a alta temperatura. Una pieza bien hecha, sin aire en las paredes, no tiene este problema.",
      },
      {
        t: "p",
        text: "Para cocciones de alta temperatura, tené a mano el [programa orientativo de cocción](/blog/cono-5-6-a-cuantos-grados-se-cuece) y probá siempre una pieza antes de cargar el horno completo.",
      },
    ],
    related: [
      { href: "/blog/cono-5-6-a-cuantos-grados-se-cuece", label: "Cono 5-6: a cuántos grados se cuece" },
      { href: "/guia#temperaturas-y-conos", label: "Temperaturas y conos" },
      { href: "/catalogo", label: "Catálogo de esmaltes" },
    ],
  },
  {
    slug: "esmalte-brillante-mate-transparente-u-opaco",
    title: "Esmalte brillante, mate, transparente u opaco: diferencias y cuál elegir",
    metaTitle: "Esmalte brillante, mate, transparente u opaco",
    description:
      "Diferencias entre esmaltes cerámicos brillantes, mates, transparentes y opacos, qué los causa y cuál conviene para vajilla de uso diario.",
    date: "2026-12-17",
    minutes: 5,
    excerpt: "Brillo y transparencia no son lo mismo. Te explicamos qué determina cada acabado y cuál conviene según el uso.",
    blocks: [
      {
        t: "p",
        text: "Cuando elegís un esmalte cerámico, hay dos preguntas que no son lo mismo: si es transparente u opaco, y si es brillante o mate. Se parecen, y a veces se confunden, pero dependen de cosas distintas.",
      },
      { t: "h2", text: "Transparente y opaco" },
      {
        t: "p",
        text: "Un esmalte transparente deja ver lo que tiene debajo: la arcilla, un engobe o una decoración. Es, de hecho, el estado normal de un esmalte: si se cuece bien y todos sus óxidos se funden entre sí, queda transparente. Entonces, ¿por qué algunos salen turbios u opacos?",
      },
      {
        t: "ul",
        items: [
          "Cocción corta: parte del material no llegó a fundirse y enturbia el esmalte, como la tierra en el agua.",
          "Burbujas atrapadas: actúan como la espuma en el agua.",
          "Cristales que se forman al enfriar: una cristalización durante el enfriamiento vuelve opaco el esmalte.",
          "Exceso de algunos óxidos, como zinc, calcio, bario, magnesio o aluminio.",
        ],
      },
      {
        t: "p",
        text: "Cuando se quiere un esmalte opaco de forma estable, la vía más confiable es agregar opacificantes: óxido de estaño o zirconio. Alcanza con unos pocos porcentajes de estaño para lograr un esmalte semitransparente y algo más para uno blanco opaco. El estaño da una textura suave y realza los colores; el zirconio es más económico, pero puede dar una textura algo más dura.",
      },
      { t: "h2", text: "Brillante y mate" },
      {
        t: "p",
        text: "Un esmalte brillante es el que se fundió por completo: su superficie es lisa como un vidrio, higiénica y fácil de limpiar. Uno mate tiene una superficie sin reflejos, y eso puede deberse a:",
      },
      {
        t: "ol",
        items: [
          "Una cocción corta (esmalte poco maduro).",
          "Más alúmina en la fórmula.",
          "Más calcio o magnesio.",
          "Un enfriamiento lento que hace cristalizar la superficie (matidez cristalina, muy suave al tacto).",
          "Bario, en cantidades altas.",
        ],
      },
      { t: "h2", text: "¿Cuál conviene para vajilla?" },
      {
        t: "p",
        text: "Los mates son muy lindos y resaltan la forma de la pieza, pero tienen desventajas prácticas: se limpian peor y pueden rayarse o sonar áspero con los cubiertos. Por eso, para la vajilla de uso diario suele preferirse un esmalte liso y brillante. Para piezas decorativas, el mate es una excelente opción.",
      },
      { t: "h2", text: "Semitransparentes: lindos pero delicados" },
      {
        t: "p",
        text: "Los esmaltes semitransparentes son de los más atractivos, pero también de los más difíciles de controlar: dependen mucho del espesor y de la temperatura. Con una capa fina pueden verse transparentes, y un poco de sobrecocción o subcocción los cambia. Conviene hacer pruebas.",
      },
      {
        t: "p",
        text: "Si buscás una base brillante para dejar ver la arcilla o una decoración, mirá el [Transparente Brillante](/producto/transparente-brillante). Para un blanco, el [Floating Nube](/producto/floating-nube). Todos los esmaltes de SoloGlazes son de alta temperatura, cono 5.5 o más (1200 °C).",
      },
    ],
    related: [
      { href: "/esmalte-para-vajilla", label: "Esmalte para vajilla" },
      { href: "/catalogo/cristalina", label: "Línea Cristalina" },
      { href: "/catalogo/floating", label: "Línea Floating" },
    ],
  },
  {
    slug: "esmalte-seguro-para-vajilla-lixiviacion",
    title: "¿Es seguro el esmalte para vajilla? Qué es la lixiviación y cómo prevenirla",
    metaTitle: "Esmalte seguro para vajilla: lixiviación y pruebas",
    description:
      "Cómo saber si un esmalte cerámico es apto para vajilla: qué es la lixiviación, qué materiales evitar y por qué conviene hacer pruebas.",
    date: "2026-12-17",
    minutes: 5,
    excerpt: "Ningún esmalte es totalmente inerte. Qué es la lixiviación, qué la aumenta y cómo reducir el riesgo.",
    blocks: [
      {
        t: "p",
        text: "Si vas a hacer vajilla, es normal preguntarse si el esmalte es seguro para comer y beber. La respuesta corta: depende de la fórmula, de la cocción y de las pruebas. Acá te explicamos los conceptos básicos.",
      },
      { t: "h2", text: "Qué es la lixiviación" },
      {
        t: "p",
        text: "Los esmaltes son vidrios, y los vidrios no son tan inertes como parece. Todos son levemente solubles y, con el tiempo, liberan pequeñas cantidades de sus componentes a los líquidos con los que están en contacto. A eso se le llama lixiviación. Los ácidos de los alimentos (limón, vinagre, tomate, café) y los detergentes alcalinos atacan la superficie poco a poco. Algunos esmaltes son mucho más solubles que otros.",
      },
      {
        t: "p",
        text: "Si el esmalte se hace con materiales inocuos (sílice, caolín, feldespato, dolomita, tiza), la lixiviación es sobre todo un problema de durabilidad y de aspecto: pierde brillo o cambia la textura. El problema de seguridad aparece cuando hay materiales como plomo, bario, cadmio o ciertos colorantes metálicos.",
      },
      { t: "h2", text: "Qué hace más estable un esmalte" },
      {
        t: "ul",
        items: [
          "Que esté bien cocido, a la temperatura para la que fue formulado. Un esmalte que no maduró es mucho más vulnerable.",
          "Que tenga suficiente sílice y alúmina en su fórmula.",
          "Que sea brillante y liso: los esmaltes mates y los cuarteados se atacan con más facilidad.",
          "Que no tenga plomo ni bario.",
        ],
      },
      { t: "h2", text: "Materiales a evitar o usar con cuidado" },
      {
        t: "p",
        text: "En la bibliografía técnica se consideran muy tóxicos el plomo, el bario, el cadmio-selenio, el antimonio y el uranio. Otros materiales, como cobalto, cobre, litio, boro, zinc, níquel, cromo y manganeso, requieren cuidado, sobre todo en vajilla. La vajilla no debería liberar plomo, cadmio, bario, cobre ni manganeso.",
      },
      { t: "h2", text: "Una prueba casera, con sus límites" },
      {
        t: "p",
        text: "Una prueba de aficionado es dejar una muestra en vinagre (5 % de ácido acético) durante una noche: si el esmalte cambia de color o de aspecto, es inestable. Para evaluar la resistencia a los álcalis, se deja la pieza varias semanas en el lavavajillas. Son pruebas orientativas y no son confiables al 100 %. Quien vende vajilla funcional debe enviar muestras a un laboratorio calificado.",
      },
      { t: "h2", text: "Seguridad en el taller" },
      {
        t: "ul",
        items: [
          "La mayor amenaza para la salud del ceramista es el polvo, sobre todo el de sílice. Usá respirador al manipular materiales secos.",
          "Guardá los materiales en recipientes cerrados y limpiá superficies y pisos con trapo húmedo.",
          "No comas ni bebas en el taller.",
          "Ventilá bien el lugar del horno: algunos materiales emiten vapores al cocer.",
        ],
      },
      {
        t: "p",
        text: "Si buscás esmaltes de alta temperatura para vajilla, mirá nuestra página de [esmaltes para vajilla](/esmalte-para-vajilla) y la [guía del ceramista](/guia). Cualquiera sea el esmalte, hacé siempre pruebas en tu horno y con tu pasta.",
      },
    ],
    related: [
      { href: "/esmalte-para-vajilla", label: "Esmalte para vajilla" },
      { href: "/guia", label: "Guía del ceramista" },
      { href: "/catalogo", label: "Catálogo de esmaltes" },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
