/**
 * Preguntas frecuentes de cada página (componente Faq, con datos estructurados FAQPage).
 * Respuestas generales: no reemplazan la asesoría sobre un caso concreto.
 */
export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_EXPORT: FaqItem[] = [
  {
    q: '¿Necesito ser una empresa grande para exportar?',
    a: 'No. En Colombia pueden exportar tanto personas naturales como empresas, siempre que tengan el RUT actualizado como exportadores. Lo importante es tener un producto que cumpla los requisitos del destino y capacidad para despachar de forma constante.',
  },
  {
    q: '¿Qué es la subpartida arancelaria y por qué importa?',
    a: 'Es el código de 10 dígitos que identifica tu producto ante la aduana. De ella dependen los requisitos, los permisos y el arancel que paga tu comprador en destino. Una subpartida mal asignada puede frenar o encarecer el despacho.',
  },
  {
    q: '¿Cuál es la diferencia entre los servicios 01, 02 y 03?',
    a: 'El Diagnóstico Exportador (01) te dice si tu producto está listo y qué te falta. En el Acompañamiento Exportador (02) tu equipo ejecuta la exportación con nuestra guía. En la Exportación Integral (03) nos encargamos de toda la operación, desde el comprador hasta el despacho.',
  },
  {
    q: '¿Cuánto tarda y cuánto cuesta el Diagnóstico Exportador?',
    a: 'Tarda 5 días hábiles y cuesta desde COP 800.000. Al final recibes un informe de cuatro partes: viabilidad, cumplimiento, costos y conclusiones, con un plan de acción a 30, 60 y 90 días.',
  },
  {
    q: '¿El pre-diagnóstico gratuito reemplaza al diagnóstico?',
    a: 'No. Es una orientación de 8 preguntas que te muestra tus brechas principales. El diagnóstico revisa tu producto real, con datos del mercado y de los requisitos del destino.',
  },
];

export const FAQ_IMPORT: FaqItem[] = [
  {
    q: '¿Qué impuestos se pagan al importar a Colombia?',
    a: 'Por lo general, el arancel y el IVA. El arancel depende de la subpartida y del origen (puede bajar o ser cero con un acuerdo comercial). El IVA general es del 19 %, aunque algunos productos tienen tarifa del 5 % o están excluidos.',
  },
  {
    q: '¿Necesito una licencia para importar?',
    a: 'No siempre. Solo algunos productos necesitan registro o licencia de importación en la VUCE, por ejemplo los que requieren visto bueno sanitario. La clasificación arancelaria te dice si es tu caso.',
  },
  {
    q: '¿Qué es el levante?',
    a: 'Es la autorización de la DIAN para retirar la mercancía después de presentar la declaración de importación y pagar los tributos. Puede darse de forma automática o después de una inspección física o documental.',
  },
  {
    q: '¿Qué tan exacto es el estimador de costos?',
    a: 'Te da un rango con tarifas de referencia para que conozcas el orden de magnitud. El costo exacto depende de la subpartida, del flete del momento y de los requisitos de tu producto; eso lo calculamos en la Asesoría Básica de Importación.',
  },
  {
    q: '¿Puedo descontar el IVA que pago al importar?',
    a: 'Si eres responsable de IVA, el IVA pagado en la importación normalmente se puede descontar. Confírmalo con tu contador para tu caso.',
  },
  {
    q: '¿Qué diferencia hay entre los servicios 04 y 05?',
    a: 'En la Asesoría Básica de Importación (04) te entregamos la clasificación, la matriz de costos y los requisitos para que decidas y ejecutes. En la Importación Integral (05) nos encargamos de todo: proveedor, transporte, nacionalización y entrega en tu bodega.',
  },
];

export const FAQ_ZLC: FaqItem[] = [
  {
    q: '¿Qué es la Zona Libre de Colón?',
    a: 'Es una zona franca en la ciudad de Colón, Panamá, en la entrada atlántica del Canal. Allí la mercancía se compra, almacena y redistribuye sin pagar impuestos de importación de Panamá mientras permanece dentro de la zona.',
  },
  {
    q: '¿Puedo traer a Colombia mercancía desde la Zona Libre?',
    a: 'Sí. La mercancía se reexporta desde Colón y los impuestos se pagan al nacionalizarla en Colombia, como en cualquier importación.',
  },
  {
    q: '¿A quién le conviene operar desde la Zona Libre?',
    a: 'Sobre todo a quien vende en varios países de la región, compra por contenedor y necesita reponer inventario rápido. Si importas poco y solo para tu propia empresa, importar directo suele salir más barato. El test de esta página te orienta.',
  },
  {
    q: '¿Necesito una empresa en Panamá para operar en la Zona Libre?',
    a: 'Para operar directamente se necesita ser usuario autorizado de la Zona Libre, con su clave de operación. También se puede trabajar a través de un operador ya establecido. Te ayudamos a evaluar qué conviene en tu caso.',
  },
  {
    q: '¿Puedo vender en Panamá desde la Zona Libre?',
    a: 'Sí, pero la mercancía que se vende para consumo en Panamá debe nacionalizarse y pagar los impuestos panameños correspondientes.',
  },
];

export const FAQ_HUB: FaqItem[] = [
  {
    q: '¿Cuánto cuesta postular mi producto?',
    a: 'Postular no tiene costo. Si tu producto encaja con lo que piden los compradores en Panamá, te presentamos las condiciones del servicio de comercialización.',
  },
  {
    q: '¿Qué tipo de productos buscan?',
    a: 'Productos colombianos con demanda en el canal mayorista de Panamá: alimentos procesados, frutas y verduras, café y cacao, bebidas, cuidado personal y hogar.',
  },
  {
    q: '¿Cómo funciona un pedido mayorista?',
    a: 'Armas tu pedido por cajas en el cotizador y te enviamos la cotización formal con precios por volumen, disponibilidad y condiciones de entrega.',
  },
  {
    q: '¿Cuándo abre el catálogo en línea?',
    a: 'Está en preparación. Deja tu correo en esta página y te avisamos cuando abra, con carrito, pago seguro y portal del comprador.',
  },
];

export const FAQ_GUYANA: FaqItem[] = [
  {
    q: '¿Por qué Guyana?',
    a: 'Es la economía que más crece en el mundo desde 2022 gracias al petróleo. Según el FMI, su PIB real creció 43,8 % en 2024 y alrededor de 19 % en 2025, y la economía no petrolera creció 14 %. Ese crecimiento está impulsando la inversión y el consumo.',
  },
  {
    q: '¿En qué idioma se negocia?',
    a: 'En inglés, que es el idioma oficial: Guyana es el único país de Sudamérica con el inglés como lengua oficial. Etiquetas, fichas técnicas y documentos deben ir en inglés.',
  },
  {
    q: '¿Hay un acuerdo comercial entre Colombia y Guyana?',
    a: 'Colombia tiene un acuerdo comercial con la CARICOM, de la que Guyana hace parte. Según tu producto puede haber preferencias arancelarias; lo revisamos en la lectura de mercado.',
  },
  {
    q: '¿Dónde están ustedes en Guyana?',
    a: 'Tenemos presencia en Georgetown, la capital, y relaciones con actores del sector público y privado guyanés.',
  },
];

export const FAQ_CONTACT: FaqItem[] = [
  {
    q: '¿La primera conversación tiene costo?',
    a: 'No. Sirve para entender tu caso y recomendarte el servicio que corresponde, con su alcance, plazo y precio.',
  },
  {
    q: '¿Qué conviene tener listo para la llamada?',
    a: 'Qué vendes o compras, el país de origen o de destino y, si los tienes, volúmenes y precios aproximados.',
  },
  {
    q: '¿Puedo empezar con una herramienta gratuita?',
    a: 'Sí. El pre-diagnóstico de exportación, el estimador de costo de importación y el test de la Zona Libre te dan una primera orientación sin registro.',
  },
];
