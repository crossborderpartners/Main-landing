/**
 * Rutas paso a paso que se muestran en cada página (componente ProcessRoute).
 * ─────────────────────────────────────────────────────────────────────────
 * Son descripciones generales del proceso en Colombia y Panamá, no asesoría
 * para un caso concreto. `service` enlaza cada paso con el servicio que lo cubre.
 */
import type { ServiceId } from './services';

export interface RouteStep {
  title: string;
  /** Una línea para la lista de pasos. */
  short: string;
  /** Explicación del paso. */
  text: string;
  /** Documentos, entidades o puntos a revisar. */
  points: string[];
  /** Servicio de CrossBorder que cubre este paso. */
  service?: ServiceId;
}

export interface RouteTrack {
  id: string;
  label: string;
  steps: RouteStep[];
}

export const EXPORT_ROUTE: RouteTrack[] = [
  {
    id: 'exportar',
    label: 'Ruta de exportación',
    steps: [
      {
        title: 'Diagnóstico del producto',
        short: '¿Se puede vender afuera y dónde?',
        text: 'Antes de invertir se revisa si el producto tiene demanda en el mercado elegido, si cumple las normas del destino y si el precio sale competitivo puesto allá.',
        points: ['Mercado objetivo y competencia', 'Capacidad de producción disponible', 'Precio de referencia en destino'],
        service: '01',
      },
      {
        title: 'Clasificación arancelaria',
        short: 'La subpartida que define requisitos y aranceles.',
        text: 'Cada producto tiene una subpartida arancelaria de 10 dígitos en Colombia. De ella dependen los requisitos, los vistos buenos y el arancel que paga tu comprador en destino.',
        points: ['Subpartida arancelaria en Colombia', 'Código equivalente en el país de destino', 'Arancel y preferencias por acuerdos comerciales'],
        service: '01',
      },
      {
        title: 'Registros y requisitos',
        short: 'Permisos sanitarios, etiquetado y empaque.',
        text: 'Según el producto pueden aplicar registros del INVIMA (alimentos, cosméticos) o certificados del ICA (productos agropecuarios), además de las normas de etiquetado y empaque del país de destino.',
        points: ['INVIMA o ICA, según el producto', 'Etiqueta en el idioma y formato del destino', 'Empaque apto para el transporte'],
        service: '01',
      },
      {
        title: 'Tu empresa lista para exportar',
        short: 'RUT, certificado de origen y cuenta.',
        text: 'Tu empresa, o tú como persona natural, debe tener el RUT actualizado como exportador ante la DIAN. Si el destino tiene un acuerdo comercial con Colombia, el certificado de origen permite acceder a sus preferencias.',
        points: ['RUT con la calidad de exportador', 'Certificado de origen, si aplica un acuerdo comercial', 'Cuenta bancaria para recibir pagos del exterior'],
        service: '02',
      },
      {
        title: 'Negociación con el comprador',
        short: 'Precio, Incoterm y forma de pago.',
        text: 'Se acuerda el precio y quién asume cada costo y riesgo del viaje (Incoterm: EXW, FOB, CIF…), además de la forma de pago y los plazos de entrega.',
        points: ['Cotización e Incoterm', 'Contrato o pedido en firme', 'Forma de pago: anticipo, carta de crédito o giro'],
        service: '02',
      },
      {
        title: 'Logística internacional',
        short: 'Reserva, documentos y transporte a puerto.',
        text: 'Con el agente de carga se reserva el espacio en el barco o el avión y se preparan los documentos: factura comercial, lista de empaque y documento de transporte.',
        points: ['Factura comercial y lista de empaque', 'Reserva con naviera o aerolínea', 'Transporte interno hasta el puerto o aeropuerto'],
        service: '02',
      },
      {
        title: 'Despacho aduanero',
        short: 'La salida autorizada por la DIAN.',
        text: 'Se presenta la solicitud de autorización de embarque y, una vez embarcada la mercancía, la declaración de exportación ante la DIAN, normalmente a través de una agencia de aduanas.',
        points: ['Solicitud de autorización de embarque', 'Inspección, si la DIAN la ordena', 'Declaración de exportación'],
        service: '03',
      },
      {
        title: 'Embarque, pago y seguimiento',
        short: 'Hasta que tu comprador recibe.',
        text: 'La mercancía viaja y se le hace seguimiento hasta destino. El pago del exterior se canaliza por el mercado cambiario, como lo exige la regulación colombiana.',
        points: ['Seguimiento del envío', 'Reintegro de divisas por el mercado cambiario', 'Documentos para tu contabilidad'],
        service: '03',
      },
    ],
  },
];

export const IMPORT_ROUTE: RouteTrack[] = [
  {
    id: 'importar',
    label: 'Ruta de importación',
    steps: [
      {
        title: 'Clasificación y requisitos',
        short: 'Qué subpartida es y qué exige.',
        text: 'La subpartida arancelaria define el arancel, el IVA y si el producto necesita vistos buenos o un registro previo antes de llegar a Colombia.',
        points: ['Subpartida arancelaria', 'Arancel e IVA aplicables', 'Vistos buenos de INVIMA, ICA u otras entidades'],
        service: '04',
      },
      {
        title: 'Costo total',
        short: 'Cuánto cuesta de verdad, puesto en tu bodega.',
        text: 'Al precio del proveedor se suman flete, seguro, arancel, IVA, agencia de aduanas, gastos de puerto y transporte nacional. Con esa matriz sabes si la importación es rentable antes de pagar.',
        points: ['Flete y seguro internacional', 'Arancel e IVA', 'Agencia, puerto y transporte a tu bodega'],
        service: '04',
      },
      {
        title: 'Registro o licencia previa',
        short: 'Solo si tu producto lo exige.',
        text: 'Algunos productos necesitan registro o licencia de importación en la VUCE antes del embarque, por ejemplo cuando requieren visto bueno sanitario.',
        points: ['Registro o licencia de importación en la VUCE', 'Permisos sanitarios o técnicos', 'Documentos del proveedor'],
        service: '04',
      },
      {
        title: 'Proveedor y negociación',
        short: 'Precio, Incoterm y forma de pago.',
        text: 'Se valida al proveedor y se acuerdan el Incoterm, la forma de pago y los tiempos. El pago al exterior se hace por el mercado cambiario.',
        points: ['Validación del proveedor', 'Incoterm y condiciones de entrega', 'Pago al exterior por el mercado cambiario'],
        service: '05',
      },
      {
        title: 'Transporte internacional',
        short: 'Del puerto de origen a Colombia.',
        text: 'El agente de carga coordina el embarque, el seguro y el documento de transporte, y se hace seguimiento hasta la llegada al puerto o aeropuerto colombiano.',
        points: ['Reserva y consolidación de la carga', 'Seguro de la mercancía', 'Documento de transporte (BL o guía aérea)'],
        service: '05',
      },
      {
        title: 'Nacionalización',
        short: 'Declaración, tributos y levante.',
        text: 'La agencia de aduanas presenta la declaración de importación, se pagan el arancel y el IVA, y la DIAN autoriza el levante, a veces después de una inspección física o documental.',
        points: ['Declaración de importación', 'Pago de arancel e IVA', 'Levante de la mercancía'],
        service: '05',
      },
      {
        title: 'Entrega en tu bodega',
        short: 'Con los costos reales cerrados.',
        text: 'Tras el levante, la mercancía sale del puerto o del depósito y se transporta a tu bodega. Al final se comparan los costos reales con los estimados.',
        points: ['Retiro del puerto o depósito', 'Transporte nacional', 'Liquidación final de costos'],
        service: '05',
      },
    ],
  },
];

export const ZLC_FLOW: RouteTrack[] = [
  {
    id: 'zlc',
    label: 'Cómo funciona operar desde Colón',
    steps: [
      {
        title: 'Compra a proveedores',
        short: 'En Asia, Estados Unidos, Europa o dentro de la zona.',
        text: 'Compras a fabricantes de cualquier origen o a distribuidores que ya tienen inventario dentro de la Zona Libre, y puedes consolidar varios proveedores en un mismo envío.',
        points: ['Proveedores fuera y dentro de la ZLC', 'Compras por volumen', 'Consolidación de varios proveedores'],
        service: '07',
      },
      {
        title: 'Ingreso a la Zona Libre',
        short: 'Sin impuestos de importación de Panamá.',
        text: 'La mercancía entra a la zona sin pagar impuestos de importación mientras permanezca allí. Los impuestos se pagan en el país donde finalmente se nacionaliza.',
        points: ['Ingreso con la documentación de la ZLC', 'Sin aranceles de Panamá dentro de la zona', 'Control de inventario'],
        service: '07',
      },
      {
        title: 'Almacenaje y preparación',
        short: 'Re-empaque, etiquetado y lotes.',
        text: 'Dentro de la zona la mercancía se puede almacenar, re-empacar, etiquetar y dividir en lotes según lo que pida cada cliente o cada mercado.',
        points: ['Bodega en la ZLC', 'Re-empaque y etiquetado por mercado', 'Lotes a la medida de cada pedido'],
        service: '07',
      },
      {
        title: 'Venta y reexportación',
        short: 'A Colombia, Centroamérica y el Caribe.',
        text: 'Vendes desde Colón a clientes de la región. La mercancía se reexporta y cada comprador paga los impuestos de su país al nacionalizarla.',
        points: ['Reexportación por mar, aire o tierra', 'Pedidos más pequeños y frecuentes', 'Cercanía con Colombia, Centroamérica y el Caribe'],
        service: '07',
      },
      {
        title: 'Entrega al cliente',
        short: 'Con inventario ya cerca del mercado.',
        text: 'Como el inventario ya está en Panamá, los pedidos llegan en menos tiempo que si se compraran directamente al fabricante en Asia, y se puede reponer con más frecuencia.',
        points: ['Reposición más rápida', 'Menos inventario inmovilizado en cada país', 'Seguimiento hasta el cliente final'],
        service: '07',
      },
    ],
  },
];

export const HUB_TRACKS: RouteTrack[] = [
  {
    id: 'productor',
    label: 'Produzco en Colombia',
    steps: [
      {
        title: 'Postulas tu producto',
        short: 'Un formulario de 3 pasos.',
        text: 'Nos cuentas qué produces, cuánto puedes despachar al mes y a qué precio. Postular no tiene costo.',
        points: ['Datos de la empresa', 'Producto y presentación', 'Volumen disponible y precio'],
        service: '06',
      },
      {
        title: 'Evaluamos el encaje',
        short: 'Frente a lo que piden en Panamá.',
        text: 'Revisamos tu producto, tu volumen y tu precio frente a la demanda de los compradores mayoristas en Panamá.',
        points: ['Demanda en el canal mayorista', 'Precio puesto en Panamá', 'Capacidad de despacho constante'],
        service: '06',
      },
      {
        title: 'Requisitos de ingreso',
        short: 'Registros y etiquetado para Panamá.',
        text: 'Si el producto encaja, revisamos contigo los requisitos de ingreso a Panamá: registros, etiquetado y documentos.',
        points: ['Registros sanitarios, si aplican', 'Etiquetado para Panamá', 'Documentos de exportación'],
        service: '06',
      },
      {
        title: 'Catálogo y pedidos',
        short: 'Tu producto frente a compradores.',
        text: 'Tu producto entra al catálogo mayorista del Hub y gestionamos los pedidos con los compradores en Panamá.',
        points: ['Presencia en el catálogo mayorista', 'Gestión de pedidos', 'Coordinación de despachos'],
        service: '06',
      },
    ],
  },
  {
    id: 'comprador',
    label: 'Compro en Panamá',
    steps: [
      {
        title: 'Solicitas tu cuenta mayorista',
        short: 'Tu negocio, ciudad y volumen.',
        text: 'Nos cuentas tu tipo de negocio, tu ciudad y cuánto compras al mes. Con la cuenta accedes a precios mayoristas y pedidos recurrentes.',
        points: ['Razón social y RUC', 'Tipo de negocio y ciudad', 'Categorías de interés'],
        service: '06',
      },
      {
        title: 'Armas tu pedido',
        short: 'Por cajas, en el cotizador PYSTA.',
        text: 'Eliges las referencias y la cantidad de cajas. El cotizador te muestra el pedido mínimo y los descuentos por volumen.',
        points: ['Referencias y presentaciones', 'Pedido mínimo por referencia', 'Descuentos por volumen'],
        service: '06',
      },
      {
        title: 'Recibes la cotización',
        short: 'Precios, disponibilidad y entrega.',
        text: 'Te enviamos la cotización formal con precios por volumen, disponibilidad y condiciones de entrega.',
        points: ['Cotización formal', 'Disponibilidad confirmada', 'Condiciones de entrega'],
        service: '06',
      },
      {
        title: 'Entrega en Panamá',
        short: 'Hasta tu bodega o tienda.',
        text: 'Coordinamos el transporte y la nacionalización del producto colombiano hasta tu bodega o tienda.',
        points: ['Transporte desde Colombia', 'Nacionalización en Panamá', 'Entrega en tu bodega o tienda'],
        service: '06',
      },
    ],
  },
];

export const GUYANA_ROUTE: RouteTrack[] = [
  {
    id: 'guyana',
    label: 'Cómo entramos contigo a Guyana',
    steps: [
      {
        title: 'Lectura del mercado',
        short: '¿Hay espacio para tu producto?',
        text: 'Revisamos la demanda, la competencia y los precios de tu producto en Guyana, y si el acuerdo comercial entre Colombia y la CARICOM le da alguna preferencia.',
        points: ['Demanda y competencia', 'Precios de referencia', 'Preferencias arancelarias, si aplican'],
      },
      {
        title: 'Requisitos de ingreso',
        short: 'Normas, etiquetado y documentos.',
        text: 'Identificamos los requisitos de ingreso y etiquetado. El inglés es el idioma oficial, así que etiquetas, fichas técnicas y documentos van en inglés.',
        points: ['Normas de ingreso del producto', 'Etiquetado en inglés', 'Documentos de exportación'],
      },
      {
        title: 'Contactos en Georgetown',
        short: 'Compradores, distribuidores y aliados.',
        text: 'Te presentamos a compradores, distribuidores y actores del sector público y privado guyanés con los que ya tenemos relación.',
        points: ['Compradores y distribuidores', 'Aliados locales', 'Reuniones en Georgetown'],
      },
      {
        title: 'Primera operación',
        short: 'Del acuerdo al primer envío.',
        text: 'Acompañamos la negociación, la logística y el primer despacho, para que la primera operación salga bien y se pueda repetir.',
        points: ['Negociación y contrato', 'Logística desde Colombia', 'Seguimiento del primer despacho'],
      },
    ],
  },
];
