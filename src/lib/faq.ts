import type { DirectoryState, DirectoryStation } from '@config/site';

type Campo = 'count' | 'areas' | 'phone' | 'address' | 'date' | 'source' | 'summary' | 'name';
type Consulta = [pregunta: string, campo: Campo, estacion?: string];

// Cada pregunta identifica su registro por ID; las respuestas se leen de la misma ficha visible.
const consultas: Record<string, Consulta[]> = {
  'aguascalientes': [
    ['¿Cuántos registros reúne el directorio entre la capital y San Francisco de los Romo?', 'count'],
    ['¿En qué municipios se distribuyen la estación central y las dos bases?', 'areas'],
    ['¿Qué número publica el municipio para la Estación Central?', 'phone', 'estacion-central-bomberos-municipales'],
    ['¿Dónde aparece la Base Bomberos Norte?', 'address', 'base-bomberos-norte'],
    ['¿Qué domicilio señala el registro de la Base Sur?', 'address', 'base-bomberos-sur'],
    ['¿Cuál es la referencia para identificar la estación principal de Aguascalientes?', 'source', 'estacion-central-bomberos-municipales'],
    ['¿Cuándo se consultó la relación estatal que ubica la base del norte?', 'date', 'base-bomberos-norte'],
    ['¿Hay un teléfono de la Base Sur en su ficha?', 'phone', 'base-bomberos-sur'],
  ],
  'baja-california': [
    ['¿Cuántas estaciones documenta aquí el registro del Ayuntamiento de Mexicali?', 'count'],
    ['¿Las fichas de Ciudad Morelos y Los Algodones pertenecen al mismo municipio?', 'areas'],
    ['¿Qué teléfono corresponde a Los Algodones?', 'phone', 'estacion-7-los-algodones'],
    ['¿Qué dirección tiene la estación número 6?', 'address', 'estacion-6-ciudad-morelos'],
    ['¿Cuál es la línea publicada para Guadalupe Victoria?', 'phone', 'estacion-9-guadalupe-victoria'],
    ['¿Dónde se puede corroborar la ficha de Benito Juárez?', 'source', 'estacion-8-benito-juarez'],
    ['¿De qué fecha es el documento que registra Colonias Nuevas?', 'date', 'estacion-10-colonias-nuevas'],
    ['¿Dónde ubica el municipio la estación de Colonias Nuevas?', 'address', 'estacion-10-colonias-nuevas'],
  ],
  'baja-california-sur': [
    ['¿Cuántas sedes de los bomberos de San José del Cabo figuran en esta selección?', 'count'],
    ['¿A qué municipio corresponden las estaciones de Santiago y La Ribera?', 'areas'],
    ['¿El teléfono de la ficha de Santiago corresponde al departamento de bomberos?', 'phone', 'estacion-4-santiago'],
    ['¿Qué ubicación publica el Ayuntamiento para La Ribera?', 'address', 'estacion-5-la-ribera'],
    ['¿Cómo se localiza la estación número 3 de San José Viejo?', 'address', 'estacion-3-san-jose-viejo'],
    ['¿Qué institución respalda el registro de la Estación Centro?', 'source', 'estacion-1-centro-san-jose-del-cabo'],
    ['¿A qué periodo corresponde la publicación sobre San José Viejo?', 'date', 'estacion-3-san-jose-viejo'],
    ['¿Qué fecha acompaña al registro de la estación número 5?', 'date', 'estacion-5-la-ribera'],
  ],
  'campeche': [
    ['¿Cuántas fichas de SEPROCI se pueden consultar en Campeche?', 'count'],
    ['¿En qué municipio están la Estación Central y la subestación Santa Lucía?', 'areas'],
    ['¿Qué referencia de ubicación hay para la central de SEPROCI?', 'address', 'estacion-central-bomberos-seproci'],
    ['¿Dónde sitúa el registro a la subestación Santa Lucía?', 'address', 'subestacion-bomberos-santa-lucia'],
    ['¿Quién publica los datos de la estación central de Campeche?', 'source', 'estacion-central-bomberos-seproci'],
    ['¿La ficha de Santa Lucía incluye una línea telefónica?', 'phone', 'subestacion-bomberos-santa-lucia'],
    ['¿De qué año es la publicación de SEPROCI sobre la Estación Central?', 'date', 'estacion-central-bomberos-seproci'],
    ['¿Qué documenta la referencia institucional sobre Santa Lucía?', 'summary', 'subestacion-bomberos-santa-lucia'],
  ],
  'chiapas': [
    ['¿Cuántas estaciones del Instituto de Bomberos de Chiapas aparecen aquí?', 'count'],
    ['¿Qué localidades chiapanecas tienen ficha en esta página?', 'areas'],
    ['¿Qué número indica el directorio para Bomberos de Tapachula?', 'phone', 'estacion-bomberos-tapachula'],
    ['¿Cuál es la dirección publicada de la estación de San Cristóbal de las Casas?', 'address', 'estacion-bomberos-san-cristobal-de-las-casas'],
    ['¿Dónde se puede confirmar el registro de Tuxtla Gutiérrez?', 'source', 'estacion-bomberos-tuxtla-gutierrez'],
    ['¿Cómo identifica el Instituto el contacto telefónico de Villaflores?', 'phone', 'estacion-bomberos-villaflores'],
    ['¿Qué fecha consta en la referencia de Cintalapa?', 'date', 'estacion-bomberos-cintalapa'],
    ['¿Dónde se ubica el registro de Venustiano Carranza en Chiapas?', 'address', 'estacion-bomberos-venustiano-carranza'],
  ],
  'chihuahua': [
    ['¿Cuántas estaciones numeradas tiene documentadas esta página de Chihuahua?', 'count'],
    ['¿Las estaciones número 2 y número 4 se encuentran en el mismo municipio?', 'areas'],
    ['¿Qué ubicación señala el Periódico Oficial para la estación número 2?', 'address', 'estacion-bomberos-2-chihuahua'],
    ['¿Qué documento estatal se cita para la estación número 2?', 'source', 'estacion-bomberos-2-chihuahua'],
    ['¿De cuándo es el anexo que respalda la ficha de la estación 2?', 'date', 'estacion-bomberos-2-chihuahua'],
    ['¿Cuál es el teléfono registrado para la estación número 4?', 'phone', 'estacion-bomberos-4-chihuahua'],
    ['¿Qué domicilio acompaña el registro de la estación número 4?', 'address', 'estacion-bomberos-4-chihuahua'],
    ['¿Qué programa estatal identifica a la estación 4 de Chihuahua?', 'source', 'estacion-bomberos-4-chihuahua'],
  ],
  'ciudad-de-mexico': [
    ['¿Cuántas estaciones y subestaciones incluye el directorio capitalino?', 'count'],
    ['¿Qué alcaldías tienen registros publicados en esta página?', 'areas'],
    ['¿Qué línea aparece para la estación Comandante Leonardo del Frago?', 'phone', 'estacion-central-leonardo-del-frago'],
    ['¿Dónde se ubica la subestación Saavedra de Villa Madero?', 'address', 'subestacion-saavedra-cuautepec'],
    ['¿Qué teléfono tiene la ficha de la subestación Central de Abasto?', 'phone', 'subestacion-iztapalapa-ceda'],
    ['¿Dónde puedo cotejar los datos de la estación Tacuba?', 'source', 'estacion-tacuba-antonio-pimentel'],
    ['¿Cuándo se consultó el directorio que documenta la estación Tlalpan?', 'date', 'estacion-tlalpan-evodio-alarcon-garcia'],
    ['¿Qué dirección publica el directorio para la subestación Santa Fe?', 'address', 'subestacion-cuajimalpa-santa-fe'],
  ],
  'coahuila': [
    ['¿Cuántas sedes de Bomberos de Torreón están incluidas en el directorio?', 'count'],
    ['¿A qué municipio pertenecen las subestaciones Mieleras y Amistad?', 'areas'],
    ['¿Dónde ubica Protección Civil a la Estación Central Colón?', 'address', 'estacion-central-colon-torreon'],
    ['¿Qué teléfono corresponde específicamente a Mieleras?', 'phone', 'subestacion-mieleras-torreon'],
    ['¿Cuál es la línea municipal publicada para la subestación Amistad?', 'phone', 'subestacion-amistad-torreon'],
    ['¿Quién respalda la ubicación de la subestación Norte de Torreón?', 'source', 'subestacion-norte-torreon'],
    ['¿Cuándo se consultó el registro municipal de la Central Colón?', 'date', 'estacion-central-colon-torreon'],
    ['¿Qué domicilio tiene la subestación Norte?', 'address', 'subestacion-norte-torreon'],
  ],
  'colima': [
    ['¿Cuántas fichas de bomberos publica hoy esta sección de Colima?', 'count'],
    ['¿Qué municipio colimense cuenta con una ficha en el directorio?', 'areas'],
    ['¿Con qué nombre se identifica al cuerpo de bomberos de Tecomán?', 'name', 'bomberos-tecoman'],
    ['¿Qué domicilio de Bomberos Tecomán señala el Ayuntamiento?', 'address', 'bomberos-tecoman'],
    ['¿Qué línea telefónica figura en el registro de Tecomán?', 'phone', 'bomberos-tecoman'],
    ['¿Dónde puedo verificar los datos municipales de Bomberos Tecomán?', 'source', 'bomberos-tecoman'],
    ['¿Cuándo se consultó el directorio del Ayuntamiento de Tecomán?', 'date', 'bomberos-tecoman'],
    ['¿Qué información respalda la ficha municipal de Bomberos Tecomán?', 'summary', 'bomberos-tecoman'],
  ],
  'durango': [
    ['¿Cuántas unidades de Protección Civil y Bomberos reúne aquí el directorio duranguense?', 'count'],
    ['¿Cuáles son los dos municipios representados en el registro de Durango?', 'areas'],
    ['¿Qué teléfono de Protección Civil y Bomberos aparece para Cuencamé?', 'phone', 'proteccion-civil-bomberos-cuencame'],
    ['¿Qué domicilio tiene registrado la unidad de Cuencamé?', 'address', 'proteccion-civil-bomberos-cuencame'],
    ['¿Qué directorio se cita para la unidad de la capital de Durango?', 'source', 'proteccion-civil-bomberos-durango'],
    ['¿Qué periodo abarca el directorio estatal citado para la capital?', 'date', 'proteccion-civil-bomberos-durango'],
    ['¿Con qué número aparece la unidad de Bomberos de Durango?', 'phone', 'proteccion-civil-bomberos-durango'],
    ['¿Dónde ubica la ficha a Protección Civil y Bomberos del municipio de Durango?', 'address', 'proteccion-civil-bomberos-durango'],
  ],
  'estado-de-mexico': [
    ['¿Cuántos registros mexiquenses se documentan con las referencias estatales?', 'count'],
    ['¿Qué municipios del Estado de México tienen ficha publicada?', 'areas'],
    ['¿Qué línea aparece para Bomberos Atlautla en el plan estatal?', 'phone', 'bomberos-atlautla'],
    ['¿El registro de Chalco precisa una calle y número?', 'address', 'proteccion-civil-bomberos-chalco'],
    ['¿Qué documento respalda la estación de Atizapán de Zaragoza?', 'source', 'estacion-bomberos-atizapan-de-zaragoza'],
    ['¿De dónde proviene la ficha de Protección Civil y Bomberos de Amecameca?', 'source', 'proteccion-civil-bomberos-amecameca'],
    ['¿Qué ubicación se publicó para el registro de Valle de Chalco Solidaridad?', 'address', 'proteccion-civil-bomberos-valle-de-chalco'],
    ['¿Qué número consigna la ficha de Nicolás Romero?', 'phone', 'estacion-proteccion-civil-bomberos-nicolas-romero'],
  ],
  'guanajuato': [
    ['¿Cuántas instalaciones del directorio guanajuatense de 2017 aparecen aquí?', 'count'],
    ['¿Qué municipios incluye la selección del registro histórico de Guanajuato?', 'areas'],
    ['¿A qué año corresponden los datos publicados para Irapuato?', 'date', 'irapuato'],
    ['¿En qué documento se puede cotejar la instalación de bomberos de León?', 'source', 'leon'],
    ['¿Qué dirección figura en el registro de Abasolo?', 'address', 'abasolo'],
    ['¿Con qué teléfono aparece Acámbaro en la relación de 2017?', 'phone', 'acambaro'],
    ['¿Qué domicilio publicó la fuente para Dolores Hidalgo?', 'address', 'dolores-hidalgo'],
    ['¿Qué línea se registró para la instalación de San Felipe?', 'phone', 'san-felipe'],
  ],
  'guerrero': [
    ['¿Cuántos registros reúne esta página entre Acapulco, Chilpancingo y Chilapa?', 'count'],
    ['¿Qué municipios guerrerenses se pueden consultar aquí?', 'areas'],
    ['¿En qué publicación se identifica la estación Teniente Coronel José Saavedra del Razo?', 'source', 'estacion-teniente-coronel-jose-saavedra-del-razo-acapulco'],
    ['¿Qué fecha tiene el boletín de la estación de Acapulco?', 'date', 'estacion-teniente-coronel-jose-saavedra-del-razo-acapulco'],
    ['¿Qué número aparece en la ficha de Bomberos de Chilpancingo?', 'phone', 'bomberos-chilpancingo'],
    ['¿Qué ubicación está documentada para Protección Civil, Bomberos y Rescate de Chilapa?', 'address', 'proteccion-civil-bomberos-rescate-chilapa'],
    ['¿Se publicó un teléfono junto a la ficha de Acapulco?', 'phone', 'estacion-teniente-coronel-jose-saavedra-del-razo-acapulco'],
    ['¿Qué fuente se cita para el registro de Chilapa?', 'source', 'proteccion-civil-bomberos-rescate-chilapa'],
  ],
  'hidalgo': [
    ['¿Cuántas dependencias municipales están documentadas en el listado hidalguense?', 'count'],
    ['¿Qué municipios hidalguenses figuran en las fichas de Protección Civil y Bomberos?', 'areas'],
    ['¿Qué domicilio tiene la dirección de bomberos de Tulancingo?', 'address', 'direccion-bomberos-proteccion-civil-tulancingo'],
    ['¿Qué teléfono se publicó para Tlahuelilpan?', 'phone', 'direccion-proteccion-civil-bomberos-tlahuelilpan'],
    ['¿Qué referencia identifica a Protección Civil de Ixmiquilpan?', 'source', 'direccion-proteccion-civil-bomberos-ixmiquilpan'],
    ['¿Cuándo se actualizó la fuente citada para Ixmiquilpan?', 'date', 'direccion-proteccion-civil-bomberos-ixmiquilpan'],
    ['¿Cómo aparece el teléfono de Protección Civil y Bomberos de Acatlán?', 'phone', 'direccion-proteccion-civil-bomberos-acatlan'],
    ['¿Qué respalda el registro de Cuautepec de Hinojosa?', 'source', 'proteccion-civil-cuautepec-hinojosa'],
  ],
  'jalisco': [
    ['¿Cuántas dependencias de Jalisco tienen ficha con referencia municipal?', 'count'],
    ['¿Para qué municipios jaliscienses hay registros de Protección Civil?', 'areas'],
    ['¿Con qué línea aparece la coordinación de Zapopan?', 'phone', 'coordinacion-proteccion-civil-bomberos-zapopan'],
    ['¿Qué documento municipal identifica a la coordinación de Guadalajara?', 'source', 'coordinacion-gestion-riesgos-bomberos-guadalajara'],
    ['¿Dónde se ubica la dirección de Protección Civil de Puerto Vallarta?', 'address', 'direccion-proteccion-civil-bomberos-puerto-vallarta'],
    ['¿Qué fecha tiene el comunicado de San Pedro Tlaquepaque?', 'date', 'proteccion-civil-bomberos-san-pedro-tlaquepaque'],
    ['¿Qué teléfono publica la ficha de la jefatura de Tonalá?', 'phone', 'jefatura-proteccion-civil-tonala'],
    ['¿Dónde se pueden cotejar los datos de Puerto Vallarta?', 'source', 'direccion-proteccion-civil-bomberos-puerto-vallarta'],
  ],
  'michoacan': [
    ['¿Cuántos cuerpos y coordinaciones se documentan en la selección michoacana?', 'count'],
    ['¿Qué municipios de Michoacán aparecen además de Morelia?', 'areas'],
    ['¿La ficha de la coordinación de Morelia muestra teléfono?', 'phone', 'coordinacion-proteccion-civil-bomberos-morelia'],
    ['¿Qué registro municipal documenta la atención a incendios en Lázaro Cárdenas?', 'source', 'proteccion-civil-municipal-lazaro-cardenas'],
    ['¿Cuándo se publicó el comunicado de Bomberos Municipales de Zamora?', 'date', 'proteccion-civil-bomberos-zamora'],
    ['¿Qué número se registra para Protección Civil y Bomberos de Pátzcuaro?', 'phone', 'proteccion-civil-bomberos-patzcuaro'],
    ['¿Qué datos de ubicación hay para el cuerpo de bomberos de Apatzingán?', 'address', 'cuerpo-bomberos-proteccion-civil-apatzingan'],
    ['¿Dónde se identifica a la coordinación municipal de Morelia?', 'source', 'coordinacion-proteccion-civil-bomberos-morelia'],
  ],
  'morelos': [
    ['¿Cuántas fichas de Morelos se pueden consultar entre cuerpos de bomberos y coordinaciones?', 'count'],
    ['¿Qué municipios morelenses se encuentran representados en las fichas?', 'areas'],
    ['¿Qué comunicado identifica a Bomberos de Cuernavaca?', 'source', 'bomberos-cuernavaca'],
    ['¿Qué número corresponde a Bomberos y Urgencias Médicas de Temixco?', 'phone', 'bomberos-urgencias-medicas-temixco'],
    ['¿Qué ubicación se registra para la coordinación de Jiutepec?', 'address', 'coordinacion-proteccion-civil-jiutepec'],
    ['¿Qué periodo cubre el documento que identifica la dirección de Yautepec?', 'date', 'direccion-proteccion-civil-bomberos-yautepec'],
    ['¿Qué línea publica la ficha de Bomberos de Ayala?', 'phone', 'bomberos-ayala'],
    ['¿Qué trámite municipal sirve de referencia para Jiutepec?', 'source', 'coordinacion-proteccion-civil-jiutepec'],
  ],
  'nayarit': [
    ['¿Cuántas fichas incluye el listado de la dirección estatal y las bases regionales?', 'count'],
    ['¿En qué localidades se sitúan los registros publicados para Nayarit?', 'areas'],
    ['¿A qué teléfono se refiere la ficha de la dirección estatal en Tepic?', 'phone', 'direccion-general-proteccion-ciudadana-bomberos-nayarit'],
    ['¿Qué referencia de ubicación tiene la Base Regional Acaponeta?', 'address', 'base-regional-acaponeta'],
    ['¿Qué documento identifica la Base Regional San Blas?', 'source', 'base-regional-san-blas'],
    ['¿Hay un número directo documentado para la base de Rincón de Guayabitos?', 'phone', 'base-regional-rincon-guayabitos'],
    ['¿Qué ubicación está publicada para la base de Cruz de Huanacaxtle?', 'address', 'base-regional-cruz-huanacaxtle'],
    ['¿Cuándo se consultó la referencia de la base de Ixtlán del Río?', 'date', 'base-regional-ixtlan-rio'],
  ],
  'nuevo-leon': [
    ['¿Cuántas fichas reúnen las estaciones numeradas y el cuerpo de bomberos de Guadalupe?', 'count'],
    ['¿En qué municipios se distribuyen los registros neoleoneses?', 'areas'],
    ['¿Qué teléfono se consigna para Bomberos de Guadalupe?', 'phone', 'cuerpo-bomberos-guadalupe'],
    ['¿Dónde se registra la Estación 1 Central de Monterrey?', 'address', 'estacion-1-central-bomberos-nuevo-leon'],
    ['¿Dónde se puede verificar la estación Las Brisas?', 'source', 'estacion-2-las-brisas-bomberos-nuevo-leon'],
    ['¿Cuándo se consultó la referencia de la estación La Fama?', 'date', 'estacion-4-la-fama-bomberos-nuevo-leon'],
    ['¿Qué dirección aparece para la estación número 6 de Apodaca?', 'address', 'estacion-6-apodaca-bomberos-nuevo-leon'],
    ['¿La ficha de la estación Escobedo incluye línea telefónica propia?', 'phone', 'estacion-8-escobedo-bomberos-nuevo-leon'],
  ],
  'oaxaca': [
    ['¿Cuántas fichas de bomberos están respaldadas por referencias públicas en Oaxaca?', 'count'],
    ['¿Qué localidades oaxaqueñas aparecen en las fichas de las estaciones?', 'areas'],
    ['¿Qué ubicación consta para la Estación Central del Heroico Cuerpo de Bomberos?', 'address', 'estacion-central-heroico-cuerpo-bomberos-oaxaca'],
    ['¿Qué publicación identifica a la Sub-Estación Sur Adalberto Castillo Avendaño?', 'source', 'subestacion-sur-adalberto-castillo-avendano'],
    ['¿De qué fecha es el comunicado sobre la Estación Norte?', 'date', 'estacion-norte-heroico-cuerpo-bomberos-oaxaca'],
    ['¿Qué datos telefónicos se publicaron para la Subestación Oriente?', 'phone', 'subestacion-oriente-heroico-cuerpo-bomberos-oaxaca'],
    ['¿Dónde está documentada la estación de la Heroica Ciudad de Tlaxiaco?', 'address', 'estacion-cuerpo-bomberos-tlaxiaco'],
    ['¿Qué fuente identifica a Protección Civil y Bomberos de Huajuapan de León?', 'source', 'proteccion-civil-bomberos-huajuapan-leon'],
  ],
  'puebla': [
    ['¿Cuántas estaciones y delegaciones de bomberos reúne esta selección poblana?', 'count'],
    ['¿Qué municipios están representados además de las estaciones de la capital poblana?', 'areas'],
    ['¿Qué número se registró para Bomberos Estación Defensores?', 'phone', 'bomberos-estacion-defensores-puebla'],
    ['¿Qué domicilio aparece para la estación Xochimehuacán?', 'address', 'bomberos-estacion-xochimehuacan-puebla'],
    ['¿En qué directorio se puede confirmar la Estación Central de Puebla?', 'source', 'bomberos-estacion-central-puebla'],
    ['¿Cuándo se consultó el documento que respalda a la estación Madero?', 'date', 'bomberos-estacion-madero-puebla'],
    ['¿Qué línea corresponde a Bomberos Delegación Zavaleta?', 'phone', 'bomberos-delegacion-zavaleta-puebla'],
    ['¿Qué ubicación consigna la ficha de la estación Huejotzingo?', 'address', 'bomberos-estacion-huejotzingo-puebla'],
  ],
};

const lista = new Intl.ListFormat('es-MX', { style: 'long', type: 'conjunction' });

export function faqDirectorio(state: DirectoryState, stations: readonly DirectoryStation[]) {
  const consultasEstado = consultas[state.slug];
  if (!consultasEstado) throw new Error(`Faltan preguntas del directorio de ${state.label}`);
  const registros = new Map(stations.map(station => [station.id, station]));
  return consultasEstado.map(([question, campo, id]) => {
    if (campo === 'count') {
      const answer = stations.length === 1
        ? `Esta página de ${state.label} documenta un registro: ${stations[0].name}.`
        : `El directorio de ${state.label} incluye ${stations.length} registros con su referencia institucional.`;
      return { question, answer };
    }
    if (campo === 'areas') {
      const areas = lista.format([...new Set(stations.map(station => station.municipality))]);
      return { question, answer: `Las ubicaciones registradas en ${state.label} corresponden a ${areas}.` };
    }
    const station = id && registros.get(id);
    if (!station) throw new Error(`Registro ausente en ${state.slug}: ${id}`);
    const respuestas = {
      address: station.address,
      summary: station.summary,
      name: `El Ayuntamiento lo identifica como ${station.name}.`,
      date: `${station.name}. ${station.source.published}.`,
      source: `La ficha de ${station.name} remite a esta referencia: ${station.source.label}.`,
      phone: station.phone
        ? `${station.phone}. ${station.phoneLabel}.`
        : `La ficha de ${station.name} no incluye teléfono. Consulta la referencia institucional que acompaña ese registro.`,
    };
    return { question, answer: respuestas[campo] };
  });
}

export type Pregunta = { question: string; answer: string };

export function completarFaq(publicadas: Pregunta[], adicionales: Pregunta[] = []): Pregunta[] {
  const existentes = new Set(publicadas.map(item => item.question));
  return [...publicadas, ...adicionales.filter(item => !existentes.has(item.question))];
}
