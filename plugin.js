// DoramasJing — doramas en español (latino y subtitulado) para Kino:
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
const VERSION = '0.3.40';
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
      log('sonda ' + nombre + d + ' FALLO: ' + ((e && e.message) || String(e)));
      partes.push(d + ' FALLO');
    }
  }));
  return 'Sondeo ' + nombre + ': ' + partes.join(' · ') + '. Mándame el Registro (Ajustes ▸ Registro de DoramasJing) y afino los parsers con datos reales.';
}

// ---------- parsers generosos (v0.1: mejor esfuerzo documentado) ----------

function limpio(s) {
  return String(s || '').replace(/<[^>]*>/g, ' ').replace(/&[a-zA-Z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
}

function absoluta(u, origen) {
  const t = String(u || '').trim();
  if (!t || t.charAt(0) === '#') return '';
  if (/^https?:\/\//i.test(t)) return t;
  if (/^\/\//.test(t)) return 'https:' + t;
  if (/^data:/i.test(t)) return '';
  return (origen || '') + t;
}

/* La cara de un bloque, con el vocabulario del 21 nov (MangaTrack 0.4.77
 * incluido: data-home-cover-src antes que src, y el guardia anti data:). */
function caraDe(bloque, origen) {
  const t = String(bloque || '');
  const intentos = [
    /\bdata-src\s*=\s*["']([^"']+)["']/i,
    /\bdata-lazy-src\s*=\s*["']([^"']+)["']/i,
    /\b(?:data-lazy|data-original)\s*=\s*["']([^"']+)["']/i,
    /\bdata-home-cover-src\s*=\s*["']([^"']+)["']/i,
    /\b(?:data-srcset|srcset)\s*=\s*["']([^"'\s,]+)[^"']*["']/i,
    /\bsrc\s*=\s*["']([^"']+)["']/i
  ];
  for (let i = 0; i < intentos.length; i++) {
    const m = intentos[i].exec(t);
    /* v0.2.0: los srcSet codificados de Next.js traman 'url=https%3A…' con
     * la base pegada por absoluta(): NO son URLs. Se saltan aquí CRUDOS y
     * los gana urlDeSrcSet al final de la cadena. */
    if (m && m[1] && /^url=/.test(m[1])) continue;
    const u = m ? absoluta(m[1], origen) : '';
    if (u && u.indexOf('data:') !== 0) return u;
  }
  const bg = /background(?:-image)?\s*:\s*url\((['"]?)([^'")]+)/i.exec(t);
  const bgU = bg ? absoluta(bg[2], origen) : '';
  /* v0.2.2: el marcador difuminado de kdla es un data: conjunto — nunca gana. */
  return bgU && bgU.indexOf('data:') !== 0 ? bgU : '';
}

function slugATitulo(slug) {
  return String(slug || '').replace(/[-_]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }).trim();
}

/* Prefijos de camino que el patrón puede arrastrar: se quitan para que
 * el slug sea LIMPIO y cada fuente reconstruya su ficha a SU gusto. */
function valijaSlug(slug) {
  return String(slug || '')
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/^\//, '')
    .replace(/^(?:doramas-online|serie|series|drama|doramas|dorama|title|ver|temporadas?|episodios|tvshows|movies|peliculas?|shows)\//i, '')
    .replace(/\/+$/, '');
}

function prefijoNombre(p) {
  return p === 'kdla' ? 'Kdramas.lat' : p === 'dyt' ? 'DoramasYT' : p === 'dfx' ? 'Doramasflix' : p === 'den' ? 'DoramasEnLatino' : 'DoramasJing';
}

/* v0.1.1 (huella kdla): los pósters viajan como URL absoluta jpg/webp más
 * adelante del bloque (Next.js con marcador data:). Rescate generoso. */
function primeraImagenDe(t) {
  const m = /https?:\/\/[^"'\s\\]+?\.(?:jpe?g|webp|png|avif)/i.exec(String(t || ''));
  return m ? m[0] : '';
}

/* v0.2.0 (huella kdla): el póster del bloque viaja CODIFICADO en el
 * srcSet de Next.js — url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2F...jpg */
function urlDeSrcSet(t) {
  const m = /url=(https?%3A%2F%2F[^&"'\s]+)/i.exec(String(t || ''));
  if (!m) return '';
  try { return decodeURIComponent(m[1]); } catch (e) { return ''; }
}

/* La tarjeta genérica: anclas del patrón del sitio + cara atrás/adelante
 * (ventana de 1500 letras, escuela 0.6.2 de AniJing) + idioma por texto. */
function tarjetasDe(html, origen, patron, prefijo) {
  const t = String(html || '');
  const re = new RegExp('href\\s*=\\s*["\'](' + patron + ')["\']', 'gi');
  const marcas = [];
  let m;
  while ((m = re.exec(t)) !== null) marcas.push({ slug: valijaSlug(m[1]), at: m.index, fin: re.lastIndex });
  const out = [];
  const vistos = {};
  for (let i = 0; i < marcas.length && out.length < 30; i++) {
    const slug = marcas[i].slug;
    if (!slug || vistos[slug]) continue;
    vistos[slug] = 1;
    const desde = marcas[i].at;
    const hasta = i + 1 < marcas.length ? marcas[i + 1].at : Math.min(t.length, desde + 2500);
    /* v0.3.37: antes la ventana quedaba VACÍA siempre (fin > desde → slice
     * invertido) y las fuentes con póster ANTES del ancla (den) nacían ciegas.
     * Ahora sí mira atrás, recortando en el cierre del artículo previo para
     * no robarle la cara a la tarjeta vecina. */
    let antes = t.slice(Math.max(0, desde - 1500), desde);
    const corteAntes = Math.max(antes.lastIndexOf('</article>'), antes.lastIndexOf('</li>'));
    if (corteAntes >= 0) antes = antes.slice(corteAntes);
    const trozo = t.slice(desde, hasta);
    /* v0.2.2 (Registro V, pósters kdla vacíos en el Inicio): el srcSet de
     * kdla viaja como proxy /_next/image?url=<tmdb codificada> — el
     * decodificador gana ANTES que caraDe (que cae en el proxy o en el
     * marcador data:), para entregar la TMDB limpia y P334. */
    const poster = urlDeSrcSet(trozo) || urlDeSrcSet(antes) || caraDe(trozo, origen) || caraDe(antes, origen) || primeraImagenDe(trozo) || primeraImagenDe(antes);
    const tituloM = /<h[1-6]\b[^>]*>([\s\S]{2,200}?)<\/h[1-6]>/i.exec(trozo) ||
      /(?:title|aria-label)\s*=\s*["']([^"']{2,200})["']/i.exec(trozo) ||
      /<strong\b[^>]*>([\s\S]{2,200}?)<\/strong>/i.exec(trozo);
    const titulo = (tituloM ? limpio(tituloM[2] || tituloM[1]) : '') || slugATitulo(slug);
    const zona = limpio(antes.slice(-200) + ' ' + trozo.slice(0, 400)).toLowerCase();
    const badges = [];
    if (/latino|doblado|\bdub\b/.test(zona)) badges.push('Latino');
    if (/sub\s*(?:espa|titul)|subtitulado|\bsub\b/.test(zona)) badges.push('Sub');
    if (!badges.length && /espa[ñn]ol/.test(zona)) badges.push('Español');
    const anhoM = /\b(19\d{2}|20\d{2})\b/.exec(trozo);
    const item = {
      /* v0.3.37 «el pasaporte sin barras»: el contrato de Kino exige
       * ^[A-Za-z0-9._~-]{1,128}$ para el id. dyt/dfx/den traían barras
       * (dorama/..., tvshows/...) y Kino descartaba las tarjetas: Inicio
       * vacío. Sanitizar el id SIEMPRE, sin tocar el ref. */
      id: (prefijo + '-' + slug).replace(/[^A-Za-z0-9._~-]/g, '-'),
      ref: prefijo + ':' + slug,
      title: titulo.slice(0, 200),
      kind: 'series',
      badges: badges.concat([prefijoNombre(prefijo)]).slice(0, 2)
    };
    if (poster) item.poster = poster;
    if (anhoM) item.year = anhoM[1];
    out.push(item);
  }
  return out;
}

/* La ficha genérica (título, og:description, og:image, año). */
function infoDePaginaSerie(html, slug, nombre, origen) {
  const t = String(html || '');
  const hM = /<h1\b[^>]*>([\s\S]{2,200}?)<\/h1>/i.exec(t);
  const ogM = /<meta\s+property=["']og:title["']\s+content=["']([^"']{2,200})["']/i.exec(t);
  const titulo = (hM ? limpio(hM[1]) : '')
    || (ogM ? limpio(ogM[1]).replace(/\s*\|\s*[^|]+$/, '').trim() : '')
    || slugATitulo(slug);
  const dM = /<meta\s+name=["']description["']\s+content=["']([^"']{20,600})["']/i.exec(t);
  const ogD = /<meta\s+property=["']og:description["']\s+content=["']([^"']{20,600})["']/i.exec(t);
  const descM = dM || ogD || /(?:sinopsis|description|resumen)[^>]*>([\s\S]{40,600}?)</i.exec(t);
  /* v0.3.3 (capturas 19:26): kdla mostraba «2000» — el PRIMER año del HTML
   * puede ser ajeno (scripts de la cabeza). Ahora se busca DESPUÉS del
   * título propio y dentro de la ventana del cuerpo. */
  const posTitulo = (() => {
    const i1 = t.indexOf('<h1');
    const i2 = t.indexOf('og:title');
    const presentes = [i1, i2].filter((x) => x >= 0);
    return presentes.length ? Math.min.apply(null, presentes) : 0;
  })();
  const anhoM = /\b(?:19|20)\d{2}\b/.exec(t.slice(posTitulo, posTitulo + 8000));
  const caraM = /<meta\s+(?:property|name)=["']og:image["']\s+content=["']([^"']+)["']/i.exec(t);
  const info = {
    title: titulo,
    description: descM ? limpio(descM[1]).slice(0, 500) : '',
    year: anhoM ? anhoM[0] : null,
    badges: [nombre]
  };
  /* v0.2.0 (huellas): el póster real es de image.tmdb.org en kdla y dlat;
   * en dlat el og:image es el logo del sitio, así que TMDB gana. */
  const tmM = /https:\/\/image\.tmdb\.org\/t\/p\/[^"'\s\\]+/.exec(t);
  const poster = tmM ? absoluta(tmM[0], origen) : (caraM ? absoluta(caraM[1], origen) : caraDe(primerBloqueConImagen(t), origen)) || urlDeSrcSet(t);
  if (poster) info.poster = poster;
  return info;
}

function primerBloqueConImagen(html) {
  const m = /<img\b[^>]*>/i.exec(String(html || ''));
  return m ? m[0] : '';
}

/* v0.3.12 «LA FICHA CONFIESA SUS CAPÍTULOS»: kdla es Next.js — el listado
 * viaja por JavaScript, pero el HTML renderizado (el navegador oculto lo
 * trae entero: el Inicio ya lo abre) suele contener el JSON __NEXT_DATA__
 * y/o anclas de capítulo. Cosecha en dos frentes:
 *   1) __NEXT_DATA__ embebido: caminar el árbol buscando objetos con
 *      pinta de episodio (episode/number + season) — la forma TMDB.
 *   2) anclas /capitulo|/episodio|/ver/... con NxM o número final.
 * Si nada aparece: [] y el mensaje honesto de siempre. */
function kdlaEpisodiosDeHtml(t) {
  const html = String(t || '');
  const eps = [];
  const vistos = {};
  function empuja(temp, num, ref, title) {
    if (!Number.isFinite(temp) || !Number.isFinite(num) || temp < 0 || num <= 0) return;
    const clave = temp + 'x' + num;
    if (vistos[clave]) return;
    vistos[clave] = 1;
    eps.push({ season: temp, number: num, ref: 'kdla:' + ref, title: (title ? String(title).slice(0, 120) : 'Episodio ' + num) });
  }
  /* 1) __NEXT_DATA__ */
  const mN = /<script[^>]+id="__NEXT_DATA__"[^>]*>([\s\S]+?)<\/script>/i.exec(html);
  if (mN) {
    try {
      const j = JSON.parse(mN[1]);
      const hallados = [];
      (function camina(n, prof, tempCtx) {
        if (!n || prof > 14 || hallados.length > 400) return;
        if (Array.isArray(n)) { for (const x of n) camina(x, prof + 1, tempCtx); return; }
        if (typeof n === 'object') {
          /* v0.3.12: la temporada puede vivir en la TEMPORADA que contiene
           * los episodios (no en cada episodio) — heredarla al bajar. */
          let ctx = tempCtx;
          const tempPropia = n.season_number != null ? n.season_number : (n.season != null ? n.season : (n.seasonNumber != null ? n.seasonNumber : null));
          if (tempPropia != null) ctx = Number(tempPropia);
          const numEp = n.episode_number != null ? n.episode_number : (n.number != null ? n.number : (n.episode != null ? n.episode : null));
          if (numEp != null && (typeof numEp === 'number' || /^\d+$/.test(String(numEp)))) {
            const numN = Number(numEp);
            /* el «number» de una SERIE (1) no es un episodio: solo vale
             * acompañado de pinta de episodio o de temporada heredada */
            const pinta = n.episode_number != null || n.episode != null || ctx != null;
            if (pinta) hallados.push({ temp: ctx != null ? ctx : 1, num: numN, titulo: n.title || n.name || '' });
          }
          for (const k of Object.keys(n)) camina(n[k], prof + 1, ctx);
        }
      })(j, 0, null);
      for (const h of hallados) empuja(h.temp, h.num, h.temp + 'x' + h.num, h.titulo);
      if (hallados.length) log('kdla episodios: __NEXT_DATA__ confesó ' + hallados.length + ' candidatos (' + eps.length + ' válidos)');
    } catch (eJ) { log('kdla episodios: __NEXT_DATA__ presente pero no parseó: ' + ((eJ && eJ.message) || eJ)); }
  }
  /* 2) vuelo RSC de App Router (self.__next_f.push): los datos de la
   * página viajan como strings escapados; unirlos y cazar pares
   * seasonNumber/episodeNumber. */
  if (!eps.length) {
    const trozos = [];
    const reF = /self\.__next_f\.push\(\s*\[1,\s*"((?:[^"\\]|\\.)*)"\s*\]\)/g;
    let mf;
    while ((mf = reF.exec(html)) !== null && trozos.length < 500) trozos.push(mf[1]);
    if (trozos.length) {
      try {
        /* el vuelo puede traer escapes que JSON pelado no traga (\\',
         * controles): si JSON.parse se atraganta, des-escape tolerante
         * — para el REGEX basta con devolver \" a comillas. */
        let vuelo;
        try { vuelo = JSON.parse('"' + trozos.join('') + '"'); }
        catch (eJ2) { vuelo = trozos.join('').replace(/\\"/g, '"'); }
        let tempCtx = 1;
        const reV = /"(seasonNumber|episodeNumber|season|episode)"\s*:\s*(\d+)/g;
        let mv;
        while ((mv = reV.exec(vuelo)) !== null && eps.length < 300) {
          if (mv[1] === 'seasonNumber' || mv[1] === 'season') { tempCtx = parseInt(mv[2], 10) || 1; continue; }
          empuja(tempCtx, parseInt(mv[2], 10), tempCtx + 'x' + mv[2], 'Episodio ' + mv[2]);
        }
        if (eps.length) log('kdla episodios: el vuelo __next_f confesó ' + eps.length + ' episodios (temporada ' + tempCtx + ' al corte)');
      } catch (eV) { log('kdla episodios: el vuelo __next_f presente (' + trozos.length + ' trozos) pero no parseó: ' + ((eV && eV.message) || eV)); }
    }
  }
  /* 3) la lista RENDERIZADA: cada nodo de texto «Episodio N» o «Capítulo N»
   * (a veces con comentarios de React entre medio, p. ej.
   * «Episodio<!-- --> <!-- -->1»). No se empareja <a>…</a> con una ventana
   * fija: el contenido de cada ancla lleva póster con srcSet de Next.js y
   * pasa de 300 letras, así que se localiza el TEXTO y se busca HACIA
   * ATRÁS la última ancla con href que lo envuelve. */
  if (!eps.length) {
    let tempCtx = 1;
    const reE = /(?:Temporada|Season)\s*(\d+)|(?:Episodio|Cap[íi]tulo)(?:\s|<!--[\s\S]*?-->)*?(\d+)\s*</g;
    let me;
    while ((me = reE.exec(html)) !== null && eps.length < 300) {
      if (me[1]) { tempCtx = parseInt(me[1], 10) || 1; continue; }
      const num = parseInt(me[2], 10);
      const atras = html.slice(Math.max(0, me.index - 3000), me.index);
      /* la ÚLTIMA ancla abierta antes del texto, sin otra <a> en medio */
      const mA = /<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>(?:(?!<a\b)[\s\S])*$/i.exec(atras);
      const href = mA ? mA[1] : '';
      const mX = /(\d+)x(\d+)/.exec(href);
      const temp = mX ? parseInt(mX[1], 10) : tempCtx;
      /* v0.3.15: el ref conserva el camino VERBATIM (con sus barras) —
       * limpiarlo a rayitas perdía la distinción entre «ver-1» y «ver/1»
       * y el resolve no puede reconstruir la URL a ciegas. */
      const refId = href ? String(href).replace(/^https?:\/\/[^/]+/, '') : '/' + temp + 'x' + num;
      empuja(temp, num, refId, 'Episodio ' + num);
    }
    if (eps.length) log('kdla episodios: ' + eps.length + ' episodios cosechados de la lista renderizada (refs: ' + eps.slice(0, 3).map(function (e) { return e.ref; }).join(' | ') + (eps.length > 3 ? '…' : '') + ')');
  }
  return eps;
}

/* ---------- fuente: kdramas.lat ---------- */

registrarFuente({
  id: 'kdla',
  etiqueta: 'Kdramas.lat',

  async buscar(q) {
    const t = String(q || '').trim();
    if (!t) return [];
    /* La puerta de búsqueda propia aún no confesada: la lupa prueba la
     * convención /buscar?q= y respalda con una pasada al catálogo /series
     * filtrando por título. Ambos caminos quedan en el Registro. */
    const rta1 = await traerPagina(BASE_KDLA + '/buscar?q=' + encodeURIComponent(t), { timeoutMs: 10000 });
    let items = rta1 && rta1.ok ? tarjetasDe(rta1.text, BASE_KDLA, PATRON_KDLA, 'kdla') : [];
    if (!items.length) {
      const rta2 = await traerPagina(BASE_KDLA + '/series', { timeoutMs: 12000 });
      const todos = rta2 && rta2.ok ? tarjetasDe(rta2.text, BASE_KDLA, PATRON_KDLA, 'kdla') : [];
      const nq = t.toLowerCase();
      items = todos.filter(function (x) { return (x.title || '').toLowerCase().indexOf(nq) >= 0; });
      if (!items.length) log('kdla buscar: /buscar y el filtro de /series no trajeron nada para «' + t + '» (¿búsqueda JS? el sondeo contará)');
    }
    return items.slice(0, 25);
  },

  async portada() {
    const tareas = [
      (async () => {
        const r = await traerPagina(BASE_KDLA + '/', 9000);
        const items = r && r.ok ? tarjetasDe(r.text, BASE_KDLA, PATRON_KDLA, 'kdla').slice(0, 20) : [];
        return items.length ? { id: 'kdla-inicio', title: 'Lo último · Kdramas.lat', ref: 'kdla-inicio', items: items } : null;
      })(),
      (async () => {
        const r = await traerPagina(BASE_KDLA + '/series', 12000);
        const items = r && r.ok ? tarjetasDe(r.text, BASE_KDLA, PATRON_KDLA, 'kdla').slice(0, 20) : [];
        return items.length ? { id: 'kdla-series', title: 'Catálogo · Kdramas.lat', ref: 'kdla-series', items: items } : null;
      })()
    ];
    const rtas = await Promise.all(tareas.map((x) => x.catch((e) => { log('kdla fila', (e && e.message) || e); return null; })));
    const filas = [];
    for (const f of rtas) if (f) filas.push(f);
    return filas;
  },

  async hoja(ref, cursor) {
    if (ref !== 'kdla-inicio' && ref !== 'kdla-series') return null;
    const camino = ref === 'kdla-series' ? '/series' : '/';
    const pag = parseInt(String(cursor || '1'), 10) || 1;
    if (pag > 1) return { items: [], next: null }; /* la lupa aún no sabe paginar este sitio */
    const r = await traerPagina(BASE_KDLA + camino, 12000);
    if (!r || !r.ok) throw errorDe('unavailable', 'kdramas.lat ' + motivos(r), 'Kdramas.lat no respondió. Revisa tu conexión o inténtalo en un rato.');
    const items = tarjetasDe(r.text, BASE_KDLA, PATRON_KDLA, 'kdla').slice(0, 60);
    if (!items.length) log('kdla hoja ' + camino + ': SIN tarjetas con el patrón actual — ' + vocabularioDe(r.text) + ' — inventario: ' + inventarioDe(r.text, PATRON_KDLA).join(' | ').slice(0, 500));
    return { items: items, next: null };
  },

  async detalle(slug) {
    /* Huellas 21 nov: la ficha vive en /drama/NNNNN (numérica) y trae
     * og:title/og:description/og:image completos. */
    const r = await traerPagina(BASE_KDLA + '/drama/' + slug, 12000);
    if (!r || !r.ok || !r.text) {
      log('kdla detalle: /drama/' + slug + ' no confesó (' + motivoDeR(r) + ')');
      return null;
    }
    return infoDePaginaSerie(r.text, slug, 'Kdramas.lat', BASE_KDLA);
  },

  async episodios(slug) {
    /* v0.3.12: PRIMERO la cosecha — la ficha viaja con escalera completa
     * (fetch ▸ puente ▸ navegador, que la renderiza entera) y sobre ese
     * HTML corre kdlaEpisodiosDeHtml (__NEXT_DATA__ + anclas). Si ni así
     * confiesa, el mensaje honesto queda con diagnóstico nuevo. */
    const r = await traerPagina(BASE_KDLA + '/drama/' + slug, 12000);
    let eps = r && r.ok ? kdlaEpisodiosDeHtml(r.text) : [];
    if (!eps.length && kino.browser && typeof kino.browser.page === 'function' && !navegadorOcupado()) {
      /* segunda vuelta: el HTML RENDERIZADO (el fetch pelado puede traer
       * la ficha sin el listado; el navegador lo ejecuta) */
      try {
        const p = await conNavegadorOculto(() => kino.browser.page(BASE_KDLA + '/drama/' + slug, { timeoutMs: 10000 }));
        const tN = p && p.html ? String(p.html) : '';
        if (tN.length > 500) {
          eps = kdlaEpisodiosDeHtml(tN);
          if (eps.length) log('kdla episodios ' + slug + ': la lista apareció en el HTML del navegador (' + tN.length + ' letras)');
        }
      } catch (eN) {
        log('kdla episodios ' + slug + ': el navegador no pudo: ' + ((eN && eN.code) || (eN && eN.message) || eN));
      }
    }
    if (!eps.length) {
      const nx = /id="__NEXT_DATA__"/.test(String(r && r.text));
      const rsc = /self\.__next_f\.push/.test(String(r && r.text));
      log('kdla episodios ' + slug + ': sin cosecha (ficha ' + (r && r.text ? String(r.text).length : 0) + ' letras, __NEXT_DATA__ ' + (nx ? 'PRESENTE' : 'ausente') + ', vuelo __next_f ' + (rsc ? 'PRESENTE' : 'ausente') + ') — la sondea de la ficha delata el camino');
      throw errorDe('unavailable', 'kdla episodios sin patrón aún', 'Kdramas.lat renderiza los capítulos pero el teléfono aún no los pesca. Corre la sondea de Kdramas.lat (ahora vuelca las menciones de «Episodio») y prueba este título en las otras fuentes.');
    }
    return eps;
  },

  async resolver(ref) {
    /* v0.3.15 «EL REPRODUCTOR DE KDLA»: el ref del episodio es el camino
     * de la ficha (p. ej. kdla:/drama/303143/ver-1). La página del
     * capítulo puede traer el vídeo directo (mp4/m3u8) o un iframe de
     * player: media directa → Stream; iframe → captura del navegador
     * (escuela dlat geo); nada → menciones al Registro y sondea. */
    const bruto = String(ref || '').replace(/^kdla:/, '').replace(/^\/+|\/+$/g, '');
    if (!bruto) {
      throw errorDe('not_found', 'ref kdla inválida', 'Ese capítulo ya no es válido. Vuelve a abrir la ficha.');
    }
    const caminos = [bruto];
    /* refs viejos (0.3.14) con rayitas: dos lecturas probables */
    const mDash = /^drama-(\d+)-(.+)$/.exec(bruto);
    if (mDash) {
      caminos.length = 0;
      caminos.push('drama/' + mDash[1] + '/' + mDash[2]);
      caminos.push('drama/' + mDash[1] + '/' + mDash[2].replace(/-/g, '/'));
    }
    let pagina = null;
    let caminoUsado = null;
    /* v0.3.23 «LA API DEL SCRAPER» — PRIMER PELDAÑO: el chunk 35tv
     * (29643 letras, sondea 00:47:26) CONFESÓ el cobro del player:
     *   fetch(`/api/scraper?q=<nombre>&tmdbId=<id>&season=<s>&ep=<n>&lang=<j>`)
     *   → {success, servers:[{id:'vip-N', name, url:'https://embedshortener.co/e/<JWT>', languageKey}]}
     * Verificado DESDE EL SANDBOX (open_url entró a kdramas.lat): ep=1
     * con q devolvió 9 servidores y el payload JWT (base64url) trae
     * link (base64 OTRA vez) = URL REAL del embed (voe.sx, bysefujedu.com,
     * do7go.com, primeload.co, m1xdrop.bz). lang=es bastó (cada server
     * trae su languageKey); sin q la API degrada a solo VidSrc.
     * Presupuesto: resolve 75 s TOTAL (docs #timeouts) — ficha + scraper
     * + MÁXIMO 2 capturas de 18 s. */
    try {
      const mVer = /drama\/(\d+)\/ver\/?(\d+)/.exec(caminos[0]);
      if (mVer) {
        const idT = mVer[1];
        const epN = parseInt(mVer[2], 10) || 1;
        /* el nombre del drama vive en el og:title de la FICHA (la página
         * del capítulo solo dice «Episodio N | Kdramas.lat») */
        let nombre = '';
        try {
          const rF = await traerPagina(BASE_KDLA + '/drama/' + idT + '/', { timeoutMs: 14000 });
          if (rF && rF.ok && rF.text) {
            const mT = /property=["']og:title["']\s+content=["']([^"']+)["']/.exec(String(rF.text));
            if (mT) nombre = limpio(mT[1]).replace(/\s*\|\s*Kdramas\.lat\s*$/i, '').trim();
          }
        } catch (eF) { /* la ficha es opcional: sin q la API igual responde */ }
        let qs = 'tmdbId=' + idT + '&season=1&ep=' + epN + '&lang=es';
        if (nombre) qs += '&q=' + encodeURIComponent(nombre);
        const rS = await kino.fetch(BASE_KDLA + '/api/scraper?' + qs, { timeoutMs: 15000 });
        /* v0.3.24: kino.fetch devuelve el texto como MÉTODO (await rc.text(),
         * así lo usa el código de los chunks) — String(rS.text) era el FUENTE
         * de la función y la regex encontraba 0 servidores (log 00:59:35). */
        const tS = rS && rS.ok ? (typeof rS.text === 'function' ? await rS.text() : String(rS.text || '')) : '';
        if (tS) {
          const servidores = [];
          const reS = /"id":"(vip-[^"]+)"[^}]*?"name":"([^"]*)"[^}]*?"url":"([^"]+)"/g;
          let mS;
          while ((mS = reS.exec(tS)) !== null && servidores.length < 12) servidores.push({ id: mS[1], name: mS[2], url: mS[3] });
          log('kdla scraper ' + idT + ' ep' + epN + (nombre ? ' («' + nombre.slice(0, 40) + '»)' : '') + ': ' + servidores.length + ' servidor(es): ' + servidores.map(function (s) { return s.id + ' ' + s.name; }).join(' | ').slice(0, 250));
          if (!servidores.length) log('kdla scraper crudo (' + ((rS && rS.status) || '?') + '): ' + String(tS).slice(0, 200));
          /* el JWT del URL guarda el link real (base64, dos pisos) */
          const b64u = function (s) {
            const t = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
            const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
            let bits = 0, acc = 0, out = '';
            for (let i = 0; i < t.length; i++) { const v = A.indexOf(t.charAt(i)); if (v < 0) break; acc = (acc << 6) | v; bits += 6; if (bits >= 8) { bits -= 8; out += String.fromCharCode((acc >> bits) & 0xff); } }
            return out;
          };
          for (const s of servidores) {
            const jwt = String(s.url).split('/e/')[1] || '';
            const pay = b64u(jwt.split('.')[1] || '');
            const mlink = /"link":"([^"]+)"/.exec(pay);
            let link = mlink ? mlink[1] : '';
            if (/^aHR0/.test(link)) link = b64u(link); /* el link viaja en base64 otra vez */
            if (/^https?:\/\//.test(link)) s.link = link;
          }
          log('kdla scraper enlaces: ' + servidores.map(function (s) { return s.id + ' → ' + (s.link ? s.link.split('/')[2] : '(sin link)').slice(0, 40); }).join(' | ').slice(0, 400));
          /* v0.3.26 «EL PELDAÑO VIDSRC»: la base multilingual de la API solo
           * cubre los títulos nuevos (El arte de parecer Sarah, Mandarinas y
           * 뿌리깊은 나무 devolvieron SOLO «VidSrc Global (sin link)» — log
           * 01:25-01:26, y verificado desde el sandbox en TODAS las variantes
           * q/lang/ep). El sitio pinta sus 7 servidores descifrando un paquete
           * cifrado («Desencriptando servidores…») que no podemos leer. PERO el
           * VidSrc que la API confiesa tiene embed directo por TMDB ID (el
           * episodeUrl de vip-8): lo armamos nosotros y va a la cola de
           * capturas. La ficha también puede traer episodeUrl pelado. */
          const mEpUrl = /"episodeUrl":"(https?:\/\/[^"]+)"/.exec(String(tS));
          if (mEpUrl && /^https?:\/\//.test(mEpUrl[1])) servidores.push({ id: 'vidsrc-ext', name: 'VidSrc (episodeUrl)', link: mEpUrl[1] });
          const hayLink = servidores.some(function (s) { return s.link; });
          if (!hayLink) {
            servidores.push({ id: 'vidsrc-xyz', name: 'VidSrc (embed directo)', link: puenteDe('https://vidsrc.xyz/embed/tv?tmdb=' + idT + '&season=1&episode=' + epN) });
            log('kdla scraper: sin enlaces útiles — peldaño VidSrc directo (' + servidores[servidores.length - 1].link.slice(0, 70) + ')');
          } else if (mEpUrl && /vidsrc\.me/.test(mEpUrl[1])) {
            /* v0.3.33: el gemelo SE RETIRA de esta cola — dos muertes
             * documentadas: pelado = DNS muerto en la red del teléfono
             * («points to a private address», log 11:40:54) y puente
             * translate.goog = mudo 25 s x2 (log 14:24:20 y 14:25:51), y
             * CADA intento se come 25 s del presupuesto de 75 s del
             * resolve — en Beso dinamita 67915 y Love Alarm 89641 el
             * gemelo dejó SIN TURNO al respaldo kdla play («resolve
             * didn't answer in 75000 ms»). vidsrc-ext ya está en la cola
             * con sus 2 intentos; sin gemelo, el respaldo alcanza turno. */
            log('kdla scraper: vidsrc.me en la cola — sin gemelo (dos muertes: DNS y puente; el respaldo necesita su turno)');
          }
          /* barato primero: kino.fetch del embed — si su página trae
           * m3u8/mp4 pelados, Stream SIN captura; si delata un iframe de
           * player, ese iframe es el nuevo blanco. */
          for (const s of servidores) {
            if (!s.link) continue;
            try {
              const rE = await kino.fetch(s.link, { timeoutMs: 12000 });
              const tE = rE && rE.ok && rE.text ? String(rE.text) : '';
              if (tE) {
                const gE = mediosGenericosDeHtml(tE, true);
                if (gE.media.length) {
                  log('kdla scraper: ' + s.id + ' (' + s.name + ') confesó media directa en su página: ' + gE.media[0].url.slice(0, 100));
                  return { url: gE.media[0].url, mime: gE.media[0].mime, label: 'Kdramas.lat · ' + String(s.name || '').slice(0, 30), headers: { Referer: s.link } };
                }
                if (gE.iframes.length) s.link = gE.iframes[0];
              }
            } catch (eE) { /* siguiente servidor */ }
          }
          /* captura: MÁXIMO 2 (resolve 75 s TOTAL). Los hosts de los
           * embeds ya viven en el manifiesto (voe.sx, do7go.com,
           * primeload.co, bysefujedu.com, m1xdrop.bz); si Kino dice
           * host not allowed, el Registro delata cuál falta. */
          if (kino.browser && typeof kino.browser.capture === 'function') {
            let capturas = 0;
            let respaldoK = null; /* v0.3.27: progresivo guardado por si ningún servidor da manifiesto */
            for (const s of servidores) {
              /* v0.3.29 «EL BUG DEL BREAK»: era `if (!s.link || capturas >= 2) break;`
               * — el PRIMER servidor sin link (VidSrc Global, que la API lista
               * primero en los títulos viejos) PARTÍA la cola y el peldaño
               * vidsrc-ext/vidsrc-xyz (empujado AL FINAL) JAMÁS se capturaba.
               * Por eso el peldaño VidSrc nunca disparó en Goblin, Love Alarm,
               * Beso dinamita y El arte de parecer Sarah (log 09:37-09:39). */
              if (capturas >= 3) break; /* v0.3.29: 2→3 (ghbrisk responde en ~5 s, queda presupuesto) */
              if (!s.link) continue;
              /* v0.3.29: primeload se salta — su única cosecha es primecdn
               * (amarrado a la sesión del navegador, 403 tres veces: 01:11,
               * 09:14 y 09:41) o anuncios; no merece una captura. */
              if (/^https?:\/\/([^\/]*\.)?primeload\.co\//i.test(s.link)) { log('kdla scraper: ' + s.id + ' (primeload) se salta — solo confiesa primecdn muerto o anuncios'); continue; }
              capturas++;
              /* v0.3.30: vidsrc.me es LOTERÍA — de 6 capturas, 2 confesaron
               * (15-24 s, ¡2 goles 1080p!) y 4 dieron timeout a 25 s (log
               * 10:00-10:05). Para servidores vidsrc, DOS intentos. */
              const intentosS = /^vidsrc/.test(s.id) ? 2 : 1;
              let hechoS = false;
              for (let aS = 0; aS < intentosS && !hechoS; aS++) {
              try {
                if (aS > 0) log('kdla scraper: reintento de ' + s.id + ' (vidsrc.me es lotería: confiesa entre 15 y 24 s o timeout, log 10:00-10:05)');
                log('kdla scraper captura ' + s.id + ' (' + s.name + '): ' + s.link.slice(0, 100));
                const capS = await kino.browser.capture(s.link, { timeoutMs: aS ? 20000 : 25000, autoplay: true }); /* 0.3.25: 25 s (docs: 1-25000) — el pre-roll delata al mp4 del anuncio y el m3u8 real tarda más */
                const msS = capS && Array.isArray(capS.media) ? capS.media : [];
                const mS1 = mediaDeCapturaKdla(msS);
                /* v0.3.32 «EL ECO PROPIO»: streamtape confesó como «media» la
                 * URL de su PROPIA página de embed (la captura pescó el
                 * <video> placeholder que apunta al embed; log 11:43:58) y
                 * viajó al player → http 404 («El servidor del video respondió
                 * con un error», It's Okay to Not Be Okay). Si el elegido
                 * comparte origen Y camino con el embed, es un eco, no video. */
                const ecoS = (function () {
                  if (!mS1 || !mS1.url || !s.link) return false;
                  const a = String(mS1.url).replace(/^https?:\/\//i, '').split('#')[0];
                  const b = String(s.link).replace(/^https?:\/\//i, '').split('#')[0];
                  return a.split('?')[0] === b.split('?')[0];
                })();
                if (mS1 && ecoS) log('kdla scraper: ' + s.id + ' confesó su PROPIA página (eco, no es video) — siguiente servidor');
                if (mS1 && !ecoS) {
                  log('kdla scraper: ' + s.id + ' confesó ' + msS.length + ' enlace(s) (elegido: ' + String(mS1.url || '').slice(0, 100) + ')');
                  const stS = { url: mS1.url, mime: mimeDe(mS1.url, mS1.mime), label: 'Kdramas.lat · ' + String(s.name || '').slice(0, 30) };
                  /* v0.3.25: el 403 del manifest de primecdn (log 01:11:39) — sin Referer
                   * del embed el HLS se niega; headers de la captura SIEMPRE, y de
                   * respaldo el Referer del embed. */
                  if (mS1.headers && Object.keys(mS1.headers).length) stS.headers = Object.assign({}, mS1.headers);
                  else stS.headers = { Referer: s.link };
                  if (capS && Array.isArray(capS.subtitles) && capS.subtitles.length) stS.subtitles = capS.subtitles;
                  /* v0.3.27: el progresivo (googlevideo/videoplayback, mp4 de
                   * pre-roll grande) rebotó en el player
                   * (parsing_container_unsupported, log 01:37:22) — solo el
                   * manifiesto HLS se devuelve AL INSTANTE; un progresivo se
                   * guarda de respaldo y se sigue con el siguiente servidor. */
                  /* v0.3.28: primecdn volvió a dar 403 CON headers y TODO (la
                   * corona perfecta, log 09:14:45) — amarrado a la sesión
                   * del navegador. NO viaja al instante: de respaldo, como
                   * el progresivo, y se sigue con el siguiente servidor. */
                  if (/m3u8/.test(String(mS1.url)) && !/primecdn\.co\//.test(String(mS1.url))) return stS;
                  if (!respaldoK) {
                    respaldoK = stS;
                    log('kdla scraper: ' + s.id + ' confesó ' + (/primecdn\.co\//.test(String(mS1.url)) ? 'primecdn (amarrado a sesión) — de respaldo' : 'progresivo (no manifiesto) — de respaldo') + ', sigo con el siguiente servidor');
                  }
                  hechoS = true; break;
                }
                if (msS.length) log('kdla scraper: ' + s.id + ' solo confesó anuncios (' + msS.length + ') — siguiente servidor');
                else log('kdla scraper: ' + s.id + ' no pescó nada reproducible');
                hechoS = true;
              } catch (eS2) {
                log('kdla scraper: la captura de ' + s.id + (aS ? ' (reintento) no pudo' : ' no pudo') + ' (' + ((eS2 && eS2.code) || (eS2 && eS2.message) || eS2) + ')' + (aS + 1 < intentosS ? ' — hay reintento' : ''));
              }
              }
            }
            /* v0.3.27: nadie dio manifiesto — el progresivo de respaldo viaja
             * (puede funcionar en algunos servidores) antes de tirar la toalla. */
            if (respaldoK) {
              log('kdla scraper: ningún servidor confesó manifiesto sano — viaja el respaldo (primecdn o progresivo)');
              return respaldoK;
            }
          }
        } else {
          log('kdla scraper: la API no respondió (' + ((rS && rS.status) || '?') + ') — sigo con la página del capítulo');
        }
      }
    } catch (eSc) {
      log('kdla scraper falló (' + ((eSc && eSc.message) || eSc) + ') — sigo con la página del capítulo');
    }
    for (const c of caminos) {
      const r = await traerPagina(BASE_KDLA + '/' + c, { timeoutMs: 14000 });
      if (r && r.ok && r.text) { pagina = r; caminoUsado = c; break; }
    }
    if (!pagina) {
      throw errorDe('unavailable', 'kdla play sin página', 'Kdramas.lat no abrió la página del capítulo. Revisa tu conexión y reintenta; si sigue, corre la sondea de Kdramas.lat.');
    }
    const html = String(pagina.text);
    /* v0.3.16: los servidores viven en un <select> SSR («Servidores
     * disponibles») y el player se arma con JS — volcar los <option>. */
    const opciones = [];
    { const reO = /<option\b[^>]*value\s*=\s*["']([^"']*)["'][^>]*>([\s\S]{0,80}?)<\/option>/gi; let mO; while ((mO = reO.exec(html)) !== null && opciones.length < 10) opciones.push((mO[1] || '?') + ' · ' + limpio(mO[2])); }
    const g = mediosGenericosDeHtml(html, true);
    log('kdla play ' + caminoUsado + ': página ' + html.length + ' letras, media=' + g.media.length + ', iframes=' + g.iframes.length + (opciones.length ? ' · servidores: ' + opciones.join(' | ').slice(0, 280) : ' · sin <select>'));
    if (!g.media.length && !g.iframes.length) {
      log('kdla play menciones: ' + mencionesDeClaves(html, 'servidor|server|source|embed|iframe|api/', 5, 220).join(' ;; ').slice(0, 600));
    }
    /* v0.3.16: un solo juez para dos cosechas (fetch y navegador) */
    const intentar = async function (gF, via) {
      if (gF.media.length) {
        log('kdla play: media directa confesada (' + via + ': ' + gF.media[0].url.slice(0, 100) + ')');
        return { url: gF.media[0].url, mime: gF.media[0].mime, label: 'Kdramas.lat', headers: { Referer: BASE_KDLA + '/' } };
      }
      if (gF.iframes.length && kino.browser && typeof kino.browser.capture === 'function') {
        for (const uI of gF.iframes.slice(0, 2)) {
          try {
            const cap = await kino.browser.capture(uI, { timeoutMs: 20000, autoplay: true });
            const ms = cap && Array.isArray(cap.media) ? cap.media : [];
            if (ms.length) {
              log('kdla play: la captura del iframe pescó ' + ms.length + ' enlace(s) (' + String(ms[0].url || '').slice(0, 100) + ')');
              const st = { url: ms[0].url, mime: ms[0].mime || 'video/mp4', label: 'Kdramas.lat' };
              if (cap && Array.isArray(cap.subtitles) && cap.subtitles.length) st.subtitles = cap.subtitles;
              return st;
            }
            log('kdla play: la captura del iframe no pescó (' + via + '): ' + uI.slice(0, 120));
          } catch (eC) {
            log('kdla play: la captura no pudo: ' + ((eC && eC.code) || (eC && eC.message) || eC));
          }
        }
      }
      return null;
    };
    let st = await intentar(g, 'html');
    /* v0.3.17: tercer peldaño — el HTML RENDERIZADO por el navegador
     * oculto (en resolve el navegador SÍ corre). La 0.3.16 probó que el
     * select SSR trae SOLO placeholders («Selecciona un servidor
     * disponible...») y el navegador sin espera devolvía la misma página
     * pelada del fetch (78k ≈ 78k, media=0): los servidores los PINTA
     * JS después. docs browser.md #page: `waitFor` es una regex contra
     * el HTML de la página — la lectura sigue hasta que case. La
     * v0.3.18 amplía: CUALQUIER <option> con value real (≥2 letras, sin
     * contar el placeholder «?» — si JS pinta IDs de servidor, el
     * dump delata), un .m3u8/.mp4 o un <iframe> de player
     * (el beacon de Cloudflare ya no cuenta: descarta lo bota). Si
     * waitFor nunca casa es `timeout` y probamos sin espera (sin
     * reintentar en bucle: docs). */
    if (!st && kino.browser && typeof kino.browser.page === 'function') {
      const ESPERA_SERVIDORES = /<option[^>]{0,150}?value\s*=\s*["'](?!["'\?])[^"']{2,}["']|value\s*=\s*["']https?:|\.m3u8|\.mp4|<iframe[^>]{0,200}src\s*=\s*["']https?:/i;
      const leerRenderizada = async function (conEspera) {
        const opcionesP = conEspera ? { timeoutMs: 15000, waitFor: ESPERA_SERVIDORES } : { timeoutMs: 12000 };
        return conNavegadorOculto(() => kino.browser.page(BASE_KDLA + '/' + caminoUsado, opcionesP));
      };
      for (const conEspera of [true, false]) {
        try {
          const pR = await leerRenderizada(conEspera);
          const htmlR = pR && pR.html ? String(pR.html) : '';
          if (htmlR.length > 500) {
            const opcionesR = [];
            { const reOR = /<option\b[^>]*value\s*=\s*["']([^"']*)["'][^>]*>([\s\S]{0,80}?)<\/option>/gi; let mOR; while ((mOR = reOR.exec(htmlR)) !== null && opcionesR.length < 10) opcionesR.push((mOR[1] || '?') + ' · ' + limpio(mOR[2])); }
            const gR = mediosGenericosDeHtml(htmlR, true);
            log('kdla play: el navegador renderizó (' + (conEspera ? 'con espera' : 'sin espera') + ') ' + htmlR.length + ' letras, media=' + gR.media.length + ', iframes=' + gR.iframes.length + (opcionesR.length ? ' · servidores: ' + opcionesR.join(' | ').slice(0, 260) : ' · sin <option>') + (gR.iframes.length ? ' → ' + gR.iframes.join(' | ').slice(0, 180) : ''));
            st = await intentar(gR, 'render');
            if (st) break;
            /* v0.3.19: el waitFor casó y JS pintó options con IDs (vip-0..8)
             * — el embed lo cobra una API. El vuelo del HTML RENDERIZADO
             * delata la ruta (api/, embed, servidor, source). */
            /* v0.3.22: claves FINAS — las viejas casaban con el meta
             * description («servidores disponibles») y tragaban las 5
             * menciones en ruido de head; ahora buscan el cobro real
             * (vip- IDs, api/, nombres de server, m3u8) en el vuelo. */
            if (conEspera) log('kdla play vuelo: ' + (mencionesDeClaves(htmlR, 'vip-|api/[a-z]|filemoon|dood\\.|vidguard|primeload|vidsrc|streamwish|m3u8|hls|taquilla', 6, 300).join(' ;; ').slice(0, 600) || 'nada'));
          } else {
            log('kdla play: el navegador no trajo página buena (' + (conEspera ? 'con espera, ' : 'sin espera, ') + htmlR.length + ' letras)');
          }
        } catch (eN) {
          log('kdla play: el navegador no pudo (' + (conEspera ? 'con espera' : 'sin espera') + '): ' + ((eN && eN.code) || (eN && eN.message) || eN));
        }
      }
    }
    if (st) return st;
    throw errorDe('unavailable', 'kdla play sin patrón aún', 'La página del capítulo abrió (fetch y navegador) pero el vídeo no confesó todavía. Corre «Sondear el reproductor de Kdramas.lat» (Ajustes ▸ DoramasJing) y mándame el Registro.');
  }
});

/* ---------- fuente: yandispoiler.net ---------- */

function episodiosYandi(html, slug) {
  const t = String(html || '');
  const re = new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/(?:www\\.)?yandispoiler\\.net)?\\/episodios\\/(' + slug + '-\\d+x\\d+)\\/?["\']', 'gi');
  const out = [];
  const vistos = {};
  let m;
  while ((m = re.exec(t)) !== null && out.length < 200) {
    const id = m[1];
    if (vistos[id]) continue;
    vistos[id] = 1;
    const nM = /(\d+)x(\d+)$/.exec(id);
    const temp = nM ? parseInt(nM[1], 10) : 1;
    const num = nM ? parseInt(nM[2], 10) : out.length + 1;
    /* v0.2.3 (capturas del 22 nov): KinoEpisode pide { season, number, ref,
     * title } — con { id, num } la lista «no es válida» (el primer regreso
     * real de yandi lo destapó; escuela: evitar [] era media cura, la
     * otra media era la FORMA del episodio). */
    out.push({ season: temp, number: num, ref: 'yandi:' + id, title: 'Episodio ' + num });
  }
  return out;
}

/* v0.3.12: la MISMA lista, sin exigir el slug exacto — para re-leer la
 * página de un vecino cuyo slug interno difiere del de la ficha. */
function episodiosYandiDe(html, patronSlug) {
  const t = String(html || '');
  const re = new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/(?:www\\.)?yandispoiler\\.net)?\\/episodios\\/(' + patronSlug + '-\\d+x\\d+)\\/?["\']', 'gi');
  const out = [];
  const vistos = {};
  let m;
  while ((m = re.exec(t)) !== null && out.length < 200) {
    const id = m[1];
    if (vistos[id]) continue;
    vistos[id] = 1;
    const nM = /(\d+)x(\d+)$/.exec(id);
    const temp = nM ? parseInt(nM[1], 10) : 1;
    const num = nM ? parseInt(nM[2], 10) : out.length + 1;
    out.push({ season: temp, number: num, ref: 'yandi:' + id, title: 'Episodio ' + num });
  }
  return out;
}

/* v0.3.12 (escuela del slug vecino de dlat, 0.2.2): la ficha de yandi
 * puede listar sus episodios bajo OTRO slug (el interno del sitio) — por
 * eso /series/<slug>/ traía la ficha pero /episodios/<slug>-NxM/ daba
 * 404 (log 18:32, «뿌리깊은 나무»). Cosechar CUALQUIER ancla
 * /episodios/<slug>-NxM/ de la página; vecinosOrdenados() (ya definida
 * para dlat) los ordena por palabras compartidas con el slug pedido. */
function vecinosDeEpisodioYandi(html) {
  const t = String(html || '');
  const re = /href\s*=\s*["'](?:https?:\/\/(?:www\.)?yandispoiler\.net)?\/episodios\/([a-z0-9][a-z0-9-]*-\d+x\d+)\/?["']/gi;
  const vistos = {};
  const out = [];
  let m;
  while ((m = re.exec(t)) !== null && out.length < 20) {
    const id = m[1];
    if (vistos[id]) continue;
    vistos[id] = 1;
    const baseM = /^(.*?)-(\d+)x(\d+)$/.exec(id);
    out.push({ id: id, slug: baseM ? baseM[1] : id });
  }
  return out;
}

/* La cosecha completa de yandi: ficha ▸ vecinos de la ficha ▸ búsqueda
 * (?s= con espacios, WordPress ignora los guiones) ▸ vecinos de la
 * búsqueda. Cada peldaño anota en el Registro lo que confesó. */
async function episodiosYandiCosecha(r1, slug) {
  let eps = r1 && r1.ok ? episodiosYandi(r1.text, slug) : [];
  if (eps.length) return eps;
  const vecinosFicha = vecinosOrdenados(vecinosDeEpisodioYandi(r1 && r1.text), slug);
  for (let i = 0; i < vecinosFicha.length && i < 3 && !eps.length; i++) {
    const v = vecinosFicha[i];
    const rv = await traerPagina(BASE_YANDI + '/episodios/' + v.id + '/', 10000);
    eps = rv && rv.ok ? episodiosYandiDe(rv.text, v.slug) : [];
    if (eps.length) log('yandi episodios ' + slug + ': el vecino ' + v.id + ' confesó la lista (' + eps.length + ' episodios)');
  }
  if (!eps.length) {
    const rq = await traerPagina(BASE_YANDI + '/?s=' + encodeURIComponent(String(slug).replace(/-/g, ' ')), 10000);
    const vecinosQ = vecinosOrdenados(vecinosDeEpisodioYandi(rq && rq.text), slug);
    for (let i = 0; i < vecinosQ.length && i < 2 && !eps.length; i++) {
      const v = vecinosQ[i];
      const rv = await traerPagina(BASE_YANDI + '/episodios/' + v.id + '/', 10000);
      eps = rv && rv.ok ? episodiosYandiDe(rv.text, v.slug) : [];
      if (eps.length) log('yandi episodios ' + slug + ': la búsqueda (?s=) confesó la lista bajo «' + v.slug + '»');
    }
  }
  return eps;
}


/* ---------- fuente: doramaslatinox.com ---------- */

/* v0.3.3 (log 19:26 + sondeos): los capítulos de dlat pueden vivir bajo
 * OTRO slug que el de la ficha (when-i-meet-the-moon vs la ficha de la
 * luna — ya lo cantó la 0.2.2), y la propia ficha confiesa su «Nombre
 * inglés:» y «Nombre original:». De ahí salen candidatos slug-izados. */
function slugDeTexto(s) {
  let t = String(s || '').toLowerCase();
  try { t = t.normalize('NFD'); } catch (eN) { /* sin normalize: vale el texto tal cual */ }
  return t.replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function valorDeFichaTras(html, clave) {
  const t = String(html || '');
  const i = t.indexOf(clave);
  if (i < 0) return '';
  const trozo = t.slice(i + clave.length, i + clave.length + 240);
  const m = /(?:<\/[a-z]+>|:)\s*([A-Za-z0-9][^<>{}\n]{1,80})/i.exec(trozo);
  return m ? limpio(m[1]) : '';
}

function nombresDeFicha(html) {
  const t = String(html || '');
  const out = [];
  for (const k of ['Nombre inglés', 'Nombre original']) {
    const v = valorDeFichaTras(t, k);
    if (v && out.indexOf(v) < 0) out.push(v);
  }
  return out;
}

function slugsCandidatosDe(slug, fichaHtml) {
  const out = [String(slug || '')];
  for (const n of nombresDeFicha(fichaHtml)) {
    const cs = slugDeTexto(n);
    if (cs && out.indexOf(cs) < 0) out.push(cs);
  }
  return out.slice(0, 3);
}

/* Huella del 21 nov: los capítulos son /episodio/slug-NxM/ (misma
 * gramática de yandispoiler). Mismo rescate por patrón de URL. */
function episodiosDlat(html, slug) {
  const t = String(html || '');
  const re = new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/(?:www\\.)?doramaslatinox\\.com)?\\/episodio\\/(' + slug + '-\\d+x\\d+)\\/?["\']', 'gi');
  const out = [];
  const vistos = {};
  let m;
  while ((m = re.exec(t)) !== null && out.length < 200) {
    const id = m[1];
    if (vistos[id]) continue;
    vistos[id] = 1;
    const nM = /(\d+)x(\d+)$/.exec(id);
    const num = nM ? parseInt(nM[2], 10) : out.length + 1;
    const temp = nM ? parseInt(nM[1], 10) : 1;
    /* v0.2.3: contrato KinoEpisode (season/number/ref), escuela del episodio válido. */
    out.push({ season: temp, number: num, ref: 'dlat:' + id, title: 'Episodio ' + num });
  }
  return out;
}

/* v0.2.2 (Registro V): el slug interno de los episodios puede NO ser el
 * de la ficha (when-i-meet-the-moon vs cuando-encuentre-la-luna — la
 * página 1x1 del slug de la ficha dio 404). Cosechar CUALQUIER ancla
 * /episodio/<otro-slug>-NxM/ de la página: el vecino confiesa el slug
 * verdadero y su página trae la «Season Episodes List» completa. */
function vecinosDeEpisodio(html) {
  const t = String(html || '');
  const re = /href\s*=\s*["'](?:https?:\/\/(?:www\.)?doramaslatinox\.com)?\/episodio\/([a-z0-9][a-z0-9-]*-\d+x\d+)\/?["']/gi;
  const vistos = {};
  const out = [];
  let m;
  while ((m = re.exec(t)) !== null && out.length < 20) {
    const id = m[1];
    if (vistos[id]) continue;
    vistos[id] = 1;
    const baseM = /^(.*?)-(\d+)x(\d+)$/.exec(id);
    out.push({ id: id, slug: baseM ? baseM[1] : id });
  }
  return out;
}

/* v0.2.2: un solo juicio para TODAS las huellas (ficha, búsqueda,
 * temporada, episodio 1x1). Orden por huella: 1) patrón del slug propio;
 * 2) si la página ya muestra ≥2 anclas con OTRO slug, re-leerla con ese
 * slug (la página confesó el vecino en su propia carne); 3) visitar la
 * página del vecino (hasta 3) y robar su «Season Episodes List». */
/* v0.2.4 (Registro VI, log 01:49): la ficha de «cuando-encuentre la luna»
 * traía SU lista bajo el slug del vecino «amor-bajo-la-luz-de la luna» y
 * la cura se cayó al respaldo de búsqueda: la guarda exigía DOS vecinos
 * distintos y solo había UNO. Ahora un único vecino basta SI comparte
 * alguna palabra (≥3 letras) con el slug. Y como la barra lateral puede
 * meter episodios de otros shows, los vecinos se ordenan por palabras
 * compartidas antes de re-leer o visitar. */
function puntosDeVecino(vslug, slug) {
  const palabras = (' ' + slug + ' ').split('-').filter(function (w) { return w.length >= 3; });
  return vslug.split('-').filter(function (w) { return palabras.indexOf(w) >= 0; }).length;
}

function vecinosOrdenados(vecinos, slug) {
  return vecinos.slice().sort(function (a, b) {
    return puntosDeVecino(b.slug, slug) - puntosDeVecino(a.slug, slug);
  });
}

async function episodiosDeHuellas(huellas, slug) {
  for (const h of huellas) {
    if (!h) continue;
    let eps = episodiosDlat(h, slug);
    if (eps.length) return eps;
    const vecinos = vecinosOrdenados(vecinosDeEpisodio(h), slug);
    if (vecinos.length && puntosDeVecino(vecinos[0].slug, slug) > 0) {
      const propio = episodiosDlat(h, vecinos[0].slug);
      if (propio.length >= 2) {
        log('dlat episodios ' + slug + ': la propia página traía la lista bajo el slug del vecino «' + vecinos[0].slug + '»');
        return propio;
      }
    }
    for (let i = 0; i < vecinos.length && i < 3; i++) {
      const v = vecinos[i];
      const rpv = await traerPagina(BASE_DLAT + '/episodio/' + v.id + '/', 12000);
      eps = rpv && rpv.ok ? episodiosDlat(rpv.text, v.slug) : [];
      if (eps.length) {
        log('dlat episodios ' + slug + ': el vecino ' + v.id + ' confiesa el slug verdadero — lista completa robada de su «Season Episodes List»');
        return eps;
      }
      log('dlat episodios ' + slug + ': el vecino ' + v.id + ' no cedió su lista');
    }
  }
  return [];
}


/* v0.3.34 «LA FUENTE LATINA»: entra DoramasYT (id 'dyt', BASE_DYT
 * https://www.doramasyt.com) — sondeada EN VIVO el 8 dic 2026: la portada
 * lista capítulos «Latino» a la vista (Secretaria Kim Latino), la búsqueda
 * EN SERVIDOR /buscar?q= responde (Goblin ×2 Latino, Secret Garden Latino,
 * Descendientes del Sol Latino, Cinderella Again…), fichas /dorama/<slug>
 * y capítulos /ver/<slug>-<N>. El HTML crudo todavía no se ha visto desde
 * el teléfono: cada peldaño deja diagnóstico en el Registro y si algo no
 * pesca, el log delata la estructura exacta. */
const BASE_DYT = 'https://www.doramasyt.com';
const PATRON_DYT = '(?:https?:\\/\\/[a-z0-9.-]+\\/?)?(?:\\/)?dorama\\/[a-z0-9-]+\\/?';

registrarFuente({
  id: 'dyt',
  etiqueta: 'DoramasYT (Latino)',

  async buscar(q) {
    const t = String(q || '').trim();
    if (!t) return [];
    const r = await traerPagina(BASE_DYT + '/buscar?q=' + encodeURIComponent(t), 10000);
    const items = r && r.ok ? tarjetasDe(r.text, BASE_DYT, PATRON_DYT, 'dyt') : [];
    if (!items.length) log('dyt buscar: /buscar no confesó tarjetas para «' + t + '» (' + motivoDeR(r) + ') — inventario: ' + inventarioDe(r && r.text, PATRON_DYT).join(' | ').slice(0, 400));
    return items.slice(0, 25);
  },

  async portada() {
    const r = await traerPagina(BASE_DYT + '/', 9000);
    if (!r || !r.ok) { log('dyt portada: no-ok (' + motivoDeR(r) + ')'); return []; }
    const items = tarjetasDe(r.text, BASE_DYT, PATRON_DYT, 'dyt').slice(0, 24);
    if (!items.length) log('dyt portada: SIN tarjetas — ' + vocabularioDe(r.text) + ' — inventario: ' + inventarioDe(r.text, PATRON_DYT).join(' | ').slice(0, 500));
    return items.length ? [{ id: 'dyt-inicio', title: 'Lo último · DoramasYT', ref: 'dyt-inicio', items: items }] : [];
  },

  async hoja(ref, cursor) {
    if (ref !== 'dyt-inicio') return null;
    const pag = parseInt(String(cursor || '1'), 10) || 1;
    if (pag > 1) return { items: [], next: null };
    const r = await traerPagina(BASE_DYT + '/', 12000);
    if (!r || !r.ok) throw errorDe('unavailable', 'doramasyt ' + motivos(r), 'DoramasYT no respondió. Revisa tu conexión o inténtalo en un rato.');
    const items = tarjetasDe(r.text, BASE_DYT, PATRON_DYT, 'dyt').slice(0, 60);
    return { items: items, next: null };
  },

  async detalle(slug) {
    const r = await traerPagina(BASE_DYT + '/dorama/' + slug, 12000);
    if (!r || !r.ok || !r.text) {
      log('dyt detalle: /dorama/' + slug + ' no confesó (' + motivoDeR(r) + ')');
      return null;
    }
    return infoDePaginaSerie(r.text, slug, 'DoramasYT', BASE_DYT);
  },

  async episodios(slug) {
    /* La ficha lista los capítulos como anclas /ver/<slug>-<N> (verificado
     * en vivo: /ver/secret-garden-latino-1 existe). Cosecha + plan B con
     * slugs vecinos que compartan raíz + diagnóstico honesto. */
    const r = await traerPagina(BASE_DYT + '/dorama/' + slug, 12000);
    const t = r && r.ok ? String(r.text) : '';
    const eps = [];
    const vistos = {};
    if (t) {
      const esc = String(slug).replace(/[^a-z0-9-]/g, '');
      const re = new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/[a-z0-9.-]+)?\\/ver\\/(' + esc + ')-(\\d+)["\']', 'gi');
      let m;
      while ((m = re.exec(t)) !== null) {
        const n = parseInt(m[2], 10);
        if (!vistos[n]) { vistos[n] = 1; eps.push({ season: 1, number: n, ref: 'dyt:/ver/' + esc + '-' + n, title: 'Episodio ' + n }); }
      }
      /* v0.3.40 «el apodo del episodio»: la ficha enlaza los capítulos como
       * /ver/<raiz>-episodio-N (lupa 21:37, Goblin: /ver/goblin-...-latino-
       * episodio-1) — el regex viejo exigía dígitos pegados al slug y NO
       * veía la lista. La raíz real va SIN el apodo: /ver/<raiz>-N es la
       * página verificada con los botones data-player. */
      {
        const reEp = /href\s*=\s*["'](?:https?:\/\/[^"']+)?\/ver\/([a-z0-9-]+?)-episodio-(\d+)["']/gi;
        let mEp;
        while ((mEp = reEp.exec(t)) !== null) {
          const n = parseInt(mEp[2], 10);
          const ll = mEp[1] + '-' + n;
          if (!vistos[ll]) { vistos[ll] = 1; vistos[n] = 1; eps.push({ season: 1, number: n, ref: 'dyt:/ver/' + mEp[1] + '-' + n, title: 'Episodio ' + n }); }
        }
        if (eps.length) log('dyt episodios ' + slug + ': ' + eps.length + ' capítulos por el patrón -episodio-N (raíz ' + String(eps[0].ref).replace(/^dyt:\/ver\//, '').replace(/-\d+$/, '') + ')');
      }
      if (!eps.length) {
        /* plan B: anclas /ver/ de slugs que compartan raíz con el pedido */
        const raiz = esc.slice(0, Math.min(esc.length, 10));
        const re2 = /href\s*=\s*["'](?:https?:\/\/[a-z0-9.-]+)?\/ver\/([a-z0-9-]+)-(\d+)["']/gi;
        const vecinos = {};
        while ((m = re2.exec(t)) !== null) {
          if (!raiz || String(m[1]).indexOf(raiz) !== 0) continue;
          const n = parseInt(m[2], 10);
          if (!vecinos[m[1]]) vecinos[m[1]] = 0;
          vecinos[m[1]]++;
          if (!vistos[m[1] + '-' + n]) { vistos[m[1] + '-' + n] = 1; eps.push({ season: 1, number: n, ref: 'dyt:/ver/' + m[1] + '-' + n, title: 'Episodio ' + n }); }
        }
        if (eps.length) log('dyt episodios ' + slug + ': el plan B confesó ' + eps.length + ' capítulos bajo slugs vecinos (' + Object.keys(vecinos).join(', ').slice(0, 120) + ')');
      }
      /* v0.3.38 «los botones delatan»: la ficha pinta los capítulos como
       * botones id="episodio-N" (el player carga por AJAX). Del máximo N y
       * de la raíz real revelada por las anclas /ver/ se genera el resto:
       * ojo, el slug del EPISODIO puede diferir del de la ficha (Goblin:
       * /dorama/goblin-...-sub-espanol → /ver/goblin-...-latino-1), así que
       * SOLO se genera cuando una ancla real reveló la raíz. */
      const botones = {};
      let mB;
      const reB = /id="episodio-(\d+)"/g;
      while ((mB = reB.exec(t)) !== null) botones[parseInt(mB[1], 10)] = 1;
      const maxN = Math.max.apply(null, Object.keys(botones).map(Number).concat([0]));
      if (eps.length === 1 && maxN > 1 && maxN <= 500) {
        const raizEp = String(eps[0].ref).replace(/^dyt:\/ver\//, '').replace(/-\d+$/, '');
        let generados = 0;
        for (let n = 1; n <= maxN; n++) {
          if (!vistos[n] && !vistos[raizEp + '-' + n]) { vistos[n] = 1; vistos[raizEp + '-' + n] = 1; eps.push({ season: 1, number: n, ref: 'dyt:/ver/' + raizEp + '-' + n, title: 'Episodio ' + n }); generados++; }
        }
        if (generados) log('dyt episodios ' + slug + ': generados ' + generados + ' capítulos bajo la raíz real /ver/' + raizEp + '-N (botones hasta ' + maxN + ')');
      }
      /* v0.3.40 «la lista viaja con el capítulo»: algunas fichas solo traen
       * 1-2 anclas /ver/ (Our Sticky Love, Registro 21:35); la página del
       * PRIMER capítulo suele listar el resto (escuela EstrenosAnime). */
      if (eps.length < 2) {
        const primer = eps.length ? String(eps[0].ref).replace(/^dyt:/, '') : '/ver/' + esc + '-episodio-1';
        const primerCrudo = '/ver/' + (primer.replace(/^\/ver\//, '').replace(/-(\d+)$/, '')) + '-episodio-' + (primer.replace(/^.*-(\d+)$/, '$1'));
        let tC = '';
        for (const intento of [primer, primerCrudo]) {
          try {
            const rC = await kino.fetch(BASE_DYT + intento, { timeoutMs: 10000, headers: { Referer: BASE_DYT + '/' } });
            if (rC && rC.ok) { tC = await textoDeRespuesta(rC); if (tC) break; }
          } catch (eC0) { /* el siguiente intento */ }
        }
        if (tC) {
          const reC = /href\s*=\s*["'](?:https?:\/\/[^"']+)?\/ver\/([a-z0-9-]+?)(?:-episodio)?-(\d+)["']/gi;
          let mC;
          while ((mC = reC.exec(tC)) !== null) {
            const n = parseInt(mC[2], 10);
            const ll = mC[1] + '-' + n;
            if (n && n <= 500 && !vistos[ll]) { vistos[ll] = 1; eps.push({ season: 1, number: n, ref: 'dyt:/ver/' + mC[1] + '-' + n, title: 'Episodio ' + n }); }
          }
          if (eps.length) log('dyt episodios ' + slug + ': la página del capítulo confesó ' + eps.length + ' en total');
        }
      }
      log('dyt episodios ' + slug + ': ' + eps.length + ' capítulos (anclas /ver/ ' + ((t.match(/\/ver\//g) || []).length) + ', ficha ' + t.length + ' letras)');
    } else log('dyt episodios ' + slug + ': la ficha no confesó (' + motivoDeR(r) + ')');
    if (!eps.length) throw errorDe('unavailable', 'dyt episodios sin patrón aún', 'DoramasYT no entregó el listado de capítulos. Prueba este título en las otras fuentes o reintenta en un rato.');
    eps.sort(function (a, b) { return a.number - b.number; });
    return eps;
  },

  async resolver(ref) {
    /* El ref es el camino del capítulo (dyt:/ver/<slug>-<N>). La página
     * trae players (iframes) o media directa: media → Stream; iframe →
     * kino.fetch barato (si su página confiesa media) → captura del
     * navegador con autoplay (escuela kdla); nada → diagnóstico honesto. */
    const bruto = String(ref || '').replace(/^dyt:/, '').replace(/^\/+|\/+$/g, '');
    const mV = /^ver\/([a-z0-9-]+)-(\d+)$/i.exec(bruto);
    if (!mV) throw errorDe('not_found', 'ref dyt inválida', 'Ese capítulo ya no es válido. Vuelve a abrir la ficha.');
    const urlEp = BASE_DYT + '/ver/' + mV[1] + '-' + mV[2];
    /* v0.3.39 «la cascada para todos»: dyt tenía SU PROPIO resolver (código
     * viejo que fetchaba y capturaba archivos .js — 2 capturas quemadas por
     * intento, Registro 21:15-21:17). Ahora usa la cascada compartida de
     * resolverDoble: filtro .js, destapado, captura de la PÁGINA y el
     * diagnóstico de capitulo.js (el endpoint del player viaja ahí). */
    return resolverDoble(urlEp, BASE_DYT, 'dyt resolver ' + mV[1] + '-' + mV[2], 'DoramasYT');
  }
});

/* v0.3.35 «EL DOBLAJE DOBLE»: el sondeo profundo del 11-12 dic 2026 (a
 * pedido del usuario, tras confirmar que DoramasYT no trae sus títulos en
 * latino) delató DOS fuentes menos conocidas, verificadas EN VIVO desde
 * aquí: (1) Doramasflix (id 'dfx', BASE_DFX https://doramasflix.in) —
 * búsqueda EN SERVIDOR /buscar?q= funciona; fichas /doramas-online/<slug>;
 * capítulos /episodios/<slug>-1x<N>; tiene Miénteme, Gumiho, Cinderella
 * Again, Jardín Secreto, Amor inolvidable y Destinado a amarte (Mi destino
 * es amarte); (2) DoramasEnLatino (id 'den', BASE_DEN
 * https://doramasenlatino.com) — búsqueda EN SERVIDOR /?s= funciona; fichas
 * /tvshows/<slug>/ y /movies/<slug>/; el formato exacto de los enlaces de
 * capítulo es DESCONOCIDO (open_url no pudo leer una página de episodio):
 * los cosechadores prueben varios patrones y el log delata la estructura
 * real para afinar la 0.3.36. Los players viven tras JavaScript: la cascada
 * compartida (media directa → kino.fetch del iframe → captura con
 * navegador oculto → error honesto) deja diagnóstico en cada peldaño. */

/* Cascada de resolver compartida por dfx y den: media → iframes → captura. */
/* v0.3.38: kino.fetch devuelve .text como función (Response-like) —
 * String(r.text) daba el código de la función y el fetch de iframes
 * NUNCA pudo cosechar media. Este lector acepta ambos mundos. */
async function textoDeRespuesta(r) {
  if (!r) return '';
  const tx = r.text;
  if (typeof tx === 'function') { try { return String(await tx()); } catch (eT) { return ''; } }
  return String(tx || '');
}

async function resolverDoble(urlEp, base, idLog, etiqueta) {
  const r = await traerPagina(urlEp, 12000);
  const t = r && r.ok ? String(r.text) : '';
  const g = t ? mediosGenericosDeHtml(t, true) : { media: [], iframes: [] };
  /* v0.3.38: los «iframes» de scripts .js eran falsos positivos (dyt
   * capturaba capitulo.js en vez de la página — timeout asegurado). */
  const iframes = (g.iframes || []).filter(function (u) { return !/\.js(?:\?|$)/.test(String(u)); }).slice(0, 3);
  log(idLog + ': página ' + t.length + ' letras, media=' + g.media.length + ', iframes=' + g.iframes.length + (iframes.length ? ' · ' + iframes.slice(0, 3).map(function (u) { return String(u).replace(/^https?:\/\//, '').slice(0, 40); }).join(' | ') : ''));
  if (g.media.length) {
    const m1 = g.media[0];
    return { url: m1.url, mime: mimeDe(m1.url, m1.mime), label: etiqueta + ' · directo', headers: { Referer: base + '/' } };
  }
  /* v0.3.38 «el destapado»: Next.js (dfx) viaja con barras escapadas —
   * el JSON del vuelo esconde los embeds. Despachalar y volver a cosechar
   * ANTES del bucle de iframes, para que los hallazgos también se fetchen. */
  if (!g.media.length && t) {
    const destapado = t.replace(/\\{1,2}\//g, '/').replace(/\\+"/g, '"');
    const g2 = destapado.length !== t.length ? mediosGenericosDeHtml(destapado, true) : { media: [], iframes: [] };
    if (g2.media.length) {
      log(idLog + ': el JSON destapado confesó media directa: ' + String(g2.media[0].url).slice(0, 90));
      return { url: g2.media[0].url, mime: mimeDe(g2.media[0].url, g2.media[0].mime), label: etiqueta + ' · json', headers: { Referer: base + '/' } };
    }
    for (const u2 of (g2.iframes || [])) {
      const limpio2 = String(u2);
      if (!/\.js(?:\?|$)/.test(limpio2) && !iframes.some(function (u) { return String(u) === limpio2; })) iframes.push(limpio2);
    }
  }
  for (const u of iframes) {
    try {
      const rE = await kino.fetch(u, { timeoutMs: 10000, headers: { Referer: base + '/' } });
      const tE = rE && rE.ok ? await textoDeRespuesta(rE) : '';
      if (tE) {
        const gE = mediosGenericosDeHtml(tE, true);
        if (gE.media.length) {
          log(idLog + ': ' + String(u).replace(/^https?:\/\//, '').slice(0, 40) + ' confesó media directa: ' + String(gE.media[0].url).slice(0, 90));
          return { url: gE.media[0].url, mime: mimeDe(gE.media[0].url, gE.media[0].mime), label: etiqueta + ' · ' + String(u).replace(/^https?:\/\//, '').split('/')[0].slice(0, 24), headers: { Referer: String(u) } };
        }
      }
    } catch (eE) { log(idLog + ': el fetch del iframe no pudo (' + ((eE && eE.code) || (eE && eE.message) || eE) + ')'); }
  }
  const capturar = async function (urlCap, etiquetaCap) {
    const cap = await conNavegadorOculto(function () { return kino.browser.capture(urlCap, { timeoutMs: 20000, autoplay: true }); });
    const ms = cap && Array.isArray(cap.media) ? cap.media : [];
    const limpios = ms.filter(function (m) { return m && m.url && !esAnuncio(m.url); });
    const m1 = limpios.find(function (m) { return /m3u8/.test(String(m.url)); }) || limpios[0];
    if (m1) {
      log(idLog + ': la captura de ' + String(urlCap).replace(/^https?:\/\//, '').slice(0, 40) + ' confesó ' + limpios.length + ' enlace(s) (elegido: ' + String(m1.url).slice(0, 90) + ')');
      const st = { url: m1.url, mime: mimeDe(m1.url, m1.mime), label: etiqueta + ' · ' + etiquetaCap };
      st.headers = m1.headers && Object.keys(m1.headers).length ? Object.assign({}, m1.headers) : { Referer: String(urlCap) };
      if (cap && Array.isArray(cap.subtitles) && cap.subtitles.length) st.subtitles = cap.subtitles;
      return st;
    }
    log(idLog + ': la captura de ' + String(urlCap).replace(/^https?:\/\//, '').slice(0, 40) + ' no confesó media limpia (' + ms.length + ' crudos)');
    return null;
  };
  if (iframes.length && kino.browser && typeof kino.browser.capture === 'function' && !navegadorOcupado()) {
    for (const u of iframes.slice(0, 2)) {
      try {
        const st = await capturar(u, String(u).replace(/^https?:\/\//, '').split('/')[0].slice(0, 24));
        if (st) return st;
      } catch (eC) { log(idLog + ': la captura no pudo (' + ((eC && eC.code) || (eC && eC.message) || eC) + ')'); }
    }
  }
  /* v0.3.38: captura de la PÁGINA del episodio — el JS del sitio carga el
   * player (dyt usa una API con token; den/dooplay trae iframes por ajax)
   * y el navegador oculto ve los pedidos de media. */
  if (kino.browser && typeof kino.browser.capture === 'function' && !navegadorOcupado()) {
    try {
      const stP = await capturar(urlEp, 'página');
      if (stP) return stP;
    } catch (eP) { log(idLog + ': la captura de la página no pudo (' + ((eP && eP.code) || (eP && eP.message) || eP) + ')'); }
  }
  /* v0.3.38 diagnóstico dyt: los botones data-player viajan cifrados y el
   * player llama una API (data-usa-api="1"). capitulo.js delata el endpoint
   * — lo dejamos en el Registro para la siguiente ronda. */
  if (/doramasyt\.com/.test(urlEp) && /data-player=/.test(t)) {
    try {
      const rJ = await kino.fetch('https://www.doramasyt.com/js/capitulo.js', { timeoutMs: 8000 });
      const tJ = rJ && rJ.ok ? await textoDeRespuesta(rJ) : '';
      const urls = (tJ.match(/https?:\/\/[a-z0-9.\-\/_%?=&]+/gi) || []).slice(0, 8);
      log(idLog + ': capitulo.js ' + tJ.length + ' letras — endpoints: ' + (urls.join(' | ') || 'ninguno'));
    } catch (eJ) { log(idLog + ': capitulo.js no pudo (' + ((eJ && eJ.code) || (eJ && eJ.message) || eJ) + ')'); }
  }
  throw errorDe('unavailable', idLog + ' sin video', etiqueta + ' no entregó reproductores esta vez. Reintenta o mira el título en las otras fuentes.');
}

const BASE_DFX = 'https://doramasflix.in';
const PATRON_DFX = '(?:https?:\\/\\/[a-z0-9.-]+)?\\/doramas-online\\/[a-z0-9-]+\\/?';

registrarFuente({
  id: 'dfx',
  etiqueta: 'Doramasflix (Latino)',

  async buscar(q) {
    const t = String(q || '').trim();
    if (!t) return [];
    const r = await traerPagina(BASE_DFX + '/buscar?q=' + encodeURIComponent(t), 10000);
    const items = r && r.ok ? tarjetasDe(r.text, BASE_DFX, PATRON_DFX, 'dfx') : [];
    if (!items.length) log('dfx buscar: /buscar no confesó tarjetas para «' + t + '» (' + motivoDeR(r) + ') — inventario: ' + inventarioDe(r && r.text, PATRON_DFX).join(' | ').slice(0, 400));
    return items.slice(0, 25);
  },

  async portada() {
    const r = await traerPagina(BASE_DFX + '/', 9000);
    if (!r || !r.ok) { log('dfx portada: no-ok (' + motivoDeR(r) + ')'); return []; }
    const items = tarjetasDe(r.text, BASE_DFX, PATRON_DFX, 'dfx').slice(0, 24);
    if (!items.length) log('dfx portada: SIN tarjetas — ' + vocabularioDe(r.text) + ' — inventario: ' + inventarioDe(r.text, PATRON_DFX).join(' | ').slice(0, 500));
    return items.length ? [{ id: 'dfx-inicio', title: 'Lo último · Doramasflix', ref: 'dfx-inicio', items: items }] : [];
  },

  async hoja(ref, cursor) {
    if (ref !== 'dfx-inicio') return null;
    const pag = parseInt(String(cursor || '1'), 10) || 1;
    if (pag > 1) return { items: [], next: null };
    const r = await traerPagina(BASE_DFX + '/', 12000);
    if (!r || !r.ok) throw errorDe('unavailable', 'doramasflix ' + motivos(r), 'Doramasflix no respondió. Revisa tu conexión o inténtalo en un rato.');
    const items = tarjetasDe(r.text, BASE_DFX, PATRON_DFX, 'dfx').slice(0, 60);
    return { items: items, next: null };
  },

  async detalle(slug) {
    const r = await traerPagina(BASE_DFX + '/doramas-online/' + slug, 12000);
    if (!r || !r.ok || !r.text) {
      log('dfx detalle: /doramas-online/' + slug + ' no confesó (' + motivoDeR(r) + ')');
      return null;
    }
    return infoDePaginaSerie(r.text, slug, 'Doramasflix', BASE_DFX);
  },

  async episodios(slug) {
    /* La ficha lista los capítulos como anclas /episodios/<slug>-1x<N>
     * (verificado en vivo: /episodios/my-girlfriend-is-a-gumiho-1x1
     * existe). Cosecha + plan B con slugs vecinos + diagnóstico. */
    const r = await traerPagina(BASE_DFX + '/doramas-online/' + slug, 12000);
    const t = r && r.ok ? String(r.text) : '';
    const eps = [];
    const vistos = {};
    if (t) {
      const esc = String(slug).replace(/[^a-z0-9-]/g, '');
      const re = new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/[a-z0-9.-]+)?\\/episodios\\/(' + esc + ')-1x(\\d+)["\']', 'gi');
      let m;
      while ((m = re.exec(t)) !== null) {
        const n = parseInt(m[2], 10);
        if (!vistos[n]) { vistos[n] = 1; eps.push({ season: 1, number: n, ref: 'dfx:/episodios/' + esc + '-1x' + n, title: 'Episodio ' + n }); }
      }
      if (!eps.length) {
        const raiz = esc.slice(0, Math.min(esc.length, 10));
        const re2 = /href\s*=\s*["'](?:https?:\/\/[a-z0-9.-]+)?\/episodios\/([a-z0-9-]+)-1x(\d+)["']/gi;
        const vecinos = {};
        while ((m = re2.exec(t)) !== null) {
          if (!raiz || String(m[1]).indexOf(raiz) !== 0) continue;
          const n = parseInt(m[2], 10);
          if (!vistos[m[1] + '-' + n]) { vistos[m[1] + '-' + n] = 1; vecinos[m[1]] = 1; eps.push({ season: 1, number: n, ref: 'dfx:/episodios/' + m[1] + '-1x' + n, title: 'Episodio ' + n }); }
        }
        if (eps.length) log('dfx episodios ' + slug + ': el plan B confesó ' + eps.length + ' capítulos bajo slugs vecinos (' + Object.keys(vecinos).join(', ').slice(0, 120) + ')');
      }
      /* v0.3.38 «el vuelo destapado»: la ficha Next.js lista SOLO ~8
       * capítulos como anclas; el resto viaja en el JSON de vuelo con
       * barras escapadas. Despachalar y cosechar sin exigir href=,
       * SOLO con el slug exacto (el lateral trae episodios ajenos). */
      if (eps.length < 80) {
        const destapado = t.replace(/\\{1,2}\//g, '/').replace(/\\+"/g, '"');
        const re3 = new RegExp('\\/episodios\\/(' + esc + ')-1x(\\d+)', 'g');
        let m3;
        let nuevos = 0;
        while ((m3 = re3.exec(destapado)) !== null) {
          const n = parseInt(m3[2], 10);
          if (!vistos[n]) { vistos[n] = 1; eps.push({ season: 1, number: n, ref: 'dfx:/episodios/' + esc + '-1x' + n, title: 'Episodio ' + n }); nuevos++; }
        }
        if (nuevos) log('dfx episodios ' + slug + ': el JSON destapado confesó ' + nuevos + ' capítulos más');
      }
      /* v0.3.39 «la promesa del og:description»: la ficha DECLARA el total
       * («... dorama My Girlfriend is a Gumiho con 16 episodios», sondeo
       * 21:01:46) pero el vuelo solo lista ~8. Se genera el resto bajo la
       * raíz real de las anclas cosechadas. */
      if (eps.length >= 1 && eps.length < 200) {
        const om = /con\s+(\d+)\s+episodios/i.exec(t);
        const totalD = om ? parseInt(om[1], 10) : 0;
        if (totalD > eps.length && totalD <= 500) {
          const raizEp = String(eps[0].ref).replace(/^dfx:\/episodios\//, '').replace(/-1x\d+$/, '');
          let generados = 0;
          for (let n = 1; n <= totalD; n++) {
            if (!vistos[n]) { vistos[n] = 1; eps.push({ season: 1, number: n, ref: 'dfx:/episodios/' + raizEp + '-1x' + n, title: 'Episodio ' + n }); generados++; }
          }
          if (generados) log('dfx episodios ' + slug + ': generados ' + generados + ' capítulos del total declarado (' + totalD + ' eps, og:description)');
        }
      }
      log('dfx episodios ' + slug + ': ' + eps.length + ' capítulos (anclas /episodios/ ' + ((t.match(/\/episodios\//g) || []).length) + ', ficha ' + t.length + ' letras)');
    } else log('dfx episodios ' + slug + ': la ficha no confesó (' + motivoDeR(r) + ')');
    if (!eps.length) throw errorDe('unavailable', 'dfx episodios sin patrón aún', 'Doramasflix no entregó el listado de capítulos. Prueba este título en las otras fuentes o reintenta en un rato.');
    eps.sort(function (a, b) { return a.number - b.number; });
    return eps;
  },

  async resolver(ref) {
    /* El ref es el camino del capítulo (dfx:/episodios/<slug>-1x<N>). */
    const bruto = String(ref || '').replace(/^dfx:/, '').replace(/^\/+|\/+$/g, '');
    const mV = /^episodios\/([a-z0-9-]+)-1x(\d+)$/i.exec(bruto);
    if (!mV) throw errorDe('not_found', 'ref dfx inválida', 'Ese capítulo ya no es válido. Vuelve a abrir la ficha.');
    return resolverDoble(BASE_DFX + '/episodios/' + mV[1] + '-1x' + mV[2], BASE_DFX, 'dfx resolver ' + mV[1] + '-1x' + mV[2], 'Doramasflix');
  }
});

const BASE_DEN = 'https://doramasenlatino.com';
const PATRON_DEN = '(?:https?:\\/\\/[a-z0-9.-]+)?\\/(?:tvshows|movies)\\/[a-z0-9-]+\\/?';

registrarFuente({
  id: 'den',
  etiqueta: 'DoramasEnLatino',

  async buscar(q) {
    const t = String(q || '').trim();
    if (!t) return [];
    const r = await traerPagina(BASE_DEN + '/?s=' + encodeURIComponent(t), 10000);
    const items = r && r.ok ? tarjetasDe(r.text, BASE_DEN, PATRON_DEN, 'den') : [];
    if (!items.length) log('den buscar: /?s= no confesó tarjetas para «' + t + '» (' + motivoDeR(r) + ') — inventario: ' + inventarioDe(r && r.text, PATRON_DEN).join(' | ').slice(0, 400));
    return items.slice(0, 25);
  },

  async portada() {
    const r = await traerPagina(BASE_DEN + '/', 9000);
    if (!r || !r.ok) { log('den portada: no-ok (' + motivoDeR(r) + ')'); return []; }
    const items = tarjetasDe(r.text, BASE_DEN, PATRON_DEN, 'den').slice(0, 24);
    if (!items.length) log('den portada: SIN tarjetas — ' + vocabularioDe(r.text) + ' — inventario: ' + inventarioDe(r.text, PATRON_DEN).join(' | ').slice(0, 500));
    return items.length ? [{ id: 'den-inicio', title: 'Lo último · DoramasEnLatino', ref: 'den-inicio', items: items }] : [];
  },

  async hoja(ref, cursor) {
    if (ref !== 'den-inicio') return null;
    const pag = parseInt(String(cursor || '1'), 10) || 1;
    if (pag > 1) return { items: [], next: null };
    const r = await traerPagina(BASE_DEN + '/', 12000);
    if (!r || !r.ok) throw errorDe('unavailable', 'doramasenlatino ' + motivos(r), 'DoramasEnLatino no respondió. Revisa tu conexión o inténtalo en un rato.');
    const items = tarjetasDe(r.text, BASE_DEN, PATRON_DEN, 'den').slice(0, 60);
    return { items: items, next: null };
  },

  async detalle(slug) {
    const r = await traerPagina(BASE_DEN + '/tvshows/' + slug + '/', 12000);
    if (!r || !r.ok || !r.text) {
      const rM = await traerPagina(BASE_DEN + '/movies/' + slug + '/', 12000);
      if (!rM || !rM.ok || !rM.text) {
        log('den detalle: /tvshows/ y /movies/' + slug + ' no confesaron (' + motivoDeR(r) + ' / ' + motivoDeR(rM) + ')');
        return null;
      }
      return infoDePaginaSerie(rM.text, slug, 'DoramasEnLatino', BASE_DEN);
    }
    return infoDePaginaSerie(r.text, slug, 'DoramasEnLatino', BASE_DEN);
  },

  async episodios(slug) {
    /* El formato de los enlaces de capítulo es DESCONOCIDO (la página de
     * episodio no se pudo leer desde aquí). Prueba patrones típicos de
     * WordPress y si nadie pesca, el log confiesa qué anclas trae la
     * ficha para afinar la 0.3.36. */
    const r = await traerPagina(BASE_DEN + '/tvshows/' + slug + '/', 12000);
    const t = r && r.ok ? String(r.text) : '';
    const eps = [];
    const vistos = {};
    if (t) {
      const esc = String(slug).replace(/[^a-z0-9-]/g, '');
      const patrones = [
        { re: new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/[a-z0-9.-]+)?\\/(?:tvshows|movies)\\/' + esc + '\\/(\\d+)x(\\d+)\\/?["\']', 'gi'), camino: function (a, b) { return '/tvshows/' + esc + '/' + a + 'x' + b + '/'; } },
        { re: new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/[a-z0-9.-]+)?\\/episodios?\\/' + esc + '-(\\d+)x(\\d+)["\']', 'gi'), camino: function (a, b) { return '/episodios/' + esc + '-' + a + 'x' + b; } },
        { re: new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/[a-z0-9.-]+)?\\/episodios?\\/' + esc + '-(\\d+)["\']', 'gi'), camino: function (a) { return '/episodios/' + esc + '-' + a; } },
        { re: new RegExp('href\\s*=\\s*["\'](?:https?:\\/\\/[a-z0-9.-]+)?\\/ver\\/' + esc + '-(\\d+)["\']', 'gi'), camino: function (a) { return '/ver/' + esc + '-' + a; } }
      ];
      for (const p of patrones) {
        p.re.lastIndex = 0;
        let m;
        while ((m = p.re.exec(t)) !== null) {
          const s = parseInt(m[1], 10) || 1;
          const n = parseInt(m[2] || m[1], 10);
          const llave = s + '-' + n;
          if (!vistos[llave]) { vistos[llave] = 1; eps.push({ season: s, number: n, ref: 'den:' + p.camino(String(m[1]), String(m[2] || m[1])), title: 'Episodio ' + n }); }
        }
        if (eps.length) { log('den episodios ' + slug + ': el patrón ' + p.re.source.slice(0, 60) + ' confesó ' + eps.length + ' capítulos'); break; }
      }
      if (!eps.length) {
        /* plan B: cualquier ancla que nombre el slug con formato NxM */
        const raiz = esc.slice(0, Math.min(esc.length, 10));
        const reB = /href\s*=\s*["']([^"']*(\d+)x(\d+)[^"']*)["']/gi;
        const vecinos = {};
        let mB;
        while ((mB = reB.exec(t)) !== null) {
          const cam = String(mB[1]);
          if (cam.indexOf(raiz) !== 0 && cam.indexOf('/' + esc) === -1) continue;
          const s = parseInt(mB[2], 10) || 1;
          const n = parseInt(mB[3], 10);
          const llave = s + '-' + n;
          if (!vistos[llave]) { vistos[llave] = 1; vecinos[cam.slice(0, 40)] = 1; eps.push({ season: s, number: n, ref: 'den:' + (cam.charAt(0) === '/' ? cam : '/' + cam), title: 'Episodio ' + n }); }
        }
        if (eps.length) log('den episodios ' + slug + ': el plan B confesó ' + eps.length + ' capítulos por caminos vecinos (' + Object.keys(vecinos).slice(0, 3).join(' | ').slice(0, 160) + ')');
      }
      /* v0.3.38 «la lista que viaja en ajax»: el tema (DooPlay) carga los
       * capítulos por admin-ajax con el postID de la ficha. */
      if (!eps.length) {
        const idsPost = [];
        /* v0.3.39: los 3 patrones viejos no pescaron NADA en la ficha
         * (Registro 21:19 — sin una sola línea de ajax). WordPress delata
         * el postID en el body class (single-tvshows postid-1328) y en el
         * shortlink (?p=1328); dooplay también usa data-postid. */
        const reId = /(?:"postID"\s*:\s*"?(\d+)"?|id="post-(\d+)"|data-post(?:id)?="(\d+)"|postid-(\d+)|"post_id"\s*:\s*"?(\d+)"?|\?p=(\d+))/g;
        let mI;
        while ((mI = reId.exec(t)) !== null) {
          const idP = mI[1] || mI[2] || mI[3] || mI[4] || mI[5] || mI[6];
          if (idP && idsPost.indexOf(idP) === -1) idsPost.push(idP);
          if (idsPost.length >= 3) break;
        }
        if (!idsPost.length) log('den episodios ' + slug + ': sin candidatos a postID — el ajax no puede intentarse');
        const tempsDeclaradas = (/Temporadas?<\/b>\s*<span class="valor">(\d+)</i.exec(t) || [])[1];
        const temporadas = Math.min(parseInt(tempsDeclaradas || '1', 10) || 1, 8);
        for (const idP of idsPost) {
          for (let s = 1; s <= temporadas && !eps.length; s++) {
            try {
              const rA = await traerPagina(BASE_DEN + '/wp-admin/admin-ajax.php?action=action_select_season&season=' + s + '&postID=' + idP, 9000);
              const tA = rA && rA.ok ? String(rA.text) : '';
              if (!tA || tA.length < 60) continue;
              const reA = new RegExp('(?:tvshows|movies)\\/' + esc + '\\/(\\d+)x(\\d+)', 'gi');
              let mA;
              while ((mA = reA.exec(tA)) !== null) {
                const s2 = parseInt(mA[1], 10) || 1;
                const n2 = parseInt(mA[2], 10);
                const ll = s2 + '-' + n2;
                if (!vistos[ll]) { vistos[ll] = 1; eps.push({ season: s2, number: n2, ref: 'den:/tvshows/' + esc + '/' + s2 + 'x' + n2 + '/', title: 'Episodio ' + n2 }); }
              }
              if (eps.length) log('den episodios ' + slug + ': el ajax (postID ' + idP + ', temporada ' + s + ') confesó ' + eps.length + ' capítulos');
              if (!eps.length) {
                /* v0.3.39: si el patrón específico no pescó, cosechar
                 * CUALQUIER href con NxM del ajax (el formato real se
                 * desconoce) y si nada, dejar la muestra cruda. */
                const reG = /href\s*=\s*["'][^"\x27]*\/[^"\x27]*?(\d+)x(\d+)[^"\x27]*["\x27]/gi;
                let mG;
                while ((mG = reG.exec(tA)) !== null) {
                  const s2 = parseInt(mG[1], 10) || 1;
                  const n2 = parseInt(mG[2], 10);
                  const ll = s2 + '-' + n2;
                  if (n2 && !vistos[ll]) {
                    vistos[ll] = 1;
                    const cam = String(mG[0]).replace(/^href\s*=\s*["\x27]/i, '').replace(/["\x27]$/, '').replace(/^https?:\/\/[^\/]+/i, '');
                    eps.push({ season: s2, number: n2, ref: 'den:' + cam, title: 'Episodio ' + n2 });
                  }
                }
                if (eps.length) log('den episodios ' + slug + ': el ajax (postID ' + idP + ', temp ' + s + ') confesó ' + eps.length + ' por caminos genéricos');
                else log('den episodios ' + slug + ': el ajax (postID ' + idP + ', temp ' + s + ') respondió ' + tA.length + ' letras sin enlaces — muestra: ' + tA.slice(0, 300).replace(/\s+/g, ' '));
              }
            } catch (eA) { log('den episodios ' + slug + ': el ajax (postID ' + idP + ') no pudo (' + ((eA && eA.code) || eA) + ')'); }
          }
          if (eps.length) break;
        }
      }
      /* v0.3.40 «la casa del hermano»: la ficha enlaza «Episodios
       * Completos» hacia doramaslat.com (sonda 21:37, mi-destino-es-amarte)
       * y ALLÁ sí vive la lista real («Temporadas y episodios», verificado
       * desde fuera). Se cosecha la ficha hermana con anclas NxM y las
       * refs viajan marcadas lat! para que el resolver vaya al dominio
       * correcto (fin de los 404 del formato inventado). */
      if (!eps.length) {
        const iEC = t.indexOf('Episodios Completos');
        let urlLat = '';
        if (iEC >= 0) {
          const mH = /href\s*=\s*["']([^"']+)["']/i.exec(t.slice(Math.max(0, iEC - 600), iEC + 200));
          if (mH) urlLat = mH[1];
        }
        if (!urlLat) { const mL = /href\s*=\s*["'](https?:\/\/[^"']*doramaslat\.com[^"']*)["']/i.exec(t); if (mL) urlLat = mL[1]; }
        if (urlLat) {
          try {
            const rL = await kino.fetch(urlLat, { timeoutMs: 12000, headers: { Referer: BASE_DEN + '/' } });
            const tL = rL && rL.ok ? await textoDeRespuesta(rL) : '';
            if (tL) {
              log('den episodios ' + slug + ': la casa hermana (' + String(urlLat).slice(0, 80) + ') trajo ' + tL.length + ' letras');
              const reG2 = /href\s*=\s*["']([^"']*(\d+)x(\d+)[^"']*)["']/gi;
              let mG2;
              while ((mG2 = reG2.exec(tL)) !== null) {
                let cam = String(mG2[1]);
                if (/^https?:\/\//i.test(cam)) { const mo = /^https?:\/\/[^\/]+(\/.*)$/i.exec(cam); if (!mo) continue; cam = mo[1]; }
                else if (cam.charAt(0) !== '/') cam = '/' + cam;
                const s2 = parseInt(mG2[2], 10) || 1;
                const n2 = parseInt(mG2[3], 10);
                const ll = s2 + '-' + n2;
                if (n2 && n2 <= 500 && !vistos[ll]) { vistos[ll] = 1; eps.push({ season: s2, number: n2, ref: 'den:lat!' + cam.replace(/^\//, ''), title: 'Episodio ' + n2 }); }
              }
              if (eps.length) log('den episodios ' + slug + ': la casa hermana confesó ' + eps.length + ' capítulos (formato real delatado)');
              else log('den episodios ' + slug + ': la casa hermana respondió sin anclas NxM — muestra: ' + tL.slice(0, 250).replace(/\s+/g, ' '));
            } else log('den episodios ' + slug + ': la casa hermana no confesó (' + motivoDeR(rL) + ')');
          } catch (eL) { log('den episodios ' + slug + ': la casa hermana no pudo (' + ((eL && eL.code) || eL) + ')'); }
        } else log('den episodios ' + slug + ': sin ancla «Episodios Completos» ni doramaslat.com en la ficha');
      }
      /* v0.3.38 «el total declarado»: la ficha confiesa «Temporadas N» y
       * «Episodios M» (campos propios de DooPlay, vistos en la sonda:
       * mi-destino-es-amarte → 1 temporada, 20 episodios). Si nadie pescó,
       * se genera la lista con el formato estándar DooPlay
       * /tvshows/<slug>/<T>x<E>/; los capítulos sin estrenar darán error
       * honesto al abrirlos. */
      if (!eps.length) {
        const tempM = /Temporadas?<\/b>\s*<span class="valor">(\d+)</i.exec(t);
        const epM = /Episodios<\/b>\s*<span class="valor">(\d+)</i.exec(t);
        const temps = Math.min(parseInt((tempM || [])[1] || '1', 10) || 1, 8);
        const total = parseInt((epM || [])[1] || '0', 10) || 0;
        if (total > 0 && total <= 500) {
          const porTemp = Math.floor(total / temps);
          for (let s = 1; s <= temps; s++) {
            const desde = porTemp * (s - 1) + 1;
            const hasta = s === temps ? total : porTemp * s;
            for (let n = desde; n <= hasta; n++) {
              const ll = s + '-' + n;
              if (!vistos[ll]) { vistos[ll] = 1; eps.push({ season: s, number: n, ref: 'den:/tvshows/' + esc + '/' + s + 'x' + n + '/', title: 'Episodio ' + n }); }
            }
          }
          if (eps.length) log('den episodios ' + slug + ': generados ' + eps.length + ' capítulos del total declarado (' + total + ' eps, ' + temps + ' temporadas)');
        }
      }
      log('den episodios ' + slug + ': ' + eps.length + ' capítulos, ficha ' + t.length + ' letras — anclas crudas: ' + ((t.match(/href\s*=\s*["'][^"']*(?:episodio|capitulo|\/ver\/|x\d)/gi) || []).slice(0, 6).join(' | ').slice(0, 400)));
    } else log('den episodios ' + slug + ': la ficha no confesó (' + motivoDeR(r) + ')');
    if (!eps.length) throw errorDe('unavailable', 'den episodios sin patrón aún', 'DoramasEnLatino no entregó el listado de capítulos. Prueba este título en las otras fuentes o reintenta en un rato.');
    eps.sort(function (a, b) { return a.number - b.number || a.season - b.season; });
    return eps;
  },

  async resolver(ref) {
    /* El ref guarda el camino crudo cosechado de la ficha (den:<camino>).
     * v0.3.40: los refs con la marca lat! viven en doramaslat.com (la casa
     * hermana donde vive la lista real de capítulos). */
    const bruto = String(ref || '').replace(/^den:/, '').replace(/^\/+|\/+$/g, '');
    if (!/^[a-z0-9\/._!-]+$/i.test(bruto)) throw errorDe('not_found', 'ref den inválida', 'Ese capítulo ya no es válido. Vuelve a abrir la ficha.');
    const esLat = bruto.indexOf('lat!') === 0;
    const camino = esLat ? bruto.slice(4) : bruto;
    const baseR = esLat ? 'https://doramaslat.com' : BASE_DEN;
    return resolverDoble(baseR + '/' + camino, baseR, 'den resolver ' + camino.slice(0, 60), 'DoramasEnLatino');
  }
});

// ---------- la casa (search/home/browse/details/episodes/resolve) ----------

function partirRef(ref) {
  const p = String(ref || '').split(':');
  if (p.length < 2 || !FUENTES[p[0]]) return null;
  return { fuente: p[0], partes: p.slice(1) };
}

const MAX_ITEMS = 240;

/* v0.2.3 «LA FLECHITA DE LA FUENTE» (pedido del 22 nov): un selector en
 * Configurar (setting select «fuente») decide si el Inicio y la búsqueda
 * hablan de TODAS las fuentes o de UNA sola, como la flechita de
 * MangaTrack. Se lee con la escuela AniJing (configDe con guardias). */
function configDe(clave) {
  try {
    if (kino.config && typeof kino.config.get === 'function') return kino.config.get(clave);
  } catch (e) {}
  try {
    if (kino.config && kino.config[clave] != null) return kino.config[clave];
  } catch (e) {}
  return '';
}

function fuenteDeConfig() {
  const v = String(configDe('fuente') || '').toLowerCase().trim();
  return FUENTES[v] ? v : '';
}

function fuentesActivas() {
  const elegida = fuenteDeConfig();
  return (elegida && FUENTES[elegida]) ? [FUENTES[elegida]] : Object.values(FUENTES);
}

async function search(query) {
  const q = query && typeof query.q === 'string' ? query.q.trim() : '';
  if (!q && !(query && (query.originalTitle || (query.altTitles || []).length))) return [];
  const fuentes = fuentesActivas();
  const respuestas = await Promise.all(fuentes.map(async (f) => {
    try {
      if (typeof f.buscar !== 'function') return { items: [], fallo: false };
      return { items: await f.buscar(q || (query && query.originalTitle), query), fallo: false };
    } catch (e) {
      log('buscar falló en ' + f.id, (e && e.message) || String(e));
      return { items: [], fallo: true, error: e };
    }
  }));
  const salida = [];
  const vistos = {};
  let fallos = 0;
  let ultimoError = null;
  for (const rta of respuestas) {
    if (rta.fallo) { fallos++; ultimoError = rta.error; }
    for (const it of rta.items || []) {
      if (!it || !it.ref || vistos[it.ref]) continue;
      vistos[it.ref] = 1;
      salida.push(it);
    }
  }
  if (fallos === fuentes.length) {
    if (ultimoError && ultimoError.userMessage) throw ultimoError;
    throw kino.error('unavailable', 'ninguna fuente respondió', {
      userMessage: 'Ninguna fuente de doramas respondió la búsqueda.'
    });
  }
  /* v0.3.4: TESORO PARA LA PANTALLA — si una fuente contestó la lupa, su
   * memoria de la pantalla crece con una fila «Tus búsquedas» (la aduana
   * de la memoria fusiona; cualquier título hallado llena el bloque de
   * esa fuente en el lienzo propio, yandispoiler incluida: la lupa SÍ
   * puede usar el navegador oculto). */
  for (let iFu = 0; iFu < fuentes.length; iFu++) {
    const itemsLupa = (respuestas[iFu] && respuestas[iFu].items) || [];
    if (!itemsLupa.length) continue;
    const filaLupa = { id: 'lupa-' + fuentes[iFu].id, title: 'Tus búsquedas · ' + ((fuentes[iFu] && fuentes[iFu].etiqueta) || fuentes[iFu].id), ref: '', items: itemsLupa.slice(0, 20) };
    try { pantallaMemoriaSet(fuentes[iFu].id, [filaLupa]); } catch (eM) { /* la memoria nunca rompe la lupa */ }
  }
  if (!salida.length) log('search «' + q + '»: 0 resultados en las 3 fuentes (normal en la lupa: el sondeo contará cómo busca cada sitio)');
  return salida.slice(0, MAX_ITEMS);
}

/* La aduana del Inicio (escuela de la armadura 0.4.72): si una fuente
 * no trae nada, la fila avisa; el home NUNCA revienta entero. */
async function home() {
  const fuentes = fuentesActivas();
  const rtas = await Promise.all(fuentes.map(async (f) => {
    try {
      const filas = await f.portada(true);
      pantallaMemoriaSet(f.id, filas || []); /* v0.3.2: aliméntale la memoria a la pantalla */
      return filas;
    } catch (e) {
      log('portada falló en ' + f.id, (e && e.message) || String(e));
      return null;
    }
  }));
  const filas = [];
  for (let i = 0; i < fuentes.length; i++) {
    const nom = (fuentes[i] && fuentes[i].etiqueta) || 'la fuente';
    if (rtas[i] && rtas[i].length) {
      for (const fila of rtas[i]) filas.push(fila);
    } else {
      /* v0.3.12: respaldo de memoria — una fuente que no respondió ya no
       * borra su fila del Inicio si en otra visita logró datos (escuela
       * stale-while-revalidate de Gallery 1.3.0). */
      const mem = pantallaMemoriaGet((fuentes[i] && fuentes[i].id) || 'x');
      if (mem && Array.isArray(mem.filas) && mem.filas.length) {
        log('el Inicio usó la memoria de ' + fuentes[i].id + ' (' + pantallaEdad(mem.t) + ')');
        for (const filaV of mem.filas) filas.push(filaV);
      } else {
        filas.push({ id: 'aviso-' + (fuentes[i] ? fuentes[i].id : 'x'), title: nom + ': sin datos por ahora', ref: '', items: [] });
      }
    }
  }
  if (!filas.length) {
    throw kino.error('unavailable', 'ninguna fuente armó portada', {
      userMessage: 'Ninguna fuente respondió. Revisa tu conexión o inténtalo en un rato.'
    });
  }
  return filas;
}

async function browse(ref, cursor) {
  for (const f of Object.values(FUENTES)) {
    const hoja = await f.hoja(ref, cursor);
    if (hoja) return hoja;
  }
  throw kino.error('not_found', 'esa fila ya no existe', {
    userMessage: 'Esa fila ya no existe. Vuelve al Inicio.'
  });
}

async function episodes(ref) {
  const p = partirRef(ref);
  if (!p || !FUENTES[p.fuente] || !p.partes[0]) {
    throw kino.error('not_found', 'ref desconocida', {
      userMessage: 'Ese título ya no es válido. Búscalo de nuevo.'
    });
  }
  /* v0.2.3: KinoEpisodes pide un OBJETO con la lista adentro — si la
   * fuente devolvió el array pelado, se envuelve aquí (y la FUENTE ya
   * emite episodios con la forma KinoEpisode: season/number/ref/title). */
  const r = await FUENTES[p.fuente].episodios(p.partes[0]);
  return Array.isArray(r) ? { episodes: r } : r;
}

async function details(ref) {
  const p = partirRef(ref);
  if (!p || !FUENTES[p.fuente] || !p.partes[0]) return null;
  try { return await FUENTES[p.fuente].detalle(p.partes[0]); }
  catch (e) {
    log('detalle falló', (e && e.message) || String(e));
    return null;
  }
}

async function resolve(ref) {
  /* v0.3.5: las copias perezosas del reproductor viajan con ref
   * 'dlat2:<id>:<index>' (captura SEPARADA del mismo episodio — el
   * contrato: cada ref de alternativa llama resolve(ref) entero cuando
   * Kino la necesita). Va ANTES de partirRef (dlat2 no es fuente). */
  const dlat2 = /^dlat2:([a-z0-9-]+\d+x\d+):(\d+)$/i.exec(String(ref || ''));
  if (dlat2) {
    return resolverAlternoDlat(dlat2[1], parseInt(dlat2[2], 10));
  }
  const p = partirRef(ref);
  if (!p || !FUENTES[p.fuente]) {
    throw kino.error('not_found', 'ref inválida', {
      userMessage: 'Ese título ya no es válido. Búscalo de nuevo.'
    });
  }
  if (!p.partes[0]) {
    throw kino.error('not_found', 'ref inválida', {
      userMessage: 'Ese título ya no es válido. Búscalo de nuevo.'
    });
  }
  return FUENTES[p.fuente].resolver(p.partes[0], 1, null);
}

/* v0.3.5: el ref perezoso 'dlat2:id:idx' — captura FRESCA (la memoria del
 * resolver devuelve SIEMPRE el principal; la alternativa necesita el
 * servidor idx) y se sirve media[idx] con la misma fábrica (que a su vez
 * etiqueta a los demás). */
async function resolverAlternoDlat(idEp, idx) {
  const f = FUENTES['dlat'];
  if (!f || typeof f.capturaDeEpisodio !== 'function') {
    throw errorDe('unavailable', 'alternativa no disponible', 'Ese servidor no está disponible ahora. Reintenta la reproducción.');
  }
  const cap = await f.capturaDeEpisodio(idEp, true);
  let media = (cap && Array.isArray(cap.media)) ? cap.media : [];
  media = media.filter(function (m) { return m && m.url && !esAnuncio(m.url); }); /* 0.3.25: anuncios fuera */
  media = media.filter(function (m) { return !/\.mpd($|\?)/.test(String(m.url)); }); /* 0.3.27: DASH fuera */
  /* v0.3.30: el manifiesto trampa (?error=1108) del GEO de Dailymotion —
   * si hay m3u8 sano, los trampa se van. */
  const sanosA = media.filter(function (m) { return !/[?&]error=/.test(String(m.url)); });
  if (sanosA.length && sanosA.length < media.length) log('dlat alterno ' + idEp + ': ' + (media.length - sanosA.length) + ' manifiesto(s) trampa (?error=) fuera');
  media = sanosA;
  const elegido = media[idx] || media[0] || {};
  if (!elegido.url) throw errorDe('unavailable', 'alternativa no disponible', 'Ese servidor ya no sirve. Reintenta la reproducción.');
  const et2 = String(elegido.url).replace(/^https?:\/\//, '').split('/')[0];
  const st = { url: elegido.url, mime: mimeDe(elegido.url, elegido.mime), label: ('Servidor ' + (idx + 1) + ' · ' + (et2 || 'extra')).slice(0, 48) };
  if (elegido.headers && Object.keys(elegido.headers).length) st.headers = Object.assign({}, elegido.headers);
  else st.headers = { Referer: BASE_DLAT + '/' }; /* 0.3.27: Referer del embedder de respaldo */
  if (cap && Array.isArray(cap.subs) && cap.subs.length) st.subtitles = cap.subs;
  log('dlat stream alterno ' + idEp + '#' + idx + ': ' + et2 + ' · ' + String(elegido.url || '').slice(0, 140) + ' · mime ' + st.mime); /* v0.3.29: vuelo del URL */
  return st;
}

// ---------- v0.3.7: EL MENSAJERO DEL AJAX ----------

/* v0.3.8: UNA sola candidata — la sondea v1 (teléfono, 01:09) cantó que
 * doo_player_ajax ES el action (status 200 con el JSON
 * {"embed_url":"","type":false}) y las cuatro variantes contestaron 400.
 * La puerta es esa; las llaves (combinaciones nume/sece/post) se prueban
 * dentro de roboDeCargador. */
const ACT_DLAT = 'doo_player_ajax';

/* El postid del episodio vive en el body class (single-post postid-NNNN)
 * o en un id="post-NNNN" asomando; helper tolerante. */
function pidDePagina(html) {
  const t = String(html || '');
  const m = /postid-(\d+)/i.exec(t) || /id=["']post-(\d+)["']/i.exec(t);
  return m ? parseInt(m[1], 10) : null;
}

/* Todo lo reproducible del HTML del mensajero (mp4/m3u8 directos) y las
 * pistas de los iframes que solo apuntan a reproductores ajenos (los
 * guardamos SOLO en el Registro: servir un iframe como Stream truena en
 * el reproductor de Kino; servimos lo que se pueda reproducir de verdad). */
function mediaDeCargador(txt) {
  const t = String(txt || '');
  const media = [];
  const reM = /https?:\/\/[^"'\s<>\\]+?\.(?:mp4|m3u8)(?:\?[^"'\s<>\\]*)?/gi;
  let mi;
  while ((mi = reM.exec(t)) !== null && media.length < 8) {
    const u = mi[0];
    let ya = false;
    for (const x of media) { if (x.url === u) { ya = true; break; } }
    if (!ya) media.push({ url: u, mime: /\.m3u8/i.test(u) ? 'application/x-mpegURL' : 'video/mp4', headers: { Referer: BASE_DLAT + '/' } });
  }
  const iframes = [];
  const reI = /<iframe[^>]+src=["']([^"']+)["']/gi;
  let ii;
  while ((ii = reI.exec(t)) !== null && iframes.length < 6) {
    const h = String(ii[1]).replace(/^https?:\/\//, '').split('/')[0];
    if (h && iframes.indexOf(h) < 0) iframes.push(h);
  }
  return { media: media, iframes: iframes };
}

/* v0.3.9 «LA TAQUILLA»: el embed que la REST confiesa es Dailymotion
 * (geo.dailymotion.com/player.html?video=XID, también player/<pid>.html
 * y embed/video/XID). El cobro del m3u8 usa la metadata pública del
 * player (escuela AniJing exDailymotion, probada en producción):
 * qualities auto/1080/720/… → m3u8 con Referer de Dailymotion. Un embed
 * de OTRO reproductor ajeno no se cobra (los mp4/m3u8 crudos ya valen
 * por mediaDeCargador). Nunca lanza: devuelve [] para que el flujo caiga
 * al respaldo (ajax → captura). */
async function cobrarDailymotion(embed, modoSonda, paginaEpisodio) {
  const u = String(embed || '');
  const mD = /(?:geo\.)?dailymotion\.com\/(?:player(?:\/[a-z0-9.]+)?\.html\?video=|embed\/video\/|video\/)([a-z0-9]+)/i.exec(u);
  if (!mD) return [];
  /* v0.3.10: el reproductor del sitio manda la CREDENCIAL del embebido
   * (embedder=<página> y player=<id> si es un player propio) con toda
   * petición de metadata; sin ella Dailymotion finge not_found (firma
   * del candado de dominio, log 01:35 del teléfono). Primero CON la
   * credencial y el Referer de la página; luego pelada de respaldo. */
  const mPlayer = /\/player\/([a-z0-9]+)\.html/i.exec(u);
  const pagina = String(paginaEpisodio || 'https://doramaslatinox.com/');
  const variantes = [
    'https://www.dailymotion.com/player/metadata/video/' + mD[1] + '?embedder=' + encodeURIComponent(pagina) + (mPlayer ? '&player=' + mPlayer[1] : ''),
    'https://www.dailymotion.com/player/metadata/video/' + mD[1]
  ];
  let j = null;
  let queja = '';
  for (let vi = 0; vi < variantes.length; vi++) {
    try {
      const r = await kino.fetch(variantes[vi], {
        headers: { Accept: 'application/json,*/*', Referer: (vi === 0 ? pagina : 'https://www.dailymotion.com/'), Origin: 'https://geo.dailymotion.com' },
        timeoutMs: 12000
      });
      const t = r && r.text ? await r.text() : '';
      const jj = JSON.parse(t);
      if (jj && jj.error && vi === 0) {
        /* la credencial fue negada: deja pasar a la variante pelada */
        queja = String(jj.error.title || jj.error.type || 'error');
        if (modoSonda) log('sonda taquilla dlat: con credencial negó (' + queja + '); probando pelada');
        continue;
      }
      j = jj;
      break;
    } catch (eC) {
      if (modoSonda) log('sonda taquilla dlat: la metadata de Dailymotion (' + mD[1] + (vi === 0 ? ', con credencial' : ', pelada') + ') falló: ' + ((eC && eC.message) || eC));
    }
  }
  if (!j || j.error) {
    const tipo = j && j.error ? (j.error.title || j.error.type || 'error') : 'respuesta sin qualities';
    const pista = /geo|region|limit|country/i.test(tipo) ? ' [pinta de candado regional]' : (/not_found/i.test(tipo) ? ' [pinta de candado de dominio]' : '');
    if (modoSonda) log('sonda taquilla dlat: Dailymotion negó el video ' + mD[1] + ' (' + tipo + ')' + pista);
    return [];
  }
  const cualidades = j.qualities || {};
  let mejor = null;
  for (const clave of ['auto', '1080', '720', '480', '380', '240']) {
    for (const f of (cualidades[clave] || [])) {
      if (f && f.url && /mpegurl|m3u8|mp4/i.test(String(f.type || '') + '/' + String(f.url || ''))) { mejor = f.url; break; }
    }
    if (mejor) break;
  }
  if (!mejor) {
    /* último recurso: cualquier m3u8 en las cualidades */
    for (const q of Object.keys(cualidades)) {
      for (const f of (cualidades[q] || [])) {
        if (f && /\.m3u8/i.test(String(f.url || ''))) { mejor = f.url; break; }
      }
      if (mejor) break;
    }
  }
  if (!mejor) {
    if (modoSonda) log('sonda taquilla dlat: Dailymotion ' + mD[1] + ' confesó pero sin m3u8 (' + JSON.stringify(Object.keys(cualidades)) + ')');
    return [];
  }
  const mime = /\.m3u8/i.test(mejor) ? 'application/x-mpegURL' : 'video/mp4';
  if (modoSonda) log('sonda taquilla dlat: Dailymotion ' + mD[1] + ' CHAROLÓ: ' + mejor.slice(0, 120));
  return [{ url: mejor, mime: mime, headers: { Referer: 'https://www.dailymotion.com/' } }];
}

/* La táctica de la 0.3.7: la página del episodio confiesa su postid, el
 * teléfono pregunta al mensajero (admin-ajax por POST, candidatas
 * clásicas) y lo que confiese viaja como Stream con Referer. La pesca
 * queda en la MISMA memoria 'djResolv:<id>' de la captura (10 min).
 * modoSonda=true escribe TODO en el Registro (scripts del tema, postid,
 * respuesta letra a letra de cada candidata): es la sondea nueva.
 * Sin postid o sin media: null limpio (la captura sigue de segundo resort). */
/* v0.3.20: bandera del player ajeno — el resolver la lee para no
 * gastar OTRO intento de captura sobre la página del episodio. */
let dlatPlayerAjeno = null;

async function roboDeCargador(idEp, modoSonda) {
  dlatPlayerAjeno = null;
  const id = String(idEp || '').trim();
  const mx = /^([a-z0-9-]+?)(\d+)x(\d+)$/i.exec(id);
  if (!mx) return null;
  const sece = mx[2].replace(/^0+/, '') || '1';
  const nume = mx[3].replace(/^0+/, '') || '1';
  let html = '';
  try {
    const pagina = await traerEnCrudo(BASE_DLAT + '/episodio/' + id + '/', { escalera: false, timeoutMs: 12000 });
    html = pagina && pagina.text ? await pagina.text() : '';
  } catch (eP) {
    if (modoSonda) log('sonda cargador dlat: la página del episodio falló: ' + ((eP && eP.message) || eP));
    return null;
  }
  /* v0.3.17: en play el mensajero era MUDO (el Registro de la 0.3.16
   * no dijo si la taquilla corrió) — una línea que confiese qué vio. */
  if (!modoSonda) log('dlat mensajero ' + id + ': página ' + html.length + ' letras, postid=' + (pidDePagina(html) || 'NINGUNO'));
  const pid = pidDePagina(html);
  if (modoSonda) {
    /* v0.3.8: la sondea ya NO recorta los scripts (la v1 dejó el cargador
     * fuera de la foto recortando en 500 chars): lista completa por
     * bloques + body íntegro + menciones de admin-ajax/doo_player/embed_url
     * del HTML con su contexto. */
    const srcs = (html.match(/src=["'][^"']+\.js[^"']*/gi) || []);
    const bodyTag = (/<body[^>]*>/.exec(html) || [''])[0];
    log('sonda cargador dlat ' + id + ': página ' + html.length + ' letras, postid=' + (pid || 'NINGUNO') + ', scripts TOTAL ' + srcs.length + ', body=' + bodyTag.slice(0, 400));
    for (let s0 = 0; s0 < srcs.length && s0 < 24; s0 += 6) {
      log('sonda cargador dlat scripts ' + (s0 + 1) + '-' + Math.min(s0 + 6, srcs.length) + ': ' + srcs.slice(s0, s0 + 6).join(' | ').slice(0, 900));
    }
    const oc = [];
    const reOc = /admin-ajax|doo_player|embed_url|box_links|dooplayer|player_api|dtAjax/gi;
    let mo;
    while ((mo = reOc.exec(html)) !== null && oc.length < 6) {
      oc.push(mo[0] + ' @' + mo.index + ': ' + html.slice(Math.max(0, mo.index - 80), mo.index + 140).replace(/\s+/g, ' '));
    }
    log('sonda cargador dlat menciones (' + oc.length + '): ' + (oc.length ? oc.join(' ;; ') : 'NINGUNA'));
  }
  if (!pid) return null;
  /* v0.3.8: COMBINACIONES del mensajero — la primera sondea (teléfono
   * 01:09) cantó que doo_player_ajax ES la puerta (200, JSON
   * {"embed_url":"","type":false}) pero con postid=6411&nume=6&sece=1 el
   * embed vino vacío. Probar: nume relleno, sin sece, y el postid de la
   * SERIE (algunos temas guardan el reproductor en la ficha de la serie,
   * no en el episodio; el postid de la serie se roba de su propia página
   * SOLO en modo sondea para no gastar fetch en cada play). */
  let pidSerie = null;
  if (modoSonda) {
    try {
      const serieEnlace = (html.match(/https?:\/\/[^"'\s]+\/series\/[a-z0-9-]+\//i) || [])[0];
      if (serieEnlace) {
        const pgS = await traerEnCrudo(serieEnlace.replace(/[>"']*$/, ''), { escalera: false, timeoutMs: 12000 });
        const hS = pgS && pgS.text ? await pgS.text() : '';
        pidSerie = pidDePagina(hS);
        log('sonda cargador dlat: la SERIE ' + serieEnlace.replace(/^https?:\/\//, '') + ' confiesa postid=' + (pidSerie || 'NINGUNO'));
      }
    } catch (eSR) { log('sonda cargador dlat: la página de la serie falló: ' + ((eSR && eSR.message) || eSR)); }
  }
  /* v0.3.9 «LA TAQUILLA» PRIMERO: la sondea v2 (log 01:21) confesó que el
   * tema carga su player de la REST /wp-json/dooplayer/v2/<post>/tv/<fuente>
   * (play_method wp_json) — el ajax confesó embed vacío en TODAS las
   * combinaciones. Probado en vivo: fuente 1 y 2 = Dailymotion; 3..5 null. */
  const taquilla = [];
  for (const fuenteNum of ['1', '2']) {
    let tyTxt = '';
    try {
      const rT = await kino.fetch(BASE_DLAT + '/wp-json/dooplayer/v2/' + pid + '/tv/' + fuenteNum, {
        headers: { Accept: 'application/json,*/*', Referer: BASE_DLAT + '/episodio/' + id + '/' },
        timeoutMs: 12000
      });
      tyTxt = rT && rT.text ? await rT.text() : '';
    } catch (eTT) { tyTxt = null; if (modoSonda) log('sonda taquilla dlat: fuente ' + fuenteNum + ' falló: ' + ((eTT && eTT.message) || eTT)); }
    let tyEmbed = null;
    const tT = String(tyTxt || '').trim();
    if (tT.charAt(0) === '{') {
      try {
        const jT = JSON.parse(tT);
        if (jT && typeof jT.embed_url === 'string' && jT.embed_url) tyEmbed = jT.embed_url;
      } catch (eJT) { /* no era json */ }
    }
    if (modoSonda) log('sonda taquilla dlat: dooplayer/' + pid + '/tv/' + fuenteNum + ' → ' + (tyEmbed ? 'embed confesado: ' + tyEmbed.slice(0, 120) : tT.slice(0, 120)));
    if (tyEmbed) {
      const cobra = await cobrarDailymotion(tyEmbed, modoSonda, BASE_DLAT + '/episodio/' + id + '/');
      for (const m of cobra) taquilla.push(m);
      if (!taquilla.length && tyEmbed.indexOf('dailymotion') >= 0) {
        /* v0.3.11 «LA ÚLTIMA DE LA TAQUILLA»: la metadata negó el video con
         * credencial y pelada (candado de dominio, log 01:43). La mecánica
         * que NUNCA se probó: el player geo de Dailymotion REPRODUCE SOLO
         * si el embedder viaja en la URL (a diferencia del player del
         * sitio, que espera el toque); la captura de Kino pescando ese
         * play es el caso exacto para el que existe. Solo en play (la
         * sondea no tiene presupuesto de captura). Si tampoco pesca, la
         * fuente se retira con dignidad (acuerdo del registro). */
        if (modoSonda) log('sonda taquilla dlat: el geo-captura solo corre en play (no en sondea)');
        else if (kino.browser && typeof kino.browser.capture === 'function') {
          const urlGeo = tyEmbed + (tyEmbed.indexOf('?') >= 0 ? '&' : '?') + 'embedder=' + encodeURIComponent(BASE_DLAT + '/episodio/' + id + '/');
          const optsG = { timeoutMs: 20000, autoplay: true };
          if (kino.browser.captureAll === true) optsG.captureAll = true;
          try {
            const capG = await kino.browser.capture(urlGeo, optsG);
            const mediaG = capG && Array.isArray(capG.media) ? capG.media : [];
            if (mediaG.length) {
              const memoG = { t: Date.now(), media: mediaG.slice(0, 4), subs: (capG && Array.isArray(capG.subtitles)) ? capG.subtitles : [], via: 'geo' };
              try { if (kino.storage && typeof kino.storage.set === 'function') kino.storage.set('djResolv:' + id, memoG); } catch (eTT2) { /* la memoria nunca rompe */ }
              log('dlat robo ' + id + ': el GEO confesó ' + memoG.media.length + ' enlace(s) por la captura del player de Dailymotion — ' + memoG.media.map(function (m) { return String(m.url || '').slice(0, 110); }).join(' | ')); /* v0.3.29: vuelo */
              return memoG;
            }
            log('dlat robo ' + id + ': el geo-captura del player de Dailymotion no pescó');
          } catch (eG) {
            log('dlat robo ' + id + ': el geo-captura no pudo (' + ((eG && eG.code) || '') + ((eG && eG.code) ? '' : ' ' + String(eG).slice(0, 60)) + ')');
          }
        }
      }
      /* v0.3.20 «EL PLAYER AJENO»: embed confesado que NO es Dailymotion
       * (De nueve a seis, log 21:26) — el geo no aplica y el cobro
       * devolvió vacío. La captura del player ajeno (suele arrancar
       * solo) es la jugada; solo en play. */
      if (!taquilla.length && tyEmbed.indexOf('dailymotion') < 0) {
        if (modoSonda) log('sonda taquilla dlat: player ajeno (' + String(tyEmbed).split('/')[2] + ') — la captura solo corre en play');
        else if (kino.browser && typeof kino.browser.capture === 'function') {
          /* v0.3.22: el embed confesado llega de TRES formas: URL https,
           * URL protocol-relative («//listeamed.net/e/…») o HTML del player
           * (div con iframe de abyssplayer, log 00:41:10 — el «invalid_request»
           * volvió porque empieza con «<div»). Extraer la PRIMERA URL del
           * HTML, normalizar https: y dar MÁS tiempo (listeamed abrió con
           * host aprobado pero «nothing playable» en 18 s → 28 s). */
          let uAjeno = String(tyEmbed);
          if (uAjeno.charAt(0) === '<' || uAjeno.indexOf('<iframe') >= 0 || uAjeno.indexOf('<div') >= 0) {
            const mHtml = uAjeno.match(/(?:https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}[^\s"'<>]*/i);
            uAjeno = mHtml ? mHtml[0] : '';
            log('dlat robo ' + id + ': el embed venía en HTML — ' + (uAjeno ? 'URL extraída: ' + uAjeno.slice(0, 120) : 'sin URL dentro'));
          }
          if (uAjeno.indexOf('//') === 0) uAjeno = 'https:' + uAjeno;
          if (!uAjeno || !/^https?:\/\//.test(uAjeno)) continue;
          const tAjeno = dlatPlayerAjeno ? 15000 : 25000; /* v0.3.28: el SEGUNDO player ajeno baja a 15 s — que sobre presupuesto para el último tren */
          dlatPlayerAjeno = uAjeno;
          try {
            const capA = await kino.browser.capture(uAjeno, { timeoutMs: tAjeno, autoplay: true }); /* docs: timeoutMs 1-25000 — 28000 era invalid_request (log 00:46:54) */
            const mediaA = capA && Array.isArray(capA.media) ? capA.media : [];
            if (mediaA.length) {
              const memoA = { t: Date.now(), media: mediaA.slice(0, 4), subs: (capA && Array.isArray(capA.subtitles)) ? capA.subtitles : [], via: 'player-ajeno' };
              try { if (kino.storage && typeof kino.storage.set === 'function') kino.storage.set('djResolv:' + id, memoA); } catch (eA2) { /* la memoria nunca rompe */ }
              log('dlat robo ' + id + ': el player ajeno confesó ' + memoA.media.length + ' enlace(s) (' + String(mediaA[0].url || '').split('/')[2] + ')');
              return memoA;
            }
            log('dlat robo ' + id + ': la captura del player ajeno no pescó');
          } catch (eA) { log('dlat robo ' + id + ': la captura del player ajeno no pudo (' + ((eA && eA.code) || (eA && eA.message) || eA) + ')'); }
        }
      }
      if (taquilla.length) {
        const memo = { t: Date.now(), media: taquilla, subs: [], via: 'taquilla' };
        try { if (kino.storage && typeof kino.storage.set === 'function') kino.storage.set('djResolv:' + id, memo); } catch (eTT2) { /* la memoria nunca rompe */ }
        log('dlat robo ' + id + ': la taquilla confesó ' + taquilla.length + ' enlace(s) (REST dooplayer v2, fuente ' + fuenteNum + ')');
        return memo;
      }
    }
  }
  /* v0.3.17: la taquilla calla en play — el veredicto al Registro. */
  if (!modoSonda) log('dlat mensajero ' + id + (dlatPlayerAjeno ? ': la taquilla confesó un player ajeno (' + String(dlatPlayerAjeno).split('/')[2] + ') y su captura no pescó — probando el ajax' : ': la taquilla (dooplayer fuentes 1-2) no confesó embed — probando el ajax'));
  const numePad = (nume.length < 2 ? '0' + nume : nume);
  const combos = [
    { post: pid, nume: nume, sece: sece },
    { post: pid, nume: nume },
    { post: pid, nume: numePad, sece: sece }
  ];
  if (pidSerie) combos.push({ post: pidSerie, nume: nume, sece: sece });
  const poses = [];
  let muestra = '';
  for (let ci = 0; ci < combos.length; ci++) {
    const combo = combos[ci];
    const cuerpo = 'action=' + ACT_DLAT + '&post=' + combo.post + '&nume=' + combo.nume + (combo.sece ? '&sece=' + combo.sece : '');
    let txt = '';
    let st = 0;
    try {
      const r = await kino.fetch(BASE_DLAT + '/wp-admin/admin-ajax.php', {
        method: 'POST',
        headers: { Accept: '*/*', 'content-type': 'application/x-www-form-urlencoded', Referer: BASE_DLAT + '/episodio/' + id + '/' },
        body: cuerpo,
        timeoutMs: 12000
      });
      st = (r && r.status) || 0;
      txt = r && r.text ? await r.text() : '';
    } catch (eA) {
      if (modoSonda) log('sonda cargador dlat: ' + cuerpo + ' FALLÓ: ' + ((eA && eA.message) || eA));
      continue;
    }
    /* v0.3.8: el mensajero puede confesar un embed directo ({"embed_url":
     * "https://short.ink/…", "type": …}) — mp4/m3u8 SÍ vale como media;
     * un embed de reproductor ajeno (abyssplayer/short.ink según el
     * replace-domain.js) queda SOLO de pista: servirlo como Stream truena
     * en el reproductor de Kino. */
    let embedConfesado = null;
    const t2 = String(txt || '').trim();
    if (t2.charAt(0) === '{') {
      try {
        const j = JSON.parse(t2);
        if (j && typeof j.embed_url === 'string' && j.embed_url) embedConfesado = j.embed_url;
      } catch (eJ) { /* no era json */ }
    }
    const mH = mediaDeCargador(txt);
    if (embedConfesado && /\.(mp4|m3u8)/i.test(embedConfesado) && mH.media.length === 0) {
      mH.media.push({ url: embedConfesado, mime: /\.m3u8/i.test(embedConfesado) ? 'application/x-mpegURL' : 'video/mp4', headers: { Referer: BASE_DLAT + '/' } });
    }
    if (!muestra && t2) muestra = 'status ' + st + ', ' + t2.length + ' letras: ' + t2.slice(0, 130).replace(/\s+/g, ' ');
    if (modoSonda) log('sonda cargador dlat: ' + cuerpo + ' → status ' + st + ', ' + txt.length + ' letras, media=' + mH.media.length + (embedConfesado ? ', embed: ' + embedConfesado : '') + (mH.iframes.length ? ', iframes: ' + mH.iframes.join(', ') : '') + ' · ' + t2.slice(0, 160).replace(/\s+/g, ' '));
    poses.push(cuerpo);
    if (mH.media.length) {
      const memo = { t: Date.now(), media: mH.media, subs: [], via: 'ajax' };
      try { if (kino.storage && typeof kino.storage.set === 'function') kino.storage.set('djResolv:' + id, memo); } catch (eS) { /* la memoria nunca rompe */ }
      log('dlat robo ' + id + ': el mensajero confesó ' + memo.media.length + ' enlace(s) (' + cuerpo.slice(0, 60) + ')');
      return memo;
    }
  }
  if (modoSonda) log('sonda cargador dlat: ninguna combinación entregó media (' + poses.join(' | ') + ')');
  else log('dlat mensajero ' + id + ': el ajax (' + poses.length + ' combos) terminó sin media ni embed — 1º: ' + (muestra || 'sin respuesta'));
  return null;
}

/* v0.3.36 «LA LIMPIEZA Y LA LUPA»: (1) RETIRO a Yandispoiler (sitio 503
 * crónico, jamás dio datos) y a DoramasLatinoX (su dailymotion está
 * blindado por anuncios y su catálogo nunca pesca desde el teléfono) —
 * decisión del usuario; sus helpers huérfanos quedan muertos e inofensivos.
 * (2) Las tres fuentes nuevas amanecieron con el Inicio vacío: sondeos
 * NUEVOS «Sondear DoramasYT / Doramasflix / DoramasEnLatino» (escuela
 * sondeaFuente) que disecan home, búsqueda, ficha y capítulo REAL y dejan
 * TODO en el Registro para afinar los cosechadores. (3) Los selectores de
 * fuente (fuenteDeConfig y fuenteValidaPantalla) ahora son DINÁMICOS contra
 * FUENTES — antes solo aceptaban kdla/yandi/dlat y las opciones nuevas del
 * manifiesto se ignoraban. */

/* ---------- los sondeos (el corazón de la lupa) ---------- */

/* ---------- las lupas extra de la 0.3.40 (por fuente) ---------- */

/* dyt: capitulo.js COMPLETO (el tail delata la API del token cifrado),
 * la región tab-content de la ficha (¿lista completa SSR?) y el conteo
 * de anclas /ver/ de la ficha Y de la página del capítulo. */
async function lupaDyt() {
  try {
    const rJ = await traerEnCrudo('https://www.doramasyt.com/js/capitulo.js?v=17759', { escalera: false, timeoutMs: 10000 });
    const tJ = rJ && rJ.text ? await rJ.text() : '';
    log('lupa dyt capitulo.js: ' + tJ.length + ' letras — cola (1200..fin):');
    log('lupa dyt capitulo.js cola A: ' + tJ.slice(1200, 2900).replace(/\s+/g, ' '));
    log('lupa dyt capitulo.js cola B: ' + tJ.slice(2900, 4700).replace(/\s+/g, ' '));
    const rF = await traerEnCrudo(BASE_DYT + '/dorama/goblin-the-lonely-and-great-god-latino', { escalera: false, timeoutMs: 10000 });
    const tF = rF && rF.text ? await rF.text() : '';
    const iT = tF.indexOf('myTabContent');
    log('lupa dyt ficha tab-content: ' + (iT < 0 ? '(no está)' : tF.slice(iT, iT + 1400).replace(/\s+/g, ' ')));
    const hrefs = [];
    const reH = /href\s*=\s*["']([^"']*\/ver\/[^"']+)["']/gi;
    let mH;
    while ((mH = reH.exec(tF)) !== null) { const h = String(mH[1]).replace(/^https?:\/\/[^\/]+/i, ''); if (hrefs.indexOf(h) < 0 && hrefs.length < 8) hrefs.push(h); }
    log('lupa dyt ficha /ver/ (' + hrefs.length + ' de ' + ((tF.match(/\/ver\//g) || []).length) + '): ' + hrefs.join(' | ').slice(0, 600));
    const rE = await traerEnCrudo(BASE_DYT + '/ver/goblin-the-lonely-and-great-god-latino-episodio-1', { escalera: false, timeoutMs: 10000 });
    const tE = rE && rE.text ? await rE.text() : '';
    const hrefsE = [];
    const reE = /href\s*=\s*["']([^"']*\/ver\/[^"']+)["']/gi;
    let mE;
    while ((mE = reE.exec(tE)) !== null) { const h = String(mE[1]).replace(/^https?:\/\/[^\/]+/i, ''); if (hrefsE.indexOf(h) < 0 && hrefsE.length < 8) hrefsE.push(h); }
    log('lupa dyt pagina episodio: ' + tE.length + ' letras, /ver/ (' + hrefsE.length + ' de ' + ((tE.match(/\/ver\//g) || []).length) + '): ' + hrefsE.join(' | ').slice(0, 600));
    return 'lupa dyt lista';
  } catch (e) { log('lupa dyt falló: ' + ((e && e.message) || e)); return 'lupa dyt falló'; }
}

/* dfx: el vuelo NO trae los servidores — CAZAR CHUNKS: bajar los
 * /_next/static/chunks de la página del episodio y mentar las pistas de
 * API/players (escuela kdla, que así halló /api/scraper). */
async function lupaDfx() {
  try {
    const r = await traerEnCrudo(BASE_DFX + '/episodios/my-girlfriend-is-a-gumiho-1x1', { escalera: false, timeoutMs: 14000 });
    const t = r && r.text ? await r.text() : '';
    const chunks = [];
    const reC = /\/_next\/static\/chunks\/[a-z0-9._%-]+\.js/gi;
    let mC;
    while ((mC = reC.exec(t)) !== null) { if (chunks.indexOf(mC[0]) < 0 && chunks.length < 14) chunks.push(mC[0]); }
    log('lupa dfx chunks: ' + chunks.length + ' distintos, probando hasta 12');
    let conPista = 0;
    for (const c of chunks.slice(0, 12)) {
      try {
        const rc = await kino.fetch(BASE_DFX + c, { timeoutMs: 12000 });
        const tc = rc && rc.ok ? await textoDeRespuesta(rc) : '';
        if (!tc) { log('lupa dfx chunk ' + c.split('/').pop() + ': SIN letras (status ' + ((rc && rc.status) || '?') + ')'); continue; }
        const men = mencionesDeClaves(tc, 'api\\/[a-z]|servers|videoUrl|video_url|player|embed|m3u8|hls|stream|sources|iframe', 2, 100).join(' ;; ').slice(0, 400);
        if (men) { conPista++; log('lupa dfx chunk ' + c.split('/').pop() + ' (' + tc.length + ' letras): ' + men); }
        else log('lupa dfx chunk ' + c.split('/').pop() + ' (' + tc.length + ' letras): SIN pista');
      } catch (eC) { log('lupa dfx chunk ' + c + ' falló: ' + ((eC && eC.message) || eC)); }
    }
    log('lupa dfx chunks revisados: ' + Math.min(12, chunks.length) + ', con pista: ' + conPista);
    return 'lupa dfx lista';
  } catch (e) { log('lupa dfx falló: ' + ((e && e.message) || e)); return 'lupa dfx falló'; }
}

/* den: la casa hermana (doramaslat.com) cruda — hrefs de episodio, postID
 * y ajax — más sondeos del ajax de den y scripts del tema. */
async function lupaDen() {
  try {
    const rF = await traerEnCrudo(BASE_DEN + '/tvshows/el-peso-del-amor/', { escalera: false, timeoutMs: 12000 });
    const tF = rF && rF.text ? await rF.text() : '';
    const scripts = [];
    const reS = /<script[^>]+src=["']([^"']+)["']/gi;
    let mS;
    while ((mS = reS.exec(tF)) !== null && scripts.length < 10) { if (/themes|doo|dt_/i.test(mS[1])) scripts.push(mS[1]); }
    log('lupa den ficha: ' + tF.length + ' letras — scripts del tema: ' + (scripts.join(' | ').slice(0, 500) || 'ninguno'));
    if (scripts.length) {
      try {
        const rT = await traerEnCrudo(scripts[0].charAt(0) === '/' ? BASE_DEN + scripts[0] : scripts[0], { escalera: false, timeoutMs: 10000 });
        const tT = rT && rT.text ? await rT.text() : '';
        log('lupa den tema ' + scripts[0].split('/').pop() + ' (' + tT.length + ' letras): ' + (mencionesDeClaves(tT, 'admin-ajax|action|season|episod|1x|postID', 6, 120).join(' ;; ').slice(0, 700) || 'sin menciones'));
      } catch (eT) { log('lupa den tema falló: ' + ((eT && eT.message) || eT)); }
    }
    /* la casa hermana cruda */
    const rL = await traerEnCrudo('https://doramaslat.com/tvshows/mi-destino-es-amarte-doramas-latino/', { escalera: false, timeoutMs: 12000 });
    const tL = rL && rL.text ? await rL.text() : '';
    const hrefsL = [];
    const reH = /href\s*=\s*["']([^"']*(?:\d+x\d+|episodio|capitulo)[^"']*)["']/gi;
    let mH;
    while ((mH = reH.exec(tL)) !== null && hrefsL.length < 8) hrefsL.push(String(mH[1]).slice(0, 120));
    const idL = /postid-(\d+)/i.exec(tL);
    log('lupa den hermana: ' + tL.length + ' letras, status ' + ((rL && rL.status) || '?') + ', postID ' + (idL ? idL[1] : '?') + ' — hrefs: ' + (hrefsL.join(' | ').slice(0, 700) || 'NINGUNO'));
    if (idL) {
      try {
        const rA = await traerEnCrudo('https://doramaslat.com/wp-admin/admin-ajax.php?action=action_select_season&season=1&postID=' + idL[1], { escalera: false, timeoutMs: 10000 });
        const tA = rA && rA.text ? await rA.text() : '';
        const hrefsA = (tA.match(/href\s*=\s*["'][^"']+["']/gi) || []).slice(0, 5);
        log('lupa den hermana ajax: status ' + ((rA && rA.status) || '?') + ', ' + tA.length + ' letras — hrefs: ' + (hrefsA.join(' | ').slice(0, 400) || tA.slice(0, 150).replace(/\s+/g, ' ')));
      } catch (eA) { log('lupa den hermana ajax falló: ' + ((eA && eA.code) || eA)); }
    }
    /* variantes de URL del episodio en AMBOS dominios (kino.fetch da el status real) */
    const caminos = ['/tvshows/el-peso-del-amor/1x1/', '/episodios/el-peso-del-amor-1x1/', '/episode/el-peso-del-amor-1x1/', '/tvshows/el-peso-del-amor/1x1'];
    for (const c of caminos) {
      for (const b of [BASE_DEN, 'https://doramaslat.com']) {
        try {
          const rV = await traerEnCrudo(b + c, { escalera: false, timeoutMs: 8000 });
          const tV = rV && rV.text ? await rV.text() : '';
          log('lupa den variante ' + (b === BASE_DEN ? 'den' : 'lat') + c + ': status ' + ((rV && rV.status) || '?') + ', ' + tV.length + ' letras' + (/404|no encontrad/i.test(tV.slice(0, 400)) ? ' (404)' : ''));
        } catch (eV) { log('lupa den variante ' + b + c + ' falló: ' + ((eV && eV.code) || eV)); }
      }
    }
    return 'lupa den lista';
  } catch (e) { log('lupa den falló: ' + ((e && e.message) || e)); return 'lupa den falló'; }
}

async function action(key) {
  if (key === 'sondaKdla') {
    /* Huella 21 nov: catálogo /series y fichas /drama/NNNNN (el 404 de
     * /serie/ y /dramas ya confesado). La ficha real revela episodios. */
    const destinos = ['/', '/series', '/drama/70754', '/drama/303143', '/buscar?q=amor'];
    return { message: await sondeaFuente('Kdramas.lat', BASE_KDLA, destinos, PATRON_KDLA, 'capitulo|episodio') };
  }
  if (key === 'sondaKdlaPlay') {
    /* v0.3.15: la ficha del capítulo REAL («Mi némesis» 1x1) en modo
     * diagnosticador — delata dónde esconde el vídeo la página. */
    try {
      const r = await traerPagina(BASE_KDLA + '/drama/303143/ver/1', { timeoutMs: 14000 });
      if (r && r.ok && r.text) {
        const html = String(r.text);
        const g = mediosGenericosDeHtml(html);
        log('sonda reproductor kdla: /drama/303143/ver/1 status 200, ' + html.length + ' letras, media=' + g.media.length + (g.media.length ? ' → ' + g.media.map(function (x) { return x.url.slice(0, 90); }).join(' | ').slice(0, 250) : '') + ', iframes=' + g.iframes.length + (g.iframes.length ? ' → ' + g.iframes.join(' | ').slice(0, 300) : ''));
        log('sonda reproductor kdla: __next_f ' + (/self\.__next_f\.push/.test(html) ? 'PRESENTE' : 'ausente') + ' · menciones: ' + (mencionesDeClaves(html, 'm3u8|\.mp4|<iframe|player|servidores?|servers?|file\s*:', 6, 150).join(' ;; ').slice(0, 600) || 'NINGUNA'));
        /* v0.3.19: los servidores son IDs (vip-0..8) que JS pinta — el
         * embed lo cobra una API al elegir. Los chunks de /_next delatan
         * la ruta: bajar hasta 4 y mentar api/|vip|embed|filemoon… */
        {
          const chunks = [];
          const reCh = /\/_next\/static\/chunks\/[a-z0-9._\/%5B%5D-]+\.js/gi; let mCh;
          while ((mCh = reCh.exec(html)) !== null && chunks.length < 14) { if (chunks.indexOf(mCh[0]) < 0) chunks.push(mCh[0]); }
          /* v0.3.20: los 4 primeros eran framework (React/Next, log 21:25).
           * Prioridad: chunks de /app/ (el player vive ahí), tope 8; solo
           * se reportan los que traen pista del cobro. */
          const preferidos = chunks.filter(function (c) { return c.indexOf('/app/') >= 0; });
          const cola = preferidos.concat(chunks.filter(function (c) { return c.indexOf('/app/') < 0; }));
          log('kdla sondea chunks: ' + chunks.length + ' distintos (' + preferidos.length + ' de app/), probando hasta 12');
          let conPista = 0;
          for (const c of cola.slice(0, 12)) {
            try {
              const rc = await kino.fetch(BASE_KDLA + c, { timeoutMs: 12000 });
              const tc = rc && rc.ok && rc.text ? await rc.text() : '';
              if (!tc) { log('kdla chunk ' + c.split('/').pop() + ': SIN letras (status ' + ((rc && rc.status) || '?') + ')'); continue; }
              const men = mencionesDeClaves(tc, 'api/[a-z]|vip-|servers|embed|filemoon|dood\.|streamwish|vidguard|primeload|vidsrc|hls|m3u8|taquilla', 4, 200).join(' ;; ').slice(0, 550);
              /* v0.3.21: loguear SIEMPRE cada chunk probado (pista o «SIN
               * pista») — el async del head (35tv…) era invisible. */
              if (men) { conPista++; log('kdla chunk ' + c.split('/').pop() + ' (' + tc.length + ' letras): ' + men); }
              else { log('kdla chunk ' + c.split('/').pop() + ' (' + tc.length + ' letras): SIN pista'); }
            } catch (eC) { log('kdla chunk ' + c + ' falló: ' + ((eC && eC.message) || eC)); }
          }
          log('kdla chunks revisados: ' + Math.min(12, cola.length) + ', con pista: ' + conPista);
        }
        return { message: 'La sondea del reproductor de Kdramas.lat terminó: lo que confesó quedó en el Registro. Mándame el Registro (Ajustes ▸ Registro de DoramasJing) y afino el play.' };
      }
      return { message: 'La sondea del reproductor no pudo abrir la página del capítulo (' + ((r && r.status) || 'sin respuesta') + '). Mándame el Registro igual.' };
    } catch (eS) {
      return { message: 'La sondea del reproductor falló: ' + ((eS && eS.message) || eS) + '. Mándame el Registro igual.' };
    }
  }
  if (key === 'sondaDyt') {
    /* v0.3.36: la lupa de las fuentes nuevas — home, búsqueda en servidor,
     * ficha y capítulo REAL; todo lo que confiesen queda en el Registro. */
    const destinos = ['/', '/buscar?q=gumiho', '/dorama/goblin-the-lonely-and-great-god-latino', '/ver/goblin-the-lonely-and-great-god-latino-1'];
    const msg = await sondeaFuente('DoramasYT', BASE_DYT, destinos, PATRON_DYT, 'capitulo|episodio');
    const extra = await lupaDyt();
    return { message: msg + ' ' + extra };
  }
  if (key === 'sondaDfx') {
    const destinos = ['/', '/buscar?q=gumiho', '/doramas-online/my-girlfriend-is-a-gumiho', '/episodios/my-girlfriend-is-a-gumiho-1x1'];
    const msg = await sondeaFuente('Doramasflix', BASE_DFX, destinos, PATRON_DFX, 'capitulo|episodio');
    const extra = await lupaDfx();
    return { message: msg + ' ' + extra };
  }
  if (key === 'sondaDen') {
    const destinos = ['/', '/?s=amarte', '/tvshows/mi-destino-es-amarte/'];
    const msg = await sondeaFuente('DoramasEnLatino', BASE_DEN, destinos, PATRON_DEN, 'capitulo|episodio');
    const extra = await lupaDen();
    return { message: msg + ' ' + extra };
  }
  if (key === 'acercaDe') {
    return { message: 'DoramasJing v' + VERSION + ' — doramas en español por Susejing, hermano de AniJing. GPL-3.0: usa, mejora y comparte con crédito.' };
  }
  return null;
}

/* ===================== LA PANTALLA (v0.3.0, escuela AniJing) ===================== */

const CLAVE_FUENTE_PANTALLA = 'doramasjing_fuente_pantalla';

function fuenteValidaPantalla(x) {
  const v = String(x || '').toLowerCase().trim();
  return (v === 'todas' || FUENTES[v]) ? v : '';
}

function fuenteDePantalla(state) {
  if (state && fuenteValidaPantalla(state.fuente)) return state.fuente;
  try {
    const g = kino.storage && kino.storage.get;
    if (typeof g === 'function') return fuenteValidaPantalla(kino.storage.get(CLAVE_FUENTE_PANTALLA)) || 'todas';
  } catch (e) { /* el almacen falla sin miedo: 'todas' */ }
  return 'todas';
}

/* Las mismas filas del Inicio, con la fuente elegida en EL LIENZO
 * (no el setting de Ajustes). Cada fila viaja sellada con su fuente
 * (fila.fuente) para que «Todas» pueda agrupar por bloques tocables. */
/* La memoria de la pantalla: filas recortadas con marca de tiempo. La
 * pantalla NO puede usar el navegador oculto (la plataforma lo niega fuera
 * de search/home/browse/episodes/details/section/resolve), así que las
 * fuentes que dependen de él (yandi) se sirven de lo guardado en
 * cualquier flujo en que el teléfono sí pudo (escuela AniJing, memoria
 * de secciones). */
function pantallaMemoriaSet(fid, filas) {
  try {
    if (!kino.storage || typeof kino.storage.set !== 'function' || !Array.isArray(filas) || !filas.length) return;
    const delgadas = filas.slice(0, 4).map(function (fila) {
      return { id: fila.id, title: fila.title, ref: fila.ref, items: (fila.items || []).slice(0, 20) };
    });
    if (!delgadas.length) return;
    /* v0.3.4: la memoria se engorda con cariño — la fila de la lupa se
     * SUMA sin pisar las de la portada (fuera duplicados por id, tope
     * de 6 filas por fuente). */
    const prev = pantallaMemoriaGet(fid);
    let fin = delgadas;
    if (prev && Array.isArray(prev.filas) && prev.filas.length) {
      const viejas = prev.filas.filter(function (x) {
        return x && x.id && delgadas.every(function (d) { return d.id !== x.id; });
      });
      fin = delgadas.concat(viejas).slice(0, 6);
    }
    kino.storage.set('djMemoria:' + fid, { t: Date.now(), filas: fin });
    /* v0.3.20: la memoria de yandi no aparecía en la pantalla aunque la
     * home pescó 10 tarjetas — rastro para cazar el hueco. */
    log('memoria ' + fid + ' guardada: ' + fin.length + ' fila(s), ' + fin.reduce(function (a, f) { return a + (f.items || []).length; }, 0) + ' tarjetas');
  } catch (e) { /* la memoria falla sin miedo */ }
}

function pantallaMemoriaGet(fid) {
  try {
    const raw = (kino.storage && typeof kino.storage.get === 'function') ? kino.storage.get('djMemoria:' + fid) : null;
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.filas) || !raw.filas.length) return null;
    return raw;
  } catch (e) { return null; }
}

function pantallaEdad(t) {
  const mins = Number.isFinite(t) ? Math.round((Date.now() - t) / 60000) : -1;
  if (mins < 0) return 'edad desconocida';
  if (mins < 60) return 'de hace ' + mins + ' min';
  return 'de hace ' + Math.round(mins / 60) + ' h';
}

async function pantallaCargar(fuente) {
  const elegida = fuenteValidaPantalla(fuente) || 'todas';
  const fuentes = (elegida !== 'todas' && FUENTES[elegida]) ? [FUENTES[elegida]] : Object.values(FUENTES);
  const rtas = await Promise.all(fuentes.map(async (f) => {
    let filas = null;
    /* v0.3.12: memoria PRIMERO si es reciente (< 30 min) — la pantalla no
     * tiene permiso del navegador oculto, así que pedir portada fresca
     * aquí solo produce el spam not_allowed y espera de más. Con memoria
     * joven se sirve de una; sin ella, la portada corre (sus fetch
     * directos sí son legales, solo la escalera al navegador se corta). */
    const mem0 = pantallaMemoriaGet(f.id);
    if (mem0 && Number.isFinite(mem0.t) && (Date.now() - mem0.t) < 30 * 60 * 1000) {
      log('la pantalla usó la memoria de ' + f.id + ' (' + pantallaEdad(mem0.t) + ')');
      filas = mem0.filas.map(function (fila) { const c = Object.assign({}, fila); c.fuente = f.id; return c; });
    } else {
      try {
        filas = await f.portada({ sinNavegador: true });
        for (const fila of filas || []) fila.fuente = f.id;
      } catch (e) {
        log('portada falló en ' + f.id + ' (pantalla)', (e && e.message) || String(e));
      }
    }
    /* v0.3.2: la memoria pesca EN LOS DOS CASOS — la fuente que TIRA y
     * la fuente que se traga su error y devuelve vacía (la casita
     * de yandi devolvía [] sin vomitar jamás). */
    if (filas && filas.length) {
      pantallaMemoriaSet(f.id, filas);
      return filas;
    }
    const mem = pantallaMemoriaGet(f.id);
    if (mem) {
      log('la pantalla usó la memoria de ' + f.id + ' (' + pantallaEdad(mem.t) + ')');
      for (const fila of mem.filas) fila.fuente = f.id;
      return mem.filas;
    }
    return [];
  }));
  const filas = [];
  for (let i = 0; i < fuentes.length; i++) {
    const nom = (fuentes[i] && fuentes[i].etiqueta) || 'la fuente';
    if (rtas[i] && rtas[i].length) for (const fila of rtas[i]) filas.push(fila);
    /* v0.3.3 (capturas 19:26): «sin datos por ahora» no decía CÓMO salir
     * del hoyo. El aviso ahora manda al Inicio o a la lupa: ese camino sí
     * puede usar el navegador oculto y llena la memoria de la pantalla. */
    else filas.push({ id: 'aviso-' + (fuentes[i] ? fuentes[i].id : 'x'), fuente: fuentes[i] ? fuentes[i].id : 'x', title: nom + ': sin datos por ahora — pasa por el Inicio o busca un título de esta fuente y regresa (eso llena la memoria)', ref: '', items: [] });
  }
  return filas;
}

function rielDePantalla(fila) {
  if (!fila || !fila.items || !fila.items.length) {
    return { type: 'Text', text: String((fila && fila.title) || ''), style: 'bodySmall', padding: 4 };
  }
  const riel = { type: 'titleRail', title: String(fila.title || ''), items: fila.items };
  if (fila.ref) riel.ref = String(fila.ref);
  return riel;
}

async function screen(arg) {
  const a = arg || {};
  const state = a.state && typeof a.state === 'object' ? a.state : {};
  const filas = Array.isArray(state.filas) ? state.filas : null;
  const cuerpo = [];
  if (state.elegirFuentes === true) {
    /* El selector dibujado AQUÍ, sin el corte de 8 del menú nativo:
     * una fila por fuente con ✓ sobre la activa (escuela AniJing
     * 0.6.11 «La lista completa»). */
    const actual = fuenteValidaPantalla(state.fuente) || 'todas';
    const opciones = [{ id: 'todas', nombre: 'Todas las fuentes' }].concat(Object.values(FUENTES).map((f) => ({ id: f.id, nombre: f.etiqueta || f.id })));
    for (const x of opciones) {
      cuerpo.push({ type: 'Text', text: (x.id === actual ? '✓ ' : '') + x.nombre, style: 'h3', onTap: { event: 'elegirFuente', arg: x.id } });
    }
    cuerpo.push({ type: 'Button', labelText: 'Cancelar', onPressed: 'cerrarFuentes', alignSelf: 'center' });
  } else if (state.errorPantalla === true) {
    cuerpo.push({ type: 'errorState', title: 'No se pudo cargar', text: 'Ninguna fuente respondió. Revisa tu conexión y vuelve a probar.' });
    cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargar', alignSelf: 'center' });
  } else if (filas && !filas.length) {
    cuerpo.push({ type: 'emptyState', title: 'Nada por ahora', text: 'Ninguna fuente trajo doramas en este momento. Prueba con otra o vuelve más tarde.', icon: 'movie' });
    cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargar', alignSelf: 'center' });
  } else if (!filas) {
    cuerpo.push({ type: 'Skeleton', shape: 'block', height: 240 });
  } else if ((fuenteValidaPantalla(state.fuente) || 'todas') === 'todas') {
    /* «Todas»: UN bloque por fuente, encabezado grande tocable —
     * toucharlo pasa a esa fuente (escuela AniJing 0.5.0). */
    const bloques = [];
    const vistos = {};
    for (const fila of filas) {
      const fid = fila.fuente || 'x';
      if (!vistos[fid]) { vistos[fid] = true; bloques.push({ fuente: fid, rieles: [] }); }
      for (const b of bloques) if (b.fuente === fid) b.rieles.push(rielDePantalla(fila));
    }
    for (const b of bloques) {
      const f = FUENTES[b.fuente];
      const hijos = [{
        type: 'Text', text: f ? f.etiqueta : b.fuente, style: 'h3',
        tooltip: 'Ver solo esta fuente', tooltipEn: 'Show this source only',
        onTap: { event: 'fuente', arg: b.fuente }
      }];
      for (const riel of b.rieles) hijos.push(riel);
      cuerpo.push({ type: 'Column', gap: 12, children: hijos });
    }
    cuerpo.push({ type: 'Text', text: 'DoramasJing v' + VERSION + ' · El dorama con la firma de Susejing', style: 'caption', padding: 4 });
  } else {
    for (const fila of filas) cuerpo.push(rielDePantalla(fila));
    cuerpo.push({ type: 'Text', text: 'DoramasJing v' + VERSION + ' · El dorama con la firma de Susejing', style: 'caption', padding: 4 });
  }
  return {
    type: 'Scaffold',
    appBar: {
      type: 'AppBar', dense: true, divider: false, mergeWithKinoBar: true,
      leading: { type: 'IconButton', icon: 'arrow_back', labelText: 'Cerrar', onPressed: { go: { close: true } } },
      title: 'DoramasJing',
      actions: [
        { type: 'IconButton', icon: 'tune', labelText: 'Elegir fuente', onPressed: 'fuentes' }
      ]
    },
    body: {
      type: 'SingleChildScrollView',
      children: [{
        type: 'Column',
        gap: 16,
        padding: { compact: 12, medium: 16, expanded: 24 },
        children: cuerpo
      }]
    }
  };
}

async function screenEvent(e) {
  const ev = e || {};
  const state = ev.state && typeof ev.state === 'object' ? ev.state : {};
  const nombre = String(ev.name || '');
  if (nombre === 'open' || nombre === 'recargar') {
    const fuente = fuenteDePantalla(state);
    try {
      const filas = await pantallaCargar(fuente);
      return { state: { fuente: fuente, filas: filas, errorPantalla: false } };
    } catch (err) {
      log('cargar la pantalla falló', (err && err.message) || String(err));
      return { state: { fuente: fuente, errorPantalla: true } };
    }
  }
  if (nombre === 'fuentes') {
    const ns = Object.assign({}, state);
    ns.elegirFuentes = !ns.elegirFuentes;
    return { state: ns };
  }
  if (nombre === 'cerrarFuentes') {
    const ns = Object.assign({}, state);
    ns.elegirFuentes = false;
    return { state: ns };
  }
  if (nombre === 'elegirFuente' || nombre === 'fuente') {
    const nueva = fuenteValidaPantalla(ev.arg) || 'todas';
    try {
      if (kino.storage && typeof kino.storage.set === 'function') kino.storage.set(CLAVE_FUENTE_PANTALLA, nueva);
    } catch (eS) {
      log('no se pudo guardar la fuente', (eS && eS.message) || String(eS));
    }
    try {
      const filas = await pantallaCargar(nueva);
      const rta = { state: { fuente: nueva, filas: filas, errorPantalla: false, elegirFuentes: false } };
      const nom = nueva === 'todas' ? 'Todas las fuentes' : ((FUENTES[nueva] && FUENTES[nueva].etiqueta) || nueva);
      rta.toast = nom;
      return rta;
    } catch (err) {
      log('cargar «' + nueva + '» falló', (err && err.message) || String(err));
      return { state: { fuente: nueva, errorPantalla: true, elegirFuentes: false } };
    }
  }
  return null;
}

/* ===================== FIN DE LA PANTALLA ===================== */

export { search, home, browse, episodes, details, resolve, action, screen, screenEvent };
