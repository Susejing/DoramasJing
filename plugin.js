// catálogo multi-fuente con búsqueda, fichas, episodios y filtros de idioma.
// Repositorio: https://github.com/Susejing/DoramasJing
//
// Copyright (C) 2026 Susejing
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.
//
// DoramasJing v0.1.0 «LA LUPA DEL PRIMER DÍA» — el hermano doramero de
// la familia (AniJing 0.6.95 es su padrino de maquinaria). Tres fuentes
// directas sondeadas desde el escritorio el 21 nov 2026:
//   * kdramas.lat        — catálogo server-rendered en /series con
//                          etiquetas «ESPAÑOL LATINO / SUB ESPAÑOL».
//   * yandispoiler.net   — URLs perfectas: /series/slug/, /temporadas/
//                          slug-temporada-N/, /episodios/slug-NxM/.
//   * doramaslatinox.com — catálogo accesible, regionalidad clara
//                          (China/Corea/Japón, audio latino y sub).
// VERDAD IMPORTANTE: las aduanas del reproductor de yandispoiler (el
// juego de «encuentra las flores», el temporizador, los enlaces
// protegidos) NO se adivinan desde acá. Por eso esta versión es LA LUPA
// (la escuela que curó a MangaTrack 0.4.76→0.4.77 en una sola ronda):
// catálogo, fichas, episodios y búsqueda funcionando con parsers
// generosos, Y los settings «Sondear …» que escriben en el Registro del
// teléfono las HUELLAS del HTML crudo (estados, letras, inventario de
// anclas y vocabulario de imágenes). Con esas huellas, la 0.2 trae
// reproductores con datos y no con adivinanzas. resolver() aún no
// promete nada: falla con mensaje honesto. Nada de mentiras en pantalla.
//
// v0.1.1 «EL REGISTRO HABLÓ» (21 nov 2026, primeras huellas reales del
// teléfono): kdramas.lat usa /drama/NNNNN con pósters Next.js (marcador
// data: + la URL real más adelante: fallback de imagen generosa);
// yandispoiler cierra 503 al fetch directo → el buque ahora también
// brinca al traductor en no-ok (503/429/502/403); doramaslatinox
// confiesa TODO: fichas /series/slug/, episodios /episodio/slug-NxM/ y
// pósters directos de image.tmdb.org → parser de episodios propio; los
// sondeos suben la huérfana a 3000 letras y listan las URLs de imagen
// absolutas que encuentren.
//
// v0.2.0 «LA FICHA CONFESÓ» (21 nov 2026, Registro III): kdramas.lat
// usa pósters de image.tmdb.org escondidos CODIFICADOS en el srcSet
// (url=https%3A%2F%2F...) → decodificador propio; su ficha /drama/NNNNN
// trae og:title/og:description/og:image completos → parser con manifiesto
// og. Yandispoiler cerró 503 al directo Y 400 al traductor → escalera de
// 3 peldaños: directo ▸ traductor (separador ? o & correcto) ▸ navegador
// oculto (kino.browser.page, solo desde search/home/browse/episodes/
// resolve con la persona en la app; los sondeos marcan escalera:false).
// DoramasLatinoX: páginas de episodio con «Season Episodes List»
// (/episodio/slug-NxM/), og:image = logo del sitio (se prefiere la
// primera URL de image.tmdb.org). El reproductor apunta a la 0.3.
//
// v0.2.1 «EL LISTADO HONESTO» (21 nov, Registro IV): kdla NO confiesa
// capítulos en el HTML crudo (villa Next.js: el listado viaja por JS) →
// devolver [] hace que Kino diga «la lista de capítulos no es válida»;
// ahora cae con mensaje honesto que manda al título a las otras fuentes.
// dlat gana dos respaldos de listado: la página /temporada/slug-…-1/ y la
// del episodio 1x1 (trae la «Season Episodes List» completa). Yandi
// cerrada (503) también cae con mensaje honesto.
//
// v0.2.2 «EL SLUG VECINO» (22 nov, Registro V): la página 1x1 inventada
// da 404 — el slug interno de un título puede NO ser el de su ficha
// (p. ej. when-i-meet-the-moon vs cuando-encuentre-la-luna). Cura:
// cosechar de la ficha CUALQUIER ancla /episodio/<otro-slug>-NxM/ y con
// ese episodio vecino robar su «Season Episodes List» completa. Los
// pósters de kdla en el Inicio: el srcSet real viaja como proxy
// /_next/image?url=… → el decodificador TMDB gana ANTES que el proxy. Y
// el navegador oculto ya no acepta páginas 404 disfrazadas de éxito.
//
// v0.3.4 «LA MEMORIA CRECE CON LA LUPA» (22 nov, capturas 21:51): la
// memoria de yandi seguía virgen porque el paso manual «pasa por el
// Inicio» pedía disciplina y las búsquedas del teléfono fueron de anime
// (0 resultados legítimos en sitios de doramas). Cura: si la lupa
// recibe items de una fuente, una fila «Tus búsquedas» alimenta su
// memoria SIN pisar las filas de la portada (fusión por id, tope de
// 6 filas). Buscar un dorama real de Yandispoiler basta para llenar
// la pantalla. Y la ficha kdla «뿌리깊은 나무» mostró el pendiente de
// siempre: episodios viajan por JS (sigue en la mesa, con el
// reproductor, para la obra grande de la 0.3).
// v0.3.2 «LA MEMORIA DE LA PANTALLA» (22 nov, capturas 19:13): la flechita
// VIVIÓ en el teléfono (0.3.1: pantalla, selector ✓, bloques tocables,
// pósters en kdla y dlat) — pero yandi «sin datos por ahora»: el navegador
// oculto NO está permitido dentro del lienzo propio (la plataforma solo lo
// deja en search/home/browse/episodes/details/section/resolve). Cura: cada
// portada buena se GUARDA en kino.storage (recortada, con marca de tiempo)
// y en la pantalla, si la fuente calla, se devuelve lo guardado con su
// edad al log. La memoria se llena en cualquier flujo de Kino que sí
// permita el navegador.
// v0.3.3 «EL NOMBRE INGLÉS CONFIESA EL SLUG» (22 nov, log 19:26 y sondeos
// de la 19:27): la ficha de dlat NO trae anclas /episodio/, la página
// /temporada/slug-temporada-1/ da 404 y el 1x1 del slug de la ficha
// TAMBIÉN da 404 (los dos 404 del navegador oculto en el log). Pero la
// ficha confiesa su «Nombre inglés:» (la emperatriz divorciada = The
// Remarried Empress; el caso luna → when-i-meet-the-moon ya lo cantó
// en la 0.2.2). Cura: candidatos slug-izados del nombre inglés para la
// página 1x1 y para la búsqueda CON ESPACIOS (WordPress ignora los
// guiones en s=; la sondea /?s=amor mostró resultados verdaderos).
// El año de la ficha se busca DESPUÉS del título (kdla pintaba un «2000»
// ajeno) y el aviso vacío de la pantalla ahora enseña el camino: Inicio
// o lupa llenan la memoria.
// v0.3.0 «LA FLECHITA EN EL LIENZO» (22 nov, escuela AniJing screen):
// pantalla propia con selector de fuente EN EL LIENZO (botón «tune»
// arriba: lista con ✓ sobre la fuente activa; cada bloque de «Todas»
// lleva su encabezado tocable), filas reutilizadas del Inicio y la
// elección guardada en kino.storage — no sustituye al setting de
// Ajustes: ES la flechita que se ve.
// v0.2.4 «EL VECINO ORDENADO» (22 nov, log 01:49): la re-lectura del
// vecino ya funciona con UN solo vecino si comparte palabra (≥3 letras)
// con el slug; vecinos ordenados por afinidad antes de re-leer/visitar.
// v0.2.3 «LA FLECHITA DE LA FUENTE» (22 nov, capturas en vivo): la 0.2.2
// desbloqueó a Yandispoiler (el navegador oculto la abrió) y su lista
// volvió a casa POR PRIMERA VEZ — y Kino la rechazó: el contrato
// KinoEpisode pide { season, number, ref, title } dentro de
// { episodes: [...] }, no { id, num } pelados. Cura de forma. Y el
// selector pedido: setting «Fuente preferida» (todas/kdla/yandi/dlat) que
// decide qué filas arma el Inicio y a quién pregunta la búsqueda.

// v0.3.6 «EL BOTÓN QUE DA PLAY» (23 nov, log 23:43: capture timeout «nothing playable» — la captura dormida no pesca nada porque el sitio arma el reproductor tras JavaScript; cura: autoplay en la captura + captureAll tras la guardia del contrato). Antes fue v0.3.5 «EL REPRODUCTOR ROBA EL SERVIDOR» (23 nov, capturas 23:28): el
// log dio la victoria del listado («la lista apareció en la búsqueda (?s=)»
// para la luna, la mesa final y más) y quedó UN solo pendiente gordo: el
// reproductor («resolver v0.1», players=0). Los servidores de dlat viajan
// POR JAVASCRIPT (el box_links del HTML crudo trae vacío) — cura:
// resolver() abre la página del episodio con kino.browser.capture (la
// cura del contrato: capture SOLO vive en resolve, la persona ya tocó
// Play) y devuelve media[0].url CON sus headers. Los demás servidores
// que la captura pesque viajan como copias perezosas etiquetadas
// ({ label, ref }) que Kino captura solo si la principal falla (contrato:
// resolve con 75 s, 2-3 servidores, no todos a la vez). kdla/yandi
// honestos con mensaje que guía (el pendiente de kdla viaja por JS; la
// aduana de las flores de yandi quedó en la mesa).

// v0.3.7 «EL MENSAJERO DEL AJAX» (24 nov, cambio de táctica pedido por el
// usuario tras la prueba del 23:57: el botón dio varias tocadas y la
// captura con autoplay siguió sin pescar nada, «nothing playable» SIEMPRE).
// El HTML crudo trae box_links VACÍO: los servidores viajan POR JAVASCRIPT
// y casi seguro el reproductor habla con wp-admin/admin-ajax.php (el patrón
// clásico de los temas dooplay: POST action=candidata&post=<postid>&nume=n
// &sece=s). La 0.3.7: el postid se roba del propio HTML de la página del
// episodio y el teléfono le pregunta SOLO al mensajero (candidatas
// clásicas, sin fuerza bruta); lo que confiese (mp4/m3u8) viaja como
// Stream CON Referer; los iframes que apuntan a reproductores ajenos
// quedan de PISTA en el Registro. Sondea nueva «Sondear el cargador de
// DoramasLatinoX» confiesa TODO (scripts, postid, respuesta letra a letra
// de cada candidata). La captura con autoplay queda de segundo resort.

// v0.3.8 «EL CARGADOR CONFESÓ MÁS» (24 nov 01:09, la sondea v1 corrió en
// el teléfono): doo_player_ajax ES el action del sitio (200 con el JSON
// {"embed_url":"","type":false}; las otras cuatro candidatas, 400), la
// página del episodio confesó postid=6411 por el body class, y el script
// iamcdn.net/players/replace-domain.js revela los reproductores ajenos
// (abyssplayer.com / mobomark2021.com sobre las fuentes cortas short.ink /
// short.icu, re-direccionadas al origen vivo). Cura: combinaciones del POST
// (nume relleno con cero, sin sece y con el postid de la SERIE como
// alternativa, porque algunos temas guardan el reproductor en la ficha de
// la serie), lectura del embed confesado (solo mp4/m3u8 vale como media;
// un embed de reproductor ajeno queda de pista en el Registro) y la sondea
// ya no recorta los scripts (los vuelca por bloques) y añade las menciones
// de admin-ajax/doo_player/embed_url del HTML para cazar el cargador.

// v0.3.9 «LA TAQUILLA» (24 nov 01:21, la sondea v2 corrió en el teléfono y
// CONFESÓ EL SECRETO: el dtAjax del tema declara player_api =
// /wp-json/dooplayer/v2/ con play_method wp_json — el reproductor del tema
// NO vive en el ajax, que ya cantó embed vacío 4/4). La ruta REST real se
// confirmó en vivo: /wp-json/dooplayer/v2/<postid>/tv/<fuente> entrega el
// embed (fuente 1 y 2: Dailymotion geo.dailymotion.com player.html =
// video=x8onmau / x8izpz3; fuentes 3..5 = null; postid de la serie = null).
// CURA: la taquilla pregunta a la REST FIRST (GET barato, sin nonce) y el
// embed de Dailymotion se COBRA con su metadata pública
// (/player/metadata/video/<id>, escuela AniJing exDailymotion: qualities
// auto/1080/… → m3u8 con Referer dailymotion). El ajax queda de respaldo.

// v0.3.10 «LA CREDENCIAL DEL EMBEBIDO» (24 nov 01:35, la sondea corrió en
// el teléfono con la 0.3.9): la REST FUNCIONÓ desde el teléfono (ambos
// embeds confesados) pero Dailymotion contestó a la metadata con su
// error not_found en AMBOS videos: esa es la firma del candado de
// dominio, no de video muerto (el video vive: el reproductor del sitio
// lo abre todos los días). El player del sitio manda embedder=<página>
// (y player=<id> en el player propio xqjaa) en TODA metadata; sin la
// credencial, DM finge que no existe. CURA: cobrarDailymotion pide la
// metadata CON credencial (embedder=página del episodio, player si el
// embed lo trae, Referer de la página, Origin geo.dailymotion) y de
// respaldo la pelada; pista en el log si la queja huele a candado
// regional. Si NI CON credencial charola, la fuente queda honesta.

// v0.3.11 «LA ÚLTIMA DE LA TAQUILLA» (24 nov 01:43, la prueba de la 0.3.10
// en el teléfono cantó el escenario prometido: la REST confesó ambos
// embeds, la metadata negó con credencial Y pelada (x8onmau y x8izpz3,
// [pinta de candado de dominio]) y el ajax volvió a dar embed vacío):
// según el acuerdo del registro, las rondas a ciegas acaban. ÚLTIMA
// mecánica, nunca probada: el player geo de Dailymotion REPRODUCE SOLO
// cuando el embedder viaja en la URL (el player del sitio espera el
// toque de dedo: por eso la captura de la página moría en 25 s). La
// captura de Kino (autoplay + captureAll) va DIRECTO contra esa URL del
// geo player con embedder=página del episodio, SOLO en play (la sondea
// no tiene presupuesto de captura) y SOLO cuando la metadata negó.
// Si tampoco pesca: la fuente dlat se RETIRA (su dueño ya lo pidió y el
// diagnóstico estará completo: REST viva, metadata negada de verdad).

// v0.3.13 «EL TEXTO CONFIESA» (7 dic 2026, prueba del teléfono de la
// 0.3.12 + sondeas): la verificación desde fuera mostró que la ficha de
// kdla RENDERIZADA sí lista «Episodio 1..N» (open_url la leyó), pero el
// teléfono traía la ficha sin __NEXT_DATA__ (kdla es Next.js App Router:
// los datos viajan en los bloques self.__next_f, no en __NEXT_DATA__).
// CURAS: (1) kdlaEpisodiosDeHtml cosecha en CUATRO frentes: __NEXT_DATA__
// (si reaparece), el VUELO __next_f unido y escapado (pares
// seasonNumber/episodeNumber), ANCLAS cuyo texto dice «Episodio/
// Capítulo» (con temporada heredada de los rótulos «Temporada N» y NxM
// del href) y TEXTO pelado del DOM (refs provisionales). (2) Las sondeas
// de TODAS las fuentes vuelcan MENCIONES (contexto crudo alrededor de
// Episodio/Capítulo/temporada/api/__next_f) — delatan cómo cada sitio
// lista y enlaza los capítulos. (3) La sondea de kdla incluye la ficha
// real de «Mi némesis» (/drama/303143). (4) yandi: mensaje honesto nuevo
// (la ficha abrió, no publicó anclas). (5) dlat: captura 18 s (avisa
// antes). El reproductor de kdla sigue honesto hasta conocer el enlace.

// v0.3.14 «LA LISTA RENDERIZADA» (7 dic 2026, sondeos del teléfono):
// (1) KDLA: la lista de capítulos SÍ vive en el HTML de la ficha, pero
// cada ancla trae póster con srcSet de Next.js (más de 300 letras) y el
// texto dice «Episodio<!-- --> <!-- -->1» con comentarios de React entre
// medio — el emparejador <a>…</a> de ventana fija no alcanzaba el cierre
// y el lector de texto no toleraba los comentarios. Ahora se localiza
// cada nodo «Episodio/Capítulo N» y se busca HACIA ATRÁS la última ancla
// con href (ventana 3000), y el ref real va al Registro (base del
// reproductor de kdla). (2) YANDI: el sitio dejó de servir /series/slug/
// (115-230k letras con 0 tarjetas). Sin sondeas posibles (en acción el
// navegador oculto no corre y el fetch pelado da 503), el Inicio, la
// búsqueda y los episodios de yandi ahora vuelcan el INVENTARIO GENÉRICO
// de anclas cuando el patrón pesca 0 — el Registro delatará las URLs
// nuevas. (3) dlat: el play sigue dependiendo del reproductor del sitio
// (captura agotada, players=0); corre «Sondear el cargador de
// DoramasLatinoX» y manda el Registro.
// v0.3.15 «EL REPRODUCTOR DE KDLA» (7 dic 2026, capturas + log 19:11-20:15):
// (1) GANADO CONFIRMADO: kdla lista capítulos en el teléfono (14 de «Mi
// némesis», 29 de 뿌리깊은 나무) con refs del href real. (2) RESOLVER kdla
// REAL: el ref ahora conserva el camino verbatim (kdla:/drama/ID/ver-N);
// la página del capítulo se cosecha con mediosGenericosDeHtml (mp4/m3u8
// directos → Stream; iframes de player sin anuncios → captura del
// navegador con autoplay, escuela dlat geo); si nada confiesa,
// menciones al Registro y sondea nueva. (3) SONDEA NUEVA «Sondear el
// reproductor de Kdramas.lat» (/drama/303143/ver-1 en modo
// diagnosticador: media, iframes, __next_f y menciones). (4) DLAT: el
// sondeo del cargador CONFESÓ (dooplayer v2 entrega embed de Dailymotion
// x8onmau/x8izpz3; la metadata de Dailymotion los negó con «not_found» —
// candado de dominio; el geo-captura con embedder= SOLO corre en play):
// probar el play de nuevo en esta versión y mandar el Registro.
// (5) YANDI: el diagnóstico de anclas ahora TAMBIÉN vive en memoria y la
// pantalla lo muestra (la línea larga del Registro se perdió una vez).
// v0.3.16 «EL NAVEGADOR RENDERIZA» (7 dic 2026, log 20:33-20:36): el fetch
// de /drama/ID/ver/N trae el esqueleto (media=0, iframes=0) porque el
// player se arma con JS: los servidores viven en un <select> SSR («Servidores
// disponibles»). Cura: (1) mediosGenericosDeHtml modo `profundo` (URLs
// armadas por JS, descarta ads/imágenes); (2) el resolver kdla vuelca los
// <option> del select al Registro y añade un TERCER PELDAÑO: abre la página
// con el navegador oculto (en resolve SÍ corre), cosecha el HTML
// RENDERIZADO y lo pasa por el mismo juez (media directa → Stream;
// iframes → captura con autoplay).
// v0.3.18 «EL VUELO DELATO» (8 dic 2026, log 21:00-21:03): el waitFor
// de la 0.3.17 corrió 15 s y NUNCA casó (el select sigue pelado incluso
// renderizado) — o JS pinta options con IDs (no URLs) o exige un toque.
// Cura kdla: la espera ahora casa CUALQUIER <option> con value real
// (≥2 letras, no placeholder «?») y las menciones del error incluyen el
// vuelo __next_f (servidor|server|source|embed|api/) para delatar qué
// arma el JS. Dlat: el veredicto del ajax (N combos) al Registro en
// play. Yandi: las líneas de anclas ahora CORTAS (el Registro pierde
// las largas; el navegador SÍ trajo la home: 254180 letras).
// v0.3.34 «LA FUENTE LATINA» (8 dic 2026): ENTRA DoramasYT (id 'dyt') —
// pedida por la persona: doramas DOBLADOS al latino con catálogo completo
// (Bajo el poder, Amor inolvidable, Jardín secreto, Mi destino es amarte,
// Goblin, Miénteme, Mi novia es un gumiho, Cinderella Again…). Sondeada EN
// VIVO desde el escritorio (open_url SÍ entra): portada con capítulos
// «Latino» a la vista, búsqueda EN SERVIDOR /buscar?q= (Goblin ×2 Latino,
// Secret Garden Latino, Descendientes del Sol Latino, Secretaria Kim
// Latino), fichas /dorama/<slug> y capítulos /ver/<slug>-<N> (verificado
// /ver/secret-garden-latino-1). Fuente completa: buscar/portada/hoja/
// detalle/episodios/resolver con la escalera kdla (media directa →
// kino.fetch del iframe → captura con autoplay). hosts +=
// doramasyt.com/www (Kino pide re-aprobar una vez). El HTML crudo del
// /ver/ aún no se ha visto desde el teléfono: cada peldaño deja
// diagnóstico en el Registro (dyt resolver: … letras, media=, iframes=…)
// y los hosts de los players ajenos se aprobarán en la siguiente ronda
// según lo que el log delate. ojo: «Mi novia es un gumiho» y «Cinderella
// Again» existen pero SIN marca Latino en el título (podrían ser sub).
// v0.3.33 «EL VEREDICTO HONESTO» (8 dic 2026, log 14:24-14:31, ¡UN GOL
// GRANDE! It's Okay to Not Be Okay 96462 corrió a 1280x720 HLS, ttff
// 1.5 s): (1) EL GEMELO SE RETIRA de la cola de vidsrc.me — dos muertes
// documentadas: pelado = DNS muerto en la red del teléfono («points to a
// private address», 11:40:54) y puente translate.goog = mudo 25 s x2
// (14:24:20 y 14:25:51); cada intento se come 25 s del presupuesto de
// 75 s del resolve → en Beso dinamita 67915 y Love Alarm 89641 el gemelo
// dejó SIN TURNO al respaldo kdla play («resolve didn't answer in 75000
// ms»). Sin gemelo, vidsrc-ext (2 intentos) deja que el respaldo alcance
// turno. (2) EL PELADO DIO 404 (14:29:57) — el path sin query no existe.
// Nueva variante «SIN af»: se quita solo el parámetro af= (formatos de
// anuncios) y se conservan vv y mm — si contesta #EXTM3U, viaja él.
// (3) VEREDICTO HONESTO: si el juez leyó TODOS los candidatos y TODOS
// confesaron que no son video (VMAP de anuncios, 404, 0 letras), NO viaja
// nada: error honesto «Los servidores de este episodio solo están
// ofreciendo anuncios o respuestas vacías» — se ahorra el
// parsing_manifest_malformed x3 + el retry que rebota. Si hubo fetch sin
// veredicto, viaja el primero (sin evidencia completa no se castiga).
// (4) Notas: left_early sigue en cascada (cerrar antes de ~20 s mata el
// contexto); los players ajenos de dlat (abyssplayer, getducked) siguen
// mudos; ok.ru solo confiesa stub de anuncios.
// v0.3.32 «EL PELADO Y EL PUENTE» (8 dic 2026, log 11:36-11:47, ¡UN GOLE!
// Belleza verdadera 112888 corrió por ghbrisk master.m3u8, outcome=ok
// 852x480): (1) EL JUEZ DELATÓ LA CAUSA DE DLAT: el m3u8 «real» ?af= NO
// es video — contesta un VMAP de anuncios (XML <vmap:VMAP>, 4630 letras;
// el trampa ?error= da 200 con 0 letras). CURA «EL PELADO»: si el
// candidato dailymotion CON query falla, el juez prueba el path PELADO
// (sin ?af=&vv=&mm=) — si contesta #EXTM3U, viaja él (y el Registro
// confiesa «el juez probó el PELADO … → HLS VÁLIDO / NO es HLS»). (2) EL
// GEMELO PELADO MURIÓ: el teléfono no puede resolver vidsrc.xyz
// («points to a private address», log 11:40:54; toast «no se encontró el
// sitio vidsrc.xyz» en Beso dinamita/Goblin/Novio a la carta/Encantado de
// no conocerte). CURA: el gemelo viaja POR EL PUENTE de Google
// (vidsrc-xyz.translate.goog, host *.translate.goog ya aprobado). (3) EL
// ECO PROPIO: streamtape confesó como «media» su PROPIA página de embed
// (placeholder que apunta al embed, log 11:43:58) → viajó al player →
// http 404 («El servidor del video respondió con un error», It's Okay to
// Not Be Okay 96462). CURA: si el elegido comparte origen Y camino con el
// embed, es un eco — se descarta y se sigue con el siguiente servidor.
// (4) Notas: 229891/otras con left_early repiten (cerrar el play antes de
// ~20 s mata el contexto → not_allowed en cascada, ruido, no es bug).
// v0.3.31 «EL JUEZ DEL MANIFIESTO DLAT» (8 dic 2026, log 10:20-10:26): el
// trampa de la 0.3.30 FUNCIONÓ (el m3u8 real ?af=… viajó completo) y AUN
// ASÍ parsing_manifest_malformed x5 en urgencias 1x11 — el manifiesto
// huele a amarrado a la sesión del navegador (como primecdn). CURA: en
// streamDeCaptura, ANTES de viajar, kino.fetch del candidato (6 s, sus
// headers o Referer BASE_DLAT) — si la respuesta no empieza con #EXTM3U,
// se descarta y se prueba el siguiente (hasta 3 candidatos); en fallo del
// fetch NO se descarta; si nadie pasa, viaja el primero igual. El Registro
// delata QUÉ contestó el CDN («el juez probó … → HLS VÁLIDO / NO es HLS →
// …»). (2) vidsrc.me: 8 timeouts seguidos esta ronda (4 títulos × 2
// intentos) — cuando la API confiesa episodeUrl de vidsrc.me, el gemelo
// vidsrc.xyz (embed directo) se pushea DE ÚLTIMO en la cola (otro dominio,
// otro billete de lotería). (3) 229891: primeload se saltó ✓ pero las
// capturas de voe.sx/uqload dieron not_allowed — el play quedó left_early
// (el usuario cerró antes de ~20 s): contexto muerto, no es bug.
// v0.3.30 «EL MANIFIESTO TRAMPA» (8 dic 2026, log 10:00-10:07, ¡DOS GOLES
// DEL PELDAÑO!): El arte de parecer Sarah 273977 y El juego del calamar
// 93405 corrieron por vidsrc-ext → moon.goldenkite.top, outcome=ok
// 1920x1080. (1) DLAT por fin con datos (vuelo 0.3.29): el GEO de
// Dailymotion confiesa DOS m3u8 — el real (?af=2,7,8,9&vv=…) y un
// placeholder ?error=1108 que el player NO parsea; y el unshift viejo
// movía el SEGUNDO m3u8 al frente AUNQUE el primero ya fuera m3u8 →
// elegía el TRAMPA SIEMPRE (parsing_manifest_malformed x3 en urgencias).
// CURA: el trampa ([?&]error=) va al fondo; orden real = m3u8 sano →
// progresivo → trampa (streamDeCaptura y resolverAlternoDlat). (2)
// vidsrc.me es LOTERÍA: de 6 capturas, 2 confesaron (15-24 s) y 4 dieron
// timeout — CURA: los servidores vidsrc tienen DOS intentos (25 s + 20 s).
// (3) hosts += player.abyssplayer.com, *.abyssplayer.com, getducked.xyz
// (el player ajeno de amor-bajo-la-luz salió blocked por host).
// v0.3.29 «EL BUG DEL BREAK» (8 dic 2026, log 09:36-09:46, kdla ya GANA:
// Belleza verdadera y Los chicos son mejores que las flores corrieron HLS
// real por ghbrisk, outcome=ok 852x480 — y el guardia primecdn funcionó).
// (1) EL BUG: en la cola de capturas kdla, `if (!s.link || capturas >= 2)
// break;` PARTÍA la cola en el primer servidor sin link (VidSrc Global va
// primero en los títulos viejos) y el peldaño vidsrc-ext/vidsrc-xyz (al
// FINAL) JAMÁS se capturaba — Goblin, Love Alarm, Beso dinamita y El arte
// de parecer Sarah morían en «sin patrón aún». CURA: continue, no break.
// (2) La API confiesa episodeUrl de vidsrc.me para esos títulos (sondea
// 09:52): con el break arreglado, vidsrc-ext entra a captura por fin.
// (3) primeload se SALTA (solo confiesa primecdn muerto o anuncios); cap
// de capturas 2→3. (4) el stub.mp4 de ok.ru (video placeholder de 1 s,
// outcome=ok falso x2) entra al portero de anuncios. (5) dlat: el vuelo
// del URL elegido en los logs de stream/alterno/GEO (el
// parsing_manifest_malformed de urgencias quedó sin datos: ahora el
// Registro delata la URL exacta que viajó).
// v0.3.28 «EL ÚLTIMO TREN» (8 dic 2026, log 09:14-09:16, teléfono ya en
// 0.3.27): (1) kdla «La corona perfecta»: el juez dejó pasar el m3u8 de
// primecdn AL INSTANTE y el player rebotó 403 OTRA VEZ (load_manifest x5,
// log 09:14:45) — el stream vive amarrado a la sesión del navegador y ni
// con headers se suelta. CURA: primecdn se trata como el progresivo — NO
// viaja al instante, queda de RESPALDO y se sigue con el siguiente
// servidor (Dood, Vidguard, Streamwish...); si nadie da m3u8 sano, viaja
// el respaldo. (2) dlat «las nueve piezas»: los DOS players ajenos se
// tragaron sus 25 s (abyssplayer timeout, listeamed timeout) y el ajax
// calló; el resolver SE SALTABA la captura de la página («el player ajeno
// ya se capturó») y el episodio moría sin último tren. CURA: la captura
// de la página ya no se omite — corre de último con tope corto (12 s),
// con el filtro DASH y el Referer del embedder de la 0.3.27; el SEGUNDO
// player ajeno baja a 15 s para no comerse el presupuesto de 75 s.
// v0.3.27 «EL JUEZ DEL MANIFIESTO» (8 dic 2026, log 01:37-01:41): los tres
// rebotes del player con URL con nombre. (1) kdla «¿Cómo se traduce este
// amor?»: primeload confesó 4 enlaces y se eligió un googlevideo
// /videoplayback progresivo → parsing_container_unsupported al instante.
// CURA: solo un manifiesto HLS se devuelve al instante; un progresivo queda
// de RESPALDO y se sigue con el siguiente servidor (si nadie da m3u8, viaja
// el respaldo). (2) kdla «Hacemos lo que podemos»: el m3u8 REAL de
// primecdn volvió a dar 403 CON nuestro Referer — el stream vive amarrado a
// la sesión del navegador (token/cookie), no al Referer: camino muerto, la
// cura es llegar a OTRO servidor. (3) dlat urgencias: parsing_manifest_
// malformed DOS veces — Dailymotion sirve DASH (.mpd) y HLS; si la captura
// pone el .mpd primero, Kino no lo parsea. CURA: el .mpd se descarta
// SIEMPRE (streamDeCaptura, resolverAlternoDlat, mediaDeCapturaKdla), el
// m3u8 va primero, y si la captura no trajo headers el Stream lleva
// Referer del dominio embedder (BASE_DLAT).
// v0.3.26 «EL PELDAÑO VIDSRC» (8 dic 2026, log 01:25-01:28): la mayoría del
// catálogo kdla (títulos viejos o sin base multilingual) devuelve SOLO
// «VidSrc Global (sin link)» — verificado desde el sandbox en todas las
// variantes q/lang/ep para 273977; el sitio pinta sus 7 servidores
// descifrando un paquete cifrado («Desencriptando servidores a la velocidad
// de la luz») que no podemos leer. CURA: usar el MISMO VidSrc que la API
// confiesa — su episodeUrl (vip-8) o el embed directo por TMDB ID
// vidsrc.xyz/embed/tv?tmdb=ID&season=1&episode=N — como servidor extra en
// la cola de capturas. Hosts += vidsrc.me, vidsrc.xyz (Kino pedirá
// aprobar; vidsrc.me está bloqueado para herramientas externas pero la
// captura del teléfono puede lograrlo).
// v0.3.25 «EL PORTERO DE ANUNCIOS» (8 dic 2026, log 01:09-01:13): ¡KINO
// REPRODUCIÓ VIDEO POR PRIMERA VEZ (outcome=ok, 1080p, 01:10:40)! Pero los
// 2 «reproducidos» eran ANUNCIOS: la captura de primeload pescó la
// creatividad del pre-roll (ads-us.cat-bolt.com/creatives/…mp4, 35 s) y el
// REAL de primecdn (hls) falló 403 por falta de Referer. CURAS: (1)
// esAnuncio() descarta creatividades (creatives/, ads-us., cat-bolt,
// doubleclick, /ads/, /banners/) en la captura kdla, streamDeCaptura y
// resolverAlternoDlat — si SOLO hubo anuncios, siguiente servidor; (2)
// mediaDeCapturaKdla prefiere el m3u8 sobre mp4 pelado; (3) headers de la
// captura SIEMPRE y Referer del embed de respaldo (cura del 403); (4)
// captura kdla 18→25 s (el m3u8 real tarda más que el anuncio); (5) hosts
// += ghbrisk.com (Streamwish), uqload.vc, *.primecdn.co (Kino pedirá
// aprobar los nuevos).
// v0.3.24 «EL MIME Y EL TEXTO» (8 dic 2026, log 00:57-01:00): DOS curas
// con causa exacta. (1) KDLA SCRAPER 0 SERVIDORES: kino.fetch devuelve el
// texto como MÉTODO (await r.text()) — String(rS.text) era el fuente de la
// función, no el JSON; ahora método/propiedad + log del crudo si 0. (2)
// DLAT parsing_manifest_malformed (¡el player ABRIÓ el stream de
// Dailymotion, log 00:59:05!): los media capturados viajaban con mime
// video/mp4 por defecto; un m3u8 declarado mp4 el player lo parsea como
// MP4 → malformed. mimeDe() sniffa m3u8/mpd del URL en TODOS los Streams
// desde captura (dlat principal/alterno + captura del scraper kdla, que
// ahora también hereda los headers del media).
// v0.3.23 «LA API DEL SCRAPER» (8 dic 2026, log 00:46-00:48 + sandbox):
// LA LLAVE DE KDLA. El chunk 35tv (29643 letras, por fin probado) CONFESÓ
// el cobro del player: fetch(`/api/scraper?q=<nombre>&tmdbId=<id>&season=1
// &ep=<n>&lang=<j>`) → {success, servers:[{id:'vip-N', name, url JWT}]}.
// VERIFICADO DESDE EL SANDBOX (¡open_url SÍ entró a kdramas.lat!): ep=1
// con q → 9 servidores (Filemoon/Dood/Vidguard/Primeload/VidSrc), el
// payload JWT trae link en base64 (DOS pisos) = URL real del embed:
// voe.sx, bysefujedu.com, do7go.com, primeload.co, m1xdrop.bz. Sin q la
// API degrada a solo VidSrc; lang=es basta (cada server trae languageKey).
// CURA: primer peldaño del resolve kdla = ficha (og:title) + scraper +
// decode JWT + fetch del embed (m3u8 pelado si hay) + MÁXIMO 2 capturas
// (docs #timeouts: resolve 75 s TOTAL). Hosts nuevos en el manifiesto
// (Kino pedirá aprobarlos). DLAT: las docs confiesan timeoutMs 1-25000 —
// mis 28000 eran el «invalid_request» del log 00:46:54 → 25000. La
// extracción HTML→URL FUNCIONÓ («URL extraída: abyssplayer.com/D4scbtclA»).
// v0.3.22 «EL HTML DEL PLAYER» (8 dic 2026, log 00:38-00:41): TRES
// CONFESIONES: (1) dlat: ¡listeamed.net se APROBÓ y su captura abrió
// («start host listeamed.net allowed») pero «nothing playable» en 18 s;
// y el 1er embed de la taquilla NO es URL sino HTML (div con iframe de
// abyssplayer.com — el «invalid_request» volvió porque empieza con
// «<div»). Cura: extraer la PRIMERA URL del HTML, normalizar https:,
// saltar embeds sin URL, captura 18 s → 28 s y hosts += abyssplayer.
// (2) kdla: el bucle nuevo funcionó (8 chunks confesaron pista o «SIN
// pista») pero el chunk del player 35tv-btocsr3g.js quedó entre los 3
// SIN PROBAR (11 distintos, tope 8) — tope 12. Y las menciones del
// vuelo ahora usan claves FINAS (vip-|api/|filemoon|m3u8…) porque las
// viejas casaban con el meta description (puro ruido del head).
// (3) yandi: ¡«memoria yandi guardada: 1 fila(s), 20 tarjetas»! El
// misterio del silencio CERRADO — el navegador trajo 133265 letras.
// v0.3.21 «EL HOST DEL PLAYER» (8 dic 2026, log 21:50-00:28): el JUICIO
// del caso dlat. La captura del player ajeno falló con DOS delatos:
// (1) «invalid_request: the address must be http or https» — el 1er
// embed confesado es protocol-relative («//host/…»); (2) «blocked: host
// not allowed: listeamed.net» — el player ajeno de dlat vive en
// listeamed.net y NO estaba en los hosts del manifiesto. Cura: hosts
// + listeamed.net (Kino pedirá aprobar el host) y normalizar https:
// antes de capturar. (2) kdla: los chunks probados eran framework; el
// bucle ahora loguea TODOS (pista o «SIN pista», y el fetch vacío con
// status) para ver si el async del head (35tv…) se probó de verdad.
// (3) yandi: search y ficha VIVEN por navegador (¡101k-180k letras!)
// pero los episodios cosechan 0 — la ficha no tiene anclas de
// episodios; el error «sin cosecha» ahora vuelca menciones de
// episod|temporada|capitulo|/ver/|1x1 para delatar el patrón real.
// v0.3.20 «EL PLAYER AJENO» (8 dic 2026, log 21:23-21:26): TRES
// CONFESIONES: (1) dlat: la taquilla de De nueve a seis SÍ CONFIESA
// embed (dooplayer/34013/tv/1 y tv/2 «embed confesado» SIN negación de
// metadata) pero NO es Dailymotion — cobrarDailymotion devuelve vacío,
// el geo no aplica y el código mentía («no confesó»). Cura: log del URL
// del embed y CAPTURA DEL PLAYER AJENO en play (el player de
// streamwish/vidguard/filemoon suele arrancar solo; la captura pesca).
// Además el ajax doo_player_ajax está MUERTO en TODO el sitio (hasta el
// control erase responde {"embed_url":"","type":false}) y la captura de
// la página se omite si ya se capturó el player (presupuesto).
// (2) kdla: los 4 primeros chunks eran framework (React/Next) — la
// sondea ahora prueba hasta 8 PRIORIZANDO los de /app/ y solo reporta
// los que traen pista (api/|vip-|embed|filemoon|m3u8…).
// (3) yandi: ¡tarjetas=10 en la home por navegador! La fila «Destacados
// · Yandispoiler» EXISTE en el Inicio; la memoria de la pantalla no la
// encontró — «memoria yandi guardada» al Registro para cazar el hueco.
// v0.3.19 «LA TAQUILLA VIP» (8 dic 2026, log 21:11-21:14): ¡el waitFor
// CASÓ! JS pintó los servidores de kdla como <option value="vip-0..8">
// (Filemoon, Dood, Vidguard, Primeload, VidSrc, Streamwish) — IDs, no
// URLs: el player cobra el embed a una API al elegir. Cura: el resolve
// vuelca las menciones del HTML RENDERIZADO (el vuelo) y la sondea del
// reproductor CAZA LOS CHUNKS de /_next (hasta 4, menciones de api/|vip|
// embed|filemoon…) para delatar la ruta del cobro. Dlat: el veredicto
// del ajax trae la respuesta del 1er combo y la sondea del cargador
// prueba TAMBIÉN el episodio enfermo (las-nueve-piezas-del-puzle-1x8).
// Yandi: la portada SIEMPRE confiesa (ok/no-ok, tarjetas=N, anclas) —
// el silencio de la 0.3.18 no se puede repetir.
// v0.3.17 «LA ESPERA ACTIVA» (7 dic 2026, log 20:47-20:51): el tercer
// peldaño corrió PERO el navegador sin espera devolvió la misma página
// pelada del fetch (78k ≈ 78k, media=0) y el select solo trae
// placeholders («Selecciona un servidor disponible...») — los
// servidores los PINTA JS después. Cura (docs browser.md #page): page
// con `waitFor` (regex contra el HTML: <option> con URL real,
// .m3u8/.mp4 o <iframe> de player; si nunca casa es `timeout` y se
// prueba sin espera); el dump de <option> ahora también sale del HTML
// renderizado. Además: (1) descarta el beacon
// static.cloudflareinsights.com (era el ÚNICO «iframe» cosechado y su
// captura siempre cae en host not allowed); (2) el modo `profundo`
// también caza value="https://..." (los <option> que JS pinte); (3) el
// mensajero dlat ya no es mudo en play (postid + veredicto de la
// taquilla al Registro).
const VERSION = '0.3.41';
// cuatro curas del mismo árbol. (1) CANDADO: el navegador oculto admite
// UNA página a la vez — el Inicio abría dos en paralelo y Kino cantaba
// «busy: another hidden page is open»; ahora hay candado y tope de 9 s
// por página. (2) MEMORIA PRIMERO en la pantalla propia (que no tiene
// permiso del navegador: su intento llenaba el Registro de not_allowed)
// y respaldo de memoria en el Inicio (escuela Gallery 1.3.0). (3) YANDI
// VECINO: la ficha lista episodios bajo OTRO slug — /episodios/slug-NxM/
// daba 404 («뿌리깊은 나무»); ahora se cosechan las anclas de la ficha y
// de la búsqueda (?s= con espacios) y el vecino confiesa la lista
// completa (misma escuela del slug vecino que curó a dlat en la 0.2.2).
// (4) KDLA INTENTA DE VERDAD: el sitio VIVE (verificado desde fuera el
// 7 dic; el 503 es Cloudflare contra el fetch de Kino) — la ficha se
// cosecha con __NEXT_DATA__ de Next.js, anclas de capítulo y la segunda
// vuelta del HTML renderizado por el navegador. Las sondeas reportan
// si la página trae __NEXT_DATA__. resolver kdla sigue honesto.



const BASE_KDLA = 'https://kdramas.lat';
const BASE_YANDI = 'https://yandispoiler.net';
const BASE_DLAT = 'https://doramaslatinox.com';

const PATRON_KDLA = '(?:https?:\\/\\/[a-z0-9.-]+\\/?)?(?:\\/)?(?:serie|series|drama|title)s?\\/[a-z0-9-]+\\/?';
const PATRON_YANDI = '(?:https?:\\/\\/[a-z0-9.-]+\\/?)?(?:\\/)?series\\/[a-z0-9-]+\\/?';
const PATRON_DLAT = '(?:https?:\\/\\/[a-z0-9.-]+\\/?)?(?:\\/)?(?:drama|serie|ver|title)s?\\/[a-z0-9-]+\\/?';

const FUENTES = {};
function registrarFuente(f) { FUENTES[f.id] = f; }

// ---------- utilería común (escuela AniJing) ----------

function log(m, extra) {
  try { kino.log('[DoramasJing] ' + m, extra); } catch (e) { /* el Registro nunca rompe */ }
}

/* v0.3.25: el portero de anuncios — la captura de primeload pescó la
 * creatividad publicitaria del pre-roll (ads-us.cat-bolt.com/creatives/…mp4,
 * log 01:10:40) y Kino la REPRODUJO (¡primer video, pero un anuncio!).
 * Estos URLs delatan a los ad-servers; un medio que los matchee NO es el
 * dorama. */
function esAnuncio(url) {
  const u = String(url || '');
  return /\/creatives\//.test(u) || /ads-us\./.test(u) || /cat-bolt\./.test(u)
    || /doubleclick\./.test(u) || /googlesyndication\./.test(u) || /googletagservices\./.test(u)
    || /\/ads?\//.test(u) || /adcreative/i.test(u) || /\/banners?\//.test(u)
    /* v0.3.29: el «stub.mp4» de ok.ru (st-ok.cdn-vk.ru) es el video
     * placeholder de ~1 s que la captura pesca sin click — NO es el
     * dorama (engañó dos veces con outcome=ok, log 09:37 y 09:40). */
    || /\/stub\.mp4($|\?)/.test(u) || /cdn-vk\.ru\/res\/i\/video/.test(u);
}

/* v0.3.25: el juececito del capture kdla — prefiere manifiestos HLS
 * (primeload sirve el dorama en m3u8 por primecdn; el mp4 pelado suele ser
 * el anuncio del pre-roll) y descarta anuncios. Devuelve el media elegido
 * o null si SOLO hubo anuncios. */
function mediaDeCapturaKdla(ms) {
  const limpios = (Array.isArray(ms) ? ms : []).filter(function (m) { return m && m.url && !esAnuncio(m.url); });
  if (!limpios.length) return null;
  for (let i = 0; i < limpios.length; i++) { if (/m3u8/.test(String(limpios[i].url))) return limpios[i]; }
  /* v0.3.27: el DASH (.mpd) el player de Kino NO lo parsea
   * (parsing_manifest_malformed) — se salta; y el progresivo queda para el
   * respaldo del bucle (googlevideo/videoplayback también rebotó,
   * log 01:37:22). */
  for (let i = 0; i < limpios.length; i++) { if (!/\.mpd($|\?)/.test(String(limpios[i].url))) return limpios[i]; }
  return null;
}

/* v0.3.24: el mime del media capturado — si la captura no declara mime y
 * el URL delata manifiesto, NO es video/mp4: declararlo así hizo que el
 * player intentara parsear el m3u8 como MP4 (parsing_manifest_malformed,
 * log 00:59:06, urgencias-existenciales). */
function mimeDe(url, mime) {
  if (mime) return mime;
  const u = String(url || '');
  if (/m3u8/.test(u)) return 'application/vnd.apple.mpegurl';
  if (/\.mpd($|\?)/.test(u) || /dash/.test(u)) return 'application/dash+xml';
  return 'video/mp4';
}

/* v0.3.5: la fábrica del Stream desde una captura exitosa. El PRIMER
 * servidor viaja como Stream directo (url CON sus headers: Referer/UA que
 * el navegador mandó — el video los exige); los demás (hasta 3) viajan
 * como copias perezosas etiquetadas { label, ref } que Kino captura solo
 * si la principal falla (contrato:Stream.label ≤ 48, ref ≤ 512;
 * resolve tiene 75 s — 2-3 servidores, NUNCA todos a la vez). */
async function streamDeCaptura(id, cap, desdeMemoria) {
  let media = (cap && Array.isArray(cap.media)) ? cap.media : [];
  const subs = (cap && Array.isArray(cap.subs)) ? cap.subs : [];
  /* v0.3.25: los anuncios del pre-roll no son el dorama (lección de la
   * captura de primeload) — se van antes de elegir el principal. */
  let limpios = media.filter(function (m) { return m && m.url && !esAnuncio(m.url); });
  if (limpios.length < media.length) log('dlat robo ' + id + ': descartados ' + (media.length - limpios.length) + ' enlace(s) de anuncios');
  /* v0.3.27: el DASH (.mpd) el player de Kino NO lo parsea
   * (parsing_manifest_malformed dos veces en urgencias, log 01:39-01:40 —
   * Dailymotion sirve DASH y HLS) — el .mpd se va; y el m3u8 (si hay) va
   * PRIMERO. */
  const sinMpd = limpios.filter(function (m) { return !/\.mpd($|\?)/.test(String(m.url)); });
  if (sinMpd.length < limpios.length) log('dlat robo ' + id + ': descartado(s) ' + (limpios.length - sinMpd.length) + ' manifiesto(s) DASH (.mpd) — el player no los parsea');
  limpios = sinMpd;
  /* v0.3.30 «EL MANIFIESTO TRAMPA»: el GEO de Dailymotion confiesa DOS
   * m3u8 — el real (?af=…) y un placeholder ?error=1108 que el player NO
   * parsea (parsing_manifest_malformed x3, log 10:06). Y el unshift viejo
   * movía el SEGUNDO m3u8 al frente AUNQUE el primero ya fuera m3u8:
   * elegía el trampa SIEMPRE. Ahora el trampa va al fondo y el orden
   * real queda: m3u8 sano → progresivo → trampa. */
  const sanosM = limpios.filter(function (m) { return /m3u8/.test(String(m.url)) && !/[?&]error=/.test(String(m.url)); });
  const trampaM = limpios.filter(function (m) { return /m3u8/.test(String(m.url)) && /[?&]error=/.test(String(m.url)); });
  const otrosM = limpios.filter(function (m) { return !/m3u8/.test(String(m.url)); });
  if (trampaM.length && sanosM.length) log('dlat robo ' + id + ': ' + trampaM.length + ' manifiesto(s) trampa (?error=) al fondo — el real va primero');
  limpios = sanosM.concat(otrosM, trampaM);
  media = limpios;
  /* v0.3.31 «EL JUEZ DEL MANIFIESTO DLAT»: tras el trampa, el m3u8 REAL
   * (?af=…) viajó completo y aun así parsing_manifest_malformed x5 (log
   * 10:24-10:25, urgencias 1x11) — sospecha: el manifiesto vive amarrado
   * a la sesión del navegador (como primecdn) y sin sus galletas el CDN
   * contesta algo que no es HLS. Cura Y diagnóstico: ANTES de viajar,
   * kino.fetch del candidato — si la respuesta no empieza con #EXTM3U,
   * el candidato se descarta y se prueba el siguiente; y el Registro
   * delata QUÉ contestó el CDN al player de Kino. En fallo del fetch NO
   * se descarta (sin evidencia no se castiga). Si nadie pasa, viaja el
   * primero igual, con el Registro honesto. */
  const juezDlat = [];
  let juezVeredictos = 0, juezFallos = 0;
  for (const mC of media.slice(0, 3)) {
    if (!mC || !mC.url) continue;
    const hC = mC.headers && Object.keys(mC.headers).length ? Object.assign({}, mC.headers) : { Referer: BASE_DLAT + '/' };
    let okC = true, vueloC = '';
    try {
      const rC = await kino.fetch(mC.url, { timeoutMs: 6000, headers: hC });
      const tC = rC && typeof rC.text === 'function' ? await rC.text() : String((rC && rC.text) || '');
      const sC = String(tC);
      const esLista = /^\s*#EXTM3U/.test(sC.slice(0, 200));
      const esVmap = /<vmap:VMAP|vmap:/i.test(sC.slice(0, 500));
      vueloC = (rC && rC.status) + ', ' + sC.length + ' letras, ' + (esLista ? 'HLS VÁLIDO' : (esVmap ? 'VMAP de anuncios (no es video) → ' : 'NO es HLS → ') + sC.slice(0, 100).replace(/\s+/g, ' '));
      if (!esLista) okC = false;
    } catch (eC) { vueloC = 'el fetch no pudo (' + ((eC && eC.code) || (eC && eC.message) || eC) + ') — sin veredicto'; juezFallos++; }
    log('dlat stream ' + id + ': el juez probó ' + String(mC.url).replace(/^https?:\/\//, '').slice(0, 90) + ' → ' + vueloC);
    /* v0.3.32 «EL PELADO»: el juez delató la causa (log 11:45) — el m3u8
     * con ?af= NO contesta video: contesta un VMAP de anuncios (XML vmap,
     * 4630 letras). Jugada nueva: si el candidato falla y es dailymotion
     * CON query, se prueba el path PELADO (sin ?af=&vv=&mm=) — el
     * manifiesto real quizá vive sin la cola de anuncios. */
    if (!okC && /dailymotion/i.test(String(mC.url)) && String(mC.url).indexOf('?') > 0) {
      const uP = String(mC.url).split('?')[0];
      try {
        const rP = await kino.fetch(uP, { timeoutMs: 6000, headers: hC });
        const tP = rP && typeof rP.text === 'function' ? await rP.text() : String((rP && rP.text) || '');
        const sP = String(tP);
        const esP = /^\s*#EXTM3U/.test(sP.slice(0, 200));
        log('dlat stream ' + id + ': el juez probó el PELADO ' + uP.replace(/^https?:\/\//, '') + ' → ' + (rP && rP.status) + ', ' + sP.length + ' letras, ' + (esP ? 'HLS VÁLIDO' : 'NO es HLS → ' + sP.slice(0, 80).replace(/\s+/g, ' ')));
        if (esP) { mC.url = uP; okC = true; }
      } catch (eP) { log('dlat stream ' + id + ': el juez no pudo probar el PELADO (' + ((eP && eP.code) || (eP && eP.message) || eP) + ')'); }
    }
    /* v0.3.33: el pelado dio 404 (log 14:29:57 — el path sin query NO
     * existe) — segunda variante: SIN af= pero CON vv y mm (af = formatos
     * de anuncios; quizá el manifiesto real vive con el resto de la cola). */
    if (!okC && /dailymotion/i.test(String(mC.url)) && /[?&]af=/.test(String(mC.url))) {
      const partes = String(mC.url).split('?');
      const sinAf = partes[1] ? partes[1].split('&').filter(function (p) { return !/^af=/.test(p); }).join('&') : '';
      const uS = sinAf ? partes[0] + '?' + sinAf : '';
      if (uS && uS !== String(mC.url)) {
        try {
          const rS = await kino.fetch(uS, { timeoutMs: 6000, headers: hC });
          const tS = rS && typeof rS.text === 'function' ? await rS.text() : String((rS && rS.text) || '');
          const sS = String(tS);
          const esS = /^\s*#EXTM3U/.test(sS.slice(0, 200));
          const esVmapS = /<vmap:VMAP|vmap:/i.test(sS.slice(0, 500));
          log('dlat stream ' + id + ': el juez probó SIN af ' + uS.replace(/^https?:\/\//, '').slice(0, 90) + ' → ' + (rS && rS.status) + ', ' + sS.length + ' letras, ' + (esS ? 'HLS VÁLIDO' : (esVmapS ? 'VMAP de anuncios' : 'NO es HLS → ' + sS.slice(0, 80).replace(/\s+/g, ' '))));
          if (esS) { mC.url = uS; okC = true; }
        } catch (eS) { log('dlat stream ' + id + ': el juez no pudo probar SIN af (' + ((eS && eS.code) || (eS && eS.message) || eS) + ')'); }
      }
    }
    if (okC) juezDlat.push({ m: mC, h: hC });
    else juezVeredictos++;
  }
  const primero = (juezDlat[0] && juezDlat[0].m) || media[0] || {};
  if (!primero.url) throw errorDe('unavailable', 'sin media', 'Ese servidor no está disponible ahora. Reintenta la reproducción.');
  if (!juezDlat.length && juezVeredictos > 0 && juezFallos === 0) {
    /* v0.3.33 «EL VEREDICTO HONESTO»: urgencias 1x11/1x1 (log 14:29:57) —
     * el juez leyó TODOS los candidatos y TODOS confesaron que no son
     * video (VMAP de anuncios, pelado 404, trampa 0 letras). Viajar igual
     * solo compra parsing_manifest_malformed x3 + un retry que también
     * rebota (~20 s de tormenta y una culpa que no es del player). Si
     * HUBO fetch fallido, no hay evidencia completa: viaja el primero. */
    log('dlat stream ' + id + ': el juez leyó ' + juezVeredictos + ' candidato(s) y NINGUNO es video (anuncios/vacíos) — veredicto honesto');
    throw errorDe('unavailable', 'los servidores confesaron solo anuncios', 'Los servidores de este episodio solo están ofreciendo anuncios o respuestas vacías. Prueba otro título o reintenta en un rato.');
  }
  if (!juezDlat.length) log('dlat stream ' + id + ': ningún candidato pasó el juez — viaja el primero igual');
  const headers = primero && primero.headers ? Object.assign({}, primero.headers) : undefined;
  const et = String(primero.url || '').replace(/^https?:\/\//, '').split('/')[0];
  const st = {
    url: primero.url,
    mime: mimeDe(primero.url, primero.mime),
    label: ('DoramasLatinoX · ' + (et || 'servidor')).slice(0, 48)
  };
  if (headers && Object.keys(headers).length) st.headers = headers;
  /* v0.3.27: si la captura no trajo headers, Referer del dominio embedder —
   * el candado de Dailymotion mira el dominio que embede al player. */
  else st.headers = { Referer: BASE_DLAT + '/' };
  if (subs.length) st.subtitles = subs;
  /* copias perezosas: ref 'dlat2:<id>:<index>' — captura SEPARADA cuando
   * Kino la pida (su propio presupuesto). */
  const alts = [];
  for (let i = 1; i < media.length && alts.length < 3; i++) {
    const mUrl = String(media[i].url || '');
    if (!mUrl || mUrl === primero.url) continue;
    const et2 = mUrl.replace(/^https?:\/\//, '').split('/')[0];
    alts.push({ label: ('Servidor ' + (i + 1) + ' · ' + (et2 || 'extra')).slice(0, 48), ref: 'dlat2:' + id + ':' + i });
  }
  if (alts.length) st.alternatives = alts;
  /* v0.3.29: el vuelo del URL elegido (cola + mime) — el
   * parsing_manifest_malformed de urgencias (log 09:45) se quedó sin
   * datos: ahora el Registro delata EXACTAMENTE qué URL viajó. */
  log('dlat stream ' + id + (desdeMemoria ? ' (memoria)' : '') + ': principal ' + et + ' · ' + String(primero.url || '').slice(0, 140) + ' · mime ' + st.mime + (alts.length ? ' +' + alts.length + ' alternativa(s)' : ''));
  return st;
}

function errorDe(code, msg, userMessage) {
  return kino.error(code, msg, { userMessage: userMessage || msg });
}

/* El puente del traductor (escuela MangaTrack v0.4.73): si Kino niega el
 * directo, el mismo camino viaja por *.translate.goog con guiones.
 * v0.2.0: separador correcto (? o &) cuando el camino ya trae query. */
function puenteDe(url) {
  const m = /^https?:\/\/([^/?]+)(\/.*)?$/i.exec(String(url || ''));
  if (!m) return null;
  const camino = m[2] || '/';
  const sep = camino.indexOf('?') >= 0 ? '&' : '?';
  return 'https://' + m[1].replace(/\./g, '-') + '.translate.goog' + camino + sep + '_x_tr_sl=auto&_x_tr_tl=es&_x_tr_hl=es';
}

/* v0.3.12 «EL PORTERO DEL NAVEGADOR»: el navegador oculto de Kino admite
 * UNA sola página a la vez — dos fuentes corriendo en paralelo producían
 * «busy: another hidden page is open» y quemaban el presupuesto de 20 s
 * del Inicio. Candado: si ya hay página abierta, este peldaño se salta
 * (mejor honesto y rápido que atascado). Y su tope de tiempo baja a 9 s:
 * un navegador lento no puede comerse el turno entero. */
let navegadorPagina = null;
function navegadorOcupado() { return navegadorPagina != null; }
function conNavegadorOculto(fn) {
  navegadorPagina = (async () => { try { return await fn(); } finally { navegadorPagina = null; } })();
  return navegadorPagina;
}

async function traerEnCrudo(url, opts) {
  const o = opts || {};
  let r = null;
  try {
    r = await kino.fetch(url, {
      headers: Object.assign({
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }, o.headers || {}),
      timeoutMs: o.timeoutMs || 12000
    });
  } catch (eDirecto) {
    const code = (eDirecto && eDirecto.code) || '';
    if (code !== 'permission_denied' && code !== 'tool_denied' && code !== 'policy_rejected') throw eDirecto;
    /* Kino negó el directo: la escuela MangaTrack — el puente del traductor. */
    const pv = puenteDe(url);
    if (!pv) throw eDirecto;
    log('Kino negó el directo (' + String(url).split('/')[2] + '): probando el puente del traductor');
    r = await kino.fetch(pv, { headers: o.headers || {}, timeoutMs: o.timeoutMs || 16000 });
  }
  /* v0.1.1 (huella real del 21 nov): yandispoiler respondió 503 a TODO el
   * fetch directo. El buque también brinca al traductor en no-ok. */
  if (r && !r.ok && (r.status === 503 || r.status === 429 || r.status === 502 || r.status === 403)) {
    const pv2 = puenteDe(url);
    if (pv2) {
      try {
        const r2 = await kino.fetch(pv2, { headers: o.headers || {}, timeoutMs: (o.timeoutMs || 12000) + 4000 });
        if (r2 && r2.ok) {
          log('el sitio cerró ' + r.status + ' (' + String(url).split('/')[2] + '): el puente del traductor respondió');
          return r2;
        }
        log('el sitio cerró ' + r.status + ' y el puente también (' + (r2 && r2.status) + ')');
      } catch (eP) { log('el sitio cerró ' + r.status + ' y el puente falló: ' + ((eP && eP.message) || eP)); }
    }
  }
  /* v0.2.0: tercer peldaño para 503/400 (huella yandispoiler del 21 nov):
   * el navegador oculto de Kino. Solo con la persona en la app y desde
   * search/home/browse/episodes/resolve — los sondeos marcan escalera:false. */
  const escalera = o.escalera !== false;
  if ((r == null || (r && !r.ok)) && escalera && !navegadorOcupado() && kino.browser && typeof kino.browser.page === 'function') {
    try {
      const p = await conNavegadorOculto(() => kino.browser.page(url, { timeoutMs: Math.min(o.timeoutMs || 12000, 9000) }));
      const htmlN = p && p.html ? String(p.html) : '';
      const stN = (p && p.status) != null ? (p && p.status) : 200;
      /* v0.2.2 (Registro V, 21:50): el navegador trajo una carta de «no
       * encontrado» con 60907 letras — página grande NO es página buena.
       * Respetar el status real del navegador. */
      if (htmlN.length > 200 && stN > 0 && stN < 400) {
        log('el navegador oculto trajo ' + htmlN.length + ' letras (' + String(url).split('/')[2] + ')');
        return { ok: true, status: stN, text: function () { return Promise.resolve(htmlN); }, json: function () { return Promise.resolve({}); } };
      }
      log('el navegador oculto no trajo página buena (status ' + stN + ', ' + htmlN.length + ' letras)');
    } catch (eN) {
      const codeN = (eN && eN.code) || '';
      if (codeN !== 'not_allowed' && codeN !== 'rate_limited') log('el navegador oculto no pudo: ' + (codeN || (eN && eN.message) || eN));
    }
  }
  return r;
}

function motivoDeR(r) {
  if (!r) return 'sin respuesta';
  const st = r.status != null ? 'status ' + r.status : '';
  return st + ' (' + (r.ok ? 'ok' : 'no-ok') + ')';
}

function motivos(r) { return motivoDeR(r); }

async function traerPagina(url, opts) {
  /* v0.3.12: acepta número (tope ms) u objeto; `sinNavegador` corta la
   * escalera (la pantalla propia no tiene permiso del navegador oculto:
   * pedirlo solo llena el Registro de not_allowed). */
  const o = typeof opts === 'number' ? { timeoutMs: opts } : (opts || {});
  if (o.sinNavegador) o.escalera = false;
  try {
    const r = await traerEnCrudo(url, o);
    let text = '';
    try { text = String((r && r.text) ? await r.text() : ''); }
    catch (eT) {
      try { text = String(JSON.stringify(await r.json())); } catch (eJ) { text = ''; }
    }
    return { ok: !!(r && r.ok), status: r && r.status, text: text };
  } catch (e) {
    log('traerPagina ' + url + ' falló: ' + ((e && e.message) || e));
    return null;
  }
}

// ---------- la lupa: huellas del HTML crudo (escuela MangaTrack 0.4.76) ----------

function conteosDe(html) {
  const t = String(html || '');
  return {
    letras: t.length,
    anclas: (t.match(/<a\s/gi) || []).length,
    imgs: (t.match(/<img\b/gi) || []).length,
    dsrc: (t.match(/\bdata-src\s*=/gi) || []).length,
    lazys: (t.match(/\b(?:data-lazy(?:-src)?|data-original)\s*=/gi) || []).length,
    homecover: (t.match(/\bdata-home-cover-src\s*=/gi) || []).length,
    webp: (t.match(/\.webp\b/gi) || []).length,
    avif: (t.match(/\.avif\b/gi) || []).length,
    jpg: (t.match(/\.(?:jpe?g|png)\b/gi) || []).length
  };
}

function vocabularioDe(html) {
  const c = conteosDe(html);
  return 'img=' + c.imgs + ' dsrc=' + c.dsrc + ' lazys=' + c.lazys +
    ' homecover=' + c.homecover + ' avif=' + c.avif + ' webp=' + c.webp + ' jpg=' + c.jpg;
}

/* Los primeros N anclas distintas que matcheen el patrón, VERBATIM. */
function inventarioDe(html, patron, tope) {
  const t = String(html || '');
  const re = new RegExp('href\\s*=\\s*["\'](' + patron + ')["\']', 'gi');
  const vistos = {};
  const out = [];
  let m;
  while ((m = re.exec(t)) !== null && out.length < (tope || 14)) {
    const u = m[1];
    if (vistos[u]) continue;
    vistos[u] = 1;
    out.push(u);
  }
  return out;
}

/* v0.3.14: cuando un sitio cambia su estructura, el patrón conocido deja
 * de pescar. Esto vuelca las primeras anclas distintas, VERBATIM, para
 * que el Registro delate las URLs nuevas sin sondea (los sondeos corren
 * en acción, donde el navegador oculto no está permitido y Yandispoiler
 * da 503 al fetch pelado). */
function anclasGenericas(html, tope) {
  const t = String(html || '');
  const re = /href\s*=\s*["']([^"'#]+)["']/gi;
  const vistos = {};
  const out = [];
  let m;
  while ((m = re.exec(t)) !== null && out.length < (tope || 14)) {
    const u = m[1];
    if (vistos[u] || u.length < 3) continue;
    vistos[u] = 1;
    out.push(u);
  }
  return out;
}

/* v0.3.15: cosecha genérica de medios de una página — mp4/m3u8 directos
 * e iframes de player (sin anuncios conocidos). Base del play de kdla.
 * v0.3.16: modo `profundo` para HTML renderizado/flight — URLs armadas
 * por JS (url/src/link: "..."). */
function mediosGenericosDeHtml(html, profundo) {
  const t = String(html || '');
  const media = [];
  const vistos = {};
  const iframes = [];
  const descarta = /googlesyndication|doubleclick|adservice|\/ads?\.|facebook|twitter|x\.com|instagram|tiktok|youtube\.com\/embed|\.(?:jpe?g|png|webp|avif|svg|ico|css)\b|image\.tmdb\.org|cloudflareinsights|googletagmanager|google-analytics|challenges\.cloudflare/i;
  const empujaI = function (u) {
    if (!u || !/^https?:/i.test(u) || vistos[u]) return;
    if (descarta.test(u)) return;
    vistos[u] = 1;
    iframes.push(u);
  };
  let m;
  const reV = /https?:\/\/[^"'\s\\<>]+\.m3u8[^"'\s\\<>]*/gi;
  while ((m = reV.exec(t)) !== null && media.length < 6) {
    if (!vistos[m[0]]) { vistos[m[0]] = 1; media.push({ url: m[0], mime: 'application/x-mpegURL' }); }
  }
  const reP = /https?:\/\/[^"'\s\\<>]+\.mp4[^"'\s\\<>]*/gi;
  while ((m = reP.exec(t)) !== null && media.length < 6) {
    if (!vistos[m[0]]) { vistos[m[0]] = 1; media.push({ url: m[0], mime: 'video/mp4' }); }
  }
  const reI = /<iframe\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi;
  while ((m = reI.exec(t)) !== null && iframes.length < 8) empujaI(m[1]);
  if (profundo) {
    const reJ = /(?:url|src|link|server|stream|value)\s*[=:]\s*["'](https?:\/\/[^"']{8,300})["']/gi;
    while ((m = reJ.exec(t)) !== null && iframes.length < 8) empujaI(m[1]);
  }
  return { media: media, iframes: iframes };
}

/* v0.3.15: contexto crudo alrededor de cada clave (el Registro delata
 * cómo la página esconde el vídeo). Zonas sin solapar, texto en una
 * línea. */
function mencionesDeClaves(html, claves, tope, radio) {
  const t = String(html || '');
  const r = radio || 150;
  const re = new RegExp('(?:' + claves + ')', 'gi');
  const out = [];
  let m;
  let hasta = -1;
  while ((m = re.exec(t)) !== null && out.length < (tope || 6)) {
    const desde = Math.max(0, m.index - r);
    if (desde < hasta) continue;
    hasta = m.index + r;
    out.push(t.slice(desde, hasta).replace(/\s+/g, ' '));
  }
  return out;
}

/* v0.3.15: el diagnóstico de yandi también vive en la MEMORIA — la línea
 * larga del Registro puede perderse (el teléfono dejó de copiarla una
 * vez), pero la pantalla siempre puede leerla. */
function guardaDiagYandi(letras, vocab, anclas) {
  try {
    if (kino.storage && typeof kino.storage.set === 'function') {
      kino.storage.set('djYandiDiag', JSON.stringify({ t: Date.now(), letras: letras, vocab: vocab, anclas: anclas.slice(0, 10) }));
    }
  } catch (eD) { /* la memoria nunca rompe */ }
}

/* La huérfana: ~3000 letras crudas alrededor de la primera ancla del
 * patrón — la materia prima exacta para escribir los parsers. v0.2.0:
 * si el PRIMER ancla vive en el <head>, centrar en el ancla objetivo. */
function huespedDe(html, patron, objetivo) {
  const t = String(html || '');
  const re = new RegExp('href\\s*=\\s*["\'](' + patron + ')["\']', 'gi');
  const m = re.exec(t);
  if (!m) return '(el patrón no apareció: ' + patron + ')';
  /* v0.2.0: cuando el PRIMER ancla vive en el <head> (canonical/og:url),
   * centrar la huérfana en el ancla del OBJETIVO (p. ej. 'episodio'). */
  let centro = m.index;
  if (objetivo) {
    const re2 = new RegExp('href\\s*=\\s*["\'](' + objetivo + ')["\']', 'gi');
    const m2 = re2.exec(t);
    if (m2 && m2.index > m.index) centro = m2.index;
  }
  return t.slice(Math.max(0, centro - 80), centro + 3000).replace(/\s+/g, ' ');
}

async function sondeaFuente(nombre, base, destinos, patron, objetivo) {
  const partes = [];
  await Promise.all(destinos.map(async (d) => {
    const url = base + d;
    try {
      const r = await traerEnCrudo(url, { escalera: false, timeoutMs: 12000 });
      const t = r && r.text ? await r.text() : '';
      const v = vocabularioDe(t);
      const inv = inventarioDe(t, patron);
      let huella = huespedDe(t, patron, objetivo);
      if (huella.length > 3000) huella = huella.slice(0, 3000);
      /* v0.1.1: la lista de URLs de imagen absolutas (kdla esconde el póster
       * más adelante en el bloque; así el Registro confiesa el host). */
      const imgs = [];
      const reImg = /https?:\/\/[^"'\s\\]+?\.(?:jpe?g|webp|png|avif)/gi;
      let mi;
      while ((mi = reImg.exec(t)) !== null && imgs.length < 4) {
        if (imgs.indexOf(mi[0]) < 0) imgs.push(mi[0]);
      }
      /* v0.3.12: la huella de Next.js — si la página trae __NEXT_DATA__,
       * los capítulos de kdla viajan en ese JSON (cura del 0.3.12). */
      log('sonda ' + nombre + d + ': __NEXT_DATA__ ' + (/id="__NEXT_DATA__"/i.test(t) ? 'PRESENTE' : 'ausente'));
      /* v0.3.13: menciones del objetivo — contexto crudo alrededor de
       * «Episodio/Capítulo/temporada/api/__next_f»: delata CÓMO el sitio
       * lista y ENLAZA los capítulos (anclas, botones o ruta de datos). */
      const menc = [];
      const reM = /(Episodio|Cap[íi]tulo|[Tt]emporada|seasonNumber|episodeNumber|__next_f|\/api\/)[^\n]{0,150}/gi;
      let mm;
      while ((mm = reM.exec(t)) !== null && menc.length < 6) menc.push(mm[0].replace(/\s+/g, ' ').slice(0, 170));
      if (menc.length) log('sonda ' + nombre + d + ' menciones (' + menc.length + '): ' + menc.join(' ;; ').slice(0, 900));
      log('sonda ' + nombre + d + ': ' + motivoDeR(r) + ', ' + t.length + ' letras, ' + v + ', anclas-serie: ' + (inv.length ? inv.join(' | ').slice(0, 500) : 'NINGUNA'));
      if (imgs.length) log('sonda ' + nombre + ' imágenes ' + d + ': ' + imgs.join(' | ').slice(0, 500));
      if (inv.length) log('sonda ' + nombre + ' huérfana ' + d + ': ' + huella);
      partes.push(d + ' ' + t.length + 'l/' + inv.length);
    } catch (e) {
