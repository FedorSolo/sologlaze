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
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
