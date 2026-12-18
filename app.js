if(window.top!==window.self){try{window.top.location=location.href}catch(e){document.documentElement.hidden=true}}
(function(){
"use strict";
var D=window.DATA, LAUNCH=Date.UTC(2026,11,13), SIZE=10, DUEL_SECS=45;
var CONT={es:{eu:"Europa",as:"Asia",af:"África",na:"Norteamérica",ca:"Centroamérica y el Caribe",sa:"Sudamérica",oc:"Oceanía"},
          en:{eu:"Europe",as:"Asia",af:"Africa",na:"North America",ca:"Central America & Caribbean",sa:"South America",oc:"Oceania"}};
var T={
 es:{lang:"EN",daily:"Reto del día",free:"Práctica",today:"Los 4 juegos de hoy",play:"Jugar",
  streak:"Racha",days:"Días jugados",best:"Mejor duelo",shareDay:"Compartir mi día",challenge:"¿Me ganas?",
  copy:"Copiado: pégalo donde quieras",copyFail:"Copia este texto:",back:"← Inicio",next:"Siguiente juego",again:"Otra práctica",
  g_rank:"Ranking a ciegas",g_rank_d:"Ordena 10 países sin saber cuáles vienen",
  g_guess:"¿Qué país es?",g_guess_d:"Adivínalo con pistas, distancia y dirección",
  g_duel:"¿Cuál tiene más?",g_duel_d:"45 segundos: elige rápido y encadena combos",
  sub:"Del mayor (#1) al menor (#10). Datos del Banco Mundial, ",
  hint:"Arrastra la tarjeta azul a un puesto libre, o tócalo. Después no se mueve (salvo con un comodín).",
  place:"¿Dónde va?",left:"quedan",peek:"🔍 Ver el dato",swap:"🔄 Intercambiar",cancel:"Cancelar",
  swapHint:"Arrastra un país sobre otro, o toca dos, para cambiarlos de lugar.",swapNeed:"Primero pon al menos 2 países.",swapped:"¡Cambiados!",
  jokersLbl:"Comodines",noJokers:"sin comodines",yourScore:"Tu puntaje",
  titles:[[28,"Leyenda"],[24,"Experto"],[18,"Muy bien"],[12,"Nada mal"],[0,"Sigue intentando"]],
  gIntro:"Hay un país escondido. Cada intento fallido abre una pista nueva. Tienes 6 intentos.",
  gPh:"Escribe un país…",gMore:"Dame otra pista (gasta un intento)",gWin:"¡Lo adivinaste!",gLose:"Era…",
  gPts:"puntos",gTries:"intento",gTriesP:"intentos",gLocked:"Pista bloqueada",km:"km",
  c_life:"Esperanza de vida",c_urban:"vive en ciudades",c_forest:"Bosque",c_area:"Superficie",c_pop:"Población",
  c_cont:"Continente",c_letters:function(n,l){return "Su nombre tiene "+n+" letras y empieza con “"+l+"”"},c_cap:"Capital",
  dIntro:"Toca el país que tiene más. Acierto: +1. Error: −5 s. Cinco seguidos: +3 s.",dStart:"¡Empezar!",
  dQ:function(c){return "¿Cuál tiene más "+c+"?"},dCombo:"combo",dEnd:"¡Tiempo!",dPts:"aciertos",
  dCat:{pop:"población",area:"superficie",gdp:"PIB",life:"esperanza de vida",forest:"bosque (%)",density:"densidad",urban:"población urbana (%)"},
  doneDay:"¡Terminaste el reto de hoy!",newIn:"Nuevo reto en",wa:"Compartir por WhatsApp",time:"Tiempo",
  keep:function(n){return "🔥 Juega hoy y mantén tu racha de "+n+(n===1?" día":" días")},prot:function(n){return "🛡️ Ayer no jugaste: si juegas hoy, tu protector semanal salva tu racha de "+n+(n===1?" día":" días")},protUsed:"🛡️ Usaste tu protector semanal: tu racha sigue viva",
  lgHome:"👥 Ligas con amigos",lgTitle:"Ligas con amigos",lgSub:"Compite cada día con tu grupo",lgNone:"Aún no estás en ninguna liga. Crea una e invita a tus amigos por WhatsApp.",lgLogin:"Entra con Google para crear una liga o unirte a la de tus amigos.",
  lgNew:"Crear liga",lgNamePh:"Nombre de la liga (ej.: Oficina, Familia)",lgNameBad:"De 2 a 24 letras o números.",lgInvite:"Invitar por WhatsApp",lgCopyL:"Copiar enlace de invitación",lgJoin:"Unirme a esta liga",lgJoinQ:"Te invitaron a la liga",
  lgLeave:"Salir de la liga",lgDel:"Borrar la liga",lgSure:"Toca de nuevo para confirmar",lgPlayed:function(a,b){return a+" de "+b+" jugaron hoy"},lgFull:"La liga está llena (máx. 30).",lgMax:"Puedes estar en 10 ligas como máximo.",
  lgGone:"Esta liga no existe o fue borrada.",lgInvTxt:function(n,l){return "Únete a mi liga «"+n+"» en Terranko y vemos quién sabe más de países 🌍 "+l},lgNoOne:"Nadie de la liga ha terminado este juego hoy.",lgMine:"Tus ligas",lgOwner:"creada por ti",source:"Fuente",
  thL:"Tema claro",thD:"Tema oscuro",inst:"📲 Instalar en tu teléfono",instT:"Instala Terranko",instIos:"En Safari toca Compartir (el cuadrado con la flecha) y luego «Agregar a inicio». Al abrirla desde el ícono, entra con tu cuenta para no perder tu racha.",instAnd:"En Chrome toca el menú ⋮ y luego «Instalar app» o «Agregar a la pantalla principal».",instOk:"Entendido",shC:"Tu país (opcional; su bandera la ven todos en el ranking)",shCNone:"Sin bandera",
  g_ruta:"Ruta Imposible",g_ruta_d:"¿Qué ciudad es? La del Día de nuestro canal de YouTube",rDay:"Día",rPh:"Escribe una ciudad…",rTry:"Probar",rUnk:"No conozco esa ciudad: prueba con otra o revisa cómo se escribe. No gastaste intento.",rNo:"No es",rWin:"¡La encontraste!",rLose:"Era…",rArch:"Otros Días",rNone:"El primer Día llega pronto.",rClue:"Pista",rLeft:"intentos",rLeft1:"intento",rEs:"",how_ruta:["Cada Día hay una ciudad escondida, la misma del video de Ruta Imposible en YouTube.","Lee la pista y escribe una ciudad de la lista. Si fallas, se abre otra pista y te digo a cuántos km estás.","Tienes 5 intentos. Mientras antes la encuentres, más puntos."],
  how:"Cómo se juega",letsPlay:"¡A jugar!",bigger:"▲ más",smaller:"▼ menos",of3:"de 4 jugados",
  login:"Entrar",lbTitle:"Ranking mundial",lbHome:"🌍 Ranking mundial de hoy",lbJoin:"🌍 Entra y aparece en el ranking mundial",lbSee:"🌍 Ver ranking mundial",
  lbEmpty:"Todavía nadie juega este hoy. ¡Sé el primero!",lbYou:"Tú",lbPos:"Vas en el puesto",lbOut:"Fuera del top 20",lbNote:"Top 20 del día. Cada jugador informa su propio puntaje; si ves trampas, escríbenos a contacto@innovachap.cl.",lbOf:"de",lbNotYet:"Termina este juego del día para aparecer.",lbLoading:"Cargando…",
  botAll:function(n){return n===1?"¡Superaste al bot de hoy!":"¡Superaste a los "+n+" bots de hoy!"},botBeat:function(x,n){return "Superaste a "+x+" de "+n+" bots"},botNext:function(b){return "¿Le ganas al "+b+" mañana?"},botWhat:"rivales simulados, no son personas",botLb:"🤖 = bot: rival simulado que juega el mismo reto. No es una persona y no ocupa puesto.",
  rvGot:function(n,p){return n+" (IA) la sacó en la pista "+p},rvSaid:function(n,a){return n+" (IA) dijo "+a},rvMe:function(p){return "tú en la "+p},rvMeNo:"tú no la sacaste",rvIA:"IA",rvSoon:"🤖 Al terminar verás cómo les fue a Leo y Vera, las IA del video.",
  rvVerdict:function(W,E,L){var y=function(a){return a.join(" y ")};if(W.length===2)return "¡les ganaste a los dos!";if(L.length===2)return "esta vez te ganaron los dos";if(E.length===2)return "empataste con los dos";
    var o=[];if(W.length)o.push("le ganaste a "+y(W));if(E.length)o.push("empataste con "+y(E));if(L.length)o.push(y(L)+" te ganó");return o.join("; ")},lbErr:"No pude cargar el ranking. Revisa tu conexión.",
  shTitle:"Entra a Terranko",shWhy:["Aparece en el ranking mundial de cada día","Guarda tu racha y estadísticas en cualquier teléfono o computador"],shFree:"Puedes seguir jugando sin cuenta.",shMs:"Continuar con Microsoft",shOrMail:"o con tu correo",shPass:"Contraseña (mínimo 8)",shIn:"Entrar",shUp:"Crear cuenta",shForgot:"Olvidé mi contraseña",
  shResetSent:"Si ese correo tiene cuenta, te llegó un enlace para cambiar la contraseña.",shVerT:"Revisa tu correo",shVer:function(m){return "Te enviamos un enlace a "+m+". Ábrelo para activar tu cuenta y vuelve aquí."},shVerOk:"Ya lo abrí",shVerAgain:"Reenviar el correo",shVerNot:"Aún no aparece verificado. Abre el enlace del correo (revisa también spam).",shVerResent:"Correo reenviado.",
  eBad:"Correo o contraseña incorrectos.",eUsed:"Ese correo ya tiene cuenta: entra con tu contraseña, o con Google o Microsoft si la creaste así.",eWeak:"La contraseña debe tener al menos 8 caracteres.",eMail:"Escribe un correo válido.",eMany:"Demasiados intentos. Espera unos minutos.",eOther:"Ese correo ya entra con otro método (Google, Microsoft o contraseña). Usa ese.",
  shGoogle:"Continuar con Google",shOr:"o recibe un enlace en tu correo",shMail:"tu@correo.com",shSend:"Enviarme el enlace",shSent:"Listo: revisa tu correo y abre el enlace en este mismo teléfono.",shMailAsk:"Para terminar, escribe el correo al que llegó el enlace",shFinish:"Entrar",
  shName:"Tu nombre en el ranking",shNameHint:"De 2 a 16 letras o números (sin tildes raras ni símbolos). Lo ven los demás jugadores.",shSave:"Guardar",shOut:"Cerrar sesión",shDel:"Borrar mi cuenta y mis datos",shDelSure:"Sí, borrar todo",shDelDone:"Tu cuenta y tus datos se borraron.",shRelog:"Por seguridad, vuelve a entrar y repite el borrado.",
  shClose:"Cerrar",shPriv:"Privacidad",shErr:"No se pudo. Intenta de nuevo.",shHello:"Hola",shSynced:"Tu racha quedó guardada en la nube.",
  g_pic:"¿Dónde es?",g_pic_d:"Siluetas de países y fotos de ciudades",pQsil:"¿Qué país tiene esta silueta?",pQcity:"¿En qué ciudad se tomó esta foto?",
  pHint:"🔍 Más pista (−1 punto)",pRound:"Ronda",pNext:"Siguiente →",pSee:"Ver resultado →",pRight:"¡Bien!",pWrong:"Era",pFar:"Tu respuesta estaba a",pCont:"Continente",pPhoto:"Foto",pSrc:"ver original",
  how_pic:["Son 6 rondas: 3 siluetas de países y 3 fotos de ciudades.","Elige entre 4 respuestas. Sin ayuda ganas 3 puntos.","¿Difícil? Pide más pista: la foto se aclara o te digo el continente, y luego quito 2 respuestas. Cada pista cuesta 1 punto."],
  how_rank:["Arriba aparece un país y el tema del día.","Arrástralo al puesto donde crees que va: el 1 es el que más tiene y el 10 el que menos.","No sabes qué países vienen. Si te complicas, usa tus 2 comodines."],
  how_guess:["Lee la pista y escribe un país.","Si fallas, te digo a cuántos km está y hacia dónde, y se abre otra pista.","Mientras menos pistas uses, más puntos ganas."],
  how_duel:["Aparecen dos países y una pregunta.","Toca el que tiene más. Rápido: son 45 segundos.","Error: −5 s. Cinco aciertos seguidos: +3 s."],
  g_pil:"Duelo de pilotos",g_pil_d:"¿Quién tiene más victorias, poles o títulos?",pilIntro:"Duelos con estadísticas de carrera de pilotos de Fórmula 1. Son 5 rondas y 30 segundos: toca al piloto que tiene más.",pilRules:"Error: −5 s. Tres aciertos seguidos: +3 s (una vez por partida).",
  pilCut:"Datos al cierre de 2026",pilSrc:"Cifras del Campeonato Mundial verificadas una por una en dos fuentes: Wikipedia y statsf1.com.",pilQ:function(c){return "¿Quién tiene más "+c+"?"},
  pilSt:{titulos:"títulos mundiales",victorias:"victorias",poles:"poles",podios:"podios",largadas:"largadas",vueltas_rapidas:"vueltas rápidas"},
  pilLeft:"te quedaban",pilNone:"Este modo no está disponible ahora. Vuelve a intentarlo más tarde.",pilPhoto:"Foto",pilCrop:"recortada",
  how_pil:["Aparecen dos pilotos y una estadística de carrera: victorias, poles, podios, títulos, largadas o vueltas rápidas.","Toca al que tiene más. Son 5 rondas y 30 segundos en total.","Error: −5 s. Tres aciertos seguidos: +3 s, una vez por partida."]},
 en:{lang:"ES",daily:"Daily challenge",free:"Practice",today:"Today's 4 games",play:"Play",
  streak:"Streak",days:"Days played",best:"Best duel",shareDay:"Share my day",challenge:"Can you beat me?",
  copy:"Copied: paste it anywhere",copyFail:"Copy this text:",back:"← Home",next:"Next game",again:"Practice again",
  g_rank:"Blind ranking",g_rank_d:"Rank 10 countries without knowing what's next",
  g_guess:"Which country?",g_guess_d:"Guess it with clues, distance and direction",
  g_duel:"Which has more?",g_duel_d:"45 seconds: pick fast and chain combos",
  sub:"From highest (#1) to lowest (#10). World Bank data, ",
  hint:"Drag the blue card to an empty spot, or tap it. It can't move later (unless you use a joker).",
  place:"Where does it go?",left:"left",peek:"🔍 Show figure",swap:"🔄 Swap",cancel:"Cancel",
  swapHint:"Drag one country onto another, or tap two, to swap them.",swapNeed:"Place at least 2 countries first.",swapped:"Swapped!",
  jokersLbl:"Jokers",noJokers:"no jokers",yourScore:"Your score",
  titles:[[28,"Legend"],[24,"Expert"],[18,"Great"],[12,"Not bad"],[0,"Keep trying"]],
  gIntro:"A country is hidden. Every wrong try opens a new clue. You have 6 tries.",
  gPh:"Type a country…",gMore:"Give me another clue (uses a try)",gWin:"You got it!",gLose:"It was…",
  gPts:"points",gTries:"try",gTriesP:"tries",gLocked:"Locked clue",km:"km",
  c_life:"Life expectancy",c_urban:"live in cities",c_forest:"Forest",c_area:"Land area",c_pop:"Population",
  c_cont:"Continent",c_letters:function(n,l){return "Its name has "+n+" letters and starts with “"+l+"”"},c_cap:"Capital",
  dIntro:"Tap the country that has more. Right: +1. Wrong: −5 s. Five in a row: +3 s.",dStart:"Start!",
  dQ:function(c){return "Which has more "+c+"?"},dCombo:"combo",dEnd:"Time's up!",dPts:"correct",
  dCat:{pop:"people",area:"land area",gdp:"GDP",life:"life expectancy",forest:"forest (%)",density:"density",urban:"urban population (%)"},
  doneDay:"You finished today's challenge!",newIn:"New challenge in",wa:"Share on WhatsApp",time:"Time",
  keep:function(n){return "🔥 Play today to keep your "+n+"-day streak"},prot:function(n){return "🛡️ You missed yesterday: play today and your weekly shield saves your "+n+"-day streak"},protUsed:"🛡️ Weekly shield used: your streak lives on",
  lgHome:"👥 Leagues with friends",lgTitle:"Leagues with friends",lgSub:"Compete every day with your group",lgNone:"You're not in any league yet. Create one and invite your friends on WhatsApp.",lgLogin:"Sign in with Google to create a league or join your friends'.",
  lgNew:"Create league",lgNamePh:"League name (e.g. Office, Family)",lgNameBad:"2 to 24 letters or numbers.",lgInvite:"Invite on WhatsApp",lgCopyL:"Copy invite link",lgJoin:"Join this league",lgJoinQ:"You were invited to the league",
  lgLeave:"Leave league",lgDel:"Delete league",lgSure:"Tap again to confirm",lgPlayed:function(a,b){return a+" of "+b+" played today"},lgFull:"This league is full (max 30).",lgMax:"You can be in up to 10 leagues.",
  lgGone:"This league doesn't exist or was deleted.",lgInvTxt:function(n,l){return "Join my league \u00ab"+n+"\u00bb on Terranko and let's see who knows more about countries 🌍 "+l},lgNoOne:"Nobody in the league has finished this game today.",lgMine:"Your leagues",lgOwner:"created by you",source:"Source",
  thL:"Light theme",thD:"Dark theme",inst:"📲 Install on your phone",instT:"Install Terranko",instIos:"In Safari tap Share (the square with the arrow) and then “Add to Home Screen”. When you open it from the icon, sign in so you keep your streak.",instAnd:"In Chrome tap the ⋮ menu and then “Install app” or “Add to Home screen”.",instOk:"Got it",shC:"Your country (optional; everyone sees its flag in the ranking)",shCNone:"No flag",
  g_ruta:"Ruta Imposible",g_ruta_d:"Which city is it? The Day from our YouTube channel",rDay:"Day",rPh:"Type a city…",rTry:"Try",rUnk:"I don't know that city: try another or check the spelling. No try used.",rNo:"Not",rWin:"You found it!",rLose:"It was…",rArch:"Other Days",rNone:"The first Day is coming soon.",rClue:"Clue",rLeft:"tries left",rLeft1:"try left",rEs:"Clues are in Spanish for now.",how_ruta:["Every Day there is a hidden city, the same one as in the Ruta Imposible video on YouTube.","Read the clue and type the city. If you miss, a new clue opens and I tell you how many km away you are.","You have 5 tries. The sooner you find it, the more points."],
  how:"How to play",letsPlay:"Let's play!",bigger:"▲ more",smaller:"▼ less",of3:"of 4 played",
  login:"Sign in",lbTitle:"World ranking",lbHome:"🌍 Today's world ranking",lbJoin:"🌍 Sign in to join the world ranking",lbSee:"🌍 See world ranking",
  lbEmpty:"Nobody has played this one today. Be the first!",lbYou:"You",lbPos:"You're number",lbOut:"Outside the top 20",lbNote:"Today's top 20. Each player reports their own score; if you spot cheating, write to contacto@innovachap.cl.",lbOf:"of",lbNotYet:"Finish today's game to appear here.",lbLoading:"Loading…",
  botAll:function(n){return n===1?"You beat today's bot!":"You beat all "+n+" bots today!"},botBeat:function(x,n){return "You beat "+x+" of "+n+" bots"},botNext:function(b){return "Can you beat "+b+" tomorrow?"},botWhat:"simulated rivals, not people",botLb:"🤖 = bot: a simulated rival playing the same challenge. Not a person and takes no spot.",
  rvGot:function(n,p){return n+" (AI) got it on clue "+p},rvSaid:function(n,a){return n+" (AI) said "+a},rvMe:function(p){return "you on clue "+p},rvMeNo:"you missed it",rvIA:"AI",rvSoon:"🤖 When you finish, you'll see how Leo and Vera, the AIs from the video, did.",
  rvVerdict:function(W,E,L){var y=function(a){return a.join(" and ")};if(W.length===2)return "you beat them both!";if(L.length===2)return "they both beat you this time";if(E.length===2)return "you tied with both";
    var o=[];if(W.length)o.push("you beat "+y(W));if(E.length)o.push("you tied with "+y(E));if(L.length)o.push(y(L)+" beat you");return o.join("; ")},lbErr:"Couldn't load the ranking. Check your connection.",
  shTitle:"Sign in to Terranko",shWhy:["Appear in the daily world ranking","Keep your streak and stats on any phone or computer"],shFree:"You can keep playing without an account.",shMs:"Continue with Microsoft",shOrMail:"or with your email",shPass:"Password (8+ characters)",shIn:"Sign in",shUp:"Create account",shForgot:"Forgot my password",
  shResetSent:"If that email has an account, a link to reset the password is on its way.",shVerT:"Check your email",shVer:function(m){return "We sent a link to "+m+". Open it to activate your account and come back here."},shVerOk:"I opened it",shVerAgain:"Resend email",shVerNot:"Not verified yet. Open the link in the email (check spam too).",shVerResent:"Email resent.",
  eBad:"Wrong email or password.",eUsed:"That email already has an account: sign in with your password, or with Google or Microsoft if you created it that way.",eWeak:"The password needs at least 8 characters.",eMail:"Type a valid email.",eMany:"Too many attempts. Wait a few minutes.",eOther:"That email already signs in another way (Google, Microsoft or password). Use that.",
  shGoogle:"Continue with Google",shOr:"or get a link by email",shMail:"you@email.com",shSend:"Email me the link",shSent:"Done: check your email and open the link on this same phone.",shMailAsk:"To finish, type the email the link was sent to",shFinish:"Sign in",
  shName:"Your name in the ranking",shNameHint:"2 to 16 letters or numbers, no symbols. Other players see it.",shSave:"Save",shOut:"Sign out",shDel:"Delete my account and data",shDelSure:"Yes, delete everything",shDelDone:"Your account and data were deleted.",shRelog:"For security, sign in again and repeat the deletion.",
  shClose:"Close",shPriv:"Privacy",shErr:"That didn't work. Try again.",shHello:"Hi",shSynced:"Your streak is saved in the cloud.",
  g_pic:"Where is it?",g_pic_d:"Country silhouettes and city photos",pQsil:"Which country has this silhouette?",pQcity:"In which city was this photo taken?",
  pHint:"🔍 More help (−1 point)",pRound:"Round",pNext:"Next →",pSee:"See result →",pRight:"Nice!",pWrong:"It was",pFar:"Your answer was",pCont:"Continent",pPhoto:"Photo",pSrc:"see original",
  how_pic:["6 rounds: 3 country silhouettes and 3 city photos.","Pick one of 4 answers. With no help you get 3 points.","Stuck? Ask for help: the photo gets sharper or I tell you the continent, then I remove 2 answers. Each help costs 1 point."],
  how_rank:["A country and today's topic appear at the top.","Drag it to the spot where you think it goes: 1 has the most, 10 the least.","You don't know which countries come next. If it gets hard, use your 2 jokers."],
  how_guess:["Read the clue and type a country.","If you miss, I'll tell you how many km away it is and which way, and a new clue opens.","The fewer clues you use, the more points you get."],
  how_duel:["Two countries and a question appear.","Tap the one that has more. Be quick: 45 seconds.","Wrong: −5 s. Five right in a row: +3 s."],
  g_pil:"Driver Duel",g_pil_d:"Who has more wins, poles or titles?",pilIntro:"Duels with career stats of Formula 1 drivers. 5 rounds and 30 seconds: tap the driver who has more.",pilRules:"Wrong: −5 s. Three right in a row: +3 s (once per game).",
  pilCut:"Data as of the end of 2026",pilSrc:"World Championship figures checked one by one against two sources: Wikipedia and statsf1.com.",pilQ:function(c){return "Who has more "+c+"?"},
  pilSt:{titulos:"world titles",victorias:"race wins",poles:"pole positions",podios:"podiums",largadas:"race starts",vueltas_rapidas:"fastest laps"},
  pilLeft:"time left",pilNone:"This mode isn't available right now. Please try again later.",pilPhoto:"Photo",pilCrop:"cropped",
  how_pil:["Two drivers and a career stat appear: wins, poles, podiums, titles, starts or fastest laps.","Tap the one who has more. 5 rounds, 30 seconds in total.","Wrong: −5 s. Three right in a row: +3 s, once per game."]}
};

/* ---------- utilidades ---------- */
function store(k,v){try{if(v===undefined){var s=localStorage.getItem(k);return s?JSON.parse(s):null}localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var lang=store("br_lang")||((navigator.language||"en").toLowerCase().indexOf("es")===0?"es":"en");
function t(k){return T[lang][k]}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function today(){var d=new Date();return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0")}
function dayNum(ds){var p=ds.split("-");return Math.floor((Date.UTC(+p[0],p[1]-1,+p[2])-LAUNCH)/864e5)+1}
function flagTxt(c){return c.replace(/./g,function(ch){return String.fromCodePoint(127397+ch.charCodeAt(0))})}
function flag(c){return '<span class="fl">'+flagTxt(c)+"</span>"}
/* CFLAG: se enciende cuando las reglas de Firestore acepten el campo c */
var CFLAG=false;
function cOk(c){return typeof c==="string"&&/^[A-Z]{2}$/.test(c)}
function guessC(){var l=(navigator.languages||[navigator.language||""]);for(var i=0;i<l.length;i++){var m=/[-_]([A-Za-z]{2})$/.exec(l[i]||"");if(m&&byCode(m[1].toUpperCase()))return m[1].toUpperCase()}
  try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone||"";if(/^America\/(Santiago|Punta_Arenas)/.test(z))return "CL"}catch(e){}return ""}
function cFlag(c){return cOk(c)&&byCode(c)?flag(c)+" ":""}
function norm(s){return s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()}
function catById(id){return D.categorias.filter(function(c){return c.id===id})[0]}
function fmt(v,cat){var loc=lang==="es"?"es-CL":"en-US";
  if(cat==="life")return new Intl.NumberFormat(loc,{maximumFractionDigits:1}).format(v)+" "+(lang==="es"?"años":"yrs");
  if(cat==="forest"||cat==="urban")return new Intl.NumberFormat(loc,{maximumFractionDigits:0}).format(v)+" %";
  if(cat==="gdp")return "US$ "+new Intl.NumberFormat(loc,{notation:"compact",maximumFractionDigits:1}).format(v);
  if(cat==="density")return new Intl.NumberFormat(loc,{maximumFractionDigits:0}).format(v)+"/km²";
  if(cat==="area")return new Intl.NumberFormat(loc,{notation:"compact",maximumFractionDigits:1}).format(v)+" km²";
  return new Intl.NumberFormat(loc,{notation:"compact",maximumFractionDigits:1}).format(v)}
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms||12)}catch(e){}}
function gc(path,ev){try{if(!/terranko\.com$/.test(location.hostname))return;var q="p="+encodeURIComponent(path)+(ev?"&e=true":"&t="+encodeURIComponent(document.title)+"&r="+encodeURIComponent(document.referrer||""))+"&s="+innerWidth+"&rnd="+Math.random().toString(36).slice(2);
  var i=new Image();i.src="https://terranko.goatcounter.com/count?"+q}catch(e){}}
function toast(m){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},2200)}
function reduced(){return matchMedia("(prefers-reduced-motion: reduce)").matches}
function far(a,b,cat){var x=a.v[cat],y=b.v[cat];if(x==null||y==null)return false;
  if(cat==="life")return Math.abs(x-y)>=1.5;if(cat==="forest"||cat==="urban")return Math.abs(x-y)>=4;
  return Math.abs(x-y)/Math.max(x,y)>=0.12}

/* ---------- estado del día ---------- */
var qs=new URLSearchParams(location.search);
var dayStr=/^\d{4}-\d{2}-\d{2}$/.test(qs.get("d")||"")&&qs.get("d")<=today()?qs.get("d"):today();
/* Kuwait 2024 (84,6 años, Banco Mundial) salta 6 años desde 2021 y supera a Japón: dato dudoso. Se excluye desde el reto del 16-12 para no cambiar tableros ya jugados. */
if(dayStr>="2026-12-16")D.paises.forEach(function(p){if(p.c==="KW")delete p.v.life});
var DK="rk3_"+dayStr, day=store(DK)||{};
var CLK=null,GAMESC=["rank","guess","duel","pic"];
function clkFlush(keep){if(!CLK||CLK.t0==null)return;var n=performance.now();day.tm=day.tm||{};day.tm[CLK.g]=Math.min((day.tm[CLK.g]||0)+(n-CLK.t0),86399000);CLK.t0=keep?n:null;store(DK,day)}
function clkStart(g){clkFlush(false);CLK=null;if(GAMESC.indexOf(g)>=0&&!(day[g]&&day[g].done))CLK={g:g,t0:performance.now()}}
function clkMs(g){var m=(day.tm&&day.tm[g])||0;if(CLK&&CLK.g===g&&CLK.t0!=null)m+=performance.now()-CLK.t0;return Math.round(m)}
function fmtT(ms){var s=Math.round(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
document.addEventListener("visibilitychange",function(){if(!CLK)return;if(document.hidden)clkFlush(false);else if(CLK.t0==null)CLK.t0=performance.now()});
setInterval(function(){var c=$("clk");if(c&&CLK)c.textContent="⏱ "+fmtT(clkMs(CLK.g))},1000);
function saveDay(){if(CLK&&day[CLK.g]&&day[CLK.g].done){clkFlush(false);gc("evento/fin-"+CLK.g,1);CLK=null}store(DK,day);if(USER){submitPending();cloudSave()}}
function stats(){return store("rk3_stats")||{days:0,streak:0,last:null,bestDuel:0}}
function dShift(ds,n){return new Date(Date.UTC(+ds.slice(0,4),ds.slice(5,7)-1,+ds.slice(8))+n*864e5).toISOString().slice(0,10)}
function week(ds){return Math.floor((dayNum(ds)+700)/7)}
function streakNow(){var st=stats(),tdy=today();if(!st.last||!st.streak)return{n:0,s:"none"};if(st.last===tdy)return{n:st.streak,s:"done"};
  if(st.last===dShift(tdy,-1))return{n:st.streak,s:"keep"};if(st.last===dShift(tdy,-2)&&st.prot!==week(tdy))return{n:st.streak,s:"prot"};return{n:0,s:"lost"}}
function markPlayed(){var st=stats();if(st.last===dayStr)return;if(st.last&&dayStr<st.last)return;if(dayStr<dShift(today(),-1))return;
  if(st.last===dShift(dayStr,-1)){st.streak++;gc("evento/vuelve-dia-siguiente",1)}
  else if(st.streak&&st.last===dShift(dayStr,-2)&&st.prot!==week(dayStr)){st.streak++;st.prot=week(dayStr);toast(t("protUsed"));gc("evento/protector-usado",1)}
  else st.streak=1;
  st.days++;st.last=dayStr;store("rk3_stats",st);gc("evento/dia-jugado",1)}
function noteDuel(n){var st=stats();if(n>st.bestDuel){st.bestDuel=n;store("rk3_stats",st)}}
/* Partida diaria en curso de los dos duelos (tk_run_<juego>_<día>). Se marca al tocar "Comenzar" y se actualiza en cada
   respuesta. El reloj es la hora real (Date.now() contra t0), así que el tiempo fuera de la app o en segundo plano también
   corre. Al volver, la partida retoma la misma ronda con el tiempo que quede; si ya no queda, se cierra con lo que llevaba.
   Retomar no da ventaja porque el reloj nunca se detuvo, y una recarga o un cierre del navegador no le quita la partida al
   jugador. La marca no entra en wipeLocal: cerrar sesión no sirve para repetir el día. Si el reloj del equipo retrocede
   respecto de la última hora vista (ls), la partida se da por terminada. */
function runK(g){return "tk_run_"+g+"_"+dayStr}
function runGet(g){var s=store(runK(g));if(!(s&&typeof s==="object"&&typeof s.t0==="number"&&isFinite(s.t0)&&s.t0>0))return null;if(USER&&typeof s.u==="string"&&s.u&&s.u!==USER.uid)return null;return s}
function wallLeft(o,secs){var n=Date.now();if(n<(o.ls||o.t0)-2000)return 0;o.ls=Math.max(o.ls||0,n);return secs*1000+3000*o.bonus-5000*o.miss-(n-o.t0)}
function runClean(){try{var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i),m=/^tk_run_[a-z]+_(\d{4}-\d{2}-\d{2})$/.exec(k||"");if(m&&m[1]<dShift(today(),-1)&&m[1]!==dayStr)ks.push(k)}ks.forEach(function(k){localStorage.removeItem(k)})}catch(e){}}

/* ---------- navegación ---------- */
var screen="home", cleanup=null;
function go(s,opts){if(cleanup){cleanup();cleanup=null}if(s!==screen)HOW={};screen=s;window.scrollTo(0,0);if(!(opts&&opts.free))clkStart(s);else{clkFlush(false);CLK=null}
  if(s==="home")home();else if(s==="rank")rankStart(opts);else if(s==="guess")guessStart(opts);else if(s==="duel")duelStart(opts);else if(s==="pic")picStart(opts);else if(s==="lb")lbStart(opts);else if(s==="lg")lgStart(opts);else if(s==="ruta")rutaStart(opts);else if(s==="pil")pilStart(opts)}
function rerender(){if(screen==="home")home();else if(screen==="rank")rankRender();else if(screen==="guess")guessRender();else if(screen==="duel")duelRender();else if(screen==="pic")picRender();else if(screen==="lb")lbRender();else if(screen==="lg")lgRender();else if(screen==="ruta")rutaRender();else if(screen==="pil")pilRender()}
function nextAfter(g){var order=["rank","guess","duel","pic"];for(var i=order.indexOf(g)+1;i<order.length;i++)if(!(day[order[i]]&&day[order[i]].done))return order[i];
  for(i=0;i<order.length;i++)if(!(day[order[i]]&&day[order[i]].done))return order[i];return "home"}
function endButtons(g,daily){if(!daily)return '<button class="btn" data-act="again">'+t("again")+'</button><button class="btn alt" data-go="home">'+t("back")+"</button>";
  var n=nextAfter(g),tm=day.tm&&day.tm[g];return botVs(g)+(tm&&g!=="duel"?'<p class="hint" style="text-align:center">⏱ '+t("time")+": <b>"+fmtT(tm)+"</b></p>":"")+'<button class="btn" data-go="'+n+'">'+(n==="home"?t("doneDay")+" →":t("next")+" →")+'</button>'+waBtn()+'<button class="btn alt" data-act="share">'+t("shareDay")+'</button>'+lbButton(g)+'<div class="fb"></div>'}
function waBtn(){return '<a class="btn wa" data-ev="compartir-whatsapp" href="https://wa.me/?text='+encodeURIComponent(shareText())+'" target="_blank" rel="noopener">'+t("wa")+"</a>"}
function lbButton(g){return USER?'<button class="btn alt" data-go-lb="'+g+'">'+t("lbSee")+"</button>":'<button class="btn alt" data-act="login">'+t("lbJoin")+"</button>"}
function bindEnd(root,g){root.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
  root.querySelectorAll("[data-act=share]").forEach(function(b){b.onclick=function(){gc("evento/compartir",1);doShare(b.parentNode)}});
  root.querySelectorAll("[data-ev]").forEach(function(b){b.addEventListener("click",function(){gc("evento/"+b.dataset.ev,1)})});
  root.querySelectorAll("[data-go-lg]").forEach(function(b){b.onclick=function(){go("lg",{id:b.dataset.goLg||null})}});
  root.querySelectorAll("[data-act=again]").forEach(function(b){b.onclick=function(){go(g,{free:true})}});
  root.querySelectorAll("[data-act=login]").forEach(function(b){b.onclick=function(){openSheet()}});
  root.querySelectorAll("[data-go-lb]").forEach(function(b){b.onclick=function(){go("lb",{g:b.dataset.goLb})}})}

/* ---------- cabecera y guía de cada juego ---------- */
var HOW={};
var ICON={rank:"🏆",guess:"🔎",duel:"⚡",pic:"📸",ruta:"🧭",pil:"🆚"};
function gameHead(g,free,kick){if(HOW[g]===undefined){HOW[g]=!store("rk3_how_"+g)&&!store("tk_how_"+g);if(HOW[g])store("tk_how_"+g,1)}
  var h='<div class="topbar"><button class="back" data-go="home">'+t("back")+'</button><span class="kicker">'+(!free&&g!=="duel"&&g!=="pil"&&!(day[g]&&day[g].done)?'<span id="clk" class="clk">⏱ '+fmtT(clkMs(g))+"</span> · ":"")+(kick?esc(kick):free?t("free"):t("daily")+" #"+dayNum(dayStr))+"</span></div>";
  h+='<div class="gtitle"><span class="ico" aria-hidden="true">'+ICON[g]+'</span><div><h2>'+t("g_"+g)+"</h2><p>"+t("g_"+g+"_d")+'</p></div><button class="help-btn" data-help="'+g+'" aria-label="'+t("how")+'" aria-expanded="'+!!HOW[g]+'">?</button></div>';
  if(HOW[g])h+='<div class="howto"><h3>'+t("how")+"</h3><ol>"+t("how_"+g).map(function(x,i){return "<li><b>"+(i+1)+"</b><span>"+esc(x)+"</span></li>"}).join("")+'</ol><button class="btn" data-howok="'+g+'">'+t("letsPlay")+"</button></div>";
  return h}
function bindHead(g){$("view").className="g-"+g;
  $("view").querySelectorAll("[data-help]").forEach(function(b){b.onclick=function(){HOW[g]=!HOW[g];rerender()}});
  $("view").querySelectorAll("[data-howok]").forEach(function(b){b.onclick=function(){HOW[g]=false;store("tk_how_"+g,1);if(CLK&&CLK.g===g&&!day[g]){day.tm=day.tm||{};day.tm[g]=0;CLK.t0=performance.now()}rerender()}})}

/* ---------- inicio ---------- */
function stLabel(g){var s=day[g];if(!s||!s.done)return t("play");
  if(g==="rank")return s.score+"/30";if(g==="pic")return s.score+"/18";if(g==="guess")return(s.won?s.pts:0)+"/6";return s.score+" ✓"}
function home(){var st=stats(),sk=streakNow(),all=["rank","guess","duel","pic"].every(function(g){return day[g]&&day[g].done});
  var games=[["rank","🏆"],["guess","🔎"],["duel","⚡"],["pic","📸"]];
  var nd=games.filter(function(g){return day[g[0]]&&day[g[0]].done}).length;
  var h='<div class="hero"><div class="kicker">'+t("daily")+" #"+dayNum(dayStr)+'</div><h2>'+t("today")+'</h2><div class="dots" aria-label="'+nd+" "+t("of3")+'">'+games.map(function(g){return '<i class="'+(day[g[0]]&&day[g[0]].done?"on":"")+'"></i>'}).join("")+"</div>"+
    '<p class="hint cd" id="countdown"></p><div class="row"><span><b>'+sk.n+"🔥</b>"+t("streak")+"</span><span><b>"+st.days+"</b>"+t("days")+"</span><span><b>"+st.bestDuel+"</b>"+t("best")+"</span></div></div>";
  if(!all&&sk.s==="keep")h+='<div class="nudge">'+t("keep")(sk.n)+"</div>";else if(!all&&sk.s==="prot")h+='<div class="nudge">'+t("prot")(sk.n)+"</div>";
  games.forEach(function(g){var done=day[g[0]]&&day[g[0]].done;
    h+='<button class="game g-'+g[0]+(done?" done":"")+'" data-g="'+g[0]+'"><span class="ico" aria-hidden="true">'+g[1]+'</span><span class="txt"><b>'+t("g_"+g[0])+"</b><small>"+t("g_"+g[0]+"_d")+'</small></span><span class="st">'+stLabel(g[0])+"</span></button>"});
  var rd=rutaDays();if(rd.length){var rl=rd[rd.length-1],rs=store("tk_ruta_"+rl.d);h+='<button class="game g-ruta'+(rs&&rs.done?" done":"")+'" data-ruta="'+rl.d+'"><span class="ico" aria-hidden="true">🧭</span><span class="txt"><b>'+t("g_ruta")+" · "+t("rDay")+" "+rl.d+"</b><small>"+t("g_ruta_d")+'</small></span><span class="st">'+(rs&&rs.done?(rs.won?6-rs.n:0)+"/5":t("play"))+"</span></button>"}
  if(pilOk()){var ps=pilDay();h+='<button class="game g-pil'+(ps?" done":"")+'" data-pil="1"><span class="ico" aria-hidden="true">'+ICON.pil+'</span><span class="txt"><b>'+t("g_pil")+"</b><small>"+t("g_pil_d")+'</small></span><span class="st">'+(ps?ps.score+"/"+PIL_N:t("play"))+"</span></button>"}
  h+='<div class="practice">'+games.map(function(g){return '<button data-p="'+g[0]+'">'+g[1]+" "+t("free")+"</button>"}).join("")+(pilOk()?'<button data-p="pil">'+ICON.pil+" "+t("free")+"</button>":"")+"</div>";
  h+='<div class="duo"><button class="btn alt" data-go-lb="rank">'+t("lbHome")+'</button><button class="btn alt" data-go-lg="">'+t("lgHome")+"</button></div>";
  if(!standalone()&&!store("tk_inst"))h+='<button class="btn alt inst" data-inst="1">'+t("inst")+"</button>";
  if(all)h+='<div class="result"><b>'+t("doneDay")+"</b>"+waBtn()+'<button class="btn alt" data-act="share">'+t("shareDay")+'</button><div class="fb"></div></div>';
  $("view").innerHTML=h;$("view").className="";
  $("view").querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){go(b.dataset.g)}});
  $("view").querySelectorAll("[data-p]").forEach(function(b){b.onclick=function(){go(b.dataset.p,{free:true})}});
  $("view").querySelectorAll("[data-ruta]").forEach(function(b){b.onclick=function(){go("ruta",{d:+b.dataset.ruta})}});
  $("view").querySelectorAll("[data-pil]").forEach(function(b){b.onclick=function(){go("pil")}});
  var ib=$("view").querySelector("[data-inst]");if(ib)ib.onclick=instTap;
  bindEnd($("view"),"home");tick()}
var timerC;function tick(){clearTimeout(timerC);var c=$("countdown");if(!c)return;var n=new Date(),m=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+1)-n.getTime();
  c.textContent=t("newIn")+" "+Math.floor(m/36e5)+" h "+String(Math.floor(m%36e5/6e4)).padStart(2,"0")+" min";timerC=setTimeout(tick,30000)}


/* ---------- Ruta Imposible: la ciudad del Día del canal ---------- */
var RT={};
function rutaDays(){var now=Date.now();return(window.RUTA||[]).filter(function(x){return Date.parse(x.at+"-03:00")<=now}).sort(function(a,b){return a.d-b.d})}
function rutaCands(){var m={},out=[];(window.CIUDADES||[]).concat(window.RUTA||[]).forEach(function(x){var k=norm(x.es);if(!m[k]){m[k]={es:x.es,en:x.en||x.es,c:x.c,la:x.la,lo:x.lo,alt:x.alt||[]};out.push(m[k])}else if(x.alt)m[k].alt=m[k].alt.concat(x.alt)});return out}
function rIs(txt,x){var q=norm(txt);return !!q&&(q===norm(x.es)||q===norm(x.en)||(x.alt||[]).some(function(a){return q===norm(a)}))}
function rutaStart(o){var ds=rutaDays(),d=o&&o.d,x=null;for(var i=0;i<ds.length;i++)if(ds[i].d===d)x=ds[i];if(!x)x=ds[ds.length-1]||null;
  RT={x:x,q:"",st:x?(store("tk_ruta_"+x.d)||{g:[],done:false,won:false,n:0}):null};if(RT.st&&(typeof RT.st!=="object"||!Array.isArray(RT.st.g)))RT.st={g:[],done:false,won:false,n:0};if(RT.st)RT.st.g=RT.st.g.filter(function(g){return typeof g==="string"}).slice(0,5);rutaRender(true)}
function rShown(){var s=RT.st;return Math.min(5,1+s.g.filter(function(g){return !rIs(g,RT.x)}).length)}
function rGrid(){return RT.st.g.map(function(g){if(rIs(g,RT.x))return "🟩";var c=rCand(g);if(!c)return "⬜";var k=dist(c,RT.x);return k<500?"🟧":k<2000?"🟨":"🟥"}).join("")}
function rCand(txt){var q=norm(txt),l=rutaCands();for(var i=0;i<l.length;i++)if(norm(l[i].es)===q||norm(l[i].en)===q||(l[i].alt||[]).some(function(a){return norm(a)===q}))return l[i];return null}
function rShare(){var s=RT.st;return "Terranko · Ruta Imposible · "+t("rDay")+" "+RT.x.d+" 🧭 "+(s.won?6-s.n:0)+"/5 "+rGrid()+rivShare(RT.x,s)+"\n"+location.origin+"/?modo=ruta&dia="+RT.x.d}
function rGuess(txt){var s=RT.st,x=RT.x;txt=(txt||"").trim();if(!txt||s.done)return;var c=rCand(txt);if(!c){toast(t("rUnk"));return}var name=c[lang];
  if(s.g.some(function(g){var k=rCand(g);return k?k.es===c.es:norm(g)===norm(name)})){RT.q="";rutaRender(true);return}
  s.g.push(name);s.n=s.g.length;RT.q="";
  if(rIs(name,x)){s.done=true;s.won=true}else{buzz();if(s.g.length>=5)s.done=true}
  store("tk_ruta_"+x.d,s);if(s.done)gc("evento/fin-ruta-"+(s.won?"si":"no"),1);rutaRender(!s.done)}
function rutaRender(focus){var x=RT.x,h;
  if(!x){h=gameHead("ruta",true,t("g_ruta"))+'<p class="hint">'+t("rNone")+"</p>";$("view").innerHTML=h;bindEnd($("view"),"ruta");bindHead("ruta");return}
  var s=RT.st,shown=s.done?5:rShown(),nf=new Intl.NumberFormat(lang==="es"?"es-CL":"en-US");
  h=gameHead("ruta",true,t("g_ruta")+" · "+t("rDay")+" "+x.d);
  if(s.done)h+='<div class="result" style="margin:0 0 10px"><div class="kicker">'+(s.won?t("rWin"):t("rLose"))+'</div><div class="reveal">'+flag(x.c)+" "+esc(x[lang])+'</div><div class="score">'+(s.won?6-s.n:0)+'<small>/5</small></div><div class="grid" aria-hidden="true">'+rGrid()+'</div>'+rivBlock(x,s)+'<a class="btn wa" data-ev="compartir-ruta" href="https://wa.me/?text='+encodeURIComponent(rShare())+'" target="_blank" rel="noopener">'+t("wa")+'</a><button class="btn alt" data-go="home">'+t("back")+"</button></div>";
  else{var left=5-s.g.length;
    h+='<div class="search"><input id="rq" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="'+t("rPh")+'" aria-label="'+t("rPh")+'" value="'+esc(RT.q)+'"><ul class="sugg" id="rsugg"></ul></div>';
    h+='<p class="hint" style="margin:0 2px 8px">'+left+" "+(left===1?t("rLeft1"):t("rLeft"))+"</p>";var rv0=rivDay(x.d);if(rv0&&rv0.length)h+='<p class="hint" style="margin:0 2px 8px">'+t("rvSoon")+"</p>"}
  h+='<ul class="guesses" style="margin-bottom:10px">'+s.g.slice().reverse().map(function(g){
    if(rIs(g,x))return '<li class="guess win"><span class="gn">'+flag(x.c)+" "+esc(x[lang])+'</span><span class="km">0 '+t("km")+'</span><span class="dir">🎯</span></li>';
    var c=rCand(g);if(!c)return '<li class="guess"><span class="gn">'+t("rNo")+" "+esc(g)+'</span><span class="km">—</span><span class="dir"></span></li>';
    var d=dist(c,x),br=bearing(c,x),pct=Math.max(4,Math.round(100*(1-d/20000)));
    return '<li class="guess"><span class="gn">'+cFlag(c.c)+esc(c[lang])+'</span><span class="km">'+nf.format(d)+" "+t("km")+'</span><span class="dir" aria-label="'+Math.round(br)+'°">'+ARROWS[Math.round(br/45)%8]+'</span><i class="bar" style="width:'+pct+'%"></i></li>'}).join("")+"</ul>";
  if(t("rEs"))h+='<p class="hint" style="margin:0 2px 6px">'+t("rEs")+"</p>";
  h+='<ol class="clues">'+x.p.map(function(c,i){var open=i<shown;
    return '<li class="clue'+(open?"":" locked")+(open&&i===shown-1&&!s.done&&i>0?" new":"")+'"><span class="ci" aria-hidden="true">'+(open?(i+1):"🔒")+"</span><span>"+(open?"<b>"+esc(c[0].charAt(0)+c[0].slice(1).toLowerCase())+":</b> "+esc(c[1]):t("rClue")+" "+(i+1))+"</span></li>"}).join("")+"</ol>";
  var ds=rutaDays().filter(function(y){return y.d!==x.d});
  if(ds.length)h+='<p class="hint" style="margin:12px 2px 6px"><b>'+t("rArch")+'</b></p><div class="practice">'+ds.slice(-8).reverse().map(function(y){var z=store("tk_ruta_"+y.d);return '<button data-rd="'+y.d+'">🧭 '+t("rDay")+" "+y.d+(z&&z.done?" · "+(z.won?6-z.n:0)+"/5":"")+"</button>"}).join("")+"</div>";
  $("view").innerHTML=h;bindEnd($("view"),"ruta");bindHead("ruta");
  $("view").querySelectorAll("[data-rd]").forEach(function(b){b.onclick=function(){go("ruta",{d:+b.dataset.rd})}});
  if(!s.done){var inp=$("rq");inp.oninput=function(){RT.q=inp.value;rSugg()};
    inp.onkeydown=function(e){if(e.key==="Enter"){var f=$("rsugg").querySelector("button");rGuess(f?f.dataset.n:inp.value)}};
    rSugg();if(focus)inp.focus()}}
function rSugg(){var u=$("rsugg"),q=norm(RT.q);if(!q){u.innerHTML="";return}
  var list=rutaCands().filter(function(c){var a=norm(c[lang]),b=norm(c[lang==="es"?"en":"es"]);return RT.st.g.indexOf(c[lang])<0&&(a.indexOf(q)===0||a.indexOf(" "+q)>=0||b.indexOf(q)===0)}).slice(0,5);
  u.innerHTML=list.map(function(c){return '<li><button data-n="'+esc(c[lang])+'">'+cFlag(c.c)+esc(c[lang])+"</button></li>"}).join("")+(list.length?"":'<li><button data-n="'+esc(RT.q.trim().slice(0,40))+'">'+t("rTry")+": "+esc(RT.q.trim().slice(0,40))+"</button></li>");
  u.querySelectorAll("button").forEach(function(b){b.onclick=function(){rGuess(b.dataset.n)}})}

/* ---------- compartir ---------- */
function link(){return location.origin+location.pathname+(dayStr!==today()?"?d="+dayStr:"")}
function tShare(g){var m=day.tm&&day.tm[g];return m?" ⏱"+fmtT(m):""}
function shareText(){var L=["Terranko #"+dayNum(dayStr)];
  if(day.rank&&day.rank.done)L.push("🏆 "+day.rank.score+"/30 "+day.rank.grid+(day.rank.jk?" "+day.rank.jk:"")+tShare("rank"));
  if(day.guess&&day.guess.done)L.push("🔎 "+(day.guess.won?day.guess.pts:0)+"/6 "+day.guess.grid+tShare("guess"));
  if(day.duel&&day.duel.done)L.push("⚡ "+day.duel.score+" "+t("dPts")+(day.duel.combo>=5?" · 🔥x"+day.duel.combo:""));
  if(day.pic&&day.pic.done)L.push("📸 "+day.pic.score+"/18 "+day.pic.grid+tShare("pic"));
  var ps=pilDay();if(ps)L.push(ICON.pil+" "+t("g_pil")+" "+ps.score+"/"+PIL_N+" "+ps.grid);
  var st=stats();if(st.streak>1)L.push("🔥 "+t("streak")+" "+st.streak);
  L.push(t("challenge")+" "+link());return L.join("\n")}
function doShare(box){var txt=shareText();
  if(navigator.share&&matchMedia("(pointer:coarse)").matches){navigator.share({text:txt}).catch(function(){});return}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast(t("copy"))},function(){fallback(box,txt)})}
  else fallback(box,txt)}
function fallback(box,txt){var f=box.querySelector(".fb");if(!f)return;f.innerHTML='<p class="hint">'+t("copyFail")+'</p><textarea class="share-text" readonly></textarea>';var ta=f.querySelector("textarea");ta.value=txt;ta.focus();ta.select()}

/* ================= 1. RANKING A CIEGAS ================= */
var R=null;
function distinct(vals,cat){var s=vals.slice().sort(function(a,b){return b-a});
  for(var i=1;i<s.length;i++){var hi=s[i-1],lo=s[i];
    if(cat==="life"||cat==="urban"||cat==="forest"){if(hi-lo<(cat==="life"?1:2))return false}
    else if((hi-lo)/hi<0.06)return false}return true}
function makeBoard(seedStr,forcedCat){
  var r=mulberry(hash(seedStr)),cats=D.categorias,cat=forcedCat?catById(forcedCat):cats[Math.floor(r()*cats.length)];
  var pool=D.paises.filter(function(p){return p.v[cat.id]!=null}),picked;
  for(var tries=0;tries<800;tries++){picked=[];var used={};
    while(picked.length<SIZE){var i=Math.floor(r()*pool.length);if(!used[i]){used[i]=1;picked.push(pool[i])}}
    if(distinct(picked.map(function(p){return p.v[cat.id]}),cat.id))break}
  var sorted=picked.slice().sort(function(a,b){return b.v[cat.id]-a.v[cat.id]});
  return{cat:cat,order:picked,rank:picked.map(function(p){return sorted.indexOf(p)+1})}}
function dailyBoard(){var cats=D.categorias;return makeBoard("daily:"+dayStr,cats[((dayNum(dayStr)%cats.length)+cats.length)%cats.length].id)}
function rankStart(o){var free=!!(o&&o.free),cats=D.categorias;
  var board=free?makeBoard("free:"+Math.random()):dailyBoard();
  R={free:free,board:board,placed:new Array(SIZE).fill(null),step:0,finished:false,jk:{peek:false,swap:false},peekOn:false,swapMode:false,swapFrom:null};
  if(!free&&day.rank&&day.rank.p){R.placed=day.rank.p.slice();R.step=R.placed.filter(function(x){return x!=null}).length;
    R.finished=R.step===SIZE;if(day.rank.j)R.jk=day.rank.j;R.peekOn=!!day.rank.pk&&!R.finished}
  rankRender()}
function rSave(){if(R.free)return;day.rank=day.rank||{};day.rank.p=R.placed;day.rank.j=R.jk;day.rank.pk=R.peekOn;
  if(R.finished){day.rank.done=true;day.rank.score=rTotal();day.rank.grid=rCells().join("");day.rank.jk=(R.jk.peek?"🔍":"")+(R.jk.swap?"🔄":"");markPlayed()}saveDay()}
function rC(i){return R.board.order[i]}
function rPts(idx,slot){var d=Math.abs(R.board.rank[idx]-(slot+1));return d===0?3:d===1?1:0}
function rTotal(){return R.placed.reduce(function(s,idx,i){return s+(idx!=null?rPts(idx,i):0)},0)}
function rCells(){return R.placed.map(function(idx,i){var s=rPts(idx,i);return s===3?"🟩":s===1?"🟨":"⬜"})}
function rTitle(sc){var ts=t("titles");for(var i=0;i<ts.length;i++)if(sc>=ts[i][0])return ts[i][1]}
function rankRender(){var b=R.board,cat=b.cat,h=gameHead("rank",R.free);
  if(!R.finished){var p=rC(R.step);
    h+='<div class="current" id="current" aria-live="polite"><span class="topic">'+esc(cat[lang])+" · "+(SIZE-R.step)+" "+t("left")+'</span><span class="flag" aria-hidden="true">'+flag(p.c)+'</span><div><div class="name">'+esc(p[lang])+"</div>"+
      (R.peekOn?'<span class="peek">'+esc(fmt(p.v[cat.id],cat.id))+"</span>":'<span class="peek" style="opacity:.8;font-weight:500">'+t("place")+"</span>")+'</div><span class="grip" aria-hidden="true">⠿</span></div>';
    h+='<div class="jokers"><button class="joker" id="j-peek"'+(R.jk.peek?" disabled":"")+">"+t("peek")+'</button><button class="joker'+(R.swapMode?" on":"")+'" id="j-swap"'+(R.jk.swap?" disabled":"")+">"+(R.swapMode?t("cancel"):t("swap"))+"</button></div>"}
  h+='<ol class="slots" id="slots"></ol>';
  if(!R.finished)h+='<p class="hint">'+(R.swapMode?t("swapHint"):t("sub")+cat.anio+".")+"</p>";
  else{var sc=rTotal();h+='<div class="result" id="result"><div class="kicker">'+t("yourScore")+'</div><div class="score">'+sc+"<small>/30</small></div><div>"+esc(rTitle(sc))+'</div><div class="grid" aria-hidden="true">'+rCells().join("")+'</div><p class="hint" style="margin-top:0">'+
    (R.jk.peek||R.jk.swap?t("jokersLbl")+" "+(R.jk.peek?"🔍":"")+(R.jk.swap?"🔄":""):"🃏 "+t("noJokers"))+"</p>"+endButtons("rank",!R.free)+"</div>"}
  $("view").innerHTML=h;
  var ol=$("slots");
  R.placed.forEach(function(idx,i){var li=document.createElement("li"),bt=document.createElement("button"),p=idx!=null?rC(idx):null;
    bt.className="slot"+(p?" filled":"")+(R.swapMode&&p?" swapable":"")+(R.swapFrom===i?" pick":"");bt.dataset.i=i;
    if(p&&R.finished){var s=rPts(idx,i);bt.className+=s===3?" ok":s===1?" near":" miss"}
    var inner='<span class="n">'+(i+1)+"</span>"+(!p&&!R.finished&&(i===0||i===SIZE-1)?'<span class="scale">'+(i===0?t("bigger"):t("smaller"))+"</span>":"");
    if(p){inner+='<span class="who">'+flag(p.c)+" "+esc(p[lang])+(R.finished&&b.rank[idx]!==i+1?' <span class="real">(#'+b.rank[idx]+")</span>":"")+"</span>";
      if(R.finished)inner+='<span class="val">'+esc(fmt(p.v[cat.id],cat.id))+"</span>"}
    bt.innerHTML=inner;
    if(R.swapMode&&p){bt.setAttribute("aria-label",(i+1)+": "+p[lang]);bt.onclick=function(){if(noClick)return;tapSwap(i)};bt.onpointerdown=function(e){startDrag(e,"swap",i)}}
    else if(p||R.finished){bt.disabled=!!p;bt.setAttribute("aria-label",(i+1)+": "+(p?p[lang]:""))}
    else{bt.setAttribute("aria-label",(lang==="es"?"Puesto ":"Spot ")+(i+1));bt.onclick=function(){if(noClick)return;R.swapMode=false;R.swapFrom=null;place(i)}}
    li.appendChild(bt);ol.appendChild(li)});
  if(!R.finished){$("current").onpointerdown=function(e){startDrag(e,"new",-1)};
    $("j-peek").onclick=function(){if(R.jk.peek)return;R.jk.peek=true;R.peekOn=true;buzz();rSave();rankRender()};
    $("j-swap").onclick=function(){if(R.jk.swap)return;if(!R.swapMode&&R.step<2){toast(t("swapNeed"));return}R.swapMode=!R.swapMode;R.swapFrom=null;rankRender()}}
  bindEnd($("view"),"rank");bindHead("rank")}
function place(i){if(R.finished||R.placed[i]!=null)return;R.placed[i]=R.step;R.step++;R.peekOn=false;buzz();
  if(R.step===SIZE)R.finished=true;rSave();rankRender();
  if(R.finished)$("result").scrollIntoView({behavior:reduced()?"auto":"smooth",block:"start"})}
function tapSwap(i){if(R.swapFrom===null){R.swapFrom=i;rankRender()}else if(R.swapFrom===i){R.swapFrom=null;rankRender()}else doSwap(R.swapFrom,i)}
function doSwap(a,b){var x=R.placed[a];R.placed[a]=R.placed[b];R.placed[b]=x;R.jk.swap=true;R.swapMode=false;R.swapFrom=null;buzz();rSave();rankRender();toast(t("swapped"))}
var drag=null,noClick=false;
function startDrag(e,kind,from){if(e.button>0||screen!=="rank"||R.finished)return;
  drag={kind:kind,from:from,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,moved:false,ghost:null,over:null};if(kind==="swap")e.preventDefault()}
function validSlot(el){if(!el||el.dataset.i==null)return null;var i=+el.dataset.i;
  if(drag.kind==="new")return R.placed[i]==null?el:null;return R.placed[i]!=null&&i!==drag.from?el:null}
function overAt(x,y){var el=document.elementFromPoint(x,y);el=el&&el.closest?el.closest(".slot"):null;return validSlot(el)}
function setOver(el){if(drag.over===el)return;if(drag.over)drag.over.classList.remove("over");drag.over=el;if(el)el.classList.add("over")}
window.addEventListener("pointermove",function(e){if(!drag)return;drag.x=e.clientX;drag.y=e.clientY;
  if(!drag.moved){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<6)return;drag.moved=true;
    var p=drag.kind==="new"?rC(R.step):rC(R.placed[drag.from]),g=document.createElement("div");g.className="ghost";g.innerHTML=flag(p.c)+" "+esc(p[lang]);
    document.body.appendChild(g);drag.ghost=g;requestAnimationFrame(autoScroll)}
  e.preventDefault();drag.ghost.style.left=e.clientX+"px";drag.ghost.style.top=e.clientY+"px";setOver(overAt(e.clientX,e.clientY))},{passive:false});
function autoScroll(){if(!drag||!drag.moved)return;var m=90,v=0;if(drag.y<m)v=-Math.ceil((m-drag.y)/6);else if(drag.y>innerHeight-m)v=Math.ceil((drag.y-innerHeight+m)/6);
  if(v){window.scrollBy(0,v);setOver(overAt(drag.x,drag.y))}requestAnimationFrame(autoScroll)}
function endDrag(ok){if(!drag)return;var d=drag;drag=null;if(d.ghost)d.ghost.remove();if(d.over)d.over.classList.remove("over");
  if(d.moved){noClick=true;setTimeout(function(){noClick=false},50);if(ok&&d.over){var i=+d.over.dataset.i;if(d.kind==="new")place(i);else doSwap(d.from,i)}}}
window.addEventListener("pointerup",function(){endDrag(true)});
window.addEventListener("pointercancel",function(){endDrag(false)});

/* ================= 2. ¿QUÉ PAÍS ES? ================= */
var G=null, MAXG=6, ARROWS=["⬆️","↗️","➡️","↘️","⬇️","↙️","⬅️","↖️"];
function rad(x){return x*Math.PI/180}
function dist(a,b){var dl=rad(b.la-a.la),dn=rad(b.lo-a.lo),h=Math.pow(Math.sin(dl/2),2)+Math.cos(rad(a.la))*Math.cos(rad(b.la))*Math.pow(Math.sin(dn/2),2);return Math.round(2*6371*Math.asin(Math.sqrt(h)))}
function bearing(a,b){var y=Math.sin(rad(b.lo-a.lo))*Math.cos(rad(b.la)),x=Math.cos(rad(a.la))*Math.sin(rad(b.la))-Math.sin(rad(a.la))*Math.cos(rad(b.la))*Math.cos(rad(b.lo-a.lo));
  return(Math.atan2(y,x)*180/Math.PI+360)%360}
function byCode(c){return D.paises.filter(function(p){return p.c===c})[0]}
function guessStart(o){var free=!!(o&&o.free),pool=D.paises.filter(function(p){return p.cs});
  var r=mulberry(hash(free?"g:"+Math.random():"guess:"+dayStr)),target=pool[Math.floor(r()*pool.length)];
  G={free:free,target:target,g:[],extra:0,done:false,won:false,q:""};
  if(!free&&day.guess&&day.guess.t===target.c){G.g=day.guess.g||[];G.extra=day.guess.extra||0;G.done=!!day.guess.done;G.won=!!day.guess.won}
  guessRender()}
function gUsed(){return G.g.filter(function(c){return c!==G.target.c}).length+G.extra}
function gShown(){return Math.min(MAXG,1+gUsed())}
function gPts(){return G.won?MAXG+1-gShown():0}
function gClues(){var p=G.target,v=p.v,name=p[lang];
  return[["🩺",t("c_life")+": "+fmt(v.life,"life")+" · 🏙️ "+fmt(v.urban,"urban")+" "+t("c_urban")],
    ["🌲",t("c_forest")+": "+fmt(v.forest,"forest")+" · 📏 "+t("c_area")+": "+fmt(v.area,"area")],
    ["👥",t("c_pop")+": "+fmt(v.pop,"pop")],
    ["🌍",t("c_cont")+": "+CONT[lang][p.k]],
    ["🔤",t("c_letters")(name.replace(/[^\p{L}]/gu,"").length,name.charAt(0))],
    ["🏛️",t("c_cap")+": "+(lang==="es"?p.cs:p.ce)]]}
function gGrid(){return G.g.map(function(c){if(c===G.target.c)return "🟩";var d=dist(byCode(c),G.target);return d<1500?"🟧":d<4000?"🟨":"🟥"}).join("")+(G.extra?new Array(G.extra+1).join("💡"):"")}
function gSave(){if(G.free)return;day.guess={t:G.target.c,g:G.g,extra:G.extra,done:G.done,won:G.won,pts:gPts(),grid:gGrid()};if(G.done)markPlayed();saveDay()}
function guessRender(focus){var p=G.target,clues=gClues(),shown=G.done?MAXG:gShown();
  var h=gameHead("guess",G.free);
  if(G.done)h+='<div class="result" style="margin:0 0 10px"><div class="kicker">'+(G.won?t("gWin"):t("gLose"))+'</div><div class="reveal">'+flag(p.c)+" "+esc(p[lang])+'</div><div class="score">'+gPts()+"<small>/6 "+t("gPts")+'</small></div><div class="grid" aria-hidden="true">'+gGrid()+"</div>"+endButtons("guess",!G.free)+"</div>";
  else{var left=MAXG-gUsed();
    h+='<div class="search"><input id="gq" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="'+t("gPh")+'" aria-label="'+t("gPh")+'" value="'+esc(G.q)+'"><ul class="sugg" id="sugg"></ul></div>';
    h+='<p class="hint" style="margin:0 2px 8px">'+left+" "+(left===1?t("gTries"):t("gTriesP"))+"</p>"}
  h+='<ul class="guesses" style="margin-bottom:10px">'+G.g.slice().reverse().map(function(c){var q=byCode(c);
    if(c===p.c)return '<li class="guess win"><span class="gn">'+flag(q.c)+" "+esc(q[lang])+'</span><span class="km">0 '+t("km")+'</span><span class="dir">🎯</span></li>';
    var d=dist(q,p),br=bearing(q,p),pct=Math.max(4,Math.round(100*(1-d/20000)));
    return '<li class="guess"><span class="gn">'+flag(q.c)+" "+esc(q[lang])+'</span><span class="km">'+new Intl.NumberFormat(lang==="es"?"es-CL":"en-US").format(d)+" "+t("km")+'</span><span class="dir" aria-label="'+Math.round(br)+'°">'+ARROWS[Math.round(br/45)%8]+'</span><i class="bar" style="width:'+pct+'%"></i></li>'}).join("")+"</ul>";
  h+='<ol class="clues">'+clues.map(function(c,i){var open=i<shown;
    return '<li class="clue'+(open?"":" locked")+(open&&i===shown-1&&!G.done&&i>0?" new":"")+'"><span class="ci" aria-hidden="true">'+(open?c[0]:"🔒")+"</span><span>"+(open?esc(c[1]):t("gLocked")+" "+(i+1))+"</span></li>"}).join("")+"</ol>";
  if(!G.done&&gUsed()<MAXG-1)h+='<button class="btn alt" id="gmore">💡 '+t("gMore")+"</button>";
  $("view").innerHTML=h;bindEnd($("view"),"guess");bindHead("guess");
  if(!G.done){var inp=$("gq");inp.oninput=function(){G.q=inp.value;sugg()};
    inp.onkeydown=function(e){if(e.key==="Enter"){var f=$("sugg").querySelector("button");if(f)f.click()}};
    if($("gmore"))$("gmore").onclick=function(){G.extra++;buzz();if(gUsed()>=MAXG)G.done=true;gSave();guessRender()};
    sugg();if(focus)inp.focus()}}
function sugg(){var u=$("sugg"),q=norm(G.q);if(!q){u.innerHTML="";return}
  var other=lang==="es"?"en":"es";
  var list=D.paises.filter(function(p){var a=norm(p[lang]),b=norm(p[other]);return G.g.indexOf(p.c)<0&&(a.indexOf(q)===0||a.indexOf(" "+q)>=0||b.indexOf(q)===0)}).slice(0,5);
  u.innerHTML=list.map(function(p){return '<li><button data-c="'+p.c+'">'+flag(p.c)+" "+esc(p[lang])+"</button></li>"}).join("");
  u.querySelectorAll("button").forEach(function(b){b.onclick=function(){makeGuess(b.dataset.c)}})}
function makeGuess(c){if(G.done||G.g.indexOf(c)>=0)return;G.g.push(c);G.q="";
  if(c===G.target.c){G.won=true;G.done=true;buzz([20,40,20])}else{buzz(30);if(gUsed()>=MAXG)G.done=true}
  gSave();guessRender(!G.done);if(!G.done&&!reduced()){var l=document.querySelector(".guess");if(l)l.classList.add("shake")}}

/* ================= 3. ¿CUÁL TIENE MÁS? ================= */
var U=null;
function duelStart(o){var free=!!(o&&o.free);
  U={free:free,r:mulberry(hash(free?"d:"+Math.random():"duel:"+dayStr)),score:0,combo:0,maxCombo:0,bonus:0,miss:0,n:0,left:DUEL_SECS*1000,running:false,over:false,pair:null,lock:false,t0:0,ls:0,iv:null};
  var rs=null,me=U;
  if(!free&&day.duel&&day.duel.done){U.over=true;U.score=day.duel.score;U.maxCombo=day.duel.combo||0}
  else if((rs=!free&&runGet("duel"))){U.t0=rs.t0;U.ls=num(rs.ls,9e15)||0;U.score=num(rs.score,MAXS.duel)||0;U.combo=num(rs.combo,500)||0;U.maxCombo=Math.max(U.combo,num(rs.maxCombo,500)||0);
    U.bonus=num(rs.bonus,5)||0;U.miss=num(rs.miss,500)||0;U.n=num(rs.n,500)||0;for(var i=0;i<=U.n;i++)U.pair=newPair()}
  else U.pair=newPair();
  cleanup=function(){if(me.iv)clearInterval(me.iv);me.running=false};
  if(rs){U.left=wallLeft(U,DUEL_SECS);if(rs.fin===true||U.left<=0){U.left=0;endDuel();return}U.running=true;U.iv=setInterval(dTick,100)}
  duelRender()}
function dSave(fin){if(U.free)return;store(runK("duel"),{u:USER?USER.uid:"",t0:U.t0,ls:U.ls,score:U.score,combo:U.combo,maxCombo:U.maxCombo,bonus:U.bonus,miss:U.miss,n:U.n,fin:!!fin})}
function newPair(){return pairFrom(U.r)}
function pairFrom(r){var cats=D.categorias;for(var k=0;k<400;k++){var cat=cats[Math.floor(r()*cats.length)].id,
  a=D.paises[Math.floor(r()*D.paises.length)],b=D.paises[Math.floor(r()*D.paises.length)];if(a!==b&&far(a,b,cat))return{cat:cat,a:a,b:b}}}
function duelRender(){if(U.running)HOW.duel=false;var h=gameHead("duel",U.free);
  if(U.over){h+='<div class="result"><div class="kicker">'+t("dEnd")+'</div><div class="score">'+U.score+"<small> "+t("dPts")+"</small></div>"+(U.maxCombo>=5?"<div>🔥 "+t("dCombo")+" x"+U.maxCombo+"</div>":"")+endButtons("duel",!U.free)+"</div>";
    $("view").innerHTML=h;bindEnd($("view"),"duel");bindHead("duel");return}
  if(!U.running){h+='<button class="btn" id="dgo" style="min-height:64px;font-size:20px">⚡ '+t("dStart")+"</button>";$("view").innerHTML=h;bindEnd($("view"),"duel");bindHead("duel");
    $("dgo").onclick=function(){if(U.running||U.over)return;U.running=true;U.t0=U.ls=Date.now();dSave();U.iv=setInterval(dTick,100);duelRender()};return}
  var p=U.pair;
  h+='<div class="duel-top"><span>'+U.score+' ✓</span><span id="dsec">'+Math.ceil(U.left/1000)+' s</span></div><div class="timer'+(U.left<10000?" low":"")+'" id="dtimer"><i id="dbar" style="width:'+(100*U.left/(DUEL_SECS*1000))+'%"></i></div>';
  h+='<div class="combo">'+(U.combo>=2?"🔥 "+t("dCombo")+" x"+U.combo:"")+'</div><div class="q">'+esc(t("dQ")(t("dCat")[p.cat]))+'</div><div class="vs">'+[p.a,p.b].map(function(c,i){
    return '<button class="opt" data-k="'+i+'"><span class="f" aria-hidden="true">'+flag(c.c)+'</span><span class="on">'+esc(c[lang])+'</span><span class="ov"></span></button>'}).join("")+'<span class="vsdot" aria-hidden="true">VS</span></div>';
  $("view").innerHTML=h;bindEnd($("view"),"duel");bindHead("duel");
  $("view").querySelectorAll(".opt").forEach(function(b){b.onclick=function(){pick(+b.dataset.k)}})}
function dTick(){if(!U.running||U.over)return;U.left=wallLeft(U,DUEL_SECS);
  if(U.left<=0){U.left=0;endDuel();return}
  var s=$("dsec"),bar=$("dbar"),tm=$("dtimer");if(s)s.textContent=Math.ceil(U.left/1000)+" s";if(bar)bar.style.width=(100*U.left/(DUEL_SECS*1000))+"%";
  if(tm)tm.classList.toggle("low",U.left<10000)}
function pick(k){if(U.lock||U.over||!U.running)return;U.lock=true;var me=U;var p=U.pair,cv=[p.a.v[p.cat],p.b.v[p.cat]],win=cv[0]>cv[1]?0:1,ok=k===win;
  document.querySelectorAll(".opt").forEach(function(b,i){b.querySelector(".ov").textContent=fmt(cv[i],p.cat);b.classList.add(i===win?"right":"wrong");b.disabled=true});
  var fx=document.createElement("div");fx.className="plus";
  if(ok){U.score++;U.combo++;U.maxCombo=Math.max(U.maxCombo,U.combo);buzz(15);fx.textContent="+1";fx.style.color="var(--ok)";
    if(U.combo%5===0&&U.bonus<5){U.bonus++;fx.textContent="+1 · +3 s";fx.style.color="var(--hot)"}}
  else{U.combo=0;U.miss++;buzz([40,30,40]);fx.textContent="−5 s";fx.style.color="var(--bad)"}
  U.n++;U.left=wallLeft(U,DUEL_SECS);dSave();
  document.body.appendChild(fx);setTimeout(function(){fx.remove()},700);
  setTimeout(function(){if(U!==me||screen!=="duel"||U.over||!U.running)return;U.lock=false;U.left=wallLeft(U,DUEL_SECS);if(U.left<=0){U.left=0;endDuel();return}U.pair=newPair();duelRender()},ok?650:1100)}
function endDuel(){if(U.over)return;clearInterval(U.iv);U.over=true;U.running=false;buzz([30,30,60]);
  if(!U.free){dSave(true);day.duel={done:true,score:U.score,combo:U.maxCombo};saveDay();markPlayed()}noteDuel(U.score);duelRender()}
/* al volver a la app el reloj se pone al día de inmediato (la hora real ya corrió); al irse se guarda la última hora vista */
document.addEventListener("visibilitychange",function(){if(!U||!U.running||U.over||screen!=="duel")return;if(document.hidden)dSave();else dTick()});

/* ---------- arranque ---------- */
/* ================= 4. ¿DÓNDE ES? (siluetas y fotos) ================= */
var P=null, PROUNDS=6, BLUR=[16,6,0];
function shuffleR(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function byC(c){for(var i=0;i<D.paises.length;i++)if(D.paises[i].c===c)return D.paises[i];return null}
function cities(){var seen={},out=[];(window.CIUDADES||[]).forEach(function(c){if(!seen[c.en]){seen[c.en]=1;out.push(c)}});return out}
function cityBy(en){var l=cities();for(var i=0;i<l.length;i++)if(l[i].en===en)return l[i];return null}
function picStart(o){var free=!!(o&&o.free);
  if(!free&&day.pic&&day.pic.done){P={free:false,old:true};picRender();return}
  var rounds=picRounds(mulberry(hash(free?"p:"+Math.random():"pic:"+dayStr)));
  P={free:free,rounds:rounds,i:0,lvl:0,picked:null,res:[]};
  if(!free){rounds.forEach(function(rd){if(rd.kind==="city"){var x=new Image();x.src=cityBy(rd.ans).f}})}
  picRender()}
function picRounds(r){var SILP=D.paises.filter(function(p){return window.SIL&&SIL[p.c]&&SIL[p.c].length>40}),CIT=cities(),rounds=[],uP={},uC={};
  for(var i=0;i<PROUNDS;i++){var kind=(i%2===0||CIT.length<4)?"sil":"city";
    if(kind==="sil"){var tg;do{tg=SILP[Math.floor(r()*SILP.length)]}while(uP[tg.c]);uP[tg.c]=1;
      var same=SILP.filter(function(p){return p.k===tg.k&&p.c!==tg.c});if(same.length<3)same=SILP.filter(function(p){return p.c!==tg.c});
      rounds.push({kind:kind,ans:tg.c,opts:shuffleR(shuffleR(same,r).slice(0,3).concat([tg]),r).map(function(p){return p.c})})}
    else{var c;do{c=CIT[Math.floor(r()*CIT.length)]}while(uC[c.en]);uC[c.en]=1;
      var oth=CIT.filter(function(x){return x.en!==c.en&&x.c!==c.c});
      rounds.push({kind:kind,ans:c.en,opts:shuffleR(shuffleR(oth,r).slice(0,3).concat([c]),r).map(function(x){return x.en})})}}
  return rounds}
function pLabel(rd,v){if(rd.kind==="sil"){var p=byC(v);return flag(p.c)+" "+esc(p[lang])}var c=cityBy(v);return esc(c[lang])+" "+flag(c.c)}
function pPos(rd,v){if(rd.kind==="sil"){var p=byC(v);return{la:p.la,lo:p.lo}}var c=cityBy(v);return{la:c.la,lo:c.lo}}
function pCells(res){return res.map(function(x){return["🟥","🟧","🟨","🟩"][x]})}
function picRender(){var h=gameHead("pic",P.free);
  if(P.old||P.i>=PROUNDS){var sc=P.old?day.pic.score:P.res.reduce(function(a,b){return a+b},0),cells=P.old?day.pic.grid:pCells(P.res).join("");
    h+='<div class="result"><div class="kicker">'+t("yourScore")+'</div><div class="score">'+sc+'<small>/18</small></div><div class="grid" aria-hidden="true">'+cells+"</div>"+endButtons("pic",!P.free)+"</div>";
    $("view").innerHTML=h;bindEnd($("view"),"pic");bindHead("pic");return}
  var rd=P.rounds[P.i],ans=P.picked!=null;
  h+='<div class="pround"><span>'+t("pRound")+" "+(P.i+1)+"/"+PROUNDS+'</span><div class="dots">'+P.rounds.map(function(x,i){return '<i class="'+(i<P.i||(i===P.i&&ans)?"on":"")+'"></i>'}).join("")+"</div><span>"+P.res.reduce(function(a,b){return a+b},0)+" pts</span></div>";
  h+='<p class="pq">'+(rd.kind==="sil"?t("pQsil"):t("pQcity"))+"</p>";
  if(rd.kind==="sil"){var tp=byC(rd.ans);
    h+='<div class="pimg" role="img" aria-label="'+t("pQsil")+'"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="'+SIL[rd.ans]+'"/></svg>'+(P.lvl>=1||ans?'<span class="pchip">'+t("pCont")+": "+CONT[lang][tp.k]+"</span>":"")+"</div><div class=\"pcred\">Natural Earth</div>"}
  else{var c=cityBy(rd.ans),bl=ans?0:BLUR[P.lvl];
    h+='<div class="pimg"><img src="'+c.f+'" alt="'+t("pQcity")+'" style="filter:blur('+bl+'px)"></div>';
    h+='<div class="pcred">'+t("pPhoto")+": "+esc(c.autor||"Wikimedia Commons")+" · "+licA(c.lic,licUrl(c.lic))+" · "+t("pilCrop")+(ans?' · <a href="'+esc(c.src)+'" target="_blank" rel="noopener">'+t("pSrc")+"</a>":"")+"</div>"}
  var wrong=rd.opts.filter(function(v){return v!==rd.ans}).slice(0,2);
  h+='<div class="popts">'+rd.opts.map(function(v){var cls="popt";
    if(ans){if(v===rd.ans)cls+=" ok";else if(v===P.picked)cls+=" bad"}else if(P.lvl>=2&&wrong.indexOf(v)>=0)cls+=" gone";
    return '<button class="'+cls+'" data-v="'+esc(v)+'"'+(ans||cls.indexOf("gone")>=0?" disabled":"")+">"+pLabel(rd,v)+"</button>"}).join("")+"</div>";
  if(!ans){if(P.lvl<2)h+='<button class="btn alt" id="phint">'+t("pHint")+"</button>"}
  else{var ok=P.picked===rd.ans,extra="";
    if(rd.kind==="city")extra='<div class="hint" style="margin:4px 0 0">📍 '+esc(cityBy(rd.ans).lm)+"</div>";
    if(!ok){var km=dist(pPos(rd,P.picked),pPos(rd,rd.ans));extra+='<div class="hint" style="margin:4px 0 0">'+t("pFar")+" "+new Intl.NumberFormat(lang==="es"?"es-CL":"en-US").format(km)+" km</div>"}
    h+='<div class="preveal">'+(ok?'<b>'+t("pRight")+" +"+P.res[P.i]+"</b>":'<span>'+t("pWrong")+"</span> <b>"+pLabel(rd,rd.ans)+"</b>")+extra+"</div>";
    h+='<button class="btn" id="pnext">'+(P.i===PROUNDS-1?t("pSee"):t("pNext"))+"</button>"}
  $("view").innerHTML=h;bindEnd($("view"),"pic");bindHead("pic");
  $("view").querySelectorAll(".popt:not([disabled])").forEach(function(b){b.onclick=function(){if(P.picked!=null)return;P.picked=b.dataset.v;
    var pts=P.picked===rd.ans?3-P.lvl:0;P.res.push(pts);buzz(pts?15:[40,30,40]);picRender()}});
  if($("phint"))$("phint").onclick=function(){P.lvl++;picRender()};
  if($("pnext"))$("pnext").onclick=function(){P.i++;P.lvl=0;P.picked=null;
    if(P.i>=PROUNDS&&!P.free){day.pic={done:true,score:P.res.reduce(function(a,b){return a+b},0),grid:pCells(P.res).join("")};saveDay();markPlayed()}
    window.scrollTo(0,0);picRender()}}

/* ================= DUELO DE PILOTOS (modo aparte) =================
   Datos: pilotos.js, armado por datos/pilotos.py (cada cifra en 2 fuentes; null = no verificada, no se pregunta).
   Los duelos salen de la tabla con la semilla del día, nunca de un modelo de IA (dictamen, condición C11).
   Puntaje solo en localStorage (tk_pil_AAAA-MM-DD): las reglas de Firestore no tienen este juego y no se tocan.
   Sin la marca de la categoría en nombre, botón ni texto para compartir (C1); aviso legal al pie del modo (C3). */
var PL=null,PIL_N=5,PIL_SECS=30,PIL_ST=["titulos","victorias","poles","podios","largadas","vueltas_rapidas"],PILS=null;
var AVISO_PIL=["This website is unofficial and is not associated in any way with the Formula 1 companies. F1, FORMULA ONE, FORMULA 1, FIA FORMULA ONE WORLD CHAMPIONSHIP, GRAND PRIX and related marks are trade marks of Formula One Licensing B.V.",
  "Este modo es no oficial y no está asociado de ninguna forma con las compañías de Formula 1. F1, FORMULA ONE, FORMULA 1, FIA FORMULA ONE WORLD CHAMPIONSHIP, GRAND PRIX y las marcas relacionadas son marcas de Formula One Licensing B.V. Los nombres de equipos son marcas de sus titulares y se usan solo para identificarlos."];
/* valida la tabla una vez: solo campos y tipos conocidos; las URL solo de Commons y Creative Commons */
function pilots(){if(PILS)return PILS;var l=window.PILOTOS&&Array.isArray(window.PILOTOS.lista)?window.PILOTOS.lista:[];
  PILS=l.filter(function(p){return p&&typeof p.id==="string"&&/^[a-z]{2,20}$/.test(p.id)&&typeof p.n==="string"&&p.n.length<=40&&cOk(p.c)}).map(function(p){
    var o={id:p.id,n:p.n,c:p.c,foto:null};PIL_ST.forEach(function(k){o[k]=Number.isInteger(p[k])&&p[k]>=0&&p[k]<=2000?p[k]:null});
    var f=p.foto;if(f&&typeof f.f==="string"&&f.f==="img/pilotos/"+p.id+".jpg")o.foto={f:f.f,autor:String(f.autor||"Wikimedia Commons").slice(0,80),lic:String(f.lic||"").slice(0,30),
      licUrl:typeof f.licUrl==="string"&&/^https:\/\/creativecommons\.org\/[a-z0-9.\/-]+$/.test(f.licUrl)?f.licUrl:"",
      src:typeof f.src==="string"&&/^https:\/\/commons\.wikimedia\.org\/wiki\/File:[^\s"'<>]+$/.test(f.src)?f.src:"",rec:f.rec===true};
    return o});return PILS}
function pilOk(){return pilots().length>=12}
function pilDay(){var s=store("tk_pil_"+dayStr);return s&&s.done===true&&Number.isInteger(s.score)&&s.score>=0&&s.score<=PIL_N?{done:true,score:s.score,grid:emo(s.grid,["🟩","🟥","⬜"],PIL_N),left:num(s.left,PIL_SECS+3)||0}:null}
/* 5 rondas: estadística al azar, dos pilotos distintos que no se repiten en el día, con la cifra verificada y distinta */
function pilRounds(r){var l=pilots(),used={},out=[];
  for(var k=0;k<2000&&out.length<PIL_N;k++){var st=PIL_ST[Math.floor(r()*PIL_ST.length)],a=l[Math.floor(r()*l.length)],b=l[Math.floor(r()*l.length)];
    if(a===b||used[a.id]||used[b.id]||a[st]==null||b[st]==null||a[st]===b[st])continue;used[a.id]=used[b.id]=1;out.push({k:st,a:a,b:b})}
  return out}
function pilStart(o){if(!pilOk()){PL=null;$("view").innerHTML=gameHead("pil",true)+'<p class="hint">'+t("pilNone")+"</p>";bindEnd($("view"),"pil");bindHead("pil");return}
  var free=!!(o&&o.free),old=!free&&pilDay();
  PL={free:free,rounds:pilRounds(mulberry(hash(free?"pl:"+Math.random():"pil:"+dayStr))),i:0,res:[],left:PIL_SECS*1000,combo:0,bonus:0,miss:0,running:false,over:false,lock:false,t0:0,ls:0,iv:null,old:old||null};
  var rs=null,me=PL;
  if(old)PL.over=true;
  else if(PL.rounds.length<PIL_N){PL=null;$("view").innerHTML=gameHead("pil",true)+'<p class="hint">'+t("pilNone")+"</p>";bindEnd($("view"),"pil");bindHead("pil");return}
  else{PL.rounds.forEach(function(rd){[rd.a,rd.b].forEach(function(p){if(p.foto){var x=new Image();x.src=p.foto.f}})});
    if((rs=!free&&runGet("pil"))){PL.t0=rs.t0;PL.ls=num(rs.ls,9e15)||0;PL.res=(Array.isArray(rs.res)?rs.res:[]).slice(0,PIL_N).map(function(x){return x===1?1:0});
      PL.i=Math.min(PL.res.length,PIL_N-1);PL.combo=num(rs.combo,PIL_N)||0;PL.bonus=num(rs.bonus,1)||0;PL.miss=PL.res.filter(function(x){return !x}).length}}
  cleanup=function(){if(me.iv)clearInterval(me.iv);me.running=false};
  if(rs){PL.left=rs.fin===true?(num(rs.lf,PIL_SECS+3)||0)*1000:wallLeft(PL,PIL_SECS);if(rs.fin===true||PL.left<=0||PL.res.length>=PIL_N){PL.left=Math.max(0,PL.left);pilEnd();return}PL.running=true;PL.iv=setInterval(pilTick,100)}
  pilRender()}
function pilSave(fin){if(PL.free)return;store(runK("pil"),{u:USER?USER.uid:"",t0:PL.t0,ls:PL.ls,res:PL.res,combo:PL.combo,bonus:PL.bonus,fin:!!fin,lf:fin?Math.max(0,Math.round(PL.left/1000)):null})}
function pilInit(n){var w=n.split(/\s+/);return(w[0].charAt(0)+(w.length>1?w[w.length-1].charAt(0):"")).toUpperCase()}
function licUrl(l){var m=/^CC (BY(?:-SA)?) ([0-9.]+)(?: ([a-z]{2}))?$/.exec(l||"");if(m)return "https://creativecommons.org/licenses/"+m[1].toLowerCase()+"/"+m[2]+"/"+(m[3]?m[3]+"/":"");return l==="CC0"?"https://creativecommons.org/publicdomain/zero/1.0/":""}
function licA(l,u){return u?'<a href="'+esc(u)+'" target="_blank" rel="noopener license">'+esc(l)+"</a>":esc(l)}
function pilCred(p){var f=p.foto;if(!f)return '<div class="pcred"></div>';
  return '<div class="pcred">'+t("pilPhoto")+": "+esc(f.autor)+" · "+licA(f.lic,f.licUrl)+(f.src?' · <a href="'+esc(f.src)+'" target="_blank" rel="noopener">Wikimedia Commons</a>':" · Wikimedia Commons")+(f.rec?" · "+t("pilCrop"):"")+"</div>"}
function pilFace(p){return p.foto?'<img class="pph" src="'+esc(p.foto.f)+'" alt="" width="240" height="240">':'<span class="pph pav" aria-hidden="true"><span class="fl">'+flagTxt(p.c)+"</span><b>"+esc(pilInit(p.n))+"</b></span>"}
function pilGrid(){return PL.res.map(function(x){return x?"🟩":"🟥"}).join("")+new Array(PIL_N-PL.res.length+1).join("⬜")}
function pilFoot(){return '<div class="pilfoot"><p><b>'+t("pilCut")+"</b> · "+t("pilSrc")+"</p>"+AVISO_PIL.map(function(x,i){return '<p lang="'+(i?"es":"en")+'">'+esc(x)+"</p>"}).join("")+"</div>"}
function pilRender(){if(!PL){pilStart({free:true});return}if(PL.running)HOW.pil=false;var h=gameHead("pil",PL.free);
  if(PL.over){var sc=PL.old?PL.old.score:PL.res.filter(Boolean).length,grid=PL.old?PL.old.grid:pilGrid(),left=PL.old?PL.old.left:Math.max(0,Math.round(PL.left/1000));
    h+='<div class="result"><div class="kicker">'+t("yourScore")+'</div><div class="score">'+sc+"<small>/"+PIL_N+'</small></div><div class="grid" aria-hidden="true">'+grid+"</div>"+
      '<p class="hint" style="text-align:center">⏱ '+t("pilLeft")+": <b>"+left+" s</b></p>"+
      (PL.free?'<button class="btn" data-act="again">'+t("again")+'</button><button class="btn alt" data-go="home">'+t("back")+"</button>":
        waBtn()+'<button class="btn alt" data-act="share">'+t("shareDay")+'</button><button class="btn alt" data-go="home">'+t("back")+'</button><div class="fb"></div>')+"</div>";
    if(!PL.old)h+=pilReview();
    $("view").innerHTML=h+pilFoot();bindEnd($("view"),"pil");bindHead("pil");return}
  if(!PL.running){h+='<p class="hint" style="margin:0 2px 4px">'+t("pilIntro")+"</p>"+'<p class="hint" style="margin:0 2px 10px">'+t("pilRules")+'</p><button class="btn" id="pgo" style="min-height:64px;font-size:20px">'+ICON.pil+" "+t("dStart")+"</button>";
    $("view").innerHTML=h+pilFoot();bindEnd($("view"),"pil");bindHead("pil");
    $("pgo").onclick=function(){if(PL.running||PL.over)return;PL.running=true;PL.t0=PL.ls=Date.now();pilSave();PL.iv=setInterval(pilTick,100);pilRender()};return}
  var rd=PL.rounds[PL.i];
  h+='<div class="duel-top"><span>'+PL.res.filter(Boolean).length+" ✓ · "+t("pRound")+" "+(PL.i+1)+"/"+PIL_N+'</span><span id="psec">'+Math.ceil(PL.left/1000)+' s</span></div><div class="timer'+(PL.left<10000?" low":"")+'" id="ptimer"><i id="pbar" style="width:'+(100*Math.min(1,PL.left/(PIL_SECS*1000)))+'%"></i></div>';
  h+='<div class="combo">'+(PL.combo>=2?"🔥 "+t("dCombo")+" x"+PL.combo:"")+'</div><div class="q">'+esc(t("pilQ")(t("pilSt")[rd.k]))+'</div><div class="vs pvs">'+[rd.a,rd.b].map(function(p,i){
    return '<button class="opt" data-k="'+i+'">'+pilFace(p)+'<span class="on"><span class="fl">'+flagTxt(p.c)+"</span> "+esc(p.n)+'</span><span class="ov"></span></button>'}).join("")+'<span class="vsdot" aria-hidden="true">VS</span></div>';
  h+='<div class="pcreds">'+pilCred(rd.a)+pilCred(rd.b)+"</div>";
  $("view").innerHTML=h+pilFoot();bindEnd($("view"),"pil");bindHead("pil");
  $("view").querySelectorAll(".opt").forEach(function(b){b.onclick=function(){pilPick(+b.dataset.k)}})}
function pilReview(){var nf=new Intl.NumberFormat(lang==="es"?"es-CL":"en-US");
  return '<ol class="clues" style="margin-top:12px">'+PL.rounds.slice(0,PL.res.length).map(function(rd,i){var a=rd.a[rd.k],b=rd.b[rd.k];
    return '<li class="clue"><span class="ci" aria-hidden="true">'+(PL.res[i]?"🟩":"🟥")+"</span><span><b>"+esc(t("pilSt")[rd.k])+":</b> "+esc(rd.a.n)+" "+nf.format(a)+" · "+esc(rd.b.n)+" "+nf.format(b)+"</span></li>"}).join("")+"</ol>"}
function pilTick(){if(!PL||!PL.running||PL.over)return;PL.left=wallLeft(PL,PIL_SECS);
  if(PL.left<=0){PL.left=0;pilEnd();return}
  var s=$("psec"),bar=$("pbar"),tm=$("ptimer");if(s)s.textContent=Math.ceil(PL.left/1000)+" s";if(bar)bar.style.width=(100*Math.min(1,PL.left/(PIL_SECS*1000)))+"%";
  if(tm)tm.classList.toggle("low",PL.left<10000)}
function pilPick(k){if(PL.lock||PL.over||!PL.running)return;PL.lock=true;var me=PL;var rd=PL.rounds[PL.i],cv=[rd.a[rd.k],rd.b[rd.k]],win=cv[0]>cv[1]?0:1,ok=k===win;
  var nf=new Intl.NumberFormat(lang==="es"?"es-CL":"en-US");
  document.querySelectorAll(".pvs .opt").forEach(function(b,i){b.querySelector(".ov").textContent=nf.format(cv[i])+" "+t("pilSt")[rd.k];b.classList.add(i===win?"right":"wrong");b.disabled=true});
  var fx=document.createElement("div");fx.className="plus";
  if(ok){PL.res.push(1);PL.combo++;buzz(15);fx.textContent="+1";fx.style.color="var(--ok)";
    if(PL.combo%3===0&&PL.bonus<1){PL.bonus++;fx.textContent="+1 · +3 s";fx.style.color="var(--hot)"}}
  else{PL.res.push(0);PL.combo=0;PL.miss++;buzz([40,30,40]);fx.textContent="−5 s";fx.style.color="var(--bad)"}
  PL.left=wallLeft(PL,PIL_SECS);pilSave();
  document.body.appendChild(fx);setTimeout(function(){fx.remove()},700);
  setTimeout(function(){if(PL!==me||screen!=="pil"||PL.over||!PL.running)return;PL.lock=false;PL.left=wallLeft(PL,PIL_SECS);if(PL.left<=0||PL.res.length>=PIL_N){PL.left=Math.max(0,PL.left);pilEnd();return}PL.i++;pilRender()},ok?650:1100)}
function pilEnd(){if(PL.over)return;clearInterval(PL.iv);PL.over=true;PL.running=false;PL.lock=false;buzz([30,30,60]);
  if(!PL.free){pilSave(true);store("tk_pil_"+dayStr,{done:true,score:PL.res.filter(Boolean).length,grid:pilGrid(),left:Math.max(0,Math.round(PL.left/1000))});gc("evento/fin-pilotos",1)}
  window.scrollTo(0,0);pilRender()}
document.addEventListener("visibilitychange",function(){if(!PL||!PL.running||PL.over||screen!=="pil")return;if(document.hidden)pilSave();else pilTick()});

/* ================= RIVALES MARCADOS 🤖 =================
   Bots (bots.js): juegan el reto del día simulado en el teléfono con la semilla del día. No escriben en Firebase,
   no llaman a GoatCounter y nunca usan nombres de persona. Leo y Vera (rivales.js): resultados reales de las IA del
   canal Ruta Imposible, solo de Días estrenados y solo después de que el jugador terminó ese Día. */
function botList(){var c=window.TK_BOTS;if(!c||c.BOTS_ENCENDIDOS!==true||!Array.isArray(c.lista))return[];
  return c.lista.filter(function(b){return b&&b.on===true&&typeof b.acierto==="number"&&b.acierto>0&&b.acierto<=1&&/^[a-z]{2,12}$/.test(b.id)&&/^Bot /.test(b.es)}).slice(0,6)}
function botNm(b){return b[lang]||b.es}
var BOTC={};
function botPlay(g,b){var k=dayStr+"_"+g+"_"+b.id+"_"+b.acierto;if(BOTC[k])return BOTC[k];var r=mulberry(hash("bot:"+k)),a=b.acierto,x;
  try{if(g==="rank")x=botRank(r,a);else if(g==="guess")x=botGuess(r,a);else if(g==="duel")x=botDuel(r,a);else x=botPic(r,a)}catch(e){return null}
  x.s=Math.max(0,Math.min(x.s,MAXS[g]));x.ms=Math.min(Math.round(x.ms),86399000);return BOTC[k]=x}
/* Ranking a ciegas: igual que una persona, el bot ve los países de a uno sin saber cuáles vienen. Estima dónde cae el
   dato entre todos los países (con error según su nivel) y lo pone en el puesto libre más cercano */
function gauss(r){return Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r())}
function botRank(r,a){var b=dailyBoard(),cat=b.cat.id,vals=D.paises.map(function(p){return p.v[cat]}).filter(function(v){return v!=null}),placed=new Array(SIZE).fill(null),qs=[],sc=0,ms=0;
  for(var i=0;i<SIZE;i++){var tr=b.rank[i],v=b.order[i].v[cat],q=vals.filter(function(w){return w>v}).length/vals.length;
    q=Math.max(0,Math.min(1,q+gauss(r)*(0.02+(1-a)*0.3)));qs[i]=q;
    var lo=-1,hi=SIZE,above=0;placed.forEach(function(k,s){if(k==null)return;if(qs[k]<q){above++;lo=Math.max(lo,s)}else hi=Math.min(hi,s)});
    var want=above+Math.round(q*(SIZE-1-i)),slot=-1,bd=99;
    for(var pass=0;pass<2&&slot<0;pass++)for(var s=0;s<SIZE;s++)if(placed[s]==null&&(pass||(s>lo&&s<hi))&&Math.abs(s-want)<bd){bd=Math.abs(s-want);slot=s}
    placed[slot]=i;var dd=Math.abs(tr-(slot+1));sc+=dd===0?3:dd===1?1:0;ms+=3500+r()*(9000-5000*a)}
  return{s:sc,ms:ms}}
/* ¿Qué país es?: mismo país del día; en cada pista acierta con más probabilidad (más fácil si es un país grande) */
function botGuess(r,a){var pool=D.paises.filter(function(p){return p.cs}),tg=pool[Math.floor(mulberry(hash("guess:"+dayStr))()*pool.length)],
  ez=tg.v.pop>5e7?0.1:tg.v.pop<1e7?-0.08:0,ms=0;
  for(var i=0;i<MAXG;i++){ms+=7000+r()*(14000-8000*a);if(r()<Math.min(0.97,Math.max(0.02,(a+ez)*(0.2+0.16*i))))return{s:MAXG-i,ms:ms}}
  return{s:0,ms:ms}}
/* ¿Cuál tiene más?: mismos pares del día y mismo reloj (45 s, error −5 s, bloqueo de 650/1100 ms, +3 s cada 5 seguidos, máx. 5) */
function botDuel(r,a){var pr=mulberry(hash("duel:"+dayStr)),left=DUEL_SECS*1000,sc=0,combo=0,bonus=0;
  for(var k=0;k<300;k++){var p=pairFrom(pr);if(!p)break;var x=p.a.v[p.cat],y=p.b.v[p.cat],gap=Math.abs(x-y)/Math.max(x,y);
    left-=1000+r()*(3000-1800*a);if(left<=0)break;
    if(r()<Math.min(0.98,0.5+0.5*a+(gap>0.5?0.05:0))){sc++;combo++;if(combo%5===0&&bonus<5){bonus++;left+=3000}left-=650}
    else{combo=0;left-=5000+1100}if(left<=0)break}
  return{s:sc,ms:86399000}}
/* ¿Dónde es?: mismas 6 rondas; si no sabe, pide ayuda (−1 punto cada una) y al final elige entre 2 */
function botPic(r,a){var rs=picRounds(mulberry(hash("pic:"+dayStr))),sc=0,ms=0;
  rs.forEach(function(rd){var ez=0;if(rd.kind==="sil"){var p=byC(rd.ans);ez=p&&p.v.area>1e6?0.1:p&&p.v.area<5e4?-0.1:0}
    for(var lvl=0;lvl<3;lvl++){ms+=4000+r()*(8000-4000*a);
      var know=lvl===0?a*0.85+ez:lvl===1?(a+ez)*0.6+0.15:0.5+0.3*a;
      if(r()<know){sc+=3-lvl;return}
      if(lvl===2||(lvl===0&&r()<(1-a)*0.4)){if(r()<(lvl===2?0:0.25))sc+=3-lvl;return}}});
  return{s:sc,ms:ms}}
/* línea al terminar un juego del día: "Superaste a X de N bots" */
function botVs(g){var bl=botList();if(!bl.length||!day[g]||!day[g].done)return "";
  var me=gScore(g,day[g])||0,mt=g==="duel"?86399000:((day.tm&&day.tm[g])||86399000),beat=0,next=null;
  var res=bl.map(function(b){return{b:b,x:botPlay(g,b)}}).filter(function(z){return z.x});if(!res.length)return "";res.forEach(function(z){var b=z.b,x=z.x;if(me>x.s||(me===x.s&&mt<x.ms))beat++;else if(!next||x.s<next.x.s)next={b:b,x:x}});
  var h='<div class="botvs"><b>🤖 '+(beat===res.length?t("botAll")(res.length):t("botBeat")(beat,res.length))+"</b>";
  if(next)h+="<span>"+esc(t("botNext")(botNm(next.b)))+"</span>";
  h+="<small>"+res.sort(function(p,q){return q.x.s-p.x.s}).map(function(z){return esc(botNm(z.b)).replace(/ /g,"&nbsp;")+"&nbsp;"+z.x.s}).join(" · ")+" · "+t("botWhat")+"</small></div>";
  return h}
/* filas de bots para el ranking mundial del día (no ocupan puesto: van con 🤖) */
function botRows(g,rows){var bl=botList();if(!bl.length)return rows;var hum=rows.filter(function(r){return !r.bot}),last=hum.length>=20?hum[hum.length-1]:null;
  var bots=bl.map(function(b){var x=botPlay(g,b);return x?{bot:true,n:botNm(b),c:"",s:x.s,ms:x.ms}:null}).filter(function(x){return x&&(!last||x.s>last.s||(x.s===last.s&&x.ms<last.ms))});
  return hum.concat(bots).sort(function(p,q){return q.s-p.s||p.ms-q.ms})}
/* Leo y Vera en Ruta Imposible */
function rivDay(d){if(!rutaDays().some(function(y){return y.d===d}))return null;var l=window.RIVALES_RUTA;if(!Array.isArray(l))return null;
  for(var i=0;i<l.length;i++)if(l[i]&&l[i].d===d&&Array.isArray(l[i].r))return l[i].r.filter(function(z){return z&&(z.n==="Leo"||z.n==="Vera")&&Number.isInteger(z.p)&&z.p>=1&&z.p<=5});return null}
function rivPts(z){return z.ok===true?6-z.p:0}
function rivAns(z){var c=rCand(String(z.a||""));return c?c[lang]:String(z.a||"?")}
function rivBlock(x,s){var rv=rivDay(x.d);if(!rv||!rv.length||!s.done)return "";var me=s.won?6-s.n:0,W=[],E=[],L=[];
  var parts=rv.map(function(z){var p=rivPts(z);(me>p?W:me===p?E:L).push(z.n);return z.ok===true?t("rvGot")(z.n,z.p):t("rvSaid")(z.n,rivAns(z))});
  parts.push(s.won?t("rvMe")(s.n):t("rvMeNo"));
  var rows=rv.map(function(z){return{n:z.n,ia:z.m,s:rivPts(z)}}).concat([{n:t("lbYou"),me:1,s:me}]).sort(function(p,q){return q.s-p.s||(q.me?1:0)-(p.me?1:0)});
  var h='<div class="vsia"><p><b>'+esc(parts.join(" · "))+":</b> "+esc(t("rvVerdict")(W,E,L))+'</p><ol class="lblist">'+rows.map(function(r){
    return '<li class="'+(r.me?"me":"bot")+'"><span class="pos">'+(r.me?"👤":"🤖")+'</span><span class="nm">'+esc(r.n)+(r.me?"":' <span class="tag">'+t("rvIA")+"</span> <small>"+esc(r.ia||"")+"</small>")+'</span><span class="sc">'+r.s+"</span></li>"}).join("")+"</ol></div>";
  return h}
function rivShare(x,s){var rv=rivDay(x.d);if(!rv||!rv.length||!s.done)return "";return "\n🤖 "+rv.map(function(z){return z.n+" ("+t("rvIA")+") "+rivPts(z)+"/5"}).join(" · ")}

/* ================= CUENTA, RANKING MUNDIAL Y NUBE (Firebase) ================= */
var RECAPTCHA="6LeV3EYuAAAAAAugzsbcYm6WNywcnYVO5uuLwrQg",FBV="11.0.2",FBB="./vendor/firebase/",FBCFG={apiKey:"AIzaSyDOZtAaQQu3m2FGmvyWbram3RPxkLFEL3k",authDomain:"terranko-juego.firebaseapp.com",projectId:"terranko-juego",appId:"1:11496147029:web:e13c0c817306bcef696cdc"};
var FBP=null,FBO=null,USER=null,PROF=null,saveT=null,loginTry=0,GAMES=["rank","guess","duel","pic"],MAXS={rank:30,guess:6,duel:100,pic:18};
function fb(){if(!FBP)FBP=Promise.all([import(FBB+"firebase-app.js"),import(FBB+"firebase-auth.js"),import(FBB+"firebase-firestore.js"),import(FBB+"firebase-app-check.js")]).then(function(m){
  var app=m[0].initializeApp(FBCFG),A=m[1],F=m[2];
  m[3].initializeAppCheck(app,{provider:new m[3].ReCaptchaEnterpriseProvider(RECAPTCHA),isTokenAutoRefreshEnabled:true});
  var auth=A.getAuth(app);auth.languageCode=lang;
  var o={A:A,F:F,auth:auth,db:F.getFirestore(app)};FBO=o;
  A.getRedirectResult(auth).catch(function(e){var m=aerr(e);if(m)toast(m)});
  A.onAuthStateChanged(auth,function(u){var prev=USER;PEND=u&&!okUser(u)?u:null;if(PEND){USER=null;if(prev){PROF=null;wipeLocal()}store("tk_auth",1);userBtn();return}USER=u;store("tk_auth",u?1:null);userBtn();if(u){loginTry=0;u.getIdTokenResult().then(function(r){return r.claims.email_verified===true||r.signInProvider==="microsoft.com"?null:u.getIdToken(true)}).catch(function(){}).then(function(){if(USER===u)onLogin(o)})}else{PROF=null;if(prev)wipeLocal();if(screen==="home"||screen==="lb")rerender()}});
  return o},function(e){FBP=null;throw e});return FBP}
var PEND=null,MSON=false; /* MSON: true cuando Microsoft esté activado en Firebase (app de Azure solo cuentas personales) */
function okUser(u){return !!u&&(u.emailVerified||u.providerData.some(function(p){return p.providerId==="microsoft.com"}))}
function dInt(ds){return +ds.replace(/-/g,"")}
function gScore(g,s){return g==="guess"?(s.won?s.pts:0):s.score}
function cleanName(n,max){return String(n||"").normalize("NFKC").replace(/[^\p{L}\p{N} _.\-]/gu,"").replace(/\s+/g," ").trim().slice(0,max||16).trim()}
var RESERV=/terranko|admin|moderador|soporte|oficial|support|staff/i,NAMERE=/^[\p{Script=Latin}0-9](?:[\p{Script=Latin}0-9 _.\-]*[\p{Script=Latin}0-9_.])?$/u;
function lgId(x){return typeof x==="string"&&/^[A-Za-z0-9]{20}$/.test(x)}
function lgNameOk(n){return n.length>=2&&n.length<=24&&NAMERE.test(n)&&n.indexOf("  ")<0&&!RESERV.test(n)}
function nameOk(n){return n.length>=2&&n.length<=16&&NAMERE.test(n)&&n.indexOf("  ")<0&&!RESERV.test(n)}
function defName(u){return "Jugador"+u.uid.replace(/[^A-Za-z0-9]/g,"").slice(0,5)}
function userBtn(){var b=$("b-user");if(PEND&&!USER){b.textContent="✉️ "+t("shVerT");b.setAttribute("aria-label",t("shVerT"));return}b.textContent=USER?"👤 "+((PROF&&PROF.n)||"…"):t("login");b.setAttribute("aria-label",USER?t("shName"):t("shTitle"))}
function localDays(){var out={};try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^rk3_\d{4}-\d{2}-\d{2}$/.test(k))out[k.slice(4)]=store(k)}}catch(e){}return out}
/* valida un día que viene de la nube: solo campos y tipos conocidos */
function num(x,mx){return typeof x==="number"&&isFinite(x)&&x>=0&&x<=mx?Math.floor(x):null}
function iso(c){return typeof c==="string"&&/^[A-Z]{2}$/.test(c)}
function emo(x,set,mx){return typeof x==="string"?Array.from(x).filter(function(ch){return set.indexOf(ch)>=0}).slice(0,mx).join(""):""}
var CELLS=["🟥","🟧","🟨","🟩","⬜","💡"];
function cleanDay(d){if(!d||typeof d!=="object"||Array.isArray(d))return null;var o={},x;
  if((x=d.rank)&&typeof x==="object"&&Array.isArray(x.p)&&x.p.length===SIZE){var y={p:x.p.map(function(v){return Number.isInteger(v)&&v>=0&&v<SIZE?v:null}),
      j:{peek:!!(x.j&&x.j.peek===true),swap:!!(x.j&&x.j.swap===true)},pk:x.pk===true};
    if(x.done===true){y.done=true;y.score=num(x.score,30)||0;y.grid=emo(x.grid,CELLS,SIZE);y.jk=emo(x.jk,["🔍","🔄"],2)}o.rank=y}
  if((x=d.guess)&&typeof x==="object"&&iso(x.t)){o.guess={t:x.t,g:Array.isArray(x.g)?x.g.filter(iso).slice(0,12):[],extra:num(x.extra,2)||0,done:x.done===true,won:x.won===true,pts:num(x.pts,6)||0,grid:emo(x.grid,CELLS,14)}}
  if((x=d.duel)&&typeof x==="object"&&x.done===true)o.duel={done:true,score:num(x.score,MAXS.duel)||0,combo:num(x.combo,500)||0};
  if((x=d.pic)&&typeof x==="object"&&x.done===true)o.pic={done:true,score:num(x.score,18)||0,grid:emo(x.grid,CELLS,6)};
  if(d.sent&&typeof d.sent==="object"){o.sent={};GAMES.forEach(function(g){if(d.sent[g])o.sent[g]=1})}
  if(d.tm&&typeof d.tm==="object"){o.tm={};GAMES.forEach(function(g){var v=num(d.tm[g],86399000);if(v)o.tm[g]=v})}
  return o}
/* fusiona dos versiones del mismo día: gana el juego terminado; si ambos, el de la nube */
function mergeDay(loc,cl){var o=Object.assign({},loc||{});if(!cl)return o;
  GAMES.forEach(function(g){if(cl[g]&&cl[g].done)o[g]=cl[g]});
  if(cl.sent||o.sent){o.sent=Object.assign({},o.sent||{},cl.sent||{})}
  if(cl.tm){o.tm=Object.assign({},o.tm||{});GAMES.forEach(function(g){if(cl[g]&&cl[g].done&&cl.tm[g])o.tm[g]=cl.tm[g]})}return o}
function mergeStats(loc,rs){rs=rs||{};var st={days:Math.max(num(loc.days,1e5)||0,num(rs.days,1e5)||0),bestDuel:Math.max(num(loc.bestDuel,500)||0,num(rs.bestDuel,500)||0)};
  var rl=typeof rs.last==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(rs.last)?rs.last:"";var useR=rl>(loc.last||"");
  st.streak=useR?(num(rs.streak,1e5)||0):(loc.streak||0);st.last=useR?rl:loc.last;var p=Math.max(num(loc.prot,1e6)||0,num(rs.prot,1e6)||0);if(p)st.prot=p;return st}
function applyCloud(r){store("rk3_stats",mergeStats(stats(),r.st));var dias=r.dias&&typeof r.dias==="object"?r.dias:{};
  Object.keys(dias).forEach(function(d){if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d>today())return;var c=cleanDay(dias[d]);if(!c)return;store("rk3_"+d,mergeDay(store("rk3_"+d),c))});
  day=store(DK)||{}}
function wipeLocal(){try{var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^(rk3_|tk_ruta_|tk_pil_)/.test(k))ks.push(k)}ks.forEach(function(k){localStorage.removeItem(k)})}catch(e){}
  day={};if((screen!=="duel"||!(U&&U.running))&&(screen!=="pil"||!(PL&&PL.running)))rerender()}
function onLogin(o){var uid=USER.uid,ref=o.F.doc(o.db,"u",uid);
  o.F.getDoc(ref).then(function(snap){if(!USER||USER.uid!==uid)return;var r=snap.exists()?snap.data():null,nuevo=!r;
    PROF={c:r&&cOk(r.c)?r.c:"",n:(r&&nameOk(cleanName(r.n)))?cleanName(r.n):defName(USER),dl:r&&Array.isArray(r.dl)?r.dl.filter(function(x){return typeof x==="number"}):[],lg:r&&Array.isArray(r.lg)?r.lg.filter(lgId).slice(0,10):[]};
    if(r)applyCloud(r);
    userBtn();cloudSave(true);submitPending();
    if(nuevo){openSheet();gc("evento/cuenta-creada",1)}else toast(t("shHello")+", "+PROF.n);if(screen==="lg"){lgStart({id:LG.id});return}if(LGJOIN&&!(screen==="duel"&&U&&U.running)){var j=LGJOIN;LGJOIN=null;go("lg",{id:j});return}
    if(screen!=="duel"||!(U&&U.running))rerender()},
  function(e){PROF=null;userBtn();console.warn("perfil",e&&e.code);if(loginTry<4){loginTry++;setTimeout(function(){if(USER&&USER.uid===uid&&!PROF)onLogin(o)},2000*loginTry)}})}
/* guarda en la nube fusionando con lo que ya hay (otros equipos), en una transacción */
function cloudSave(now){if(!USER||!PROF)return Promise.resolve(false);clearTimeout(saveT);
  return new Promise(function(res){saveT=setTimeout(function(){fb().then(function(o){var uid=USER.uid,ref=o.F.doc(o.db,"u",uid);
    return o.F.runTransaction(o.db,function(tx){return tx.get(ref).then(function(snap){var r=snap.exists()?snap.data():null;
      if(r)applyCloud(r);
      var all=localDays(),keys=Object.keys(all).sort().slice(-30),dias={};keys.forEach(function(k){var c=cleanDay(all[k]);if(c)dias[k]=c});
      var dl=(PROF.dl||[]).concat(r&&Array.isArray(r.dl)?r.dl:[]);dl=dl.filter(function(x,i){return typeof x==="number"&&dl.indexOf(x)===i}).sort().slice(-1500);PROF.dl=dl;
      var lg=(PROF.lg||[]).concat(r&&Array.isArray(r.lg)?r.lg.filter(lgId):[]).filter(function(x,i,a){return a.indexOf(x)===i&&!LGOUT[x]}).slice(0,10);PROF.lg=lg;
      var doc={n:PROF.n,st:stats(),dias:dias,dl:dl,lg:lg};if(CFLAG&&cOk(PROF.c))doc.c=PROF.c;tx.set(ref,doc)})})}).then(function(){res(true)},function(e){console.warn("nube",e&&e.code);res(false)})},now?0:1500)})}
/* envía al ranking los juegos terminados de hoy (o de ayer, si se terminó antes del cambio de día UTC) */
function submitPending(){if(!USER||!PROF)return;var tdy=today();if(dayStr!==tdy&&dayStr!==dShift(tdy,-1))return;
  var dd=day,ds=dayStr,sent=dd.sent||{},todo=GAMES.filter(function(g){return dd[g]&&dd[g].done&&!sent[g]});
  if(!todo.length)return;fb().then(function(o){var uid=USER.uid;
    if(PROF.dl.indexOf(dInt(ds))<0){PROF.dl.push(dInt(ds));cloudSave(true)}
    todo.forEach(function(g){var ref=o.F.doc(o.db,"lb",dInt(ds)+"_"+g,"e",uid);
      o.F.getDoc(ref).then(function(sn){if(sn.exists())return mark(g);
        return (function(){var e={g:g,d:dInt(ds),s:Math.min(gScore(g,dd[g])||0,MAXS[g]),ms:(g==="duel"||!(dd.tm&&dd.tm[g]))?86399000:Math.min(Math.round(dd.tm[g]),86399000),n:PROF.n,t:o.F.serverTimestamp()};if(CFLAG&&cOk(PROF.c))e.c=PROF.c;return o.F.setDoc(ref,e)})().then(function(){mark(g)})})
      .catch(function(e){console.warn("ranking",g,ds,e&&e.code)})})});
  function mark(g){LBC={};var cur=store("rk3_"+ds)||{};cur.sent=cur.sent||{};cur.sent[g]=1;store("rk3_"+ds,cur);if(ds===dayStr)day=cur}}

/* ---- hoja de cuenta ---- */
function aerr(e){var c=e&&e.code||"";console.warn("acceso",c);
    if(c==="auth/popup-closed-by-user"||c==="auth/cancelled-popup-request")return "";
    if(c==="auth/invalid-credential"||c==="auth/wrong-password"||c==="auth/user-not-found"||c==="auth/invalid-login-credentials")return t("eBad");
    if(c==="auth/email-already-in-use")return t("eUsed");if(c==="auth/weak-password"||c==="auth/password-does-not-meet-requirements")return t("eWeak");
    if(c==="auth/invalid-email"||c==="auth/missing-email")return t("eMail");if(c==="auth/too-many-requests")return t("eMany");
    if(c==="auth/account-exists-with-different-credential")return t("eOther");return t("shErr")}
function closeSheet(){$("sheet").hidden=true;document.removeEventListener("keydown",escSheet)}
function escSheet(e){if(e.key==="Escape")closeSheet()}
function openSheet(msg){var h,sh=$("sheet-in");
  if(!USER){fb().catch(function(){});
    h='<h2 id="sh-t">'+t("shTitle")+"</h2><ul>"+t("shWhy").map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+'</ul><p class="hint" style="margin:0 0 8px">'+t("shFree")+"</p>";
    if(PEND){h='<h2 id="sh-t">✉️ '+t("shVerT")+'</h2><p>'+esc(t("shVer")(PEND.email||""))+'</p><button class="btn" id="sh-vok">'+t("shVerOk")+'</button><button class="btn alt" id="sh-vre">'+t("shVerAgain")+'</button><button class="btn alt" id="sh-out">'+t("shOut")+'</button><button class="btn danger" id="sh-pdel">'+t("shDel")+"</button>"}
    else{h+='<button class="btn gbtn" id="sh-g"><span aria-hidden="true" style="font-weight:800">G</span>'+t("shGoogle")+"</button>";
    if(MSON)h+='<button class="btn gbtn alt" id="sh-ms"><span aria-hidden="true" class="msq"><i></i><i></i><i></i><i></i></span>'+t("shMs")+"</button>";
    h+='<p class="or">'+t("shOrMail")+'</p><form id="sh-f" novalidate><input id="sh-e" type="email" autocomplete="email" inputmode="email" maxlength="120" placeholder="'+t("shMail")+'" aria-label="'+t("shMail")+'"><input id="sh-p" type="password" autocomplete="current-password" minlength="8" maxlength="64" placeholder="'+t("shPass")+'" aria-label="'+t("shPass")+'">'+
      '<div class="duo"><button class="btn" id="sh-in" type="submit">'+t("shIn")+'</button><button class="btn alt" id="sh-up" type="button">'+t("shUp")+'</button></div><button class="linkbtn" id="sh-fg" type="button">'+t("shForgot")+"</button></form>"}
}
  else{h='<h2 id="sh-t">👤 '+esc(PROF?PROF.n:"")+'</h2><label for="sh-n"><b>'+t("shName")+'</b></label><input id="sh-n" maxlength="16" value="'+esc(PROF?PROF.n:"")+'"><p class="hint" style="margin:0">'+t("shNameHint")+'</p>'+(CFLAG?'<label for="sh-c"><b>'+t("shC")+'</b></label><select id="sh-c" class="inp"><option value="">'+t("shCNone")+"</option>"+(function(){var g=PROF&&!PROF.c?guessC():"",p=g&&byCode(g);return p?'<option value="'+g+'">'+flagTxt(g)+" "+esc(p[lang])+"</option>":""})()+D.paises.slice().sort(function(a,b){return a[lang].localeCompare(b[lang],lang)}).map(function(p){return '<option value="'+p.c+'"'+(PROF&&PROF.c===p.c?" selected":"")+">"+flagTxt(p.c)+" "+esc(p[lang])+"</option>"}).join("")+'</select>':"")+'<button class="btn" id="sh-save">'+t("shSave")+"</button>";
    h+='<button class="btn alt" id="sh-out">'+t("shOut")+'</button><button class="btn danger" id="sh-del">'+t("shDel")+"</button>"}
  h+='<p class="hint" id="sh-msg" role="status">'+(msg?esc(msg):"")+'</p><button class="btn alt" id="sh-x">'+t("shClose")+'</button><p class="hint" style="text-align:center"><a href="privacidad.html" target="_blank" rel="noopener">'+t("shPriv")+"</a></p>";
  sh.innerHTML=h;$("sheet").hidden=false;document.addEventListener("keydown",escSheet);
  $("sheet").onclick=function(e){if(e.target===$("sheet"))closeSheet()};$("sh-x").onclick=closeSheet;
  function say(m){$("sh-msg").textContent=m}
  function withFb(f){return FBO?f(FBO):fb().then(f)}
  if(PEND){
    $("sh-vok").onclick=function(){var b=this;if(!PEND||b.disabled)return;b.disabled=true;say(t("lbLoading"));var u=PEND;u.reload().then(function(){return u.getIdToken(true)}).then(function(){
      if(okUser(u)&&PEND===u){PEND=null;USER=u;store("tk_auth",1);closeSheet();userBtn();loginTry=0;onLogin(FBO)}else{b.disabled=false;say(t("shVerNot"))}},function(e){b.disabled=false;say(aerr(e))})};
    $("sh-vre").onclick=function(){var b=this;if(!PEND||b.disabled)return;b.disabled=true;withFb(function(o){return o.A.sendEmailVerification(PEND,{url:location.origin+"/"})}).then(function(){say(t("shVerResent"))},function(e){b.disabled=false;say(aerr(e))})};
    var armedP=false;$("sh-pdel").onclick=function(){if(!armedP){armedP=true;this.textContent=t("shDelSure");return}if(!PEND)return;var u=PEND;say(t("lbLoading"));
      withFb(function(o){return o.A.deleteUser(u)}).then(function(){closeSheet();toast(t("shDelDone"))},function(e){if(e&&e.code==="auth/requires-recent-login"){withFb(function(o){return o.A.signOut(o.auth)}).then(function(){openSheet(t("shRelog"))})}else say(aerr(e))})};
    $("sh-out").onclick=function(){withFb(function(o){return o.A.signOut(o.auth)}).then(closeSheet)}}
  else if(!USER){
    var sbusy=false;function social(mk,extra){if(sbusy)return;sbusy=true;say(t("lbLoading"));
      function go(o){var pr=mk(o);pr.setCustomParameters(Object.assign({prompt:"select_account"},extra||{}));
        return o.A.signInWithPopup(o.auth,pr).catch(function(e){if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment")){store("tk_auth",1);return o.A.signInWithRedirect(o.auth,pr)}throw e})}
      withFb(go).then(function(){sbusy=false;closeSheet()},function(e){sbusy=false;say(aerr(e))})}
    $("sh-g").onclick=function(){social(function(o){return new o.A.GoogleAuthProvider()})};
    if($("sh-ms"))$("sh-ms").onclick=function(){social(function(o){return new o.A.OAuthProvider("microsoft.com")},{tenant:"consumers"})};
    function creds(){var m=$("sh-e").value.trim(),p=$("sh-p").value;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){say(t("eMail"));$("sh-e").focus();return null}
      if(p.length<8){say(t("eWeak"));$("sh-p").focus();return null}return{m:m,p:p}}
    var busy=false;function run(f){if(busy)return;var c=creds();if(!c)return;busy=true;say(t("lbLoading"));
      withFb(function(o){return f(o,c)}).then(function(){busy=false},function(e){busy=false;say(aerr(e))})}
    $("sh-f").onsubmit=function(ev){ev.preventDefault();run(function(o,c){return o.A.signInWithEmailAndPassword(o.auth,c.m,c.p).then(function(r){
      if(okUser(r.user))closeSheet();else return o.A.sendEmailVerification(r.user,{url:location.origin+"/"}).catch(function(){}).then(function(){openSheet()})})})};
    $("sh-up").onclick=function(){$("sh-p").setAttribute("autocomplete","new-password");run(function(o,c){return o.A.createUserWithEmailAndPassword(o.auth,c.m,c.p).then(function(r){
      gc("evento/cuenta-correo",1);return o.A.sendEmailVerification(r.user,{url:location.origin+"/"}).catch(function(){}).then(function(){openSheet()})})})};
    $("sh-fg").onclick=function(){var m=$("sh-e").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){say(t("eMail"));$("sh-e").focus();return}
      withFb(function(o){return o.A.sendPasswordResetEmail(o.auth,m,{url:location.origin+"/"})}).then(function(){say(t("shResetSent"))},function(e){var c=e&&e.code;say(c==="auth/user-not-found"?t("shResetSent"):aerr(e))})};
}
  else{
    $("sh-save").onclick=function(){var n=cleanName($("sh-n").value);if(!nameOk(n)){$("sh-n").focus();say(t("shNameHint"));return}var old=PROF.n,oldc=PROF.c,cv=$("sh-c")?$("sh-c").value:PROF.c;PROF.n=n;PROF.c=cOk(cv)?cv:"";say(t("lbLoading"));
      cloudSave(true).then(function(ok){if(ok){userBtn();closeSheet();toast("✓ "+n);if(screen!=="duel"||!(U&&U.running))rerender()}else{PROF.n=old;PROF.c=oldc;say(t("shErr"))}})};
    $("sh-out").onclick=function(){fb().then(function(o){return o.A.signOut(o.auth)}).then(closeSheet)};
    var armed=false;$("sh-del").onclick=function(){if(!armed){armed=true;$("sh-del").textContent=t("shDelSure");return}
      say(t("lbLoading"));fb().then(function(o){var cu=o.auth.currentUser,uid=cu.uid,last=Date.parse(cu.metadata.lastSignInTime||0);
        if(!(Date.now()-last<240000)){var er=new Error("relog");er.code="auth/requires-recent-login";throw er}
        return o.F.getDoc(o.F.doc(o.db,"u",uid)).then(function(sn){var dset={};(PROF.dl||[]).forEach(function(x){dset[x]=1});
          if(sn.exists()){var r=sn.data();(Array.isArray(r.dl)?r.dl:[]).forEach(function(x){dset[x]=1});Object.keys(r.dias||{}).forEach(function(d){if(/^\d{4}-\d{2}-\d{2}$/.test(d))dset[dInt(d)]=1})}
          Object.keys(localDays()).forEach(function(d){dset[dInt(d)]=1});
          var dels=[];Object.keys(dset).forEach(function(d){GAMES.forEach(function(g){dels.push(o.F.deleteDoc(o.F.doc(o.db,"lb",d+"_"+g,"e",uid)))})});
          var lgs=(PROF.lg||[]).concat(sn.exists()&&Array.isArray(sn.data().lg)?sn.data().lg.filter(lgId):[]).filter(function(x,i,a){return a.indexOf(x)===i});
          lgs.forEach(function(id){var ref=o.F.doc(o.db,"lg",id);dels.push(o.F.getDoc(ref).then(function(x){if(!x.exists())return;var d=x.data();if(d.o===uid)return o.F.deleteDoc(ref);if(!Array.isArray(d.m)||d.m.indexOf(uid)<0)return;return o.F.updateDoc(ref,{m:o.F.arrayRemove(uid)})},function(){}))});
          return Promise.all(dels)}).then(function(){return o.F.deleteDoc(o.F.doc(o.db,"u",uid))}).then(function(){return o.A.deleteUser(cu)})})
      .then(function(){closeSheet();toast(t("shDelDone"))},function(e){console.warn("borrar",e&&e.code);
        if(e&&e.code==="auth/requires-recent-login"){fb().then(function(o){return o.A.signOut(o.auth)}).then(function(){openSheet(t("shRelog"))})}else say(t("shErr"))})}}}
/* ---- pantalla de ranking ---- */
var LB={g:"rank"};
function lbStart(o){LB={g:(o&&o.g)||LB.g||"rank",rows:null,err:false,me:null};lbRender();lbLoad()}
var LBC={};
function lbLoad(){var g=LB.g,tabla=dInt(dayStr)+"_"+g,c=LBC[tabla];
  function show(rows){if(LB.g!==g)return;LB.rows=rows;LB.err=false;LB.me=null;
    if(USER){rows.forEach(function(r,i){if(r.id===USER.uid)LB.me={s:r.s,pos:i+1}});if(!LB.me&&day[g]&&day[g].done&&day.sent&&day.sent[g])LB.me={s:gScore(g,day[g]),pos:0}}
    if(screen==="lb")lbRender()}
  if(c&&Date.now()-c.at<60000){show(c.rows);return}
  fb().then(function(o){return o.F.getDocs(o.F.query(o.F.collection(o.db,"lb",tabla,"e"),o.F.orderBy("s","desc"),o.F.orderBy("ms","asc"),o.F.limit(20)))})
  .then(function(snap){var rows=[];snap.forEach(function(d){var x=d.data();if(typeof x.s==="number"&&typeof x.n==="string")rows.push({id:d.id,n:x.n,c:cOk(x.c)?x.c:"",s:x.s,ms:typeof x.ms==="number"?x.ms:0})});LBC[tabla]={at:Date.now(),rows:rows};show(rows)},
    function(e){console.warn("ranking",e&&e.code);if(LB.g!==g)return;LB.err=true;if(screen==="lb")lbRender()})}
function lbRender(){var g=LB.g,h='<div class="topbar"><button class="back" data-go="home">'+t("back")+'</button><span class="kicker">'+t("daily")+" #"+dayNum(dayStr)+"</span></div>";
  h+='<div class="gtitle"><span class="ico" aria-hidden="true" style="background:var(--fg)">🌍</span><div><h2>'+t("lbTitle")+"</h2><p>"+t("g_"+g)+"</p></div></div>";
  h+='<div class="lbtabs" role="group">'+["rank","guess","duel","pic"].map(function(x){return '<button data-lbg="'+x+'" aria-pressed="'+(x===g)+'" aria-label="'+t("g_"+x)+'">'+ICON[x]+"</button>"}).join("")+"</div>";
  if(LB.me)h+='<div class="lbme">'+(LB.me.pos?t("lbPos")+" <b>#"+LB.me.pos+"</b> · ":t("lbOut")+" · ")+LB.me.s+" pts</div>";
  else if(USER)h+='<p class="hint">'+t("lbNotYet")+"</p>";
  if(LB.err)h+='<p class="hint">'+t("lbErr")+"</p>";
  else if(!LB.rows)h+='<p class="hint">'+t("lbLoading")+"</p>";
  else{var rows=botRows(g,LB.rows),hn=0;if(!LB.rows.length)h+='<p class="hint">'+t("lbEmpty")+"</p>";
  if(rows.length)h+='<ol class="lblist">'+rows.map(function(r){if(r.bot)return '<li class="bot"><span class="pos" aria-hidden="true">🤖</span><span class="nm">'+esc(r.n)+'</span><span class="sc">'+r.s+(r.ms&&r.ms<86399000&&g!=="duel"?' <small>'+fmtT(r.ms)+"</small>":"")+"</span></li>";
    hn++;var me=USER&&r.id===USER.uid;return '<li class="'+(me?"me":"")+'"><span class="pos">'+hn+'</span><span class="nm">'+cFlag(r.c)+esc(r.n)+(me?" ("+t("lbYou")+")":"")+'</span><span class="sc">'+r.s+(r.ms&&r.ms<86399000&&g!=="duel"?' <small>'+fmtT(r.ms)+"</small>":"")+"</span></li>"}).join("")+"</ol>"}
  if(!USER)h+='<button class="btn" data-act="login" style="width:100%">'+t("lbJoin")+"</button>";
  h+='<p class="hint">'+t("lbNote")+"</p>";if(botList().length)h+='<p class="hint">'+t("botLb")+"</p>";
  $("view").innerHTML=h;$("view").className="";bindEnd($("view"),"lb");
  $("view").querySelectorAll("[data-lbg]").forEach(function(b){b.onclick=function(){LB.g=b.dataset.lbg;LB.rows=null;LB.me=null;LB.err=false;lbRender();lbLoad()}})}

/* ---- ligas con amigos ---- */
var LG={},LGC={},LGOUT={},LGJOIN=(function(){var x=qs.get("liga");return lgId(x)?x:null})();
function lgLink(id){return location.origin+"/?liga="+id}
function lgStart(o){LG={id:o&&o.id||null,g:LG.g||"rank",doc:null,rows:null,err:null,armed:false};lgRender();if(LG.id)lgLoad();else if(USER&&PROF)lgList()}
function lgList(){var dead=[];fb().then(function(o){return Promise.all((PROF.lg||[]).map(function(id){return o.F.getDoc(o.F.doc(o.db,"lg",id)).then(function(x){var d=x.exists()?x.data():null;
    if(!d||!Array.isArray(d.m)||d.m.indexOf(USER.uid)<0){dead.push(id);return null}return{id:id,n:d.n,c:d.m.length,own:d.o===USER.uid}},function(){return null})}))})
  .then(function(r){LG.list=r.filter(Boolean);lgDrop(dead);if(screen==="lg"&&!LG.id)lgRender()},function(){LG.list=[];if(screen==="lg"&&!LG.id)lgRender()})}
function lgDrop(ids){if(!ids.length||!PROF)return;ids.forEach(function(id){LGOUT[id]=1});PROF.lg=(PROF.lg||[]).filter(function(x){return ids.indexOf(x)<0});cloudSave(true)}
function lgLoad(){var id=LG.id,g=LG.g,key=id+"_"+g+"_"+dayStr;if(!USER){lgRender();return}
  fb().then(function(o){return o.F.getDoc(o.F.doc(o.db,"lg",id)).then(function(x){if(!x.exists()){LG.err="gone";if(PROF&&PROF.lg.indexOf(id)>=0)lgDrop([id]);return null}
    var d=x.data();LG.doc={n:d.n,o:d.o,m:Array.isArray(d.m)?d.m:[]};if(LG.doc.m.indexOf(USER.uid)<0){if(PROF&&PROF.lg.indexOf(id)>=0)lgDrop([id]);return null}
    var c=LGC[key];if(c&&Date.now()-c.at<60000)return c.rows;
    return Promise.all(LG.doc.m.map(function(uid){return o.F.getDoc(o.F.doc(o.db,"lb",dInt(dayStr)+"_"+g,"e",uid)).then(function(e){if(!e.exists())return null;var v=e.data();return typeof v.s==="number"&&typeof v.n==="string"?{id:uid,n:v.n,c:cOk(v.c)?v.c:"",s:v.s,ms:typeof v.ms==="number"?v.ms:0}:null},function(){return null})}))
      .then(function(rows){rows=rows.filter(Boolean).sort(function(a,b){return b.s-a.s||a.ms-b.ms});LGC[key]={at:Date.now(),rows:rows};return rows})})})
  .then(function(rows){if(LG.id!==id||LG.g!==g)return;LG.rows=rows;if(screen==="lg")lgRender()},function(e){console.warn("liga",e&&e.code);LG.err="net";if(screen==="lg")lgRender()})}
function lgRender(){var h='<div class="topbar"><button class="back" data-go="home">'+t("back")+'</button><span class="kicker">'+t("daily")+" #"+dayNum(dayStr)+"</span></div>";
  h+='<div class="gtitle"><span class="ico" aria-hidden="true" style="background:var(--fg)">👥</span><div><h2>'+(LG.doc?esc(LG.doc.n):t("lgTitle"))+"</h2><p>"+(LG.doc?t("lgPlayed")((LG.rows||[]).length,LG.doc.m.length):t("lgSub"))+"</p></div></div>";
  if(!USER){h+='<p>'+t("lgLogin")+'</p><button class="btn" data-act="login">'+t("login")+"</button>"}
  else if(LG.err==="gone")h+='<p class="hint">'+t("lgGone")+'</p><button class="btn alt" data-go-lg="">'+t("lgMine")+"</button>";
  else if(LG.err)h+='<p class="hint">'+t("lbErr")+"</p>";
  else if(LG.id&&!LG.doc)h+='<p class="hint">'+t("lbLoading")+"</p>";
  else if(LG.id&&LG.doc.m.indexOf(USER.uid)<0){h+='<p>'+t("lgJoinQ")+" <b>"+esc(LG.doc.n)+"</b> ("+LG.doc.m.length+")</p>"+(LG.doc.m.length>=30?'<p class="hint">'+t("lgFull")+"</p>":'<button class="btn" id="lg-join">'+t("lgJoin")+"</button>")}
  else if(LG.id){var g=LG.g;
    h+='<div class="lbtabs" role="group">'+GAMES.map(function(x){return '<button data-lgg="'+x+'" aria-pressed="'+(x===g)+'" aria-label="'+t("g_"+x)+'">'+ICON[x]+"</button>"}).join("")+"</div>";
    if(!LG.rows)h+='<p class="hint">'+t("lbLoading")+"</p>";
    else if(!LG.rows.length)h+='<p class="hint">'+t("lgNoOne")+"</p>";
    else h+='<ol class="lblist">'+LG.rows.map(function(r,i){var me=r.id===USER.uid;return '<li class="'+(me?"me":"")+'"><span class="pos">'+(i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1)+'</span><span class="nm">'+cFlag(r.c)+esc(r.n)+(me?" ("+t("lbYou")+")":"")+'</span><span class="sc">'+r.s+(r.ms&&r.ms<86399000&&g!=="duel"?" <small>"+fmtT(r.ms)+"</small>":"")+"</span></li>"}).join("")+"</ol>";
    h+='<a class="btn wa" data-ev="liga-invitar" href="https://wa.me/?text='+encodeURIComponent(t("lgInvTxt")(LG.doc.n,lgLink(LG.id)))+'" target="_blank" rel="noopener">'+t("lgInvite")+'</a><button class="btn alt" id="lg-copy">'+t("lgCopyL")+'</button><div class="fb"></div>';
    h+='<button class="btn alt danger" id="lg-out">'+(LG.armed?t("lgSure"):LG.doc.o===USER.uid?t("lgDel"):t("lgLeave"))+'</button><button class="btn alt" data-go-lg="" style="margin-top:8px">'+t("lgMine")+"</button>"}
  else{h+='<h3 style="margin:8px 0">'+t("lgMine")+"</h3>";
    if(!LG.list)h+='<p class="hint">'+t("lbLoading")+"</p>";
    else if(!LG.list.length)h+='<p class="hint">'+t("lgNone")+"</p>";
    else h+='<div class="lglist">'+LG.list.map(function(l){return '<button class="game" data-go-lg="'+l.id+'"><span class="ico" aria-hidden="true">👥</span><span class="txt"><b>'+esc(l.n)+"</b><small>"+l.c+" · "+(l.own?t("lgOwner"):"")+"</small></span></button>"}).join("")+"</div>";
    h+='<label for="lg-n"><b>'+t("lgNew")+'</b></label><input id="lg-n" class="inp" maxlength="24" placeholder="'+t("lgNamePh")+'"><button class="btn" id="lg-new">'+t("lgNew")+'</button><p class="hint" id="lg-msg" role="status"></p>'}
  $("view").innerHTML=h;$("view").className="";bindEnd($("view"),"lg");
  $("view").querySelectorAll("[data-lgg]").forEach(function(b){b.onclick=function(){LG.g=b.dataset.lgg;LG.rows=null;lgRender();lgLoad()}});
  if($("lg-new"))$("lg-new").onclick=lgCreate;
  if($("lg-join"))$("lg-join").onclick=lgJoin;
  if($("lg-copy"))$("lg-copy").onclick=function(){var l=lgLink(LG.id),box=$("lg-copy").parentNode;if(navigator.clipboard)navigator.clipboard.writeText(l).then(function(){toast(t("copy"))},function(){fallback(box,l)});else fallback(box,l)};
  if($("lg-out"))$("lg-out").onclick=lgOut}
function lgCreate(){if(!PROF)return;var n=cleanName($("lg-n").value,24),msg=$("lg-msg");if(!lgNameOk(n)){msg.textContent=t("lgNameBad");$("lg-n").focus();return}
  if((PROF.lg||[]).length>=10){msg.textContent=t("lgMax");return}msg.textContent=t("lbLoading");var bt=$("lg-new");if(bt.disabled)return;bt.disabled=true;
  fb().then(function(o){var ref=o.F.doc(o.F.collection(o.db,"lg"));return o.F.setDoc(ref,{n:n,o:USER.uid,m:[USER.uid]}).then(function(){return ref.id})})
  .then(function(id){PROF.lg=(PROF.lg||[]).concat([id]);cloudSave(true);gc("evento/liga-crear",1);go("lg",{id:id})},function(e){console.warn("liga",e&&e.code);bt.disabled=false;msg.textContent=t("shErr")})}
function lgJoin(){if(!PROF)return;if((PROF.lg||[]).length>=10){toast(t("lgMax"));return}var id=LG.id;
  fb().then(function(o){return o.F.updateDoc(o.F.doc(o.db,"lg",id),{m:o.F.arrayUnion(USER.uid)})})
  .then(function(){LGJOIN=null;delete LGOUT[id];if(PROF.lg.indexOf(id)<0)PROF.lg.push(id);cloudSave(true);gc("evento/liga-unir",1);try{history.replaceState(null,"",location.pathname)}catch(e){}go("lg",{id:id})},function(e){console.warn("liga",e&&e.code);toast(t("shErr"))})}
function lgOut(){if(!LG.armed){LG.armed=true;lgRender();return}var id=LG.id,own=LG.doc.o===USER.uid;
  fb().then(function(o){var ref=o.F.doc(o.db,"lg",id);return own?o.F.deleteDoc(ref):o.F.updateDoc(ref,{m:o.F.arrayRemove(USER.uid)})})
  .then(function(){LGOUT[id]=1;PROF.lg=(PROF.lg||[]).filter(function(x){return x!==id});cloudSave(true);go("lg",{})},function(e){console.warn("liga",e&&e.code);toast(t("shErr"))})}

function isDark(){var a=document.documentElement.getAttribute("data-theme");return a?a==="dark":!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)}
function themeBtn(){var b=$("b-theme");if(!b)return;var d=isDark();b.textContent=d?"☀️":"🌙";b.setAttribute("aria-label",d?t("thL"):t("thD"));b.title=d?t("thL"):t("thD")}
var INSTP=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();INSTP=e});window.addEventListener("appinstalled",function(){INSTP=null;store("tk_inst",1);gc("evento/instalada",1);if(screen==="home")home()});
function standalone(){return !!((window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone)}
function instTap(){if(INSTP){var p=INSTP;INSTP=null;p.prompt();p.userChoice.then(function(c){gc("evento/instalar-"+(c&&c.outcome||"x"),1);if(screen==="home")home()},function(){});return}
  var ios=/iPhone|iPad|iPod/.test(navigator.userAgent),sh=$("sheet-in");sh.innerHTML='<h2 id="sh-t">📲 '+t("instT")+'</h2><p>'+t(ios?"instIos":"instAnd")+'</p><button class="btn" id="sh-x">'+t("instOk")+"</button>";$("sheet").hidden=false;$("sh-x").onclick=closeSheet;$("sh-x").focus();document.addEventListener("keydown",escSheet);gc("evento/instalar-ayuda",1)}
function chrome(){userBtn();themeBtn();document.documentElement.lang=lang;$("b-lang").textContent=t("lang");
  $("foot").innerHTML=t("source")+': <a href="https://data.worldbank.org/" target="_blank" rel="noopener">World Bank Open Data</a> (CC BY 4.0) · '+D.paises.length+(lang==="es"?" países":" countries")+' · '+(lang==="es"?"Mapas":"Maps")+': <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> · '+(lang==="es"?"Fotos":"Photos")+': <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="privacidad.html">'+t("shPriv")+"</a>"}
$("b-theme").onclick=function(){var d=!isDark();document.documentElement.setAttribute("data-theme",d?"dark":"light");try{localStorage.setItem("tk_theme",d?"dark":"light")}catch(e){}themeBtn()};
$("b-lang").onclick=function(){lang=lang==="es"?"en":"es";store("br_lang",lang);chrome();rerender()};
$("b-user").onclick=function(){openSheet()};
$("logo").onclick=function(){go("home")};$("logo").onkeydown=function(e){if(e.key==="Enter")go("home")};
runClean();chrome();gc(location.pathname+(qs.get("modo")==="ruta"?"?modo=ruta":qs.get("modo")==="pilotos"?"?modo=pilotos":""));if(LGJOIN)go("lg",{id:LGJOIN});else if(qs.get("modo")==="ruta")go("ruta",{d:+(qs.get("dia")||0)});else if(qs.get("modo")==="pilotos"&&pilOk())go("pil");else go("home");
if(store("tk_auth"))fb().catch(function(){});
/* si hay una versión publicada más nueva, recarga en la portada (los teléfonos guardan copias viejas) */
var BUILD="202612172106";function verCheck(){if(BUILD==="dev"||screen!=="home"||document.hidden||PEND||!$("sheet").hidden)return;
  fetch("version.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(v){v=(v||"").trim();
    if(/^[0-9]{12}$/.test(v)&&v>BUILD){var k;try{k=sessionStorage.getItem("tk_rl")}catch(e){}if(k===v)return;try{sessionStorage.setItem("tk_rl",v);if(sessionStorage.getItem("tk_rl")!==v)return}catch(e){return}location.reload()}},function(){})}
setTimeout(verCheck,1500);document.addEventListener("visibilitychange",function(){if(!document.hidden)verCheck()});window.addEventListener("pageshow",function(e){if(e.persisted)verCheck()});
})();
