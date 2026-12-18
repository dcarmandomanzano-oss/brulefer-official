/* BRULEFER (EC) — sitio oficial */
(function(){
"use strict";
const WA = "593993618195";
const MAIL = "rolando.bruno07@gmail.com";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

/* ---------- i18n ---------- */
const I18N = {
es:{chile:"CHILE",flyers_h:"Archivo de presentaciones",sc_new:"NUEVO",sc_liveset:"LIVE SET",nav_sets:"Sets en vivo",sets_h:"Sets en vivo / Live sets",sets_sub:"Mira y escucha sus sets directo aquí, sin salir de la web.",video_set:"VIDEO SET",watch_yt:"Ver en YouTube",channel_yt:"Canal @bruleferec",open_sc:"Abrir en SoundCloud",gallery_title:"Galería editorial",nav_bio:"Bio",nav_music:"Música",nav_store:"Tienda",nav_tour:"Fechas",nav_gallery:"Galería",nav_booking:"Booking",cart:"Carrito",
hero_loc:"VIÑA DEL MAR, CHILE · ECUADOR",hero_eyebrow:"DJ · PRODUCTOR · TECH MINIMAL / DEEP TECH",badge_world:"MUNDIAL · ESSENTIAL MINIMAL",
cta_listen:"Escuchar ahora",cta_store:"Tienda — Drop 001",scroll:"DESLIZA",
bio_title:"Bio & Trayectoria",
bio_p1:"es un músico multiinstrumentista, DJ y productor ecuatoriano, vinculado a la música desde los 9 años a través de la guitarra, la batería, el canto, la música clásica y el rock.",
bio_p2:"A los 15 años incursionó en el mundo del DJing, desarrollando una identidad sonora influenciada por el Tech Minimal, Deep Tech, Techno y Progressive, con referencias de bandas como Pink Floyd, Marilyn Manson y Slipknot, además de elementos del Hip Hop.",
bio_p3:"Sus producciones han sido acogidas por sellos como UnderNo Illusion, Crazy Nutz, Ole Records, Fleshtones y HOTOVEN, alcanzando el Top 45 en Tech House en Beatport con “Spit It Out” y el Top 23 mundial en Essential Minimal / Deep Tech. Hoy está radicado en Viña del Mar, Chile, desde donde lleva su sonido a pistas de Sudamérica.",
m_world:"MUNDIAL · MINIMAL / DEEP TECH",m_labels:"SELLOS DISCOGRÁFICOS",m_route:"ECUADOR → VIÑA DEL MAR",labels_title:"SELLOS QUE HAN PUBLICADO SU MÚSICA",
music_title:"Música & Releases",official_artist:"ARTISTA OFICIAL",open:"Abrir ↗",
store_title:"Tienda oficial",ref_collection:"COLECCIÓN REFERENCIAL",drop_h:"Merch oficial BRULEFER (EC)",drop_sub:"Streetwear underground, vinilo de edición limitada y sonidos del estudio.",
demo_note:"Colección Demo / Precios referenciales en USD editables",f_all:"Todo",f_wear:"Ropa",f_acc:"Accesorios",f_music:"Música & Digital",pay_with:"Paga con",
tour_title:"Tour & Presentaciones",tour_sub:"Recorrido underground entre ciudades, clubes y escenas independientes.",next_kicker:"AGENDA",next_title:"Próximas fechas 2026 — Chile & Sudamérica",next_text:"Nuevas fechas en confirmación. Consultar booking para disponibilidad.",next_btn:"Solicitar fecha",
sets_title:"Mira sus sets en vivo en YouTube",
booking_title:"Booking & Contacto",booking_h:"Lleva el sonido de BRULEFER (EC) a tu pista.",booking_p:"Clubes, festivales, eventos privados y showcases en Chile, Ecuador y Sudamérica.",email:"CORREO",base:"BASE",
f_name:"Nombre",f_email:"Correo",f_date:"Fecha del evento",f_city:"Ciudad / Club",f_type:"Tipo de evento",f_msg:"Mensaje",t_club:"Club",t_private:"Evento privado",t_other:"Otro",
send_wa:"Enviar por WhatsApp",send_mail:"Enviar por correo",fans_h:"Únete a la lista de fans",fans_p:"Recibe avisos de nuevos lanzamientos, fechas y drops de la tienda.",fans_btn:"Registrarme",
rights:"Todos los derechos reservados",back_top:"Volver arriba ↑",viz_off:"VISUALIZADOR · APAGADO",viz_on:"MODO AMBIENTE · ACTIVO",
cart_title:"TU CARRITO",ship_note:"Envío y entrega se coordinan al confirmar el pedido.",order_wa:"Pedir por WhatsApp",pay_paypal:"Pagar con PayPal",
paypal_info:"Paga con PayPal enviando el total a este correo, o abre el pago directo:",copy:"Copiar",copied:"Correo copiado ✓",paypal_open:"Abrir pago en PayPal ↗",
add:"Agregar al carrito",soldout:"Agotado",added:"Agregado al carrito",choose_size:"Elige una talla",size:"TALLA",remove:"Eliminar",empty:"Tu carrito está vacío.",cart_empty_msg:"Agrega productos antes de continuar.",
limited:"EDICIÓN LIMITADA",digital:"DESCARGA DIGITAL",sold_tag:"AGOTADO",new_tag:"NUEVO",onesize:"TALLA ÚNICA",
req:"Completa tu nombre y correo.",sent_wa:"Abriendo WhatsApp…",sent_mail:"Abriendo tu correo…",fan_ok:"Gracias. Abriendo WhatsApp para confirmar tu registro…",fan_bad:"Escribe un correo válido.",
wa_order_intro:"Hola BRULEFER (EC), quiero hacer este pedido de la tienda:",wa_total:"Total",wa_booking_intro:"Hola, quiero contratar a BRULEFER (EC).",wa_fan:"Hola, quiero unirme a la lista de fans de BRULEFER (EC). Mi correo:",
bk_name:"Nombre",bk_email:"Correo",bk_date:"Fecha del evento",bk_city:"Ciudad / Club",bk_type:"Tipo de evento",bk_msg:"Mensaje",subject:"Booking BRULEFER (EC)",
ecuador:"ECUADOR"},
en:{chile:"CHILE",flyers_h:"Show archive",sc_new:"NEW",sc_liveset:"LIVE SET",nav_sets:"Live sets",sets_h:"Live sets",sets_sub:"Watch and listen to his sets right here, without leaving the site.",video_set:"VIDEO SET",watch_yt:"Watch on YouTube",channel_yt:"Channel @bruleferec",open_sc:"Open on SoundCloud",gallery_title:"Editorial gallery",nav_bio:"Bio",nav_music:"Music",nav_store:"Store",nav_tour:"Tour",nav_gallery:"Gallery",nav_booking:"Booking",cart:"Cart",
hero_loc:"VIÑA DEL MAR, CHILE · ECUADOR",hero_eyebrow:"DJ · PRODUCER · TECH MINIMAL / DEEP TECH",badge_world:"WORLDWIDE · ESSENTIAL MINIMAL",
cta_listen:"Listen now",cta_store:"Store — Drop 001",scroll:"SCROLL",
bio_title:"Bio & Journey",
bio_p1:"is an Ecuadorian multi-instrumentalist, DJ and producer who has been involved in music since the age of 9 through guitar, drums, singing, classical music and rock.",
bio_p2:"At 15 he stepped into DJing, developing a sonic identity influenced by Tech Minimal, Deep Tech, Techno and Progressive, with references from bands like Pink Floyd, Marilyn Manson and Slipknot, as well as Hip Hop elements.",
bio_p3:"His productions have been released by labels such as UnderNo Illusion, Crazy Nutz, Ole Records, Fleshtones and HOTOVEN, reaching Top 45 in Tech House on Beatport with “Spit It Out” and Top 23 worldwide in Essential Minimal / Deep Tech. He is now based in Viña del Mar, Chile, from where he brings his sound to dancefloors across South America.",
m_world:"WORLDWIDE · MINIMAL / DEEP TECH",m_labels:"RECORD LABELS",m_route:"ECUADOR → VIÑA DEL MAR",labels_title:"LABELS THAT HAVE RELEASED HIS MUSIC",
music_title:"Music & Releases",official_artist:"OFFICIAL ARTIST",open:"Open ↗",
store_title:"Official store",ref_collection:"REFERENCE COLLECTION",drop_h:"Official BRULEFER (EC) merch",drop_sub:"Underground streetwear, limited-edition vinyl and sounds from the studio.",
demo_note:"Demo collection / Reference prices in USD, editable",f_all:"All",f_wear:"Apparel",f_acc:"Accessories",f_music:"Music & Digital",pay_with:"Pay with",
tour_title:"Tour & Performances",tour_sub:"An underground journey through cities, clubs and independent scenes.",next_kicker:"SCHEDULE",next_title:"Upcoming 2026 dates — Chile & South America",next_text:"New dates to be confirmed. Contact booking for availability.",next_btn:"Request a date",
sets_title:"Watch his live sets on YouTube",
booking_title:"Booking & Contact",booking_h:"Bring the BRULEFER (EC) sound to your dancefloor.",booking_p:"Clubs, festivals, private events and showcases in Chile, Ecuador and South America.",email:"EMAIL",base:"BASE",
f_name:"Name",f_email:"Email",f_date:"Event date",f_city:"City / Club",f_type:"Event type",f_msg:"Message",t_club:"Club",t_private:"Private event",t_other:"Other",
send_wa:"Send via WhatsApp",send_mail:"Send via email",fans_h:"Join the fan list",fans_p:"Get alerts about new releases, dates and store drops.",fans_btn:"Sign me up",
rights:"All rights reserved",back_top:"Back to top ↑",viz_off:"VISUALIZER · OFF",viz_on:"AMBIENT MODE · ON",
cart_title:"YOUR CART",ship_note:"Shipping and delivery are arranged when the order is confirmed.",order_wa:"Order via WhatsApp",pay_paypal:"Pay with PayPal",
paypal_info:"Pay with PayPal by sending the total to this email, or open the direct payment:",copy:"Copy",copied:"Email copied ✓",paypal_open:"Open PayPal payment ↗",
add:"Add to cart",soldout:"Sold out",added:"Added to cart",choose_size:"Choose a size",size:"SIZE",remove:"Remove",empty:"Your cart is empty.",cart_empty_msg:"Add products before continuing.",
limited:"LIMITED EDITION",digital:"DIGITAL DOWNLOAD",sold_tag:"SOLD OUT",new_tag:"NEW",onesize:"ONE SIZE",
req:"Please fill in your name and email.",sent_wa:"Opening WhatsApp…",sent_mail:"Opening your email…",fan_ok:"Thanks! Opening WhatsApp to confirm your sign-up…",fan_bad:"Enter a valid email.",
wa_order_intro:"Hi BRULEFER (EC), I would like to place this store order:",wa_total:"Total",wa_booking_intro:"Hi, I would like to book BRULEFER (EC).",wa_fan:"Hi, I want to join the BRULEFER (EC) fan list. My email:",
bk_name:"Name",bk_email:"Email",bk_date:"Event date",bk_city:"City / Club",bk_type:"Event type",bk_msg:"Message",subject:"Booking BRULEFER (EC)",
ecuador:"ECUADOR"},
pt:{chile:"CHILE",flyers_h:"Arquivo de apresentações",sc_new:"NOVO",sc_liveset:"LIVE SET",nav_sets:"Sets ao vivo",sets_h:"Sets ao vivo / Live sets",sets_sub:"Assista e ouça seus sets direto aqui, sem sair do site.",video_set:"VIDEO SET",watch_yt:"Ver no YouTube",channel_yt:"Canal @bruleferec",open_sc:"Abrir no SoundCloud",gallery_title:"Galeria editorial",nav_bio:"Bio",nav_music:"Música",nav_store:"Loja",nav_tour:"Datas",nav_gallery:"Galeria",nav_booking:"Booking",cart:"Carrinho",
hero_loc:"VIÑA DEL MAR, CHILE · EQUADOR",hero_eyebrow:"DJ · PRODUTOR · TECH MINIMAL / DEEP TECH",badge_world:"MUNDIAL · ESSENTIAL MINIMAL",
cta_listen:"Ouvir agora",cta_store:"Loja — Drop 001",scroll:"ROLE",
bio_title:"Bio & Trajetória",
bio_p1:"é um músico multi-instrumentista, DJ e produtor equatoriano, ligado à música desde os 9 anos por meio da guitarra, da bateria, do canto, da música clássica e do rock.",
bio_p2:"Aos 15 anos entrou no mundo do DJing, desenvolvendo uma identidade sonora influenciada pelo Tech Minimal, Deep Tech, Techno e Progressive, com referências de bandas como Pink Floyd, Marilyn Manson e Slipknot, além de elementos do Hip Hop.",
bio_p3:"Suas produções foram lançadas por selos como UnderNo Illusion, Crazy Nutz, Ole Records, Fleshtones e HOTOVEN, alcançando o Top 45 em Tech House na Beatport com “Spit It Out” e o Top 23 mundial em Essential Minimal / Deep Tech. Hoje mora em Viña del Mar, Chile, de onde leva seu som às pistas da América do Sul.",
m_world:"MUNDIAL · MINIMAL / DEEP TECH",m_labels:"SELOS DISCOGRÁFICOS",m_route:"EQUADOR → VIÑA DEL MAR",labels_title:"SELOS QUE LANÇARAM SUA MÚSICA",
music_title:"Música & Releases",official_artist:"ARTISTA OFICIAL",open:"Abrir ↗",
store_title:"Loja oficial",ref_collection:"COLEÇÃO REFERENCIAL",drop_h:"Merch oficial BRULEFER (EC)",drop_sub:"Streetwear underground, vinil de edição limitada e sons do estúdio.",
demo_note:"Coleção Demo / Preços referenciais em USD editáveis",f_all:"Tudo",f_wear:"Roupas",f_acc:"Acessórios",f_music:"Música & Digital",pay_with:"Pague com",
tour_title:"Tour & Apresentações",tour_sub:"Um percurso underground por cidades, clubes e cenas independentes.",next_kicker:"AGENDA",next_title:"Próximas datas 2026 — Chile & América do Sul",next_text:"Novas datas em confirmação. Consulte o booking para disponibilidade.",next_btn:"Solicitar data",
sets_title:"Veja seus sets ao vivo no YouTube",
booking_title:"Booking & Contato",booking_h:"Leve o som de BRULEFER (EC) para a sua pista.",booking_p:"Clubes, festivais, eventos privados e showcases no Chile, Equador e América do Sul.",email:"E-MAIL",base:"BASE",
f_name:"Nome",f_email:"E-mail",f_date:"Data do evento",f_city:"Cidade / Clube",f_type:"Tipo de evento",f_msg:"Mensagem",t_club:"Clube",t_private:"Evento privado",t_other:"Outro",
send_wa:"Enviar pelo WhatsApp",send_mail:"Enviar por e-mail",fans_h:"Entre na lista de fãs",fans_p:"Receba avisos de novos lançamentos, datas e drops da loja.",fans_btn:"Quero me registrar",
rights:"Todos os direitos reservados",back_top:"Voltar ao topo ↑",viz_off:"VISUALIZADOR · DESLIGADO",viz_on:"MODO AMBIENTE · ATIVO",
cart_title:"SEU CARRINHO",ship_note:"Envio e entrega são combinados ao confirmar o pedido.",order_wa:"Pedir pelo WhatsApp",pay_paypal:"Pagar com PayPal",
paypal_info:"Pague com PayPal enviando o total para este e-mail, ou abra o pagamento direto:",copy:"Copiar",copied:"E-mail copiado ✓",paypal_open:"Abrir pagamento no PayPal ↗",
add:"Adicionar ao carrinho",soldout:"Esgotado",added:"Adicionado ao carrinho",choose_size:"Escolha um tamanho",size:"TAMANHO",remove:"Remover",empty:"Seu carrinho está vazio.",cart_empty_msg:"Adicione produtos antes de continuar.",
limited:"EDIÇÃO LIMITADA",digital:"DOWNLOAD DIGITAL",sold_tag:"ESGOTADO",new_tag:"NOVO",onesize:"TAMANHO ÚNICO",
req:"Preencha seu nome e e-mail.",sent_wa:"Abrindo o WhatsApp…",sent_mail:"Abrindo seu e-mail…",fan_ok:"Obrigado! Abrindo o WhatsApp para confirmar seu registro…",fan_bad:"Digite um e-mail válido.",
wa_order_intro:"Olá BRULEFER (EC), quero fazer este pedido da loja:",wa_total:"Total",wa_booking_intro:"Olá, quero contratar BRULEFER (EC).",wa_fan:"Olá, quero entrar na lista de fãs de BRULEFER (EC). Meu e-mail:",
bk_name:"Nome",bk_email:"E-mail",bk_date:"Data do evento",bk_city:"Cidade / Clube",bk_type:"Tipo de evento",bk_msg:"Mensagem",subject:"Booking BRULEFER (EC)",
ecuador:"EQUADOR"}
};
let lang = "es";
try { const s = localStorage.getItem("brulefer_lang"); if (s && I18N[s]) lang = s; } catch(e){}
const t = k => (I18N[lang][k] !== undefined ? I18N[lang][k] : I18N.es[k] || k);

/* ---------- data ---------- */
const TRACKS = [
 ["Skyline (Original Mix)","For Groovers Music"],
 ["Te Gusta (Original Mix)","GRUNT"],
 ["BaBi (Original Mix)","Mystic Label"],
 ["I'm Back (Original Mix)","For Groovers Music"],
 ["Dance The Funk (Extended Mix)","Ole Groove"],
 ["Keep Down (Original Mix)","Kayked LTD"]
];
const RELEASES = [
 ["Erotic Dance (Original Mix)","Jemss, Brulefer (EC)","PL7","erotic-dance"],
 ["Amanecer (Original Mix)","Brulefer (EC)","HOTOVEN","amanecer"],
 ["BaBi (Original Mix)","Brulefer (EC)","Mystic Label","babi"],
 ["My Self (Original Mix)","Brulefer (EC)","PL7","my-self"],
 ["Bring it (Original Mix)","Brulefer (EC)","Manicomio Music","bring-it"],
 ["Traketeo (Original Mix)","Jemss, Brulefer (EC)","Habla Music","traketeo"],
 ["Something Is Right (Original Mix)","Jemss, Brulefer (EC)","Habla Music","something-is-right"],
 ["Back (Original Mix)","Brulefer (EC)","HOTOVEN","back"],
 ["Street (Original Mix)","Brulefer (EC)","For Groovers Music","street"]
];
const PLATFORMS = [
 ["Spotify","https://open.spotify.com/artist/6LAI2elVZtYto55yZyi6P6"],
 ["Beatport","https://www.beatport.com/artist/brulefer-ec/1029362"],
 ["Apple Music","https://music.apple.com/ec/artist/brulefer-ec/1599642963"],
 ["SoundCloud","https://soundcloud.com/bruno-rolando-816824275"],
 ["Traxsource","https://www.traxsource.com/artist/649542/brulefer-ec"],
 ["YouTube","https://www.youtube.com/@bruleferec"]
];
const TOUR = [
 ["Montañita","Lost Beach Club x Kankari","EC"],
 ["Las Condes, Santiago Chile","Glitch Society","CL"],
 ["Quillota, Chile","Club Garage","CL"],
 ["Guayaquil","Under City Stars","EC"],
 ["Ambato","M session","EC"],
 ["Machala","Michifú events","EC"],
 ["Guaranda","Club garage","EC"],
 ["Manta","Manta underground","EC"],
 ["Loja","Nomadasclub","EC"],
 ["Quilpué, Chile","Bourbon Club (Trotamundos Bar)","CL"]
];
const FLYERS = [
 ["flyer-01-sunn-glitch","SUNN. · Glitch Society — Las Condes, Santiago"],
 ["flyer-02-glitch-sunn","Glitch Society x SUNN. — Santiago de Chile"],
 ["flyer-03-bourbon-subitiva","Bourbon Club — Subitiva, Quilpué"],
 ["flyer-04-msessions-ambato","M-Sessions · Techno Night Sessions II — Ambato"],
 ["flyer-05-laperla-guayaquil","Guayaquil Vibe · La Perla Sessions"],
 ["flyer-06-overload-gye","Guayaquil Vibe · Overload GYE"],
 ["flyer-07-free-dance","Free Dance · The Beach Club"],
 ["flyer-08-la-tour","La Tour · Abril 28"],
 ["flyer-09-ibiza-cafe","Ibiza Café · Internacional Showcase"],
 ["flyer-10-halftime","Halftime Club · World Rave Showcase"]
];
const GALLERY = [
 ["smoke-neon","tall","BRULEFER / 01"],["hero-neon-blue","tall","BRULEFER / 02"],["red-motion","","BRULEFER / 03"],
 ["urban-squat","","BRULEFER / 04"],["seated-dark","tall","BRULEFER / 05"],["studio-leather-1","","BRULEFER / 06"],
 ["blue-motion","","BRULEFER / 07"],["studio-leather-2","tall","BRULEFER / 08"],["orange-halo","","BRULEFER / 09"],
 ["urban-stand","","BRULEFER / 10"],["studio-leather-3","","BRULEFER / 11"],
 ["live-booth","","BRULEFER / 12 · Live"]
];
const SIZES = ["S","M","L","XL","XXL"];
const PRODUCTS = [
 {id:"hoodie",img:"prod-hoodie",cat:"ropa",price:65,sizes:SIZES,tag:"new_tag",
  name:{es:"Polerón Oversize “ACID PULSE 001”",en:"Oversized Hoodie “ACID PULSE 001”",pt:"Moletom Oversized “ACID PULSE 001”"},
  desc:{es:"Algodón heavyweight, corte oversize, gráfico de pulso sonoro en verde lima.",en:"Heavyweight cotton, oversized fit, lime sound-pulse graphic.",pt:"Algodão heavyweight, corte oversized, gráfico de pulso sonoro em verde-limão."}},
 {id:"tee",img:"prod-tee",cat:"ropa",price:35,sizes:SIZES,tag:"new_tag",
  name:{es:"Polera Oversize “SPIT IT OUT // TOP 45”",en:"Oversized Tee “SPIT IT OUT // TOP 45”",pt:"Camiseta Oversized “SPIT IT OUT // TOP 45”"},
  desc:{es:"Streetwear underground con tipografía BRULEFER y detalle Top 45 Beatport.",en:"Underground streetwear with BRULEFER typography and Top 45 Beatport detail.",pt:"Streetwear underground com tipografia BRULEFER e detalhe Top 45 Beatport."}},
 {id:"cap",img:"prod-cap",cat:"acc",price:28,sizes:null,tag:null,
  name:{es:"Gorra “BRULEFER EC”",en:"Cap “BRULEFER EC”",pt:"Boné “BRULEFER EC”"},
  desc:{es:"Gorra estructurada negra con bordado verde lima.",en:"Black structured cap with lime embroidery.",pt:"Boné estruturado preto com bordado verde-limão."}},
 {id:"vinyl",img:"prod-vinyl",cat:"music",price:32,sizes:null,tag:"limited",
  name:{es:"Vinilo 12” “SKYLINE / SPIT IT OUT”",en:"12” Vinyl “SKYLINE / SPIT IT OUT”",pt:"Vinil 12” “SKYLINE / SPIT IT OUT”"},
  desc:{es:"Edición limitada en verde ácido translúcido con funda negra mate.",en:"Limited edition in translucent acid green with matte black sleeve.",pt:"Edição limitada em verde ácido translúcido com capa preta fosca."}},
 {id:"samples",img:"prod-samples",cat:"music",price:24,sizes:null,tag:"digital",
  name:{es:"BRULEFER Sample Pack Vol. 01",en:"BRULEFER Sample Pack Vol. 01",pt:"BRULEFER Sample Pack Vol. 01"},
  desc:{es:"Tech Minimal / Deep Tech: loops y one-shots WAV + presets de Serum. Descarga digital.",en:"Tech Minimal / Deep Tech: WAV loops and one-shots + Serum presets. Digital download.",pt:"Tech Minimal / Deep Tech: loops e one-shots WAV + presets de Serum. Download digital."}},
 {id:"glasses",img:"prod-glasses",cat:"acc",price:30,sizes:null,sold:true,tag:"sold_tag",
  name:{es:"Night Vision Club Glasses",en:"Night Vision Club Glasses",pt:"Night Vision Club Glasses"},
  desc:{es:"Lentes de club edición BRULEFER. Primera tanda agotada.",en:"BRULEFER edition club glasses. First batch sold out.",pt:"Óculos de club edição BRULEFER. Primeiro lote esgotado."}}
];
const selectedSize = {};

/* ---------- render ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function renderTracks(){
  $("#trackList").innerHTML = TRACKS.map((tr,i) => {
    const q = encodeURIComponent("Brulefer " + tr[0].replace(/\(.*?\)/,""));
    const bars = Array.from({length:18},()=>'<i style="--h:'+(6+Math.round(Math.random()*20))+'px"></i>').join("");
    return '<li class="track" data-i="'+i+'"><span class="n">0'+(i+1)+'</span><div class="t"><b>'+esc(tr[0])+'</b><span>'+esc(tr[1])+'</span></div>'+
      '<div class="wave" aria-hidden="true">'+bars+'</div><div class="links">'+
      '<a href="https://www.beatport.com/search?q='+q+'" target="_blank" rel="noopener">BEATPORT</a>'+
      '<a href="https://open.spotify.com/search/'+q+'" target="_blank" rel="noopener">SPOTIFY</a></div></li>';
  }).join("");
  $$("#trackList .track").forEach(el => el.addEventListener("click", e => { if (e.target.closest("a")) return; $$("#trackList .track").forEach(x=>x.classList.remove("on")); el.classList.add("on"); }));
  $("#platforms").innerHTML = PLATFORMS.map(p => '<a class="plat" href="'+p[1]+'" target="_blank" rel="noopener"><span>'+p[0]+'</span><span>↗</span></a>').join("");
  $("#releaseGrid").innerHTML = RELEASES.map((r,i) => '<article class="release"><span class="idx">0'+(i+1)+'</span><img class="rel-cover" src="assets/img/rel-'+r[3]+'.webp" alt="'+esc(r[0])+' — '+esc(r[2])+'" width="270" height="270" loading="lazy" decoding="async"><div class="rel-txt"><b>'+esc(r[0])+'</b><span class="rel-artist">'+esc(r[1])+'</span><span class="rel-label">'+esc(r[2])+'</span></div></article>').join("");
}
function renderTour(){
  $("#tourList").innerHTML = TOUR.map((x,i) => '<li class="tour-item"><span class="n">'+String(i+1).padStart(2,"0")+'</span><div><b>'+esc(x[0])+'</b><span class="c">'+esc(x[1])+'</span></div><span class="flag">'+t(x[2]==="CL"?"chile":"ecuador")+'</span></li>').join("");
  const fg = $("#flyerGrid"); if (fg) fg.innerHTML = FLYERS.map((f,i) => '<figure class="flyer reveal"><button class="flyer-btn" data-f="'+i+'" aria-label="'+esc(f[1])+'"><img src="assets/img/flyers/'+f[0]+'.webp" alt="'+esc(f[1])+'" loading="lazy" decoding="async"></button><figcaption class="mono"><span class="fn">'+String(i+1).padStart(2,"0")+'</span>'+esc(f[1])+'</figcaption></figure>').join("");
}
function renderGallery(){
  $("#galleryGrid").innerHTML = GALLERY.map((g,i) => '<button class="g-item '+g[1]+' reveal" data-i="'+i+'" aria-label="'+g[2]+'"><img src="assets/img/'+g[0]+'.webp" alt="'+g[2]+' — BRULEFER (EC)" loading="lazy"><span>'+g[2]+'</span></button>').join("");
}
function renderProducts(){
  $("#productGrid").innerHTML = PRODUCTS.map(p => {
    const sizes = p.sizes ? '<div class="sizes" role="group" aria-label="'+t("size")+'">'+p.sizes.map(s=>'<button type="button" data-size="'+s+'" class="'+(selectedSize[p.id]===s?"active":"")+'">'+s+'</button>').join("")+'</div>' : '';
    return '<article class="product reveal in'+(p.sold?' sold':'')+'" data-id="'+p.id+'" data-cat="'+p.cat+'">'+
      '<div class="p-img">'+(p.tag?'<span class="p-tag'+(p.sold?' sold':'')+'">'+t(p.tag)+'</span>':'')+'<img src="assets/img/'+p.img+'.webp" alt="'+esc(p.name[lang])+'" loading="lazy" width="900" height="900"></div>'+
      '<div class="p-body"><div class="p-top"><h4>'+esc(p.name[lang])+'</h4><span class="p-price">US$ '+p.price.toFixed(2)+'</span></div>'+
      '<p class="p-desc">'+esc(p.desc[lang])+'</p>'+sizes+'<p class="p-err" aria-live="polite"></p>'+
      '<button class="add" '+(p.sold?'disabled':'')+'>'+(p.sold?t("soldout"):'+ '+t("add"))+'</button></div></article>';
  }).join("");
  $$("#productGrid .sizes button").forEach(b => b.addEventListener("click", () => {
    const art = b.closest(".product"); selectedSize[art.dataset.id] = b.dataset.size;
    $$(".sizes button", art).forEach(x => x.classList.toggle("active", x===b)); $(".p-err", art).textContent = "";
  }));
  $$("#productGrid .add").forEach(b => b.addEventListener("click", () => {
    const art = b.closest(".product"); const p = PRODUCTS.find(x => x.id === art.dataset.id);
    if (p.sold) return;
    if (p.sizes && !selectedSize[p.id]) { $(".p-err", art).textContent = t("choose_size"); return; }
    addToCart(p.id, p.sizes ? selectedSize[p.id] : "");
  }));
  applyFilter(currentCat);
}
let currentCat = "all";
function applyFilter(cat){ currentCat = cat; $$("#productGrid .product").forEach(a => a.classList.toggle("hide", cat!=="all" && a.dataset.cat!==cat)); }
$$(".filter").forEach(f => f.addEventListener("click", () => { $$(".filter").forEach(x=>x.classList.toggle("active", x===f)); applyFilter(f.dataset.cat); }));

$("#footerLinks").innerHTML = PLATFORMS.concat([["Instagram","https://www.instagram.com/brulefer__/"],["WhatsApp","https://wa.me/"+WA]]).map(p => '<a href="'+p[1]+'" target="_blank" rel="noopener">'+p[0]+' ↗</a>').join("");
$("#heroEq").innerHTML = Array.from({length:9},(_,i)=>'<i style="animation-delay:'+(i*0.11)+'s;animation-duration:'+(0.6+Math.random()*0.7)+'s"></i>').join("");
$("#year").textContent = new Date().getFullYear();

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$(".lang button").forEach(b => { const on = b.dataset.lang===lang; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
  const vs = $("#vizState"); vs.textContent = t(vizOn ? "viz_on" : "viz_off");
  renderTour(); renderProducts(); renderCart();
}
$$(".lang button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; try{localStorage.setItem("brulefer_lang", lang);}catch(e){} applyLang(); }));

/* ---------- cart ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("brulefer_cart") || "[]"); if(!Array.isArray(cart)) cart = []; } catch(e){ cart = []; }
const saveCart = () => { try{ localStorage.setItem("brulefer_cart", JSON.stringify(cart)); }catch(e){} };
const money = n => "US$ " + n.toFixed(2);
const cartTotal = () => cart.reduce((s,i) => { const p = PRODUCTS.find(x=>x.id===i.id); return s + (p ? p.price*i.qty : 0); }, 0);
const cartQty = () => cart.reduce((s,i)=>s+i.qty,0);
function addToCart(id, size){
  const ex = cart.find(i => i.id===id && i.size===size);
  if (ex) ex.qty++; else cart.push({id, size, qty:1});
  saveCart(); renderCart(); toast(t("added")); openCart();
}
function renderCart(){
  const n = cartQty();
  ["#cartCount","#cartCount2","#cartCount3"].forEach(s => { const el=$(s); if(el) el.textContent = n; });
  const box = $("#cartItems");
  if (!cart.length) box.innerHTML = '<p class="empty">'+t("empty")+'</p>';
  else box.innerHTML = cart.map((it,idx) => { const p = PRODUCTS.find(x=>x.id===it.id); if(!p) return "";
    return '<div class="ci"><img src="assets/img/'+p.img+'.webp" alt=""><div><b>'+esc(p.name[lang])+'</b><span class="sz">'+(it.size? t("size")+": "+it.size : (p.cat==="music"&&p.id==="samples"? t("digital") : t("onesize")))+'</span>'+
      '<div class="qty"><button data-act="minus" data-i="'+idx+'" aria-label="−">−</button><span>'+it.qty+'</span><button data-act="plus" data-i="'+idx+'" aria-label="+">+</button></div></div>'+
      '<div class="right"><span class="pr">'+money(p.price*it.qty)+'</span><button class="rm" data-act="rm" data-i="'+idx+'">'+t("remove")+'</button></div></div>'; }).join("");
  const tot = money(cartTotal());
  $("#cartSubtotal").textContent = tot; $("#paypalTotal").textContent = tot;
  const items = cart.map(it => { const p = PRODUCTS.find(x=>x.id===it.id); return it.qty+"x "+p.name.en+(it.size?" ("+it.size+")":""); }).join(", ");
  $("#paypalLink").href = "https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business="+encodeURIComponent(MAIL)+"&currency_code=USD&amount="+cartTotal().toFixed(2)+"&item_name="+encodeURIComponent(("BRULEFER (EC) — "+(items||"Store")).slice(0,120));
}
$("#cartItems").addEventListener("click", e => {
  const b = e.target.closest("button[data-act]"); if(!b) return;
  const i = +b.dataset.i; const it = cart[i]; if(!it) return;
  if (b.dataset.act==="plus") it.qty++;
  if (b.dataset.act==="minus") { it.qty--; if (it.qty<=0) cart.splice(i,1); }
  if (b.dataset.act==="rm") cart.splice(i,1);
  saveCart(); renderCart();
});
function openCart(){ $("#drawer").classList.add("open"); $("#overlay").classList.add("open"); $("#drawer").setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeCart(){ $("#drawer").classList.remove("open"); $("#overlay").classList.remove("open"); $("#drawer").setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
$("#cartOpen").addEventListener("click", openCart);
$("#cartOpen2").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
$("#payWa").addEventListener("click", () => {
  if (!cart.length) { toast(t("cart_empty_msg")); return; }
  const lines = cart.map(it => { const p = PRODUCTS.find(x=>x.id===it.id); return "• "+it.qty+"x "+p.name[lang]+(it.size?" — "+t("size")+" "+it.size:"")+" — "+money(p.price*it.qty); });
  const msg = t("wa_order_intro")+"\n"+lines.join("\n")+"\n"+t("wa_total")+": "+money(cartTotal())+" USD";
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg), "_blank", "noopener");
});
$("#payPaypal").addEventListener("click", () => {
  if (!cart.length) { toast(t("cart_empty_msg")); return; }
  const b = $("#paypalBox"); b.hidden = !b.hidden;
});
$("#copyMail").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(MAIL); } catch(e) { const ta=document.createElement("textarea"); ta.value=MAIL; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(_){} ta.remove(); }
  $("#copyMsg").textContent = t("copied");
});
let toastTimer;
function toast(msg){ const el=$("#toast"); el.textContent=msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2200); }

/* ---------- nav / menu ---------- */
const nav = $("#nav"), burger = $("#burger"), navLinks = $("#navLinks");
burger.addEventListener("click", () => { const o = navLinks.classList.toggle("open"); burger.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); });
$$("#navLinks a").forEach(a => a.addEventListener("click", () => { navLinks.classList.remove("open"); burger.classList.remove("open"); }));
const prog = $("#scrollProgress");
function onScroll(){
  const y = window.scrollY; nav.classList.toggle("scrolled", y>20);
  const h = document.documentElement.scrollHeight - innerHeight; prog.style.width = (h>0 ? (y/h)*100 : 0) + "%";
  scrollVel = Math.min(1, Math.abs(y - lastY)/40); lastY = y;
}
let lastY = 0, scrollVel = 0;
window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

/* clock */
function tick(){ const d = new Date(); $("#clock").textContent = d.toLocaleTimeString("es-CL",{hour12:false,timeZone:"America/Santiago"}) + " CLT"; }
tick(); setInterval(tick, 1000);

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }), {threshold:.12, rootMargin:"0px 0px -40px 0px"});
function observeReveals(){ $$(".reveal:not(.in)").forEach(el => io.observe(el)); }

/* ---------- hero canvas: partículas / frecuencia ---------- */
const cv = $("#heroCanvas"), ctx = cv.getContext("2d");
const mouse = {x:-9999,y:-9999};
let W=0,H=0,DPR=1, parts=[];
function resize(){
  DPR = Math.min(devicePixelRatio||1, 1.75);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W*DPR; cv.height = H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0);
  const n = Math.min(90, Math.round(W*H/16000));
  parts = Array.from({length:n}, () => ({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*1.6+.4}));
}
window.addEventListener("resize", resize);
$("#hero").addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX-r.left; mouse.y = e.clientY-r.top; }, {passive:true});
$("#hero").addEventListener("pointerleave", () => { mouse.x=-9999; mouse.y=-9999; });
let t0 = performance.now(), heroVisible = true;
new IntersectionObserver(es => heroVisible = es[0].isIntersecting).observe($("#hero"));
function drawHero(now){
  const time = (now - t0)/1000;
  ctx.clearRect(0,0,W,H);
  // ondas de frecuencia
  const boost = 1 + scrollVel*1.5 + (vizOn ? .8 : 0);
  for (let k=0;k<3;k++){
    ctx.beginPath();
    const base = H*(0.62 + k*0.07);
    for (let x=0;x<=W;x+=6){
      const dx = (x-mouse.x)/180;
      const infl = mouse.x>-999 ? Math.exp(-dx*dx)*40 : 0;
      const y = base + Math.sin(x*0.006 + time*(0.8+k*.3) + k)* (14+k*6)*boost + Math.sin(x*0.017 - time*1.4)*(5+k*2)*boost - infl*Math.sin(time*3);
      x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
    }
    ctx.strokeStyle = k===0 ? "rgba(184,255,0,.55)" : "rgba(184,255,0,"+(0.22-k*.06)+")";
    ctx.lineWidth = k===0 ? 1.4 : 1; ctx.stroke();
  }
  // partículas + conexiones
  for (const p of parts){
    p.x += p.vx; p.y += p.vy;
    const dx = p.x-mouse.x, dy = p.y-mouse.y, d = Math.hypot(dx,dy);
    if (d < 140 && d > 0.1){ p.x += dx/d*1.2; p.y += dy/d*1.2; }
    if (p.x<0) p.x=W; if (p.x>W) p.x=0; if (p.y<0) p.y=H; if (p.y>H) p.y=0;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.283); ctx.fillStyle = "rgba(244,245,240,.55)"; ctx.fill();
  }
  for (let i=0;i<parts.length;i++) for (let j=i+1;j<parts.length;j++){
    const a=parts[i], b=parts[j], d=Math.hypot(a.x-b.x,a.y-b.y);
    if (d<110){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.strokeStyle="rgba(184,255,0,"+(0.16*(1-d/110))+")"; ctx.lineWidth=.7; ctx.stroke(); }
  }
  if (mouse.x>-999){
    for (const p of parts){ const d=Math.hypot(p.x-mouse.x,p.y-mouse.y); if (d<170){ ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(mouse.x,mouse.y); ctx.strokeStyle="rgba(184,255,0,"+(0.35*(1-d/170))+")"; ctx.stroke(); } }
  }
  scrollVel *= 0.94;
}
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function loop(now){ if (heroVisible && !document.hidden) drawHero(now); if (playerVisible) drawPlayer(now); requestAnimationFrame(loop); }

/* ---------- player visualizer ---------- */
let vizOn = false;
const pc = $("#playerCanvas"), pctx = pc.getContext("2d");
let playerVisible = true;
function resizeP(){ const d = Math.min(devicePixelRatio||1,1.75); pc.width = pc.clientWidth*d; pc.height = pc.clientHeight*d; pctx.setTransform(d,0,0,d,0,0); }
window.addEventListener("resize", resizeP);
function drawPlayer(now){
  const w = pc.clientWidth, h = pc.clientHeight, time = now/1000;
  pctx.clearRect(0,0,w,h);
  const bars = Math.floor(w/7);
  for (let i=0;i<bars;i++){
    const ph = i*0.35;
    let v = vizOn ? (Math.abs(Math.sin(time*2.2+ph))*0.6 + Math.abs(Math.sin(time*5.1+ph*1.7))*0.4) : 0.08 + Math.abs(Math.sin(time*.6+ph))*0.08;
    v *= (0.45 + 0.55*Math.abs(Math.sin(i*0.11 + time*(vizOn?0.7:0.1))));
    const bh = Math.max(2, v*h*0.9);
    pctx.fillStyle = vizOn ? "rgba(184,255,0,.55)" : "rgba(184,255,0,.18)";
    pctx.fillRect(i*7, h-bh, 4, bh);
  }
}
$("#vizToggle").addEventListener("click", () => {
  vizOn = !vizOn;
  $("#vizToggle").setAttribute("aria-pressed", vizOn);
  $(".p-icon").textContent = vizOn ? "❚❚" : "▶";
  $("#vizState").textContent = t(vizOn ? "viz_on" : "viz_off");
  document.body.classList.toggle("viz-on", vizOn);
});
const sp = $("#spotifyPop");
function toggleSpotify(force){
  const open = force !== undefined ? force : !sp.classList.contains("open");
  sp.classList.toggle("open", open); sp.setAttribute("aria-hidden", !open);
  $("#spotifyToggle").setAttribute("aria-expanded", open);
  const f = $("iframe", sp); if (open && !f.src) f.src = f.dataset.src;
}
$("#spotifyToggle").addEventListener("click", () => toggleSpotify());
$("#spotifyClose").addEventListener("click", () => toggleSpotify(false));

/* ---------- lightbox ---------- */
const lb = $("#lightbox"); let lbI = 0;
let LBL = null;
const lbList = () => LBL || GALLERY.map(g => ["assets/img/"+g[0]+".webp", g[2]]);
function showLb(i, list){ if (list !== undefined) LBL = list; const L = lbList(); lbI = (i+L.length)%L.length; $("#lbImg").src = L[lbI][0]; $("#lbImg").alt = L[lbI][1]; lb.classList.add("open"); lb.setAttribute("aria-hidden","false"); }
function closeLb(){ lb.classList.remove("open"); lb.setAttribute("aria-hidden","true"); }
$("#galleryGrid").addEventListener("click", e => { const b = e.target.closest(".g-item"); if (b) showLb(+b.dataset.i, null); });
document.addEventListener("click", e => { const b = e.target.closest(".flyer-btn"); if (b) showLb(+b.dataset.f, FLYERS.map(f => ["assets/img/flyers/"+f[0]+".webp", f[1]])); });
$("#lbClose").addEventListener("click", closeLb);
$("#lbPrev").addEventListener("click", () => showLb(lbI-1));
$("#lbNext").addEventListener("click", () => showLb(lbI+1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (e.key==="Escape"){ closeLb(); closeCart(); toggleSpotify(false); }
  if (lb.classList.contains("open")){ if (e.key==="ArrowLeft") showLb(lbI-1); if (e.key==="ArrowRight") showLb(lbI+1); }
});

/* ---------- booking & fans ---------- */
function bookingData(){
  const f = $("#bookingForm");
  return { name: f.name.value.trim(), email: f.email.value.trim(), date: f.date.value, city: f.city.value.trim(), type: f.type.options[f.type.selectedIndex].text, message: f.message.value.trim() };
}
function bookingText(d){
  return t("wa_booking_intro")+"\n"+t("bk_name")+": "+d.name+"\n"+t("bk_email")+": "+d.email+"\n"+t("bk_date")+": "+(d.date||"-")+"\n"+t("bk_city")+": "+(d.city||"-")+"\n"+t("bk_type")+": "+d.type+"\n"+t("bk_msg")+": "+(d.message||"-");
}
function validBooking(d){ if (!d.name || !d.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) { $("#bookingMsg").textContent = t("req"); return false; } return true; }
$("#bookingForm").addEventListener("submit", e => {
  e.preventDefault(); const d = bookingData(); if (!validBooking(d)) return;
  $("#bookingMsg").textContent = t("sent_wa");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(bookingText(d)), "_blank", "noopener");
});
$("#bookingMail").addEventListener("click", () => {
  const d = bookingData(); if (!validBooking(d)) return;
  $("#bookingMsg").textContent = t("sent_mail");
  location.href = "mailto:"+MAIL+"?subject="+encodeURIComponent(t("subject")+(d.city?" — "+d.city:""))+"&body="+encodeURIComponent(bookingText(d));
});
$("#fanForm").addEventListener("submit", e => {
  e.preventDefault(); const v = $("#fanEmail").value.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { $("#fanMsg").textContent = t("fan_bad"); return; }
  $("#fanMsg").textContent = t("fan_ok");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(t("wa_fan")+" "+v), "_blank", "noopener");
});

/* ---------- init ---------- */
renderTracks(); renderGallery();
applyLang();
observeReveals();
resize(); resizeP();
if (!reduce) requestAnimationFrame(loop); else { drawHero(performance.now()); drawPlayer(0); }
})();
