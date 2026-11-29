const CFG=Object.assign({env:'prod',db:'sp-prod',label:'',seed:null},window.SP_CFG||{});
let H=[],PL=[];
let LANG='es';
const T={
es:{title:'Estadísticas del partido',tabs:['Plantilla','Partido','Resumen','Historial','Temporada'],num:'Nº',name:'Nombre (dorsal opcional)',photoHint:'Toca 📷 para poner o cambiar la foto.',savePl:'💾 Guardar plantilla',rival:'Rival (contra quién jugamos)',points:'Puntos',onCourt:'En pista · 2/3 toques +2/+3 · ↑REB ↓FAL →AST ←REC',onCourtC:'Mantén: más · 2/3: +2/+3 · ↑REB ↓FAL →AST ←REC',onCourtN:n=>`En pista: ${n}/5 — elige del banquillo`,subs:'🔄 Cambios',endSubs:'✔ Terminar cambios',bench:'Marca primero las que entran (banquillo) y luego las que salen (pista), o al revés. El cambio se hace solo al igualar.',doSubs:'Hacer cambios',pickEq:'Marca el mismo número de jugadoras que salen y que entran',benchOut:'Sacar sin cambio',
btn:{RE:'Rebote',RO:'Reb. Of.',RD:'Reb. Def.',AS:'Asist.',RB:'Recuperación',TP:'Tapón',PE:'Pérdida',FA:'Falta',FR:'Falta recibida'},undo:'↶ Deshacer',redo:'↷ Rehacer',foulFx:'+1 FALTA',gFx:{FA:'+1 FALTA',RE:'+1 REB',AS:'+1 AST',RB:'+1 REC',FR:'+1 F.REC.'},rivalPts:'Puntos del rival:',saveMatch:'💾 Guardar partido en el historial',finB:'Final',endMatch:'🏁 Finalizar partido y pasarlo al historial',copy:'Copiar resumen',del:'Borrar',back:'← Volver',remove:'Eliminar',totals:'Totales de la temporada',avgs:'Medias por partido',copySeason:'Copiar estadísticas de temporada',yes:'Sí',no:'No',
noRival:'(sin rival)',matches:'partidos',W:'G',L:'P',noMatches:'Aún no hay partidos guardados.',noMatchesH:'Aún no hay partidos guardados. Al terminar un partido, pulsa «Guardar partido» en Resumen.',addHint:'Añade jugadoras con nombre (el dorsal es opcional y se puede cambiar luego).',
cols:{J:'Jugadora',PJ:'Partidos jugados',PTS:'Puntos',T2:'Tiros de 2',T3:'Tiros de 3',TL:'Tiros libres',RO:'Rebotes ofensivos',RD:'Rebotes defensivos',REB:'Rebotes',AS:'Asistencias',RB:'Recuperaciones',TP:'Tapones',PE:'Pérdidas',FA:'Faltas',FR:'Faltas recibidas',MIN:'Minutos'},total:'TOTAL',team:'EQUIPO',
ev:{'T2+':'Canasta de 2','T2-':'Fallo de 2','T3+':'Triple','T3-':'Fallo de 3','TL+':'Tiro libre','TL-':'Fallo TL',RE:'Rebote',RO:'Rebote of.',RD:'Rebote def.',AS:'Asistencia',RB:'Recuperación',TP:'Tapón',PE:'Pérdida',FA:'Falta',FR:'Falta recibida'},
pickPlayer:'Elige una jugadora en pista',endSubsFirst:'Termina los cambios primero',foul5:n=>'⚠ 5ª falta de '+n,pickOut:'Toca primero la jugadora en pista que sale',subIn:'Entra',subOut:'Sale',
savingD:'Guardando…',plSaved:'Plantilla guardada.',localOnly:'Guardado solo en este móvil.',photoSet:'Foto puesta. Pulsa «Guardar plantilla» para no perderla.',nothing:'No hay estadísticas que guardar.',needRival:'Escribe el nombre del rival antes de guardar',
confSave:r=>`¿Guardar el partido contra ${r} y empezar uno nuevo?`,confDelP:'¿Quitar a esta jugadora y sus estadísticas del partido actual?',confDelH:'¿Eliminar este partido del historial?',confNew:'¿Borrar las estadísticas de este partido sin guardarlo? (La plantilla se conserva)',resSaved:'Resultado guardado.',copied:'Copiado. Pégalo en WhatsApp, Excel o notas.',copyFail:'No se pudo copiar.',
backup:'Copia de seguridad',bkCopy:'⬇️ Exportar copia completa',bkRestore:'⬆️ Importar copia',expOk:c=>`Copia exportada: ${c.jugadoras} jugadoras, ${c.partidos} partidos, ${c.acciones} acciones.`,impOk:(p,j)=>`Importado: ${p} partidos y ${j} jugadoras nuevas.`,holdImg:'Mantén pulsada la imagen para guardarla o compartirla.',upd:'Nueva versión disponible',updBtn:'Actualizar',bkPaste:'Pega aquí una copia de seguridad para restaurarla',bkOk:'Copia restaurada.',bkBad:'El texto no es una copia válida.',bkConf:'¿Importar esta copia? Se añadirán los partidos y jugadoras que falten; no se borra nada.',bkHint:'Exporta un archivo con todos los datos (jugadoras, fotos, partidos y partido en curso) y guárdalo en iCloud después de cada partido.',pts:'pts',home:'Local',away:'Visitante',fAll:'Todos',fHome:'En casa',fAway:'Fuera',fRivAll:'Todos los rivales',fNAll:'Toda la temporada',fLast:n=>`Últimos ${n}`,tapP:'Toca una jugadora para ver su ficha.',pg:'partido',cPts:'Puntos por partido',cFg:'% tiro de campo (T2+T3)',byMatch:'Partido a partido',shareJ:'📲 Compartir ficha',bestG:'Mejor partido',askBk:'Partido guardado. ¿Guardar ahora una copia en iCloud?',bkFull:'♻️ Restaurar copia completa (sustituye todo)',bkFullConf:(p,j)=>`Se BORRARÁN todos los datos actuales y se sustituirán por los de la copia (${p} partidos, ${j} jugadoras). ¿Continuar?`,bkFullOk:(p,j)=>`Restaurado: ${p} partidos y ${j} jugadoras.`,editBtn:'✏️ Corregir acciones',editDone:'✔ Terminar corrección',editHint:'Cambia el cuarto, la jugadora o la acción, o elimina las que sobren. Se guarda al momento. Arriba están las más recientes.',addAct:'＋ Añadir acción',delAct:'¿Eliminar esta acción?',partials:'Parciales por cuarto',clkAuto:'⏸ Reloj parado',clkNag:'⏸ El reloj está parado · toca ▶',clkNagB:'Reloj parado · toca ▶',clkRun:'EN JUEGO',clkStopT:'PARADO',clkEnd:q=>`Fin del ${q}`,clkEditQ:'Tiempo que queda (min:seg)',liveSt:'Jugadoras y estadísticas',liveStD:'Muestra en el directo la jugada a jugada y las estadísticas de cada jugadora. Hazlo solo con el visto bueno de las familias.',liveNm:'Nombres',lnIni:'Carla S.',lnFull:'Completo',liveT:'Directo para familias',liveD:'Comparte un enlace para seguir el marcador en vivo. Solo resultado y parciales, sin nombres de jugadoras.',liveShare:'Compartir enlace del directo',liveLinkD:'El mismo enlace sirve para toda la temporada.',liveSent:'✓ Marcador enviado',pick5:'Elige primero las 5 jugadoras que empiezan en pista',liveLim:'⏳ El servicio del directo pide esperar: se reenviará solo en breve',liveWait:'Sin conexión: se enviará al volver la cobertura',liveNew:'Generar un enlace nuevo (el anterior deja de funcionar)',liveNewQ:'¿Crear un enlace nuevo? Quien tenga el anterior dejará de ver el directo.',liveShareT:'marcador en directo',liveChip:'DIRECTO',gClub:'Club',myTeams:'Mis equipos',myTeamsD:'cambiar de equipo o crear clubs',eqActive:'Equipo activo',eqTap:'Toca para usar este equipo',newEq:'Nuevo equipo',newClub:'Nuevo club',newClubD:'Con su nombre, escudo y color corporativo.',editClub:'Editar club',clubName:'Nombre del club',clubLogo:'Cambiar escudo',clubColor:'Color corporativo',clubDelQ:'¿Borrar este club y todos sus equipos con sus datos?',cantDelActive:'Cambia antes a un equipo de otro club',editEq:'Editar equipo',eqCat:'Categoría',newEqDef:'Nueva categoría',eqDelQ:'¿Borrar este equipo con su plantilla, partidos y calendario?',vibT:'Vibración',f2T:'Parar el reloj tras canasta',f2D:'Norma FIBA: en los 2 últimos minutos del 4.º cuarto y de la prórroga, el reloj se para con cada canasta de campo (nuestra o del rival).',vibD:'Un toque ligero cada vez que apuntas una acción.',swapLV:'Cambiar local / visitante',dateL:'Fecha',timeL:'Hora',placeL:'Pabellón',more:'Ajustes',backPlay:'▶ Volver al partido',pEq:'Equipo',pPa:'Partidos',pAs:'Aspecto',pDa:'Datos',gRules:'Reglas',soloJ:'Solo jugadoras',gShort:'Accesos directos',gPers:'Personalización',gMatch:'Partido',gData:'Datos',langD:'Idioma de toda la app.',compD:'Oculta los botones de acciones y agranda las tarjetas. Mantén pulsada una jugadora para abrir el menú de acciones.',bCustD:'Mueve, oculta o ensancha los botones de acciones.',gD:'Qué hace deslizar o dar 2 y 3 toques sobre una jugadora.',calD:'Partidos pendientes de la temporada.',mMatchD:'Rival, campo, fecha y convocadas.',expT:'Exportar copia completa',expD:'Descarga jugadoras, partidos y partido en curso en un archivo para guardarlo en iCloud.',impT:'Importar copia',impD:'Añade los datos de una copia guardada sin borrar los actuales.',convL:'Convocadas',convL2:'Jugadoras convocadas',mCfgP:'Ajustes del partido',mPlayP:'Ir al partido',kitsL:'Camisetas',kitHome:'En casa',kitAway:'Fuera',kBody:'Camiseta',kTrim:'Bordes',kNum:'Número',colorOf:'Color de',noColor:'Sin color',color:'color',kit2:'2.ª equipación (negra): el rival también viste de rojo',mCal:'Calendario',calAdd:'Añadir partido',calEmpty:'Aún no hay partidos en el calendario.',calDelQ:'¿Borrar este partido del calendario?',calUseQ:'Hay un partido en curso con datos. ¿Cambiar el rival, la fecha y el campo por los de este partido?',placePh:'Pabellón (opcional)',next:'Próximo',use:'Usar',today:'Hoy',tomorrow:'Mañana',inDays:n=>`En ${n} días`,del:'Borrar',save:'Guardar',accL:'Marcador',runL:'Parcial',bCustom:'Personalizar botones',bReset:'Restablecer',bResetQ:'¿Volver a poner todos los botones como estaban por defecto?',bEditT:'Arrastra a cualquier hueco · – oculta · 2 toques: ancho',done:'Listo',bHidden:'Botones ocultos (toca para recuperar)',bNone:'Ninguno',homeS:'LOCAL',awayS:'VISITANTE',dragHint:'Arrastra un equipo al otro lado para cambiar local / visitante',change:'cambiar',accept:'Aceptar',mMatch:'Configuración del partido',mSettings:'Ajustes',langL:'Idioma',tapS:'TAP',subDrag:'Arrastra para ordenar',btnsSw:'Botones',tap1:'Mantener pulsado: más',taps23:'2/3 toques',gTitle:'⚙️ Accesos directos de las jugadoras',gUp:'Deslizar arriba',gDown:'Deslizar abajo',gRight:'Deslizar derecha',gLeft:'Deslizar izquierda',g2:'Doble toque',g3:'Triple toque',gNote:'Las acciones que no estén aquí aparecen en el menú de un toque.',gReset:'↺ Restablecer',btnsQ:'Botones de acciones',btnsHide:'🙋‍♀️ Solo jugadoras',btnsShow:'🔘 Con botones',ptsS:'pts',rivHint:'1·2·3 toques · ↓ quitar',tFouls:n=>`Faltas: <b>${n}</b>`,rivalS:'Rival',bonusR:'✅ 4 faltas del rival en este cuarto: desde ahora tiramos tiros libres',bonus:'⚠ 4 faltas de equipo en este cuarto: a partir de ahora el rival tira tiros libres',tmBtn:n=>`⏱ Tiempo muerto · quedan ${n}`,tmNone:'⏱ Sin tiempos muertos',tmLog:'⏱ Tiempo muerto',ourTeam:'Nuestro equipo',rivalTeam:'Equipo rival',rivalPh:'Nombre del rival',whereQ:'¿Dónde jugamos?',homeB:'En casa (local)',awayB:'Fuera (visitante)',dateL:'Fecha del partido',prev:t=>`Se mostrará así: <b>${t}</b>`,rebL:{RO:'Rebote ofensivo',RD:'Rebote defensivo'},cat:'Mi equipo',myClub:'Mi club',myTeam:'Mi equipo',setup:'Configuración del partido',setupShort:'Configurar',start:'▶ Empezar a anotar',reset:'↺ Reiniciar estadísticas',delMatch:'🗑️ Eliminar partido',confDelM:'¿Eliminar el partido en curso? Se borran rival, fecha y estadísticas.',share:'📲 Compartir',shareImg:'📤 Compartir imagen',genImg:'Generando imagen…',noShare:'No se pudo compartir la imagen. Haz una captura de pantalla.',shareHint:'Haz una captura de pantalla de la tarjeta y envíala por WhatsApp, o copia el texto.',copyWa:'💬 Copiar texto para WhatsApp',close:'✕ Cerrar',top:'Destacadas',topPts:'Máxima anotadora',topReb:'Más rebotes',topAs:'Más asistencias',players:'Jugadoras',reb:'reb',ast:'asist',stl:'recup',of:'of',def:'def',blk:'tap',tov:'pérd',pf:'faltas',g:{REB:'Reb',RO:'R.Of',RD:'R.Def',AS:'Asist',RB:'Recup',TP:'Tap',PE:'Pérd',FA:'Falt'},win:'VICTORIA',loss:'DERROTA',draw:'EMPATE',teamW:'Equipo',shooting:'Tiro'},
ca:{title:'Estadístiques del partit',tabs:['Plantilla','Partit','Resum','Historial','Temporada'],num:'Núm.',name:'Nom (dorsal opcional)',photoHint:'Toca 📷 per posar o canviar la foto.',savePl:'💾 Desar plantilla',rival:'Rival (contra qui juguem)',points:'Punts',onCourt:'A pista · 2/3 tocs +2/+3 · ↑REB ↓FAL →AST ←REC',onCourtC:'Mantén: més · 2/3: +2/+3 · ↑REB ↓FAL →AST ←REC',onCourtN:n=>`A pista: ${n}/5 — tria de la banqueta`,subs:'🔄 Canvis',endSubs:'✔ Acabar canvis',bench:'Marca primer les que entren (banqueta) i després les que surten (pista), o al revés. El canvi es fa sol en igualar.',doSubs:'Fer canvis',pickEq:'Marca el mateix nombre de jugadores que surten i que entren',benchOut:'Treure sense canvi',
btn:{RE:'Rebot',RO:'Reb. Of.',RD:'Reb. Def.',AS:'Assist.',RB:'Recuperació',TP:'Tap',PE:'Pèrdua',FA:'Falta',FR:'Falta rebuda'},undo:'↶ Desfer',redo:'↷ Refer',foulFx:'+1 FALTA',gFx:{FA:'+1 FALTA',RE:'+1 REB',AS:'+1 AST',RB:'+1 REC',FR:'+1 F.REC.'},rivalPts:'Punts del rival:',finB:'Final',endMatch:'🏁 Finalitzar partit i passar-lo a l\'historial',saveMatch:'💾 Desar partit a l\'historial',copy:'Copiar resum',del:'Esborrar',back:'← Tornar',remove:'Eliminar',totals:'Totals de la temporada',avgs:'Mitjanes per partit',copySeason:'Copiar estadístiques de temporada',yes:'Sí',no:'No',
noRival:'(sense rival)',matches:'partits',W:'G',L:'P',noMatches:'Encara no hi ha partits desats.',noMatchesH:'Encara no hi ha partits desats. En acabar un partit, prem «Desar partit» a Resum.',addHint:'Afegeix jugadores amb el nom (el dorsal és opcional i es pot canviar després).',
cols:{J:'Jugadora',PJ:'Partits jugats',PTS:'Punts',T2:'Tirs de 2',T3:'Tirs de 3',TL:'Tirs lliures',RO:'Rebots ofensius',RD:'Rebots defensius',REB:'Rebots',AS:'Assistències',RB:'Recuperacions',TP:'Taps',PE:'Pèrdues',FA:'Faltes',FR:'Faltes rebudes',MIN:'Minuts'},total:'TOTAL',team:'EQUIP',
ev:{'T2+':'Cistella de 2','T2-':'Fallada de 2','T3+':'Triple','T3-':'Fallada de 3','TL+':'Tir lliure','TL-':'Fallada TL',RE:'Rebot',RO:'Rebot of.',RD:'Rebot def.',AS:'Assistència',RB:'Recuperació',TP:'Tap',PE:'Pèrdua',FA:'Falta',FR:'Falta rebuda'},
pickPlayer:'Tria una jugadora a pista',endSubsFirst:'Acaba els canvis primer',foul5:n=>'⚠ 5a falta de '+n,pickOut:'Toca primer la jugadora a pista que surt',subIn:'Entra',subOut:'Surt',
savingD:'Desant…',plSaved:'Plantilla desada.',localOnly:'Desat només en aquest mòbil.',photoSet:'Foto posada. Prem «Desar plantilla» per no perdre-la.',nothing:'No hi ha estadístiques per desar.',needRival:'Escriu el nom del rival abans de desar',
confSave:r=>`Desar el partit contra ${r} i començar-ne un de nou?`,confDelP:'Treure aquesta jugadora i les seves estadístiques del partit actual?',confDelH:'Eliminar aquest partit de l\'historial?',confNew:'Esborrar les estadístiques d\'aquest partit sense desar-lo? (La plantilla es conserva)',resSaved:'Resultat desat.',copied:'Copiat. Enganxa-ho a WhatsApp, Excel o notes.',copyFail:'No s\'ha pogut copiar.',
backup:'Còpia de seguretat',bkCopy:'⬇️ Exportar còpia completa',bkRestore:'⬆️ Importar còpia',expOk:c=>`Còpia exportada: ${c.jugadoras} jugadores, ${c.partidos} partits, ${c.acciones} accions.`,impOk:(p,j)=>`Importat: ${p} partits i ${j} jugadores noves.`,holdImg:'Mantén premuda la imatge per desar-la o compartir-la.',upd:'Nova versió disponible',updBtn:'Actualitzar',bkPaste:'Enganxa aquí una còpia de seguretat per restaurar-la',bkOk:'Còpia restaurada.',bkBad:'El text no és una còpia vàlida.',bkConf:'Importar aquesta còpia? S\'afegiran els partits i jugadores que faltin; no s\'esborra res.',bkHint:'Exporta un arxiu amb totes les dades (jugadores, fotos, partits i partit en curs) i desa\'l a iCloud després de cada partit.',pts:'pts',home:'Local',away:'Visitant',fAll:'Tots',fHome:'A casa',fAway:'Fora',fRivAll:'Tots els rivals',fNAll:'Tota la temporada',fLast:n=>`Últims ${n}`,tapP:'Toca una jugadora per veure la seva fitxa.',pg:'partit',cPts:'Punts per partit',cFg:'% tir de camp (T2+T3)',byMatch:'Partit a partit',shareJ:'📲 Compartir fitxa',bestG:'Millor partit',askBk:'Partit desat. Vols desar ara una còpia a iCloud?',bkFull:'♻️ Restaurar còpia completa (ho substitueix tot)',bkFullConf:(p,j)=>`S\'ESBORRARAN totes les dades actuals i se substituiran per les de la còpia (${p} partits, ${j} jugadores). Continuar?`,bkFullOk:(p,j)=>`Restaurat: ${p} partits i ${j} jugadores.`,editBtn:'✏️ Corregir accions',editDone:'✔ Acabar correcció',editHint:'Canvia el quart, la jugadora o l\'acció, o elimina les que sobrin. Es desa al moment. A dalt hi ha les més recents.',addAct:'＋ Afegir acció',delAct:'Eliminar aquesta acció?',partials:'Parcials per quart',clkAuto:'⏸ Rellotge aturat',clkNag:'⏸ El rellotge està aturat · toca ▶',clkNagB:'Rellotge aturat · toca ▶',clkRun:'EN JOC',clkStopT:'ATURAT',clkEnd:q=>`Final del ${q}`,clkEditQ:'Temps que queda (min:seg)',liveSt:'Jugadores i estadístiques',liveStD:'Mostra al directe la jugada a jugada i les estadístiques de cada jugadora. Fes-ho només amb el vistiplau de les famílies.',liveNm:'Noms',lnIni:'Carla S.',lnFull:'Complet',liveT:'Directe per a les famílies',liveD:'Comparteix un enllaç per seguir el marcador en viu. Només resultat i parcials, sense noms de jugadores.',liveShare:'Compartir enllaç del directe',liveLinkD:'El mateix enllaç serveix per a tota la temporada.',liveSent:'✓ Marcador enviat',pick5:'Tria primer les 5 jugadores que comencen a pista',liveLim:'⏳ El servei del directe demana esperar: es reenviarà sol aviat',liveWait:'Sense connexió: s\'enviarà quan torni la cobertura',liveNew:'Generar un enllaç nou (l\'anterior deixa de funcionar)',liveNewQ:'Crear un enllaç nou? Qui tingui l\'anterior deixarà de veure el directe.',liveShareT:'marcador en directe',liveChip:'DIRECTE',gClub:'Club',myTeams:'Els meus equips',myTeamsD:'canviar d\'equip o crear clubs',eqActive:'Equip actiu',eqTap:'Toca per fer servir aquest equip',newEq:'Nou equip',newClub:'Nou club',newClubD:'Amb el seu nom, escut i color corporatiu.',editClub:'Editar club',clubName:'Nom del club',clubLogo:'Canviar escut',clubColor:'Color corporatiu',clubDelQ:'Esborrar aquest club i tots els seus equips amb les dades?',cantDelActive:'Canvia abans a un equip d\'un altre club',editEq:'Editar equip',eqCat:'Categoria',newEqDef:'Nova categoria',eqDelQ:'Esborrar aquest equip amb la plantilla, partits i calendari?',vibT:'Vibració',f2T:'Aturar el rellotge després de cistella',f2D:'Norma FIBA: als 2 últims minuts del 4t quart i de la pròrroga, el rellotge s\'atura amb cada cistella de camp (nostra o del rival).',vibD:'Un toc lleuger cada cop que apuntes una acció.',swapLV:'Canviar local / visitant',dateL:'Data',timeL:'Hora',placeL:'Pavelló',more:'Ajustos',backPlay:'▶ Tornar al partit',pEq:'Equip',pPa:'Partits',pAs:'Aspecte',pDa:'Dades',gRules:'Regles',soloJ:'Només jugadores',gShort:'Accessos directes',gPers:'Personalització',gMatch:'Partit',gData:'Dades',langD:'Idioma de tota l\'app.',compD:'Amaga els botons d\'accions i fa més grans les targetes. Mantén premuda una jugadora per obrir el menú d\'accions.',bCustD:'Mou, amaga o eixampla els botons d\'accions.',gD:'Què fa lliscar o fer 2 i 3 tocs sobre una jugadora.',calD:'Partits pendents de la temporada.',mMatchD:'Rival, camp, data i convocades.',expT:'Exportar còpia completa',expD:'Descarrega jugadores, partits i partit en curs en un arxiu per desar-lo a iCloud.',impT:'Importar còpia',impD:'Afegeix les dades d\'una còpia desada sense esborrar les actuals.',convL:'Convocades',convL2:'Jugadores convocades',mCfgP:'Ajustos del partit',mPlayP:'Anar al partit',kitsL:'Samarretes',kitHome:'A casa',kitAway:'Fora',kBody:'Samarreta',kTrim:'Vores',kNum:'Número',colorOf:'Color de',noColor:'Sense color',color:'color',kit2:'2a equipació (negra): el rival també vesteix de vermell',mCal:'Calendari',calAdd:'Afegir partit',calEmpty:'Encara no hi ha partits al calendari.',calDelQ:'Esborrar aquest partit del calendari?',calUseQ:'Hi ha un partit en curs amb dades. Canviar el rival, la data i el camp pels d\'aquest partit?',placePh:'Pavelló (opcional)',next:'Proper',use:'Fer servir',today:'Avui',tomorrow:'Demà',inDays:n=>`D\'aquí ${n} dies`,del:'Esborrar',save:'Desar',accL:'Marcador',runL:'Parcial',bCustom:'Personalitzar botons',bReset:'Restablir',bResetQ:'Tornar a posar tots els botons com estaven per defecte?',bEditT:'Arrossega · – amaga · doble toc: ample',done:'Fet',bHidden:'Botons amagats (toca per recuperar)',bNone:'Cap',homeS:'LOCAL',awayS:'VISITANT',dragHint:'Arrossega un equip a l\'altre costat per canviar local / visitant',change:'canviar',accept:'Acceptar',mMatch:'Configuració del partit',mSettings:'Ajustos',langL:'Idioma',tapS:'TAP',subDrag:'Arrossega per ordenar',btnsSw:'Botons',tap1:'Mantenir premut: més',taps23:'2/3 tocs',gTitle:'⚙️ Accessos directes de les jugadores',gUp:'Lliscar amunt',gDown:'Lliscar avall',gRight:'Lliscar a la dreta',gLeft:'Lliscar a l\'esquerra',g2:'Doble toc',g3:'Triple toc',gNote:'Les accions que no siguin aquí apareixen al menú d\'un toc.',gReset:'↺ Restablir',btnsQ:'Botons d\'accions',btnsHide:'🙋‍♀️ Només jugadores',btnsShow:'🔘 Amb botons',ptsS:'pts',rivHint:'1·2·3 tocs · ↓ treure',tFouls:n=>`Faltes: <b>${n}</b>`,rivalS:'Rival',bonusR:'✅ 4 faltes del rival en aquest quart: des d\'ara tirem tirs lliures',bonus:'⚠ 4 faltes d\'equip en aquest quart: a partir d\'ara el rival tira tirs lliures',tmBtn:n=>`⏱ Temps mort · en queden ${n}`,tmNone:'⏱ Sense temps morts',tmLog:'⏱ Temps mort',ourTeam:'El nostre equip',rivalTeam:'Equip rival',rivalPh:'Nom del rival',whereQ:'On juguem?',homeB:'A casa (local)',awayB:'Fora (visitant)',dateL:'Data del partit',prev:t=>`Es mostrarà així: <b>${t}</b>`,rebL:{RO:'Rebot ofensiu',RD:'Rebot defensiu'},cat:'El meu equip',myClub:'El meu club',myTeam:'El meu equip',setup:'Configuració del partit',setupShort:'Configurar',start:'▶ Començar a anotar',reset:'↺ Reiniciar estadístiques',delMatch:'🗑️ Eliminar partit',confDelM:'Eliminar el partit en curs? S\'esborren rival, data i estadístiques.',share:'📲 Compartir',shareImg:'📤 Compartir imatge',genImg:'Generant imatge…',noShare:'No s\'ha pogut compartir la imatge. Fes una captura de pantalla.',shareHint:'Fes una captura de pantalla de la targeta i envia-la per WhatsApp, o copia el text.',copyWa:'💬 Copiar text per a WhatsApp',close:'✕ Tancar',top:'Destacades',topPts:'Màxima anotadora',topReb:'Més rebots',topAs:'Més assistències',players:'Jugadores',reb:'reb',ast:'assist',stl:'recup',of:'of',def:'def',blk:'taps',tov:'pèrd',pf:'faltes',g:{REB:'Reb',RO:'R.Of',RD:'R.Def',AS:'Assist',RB:'Recup',TP:'Taps',PE:'Pèrd',FA:'Falt'},win:'VICTÒRIA',loss:'DERROTA',draw:'EMPAT',teamW:'Equip',shooting:'Tir'}};
let L=T[LANG]||T.es;
let TEAM='';
const nm2=j=>{const p=String(j.n).split(' ');return`<span class="nm2">${esc(p[0])}<b>${esc(p.slice(1).join(' '))||'&nbsp;'}</b></span>`};
let KIT={b:'#D7141A',t:'#fff',n:'#fff'};
const jer=(d,g)=>`<svg class="jer" viewBox="-2 -2 74 92" width="${g?46:40}" height="${g?53:46}" aria-hidden="true"><path d="M15 0 L26 0 Q35 13 44 0 L55 0 L58 15 Q62 25 70 27 L70 82 Q35 88 0 82 L0 27 Q8 25 12 15 Z" fill="${KIT.b}" stroke="${KIT.t}" stroke-width="3"/><text x="35" y="62" text-anchor="middle" fill="${KIT.n}" font-size="${g?(String(d).length>1?32:36):(String(d).length>1?26:30)}" font-weight="800" font-family="system-ui,sans-serif">${esc(d||'')}</text></svg>`;
let LOGO='icon.svg';
const ic=d=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const TICO={equipo:ic('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.3.2 3.9 1.8 4.5 4.3"/>'),partido:ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 2.6 3 10.2 0 12.8M18.4 5.6c-3 2.6-3 10.2 0 12.8"/>'),resumen:ic('<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>'),historial:ic('<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4v4h4"/><path d="M12 7.5V12l3 2"/>'),temporada:ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>')};
const ICO={live:ic('<circle cx="12" cy="12" r="2.2"/><path d="M8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 8.2a5.4 5.4 0 0 1 0 7.6M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4"/>'),vib:ic('<rect x="7.5" y="3.5" width="9" height="17" rx="2"/><path d="M4 8v8M20 8v8M1.8 10v4M22.2 10v4"/>'),sliders:ic('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/><path d="M4 12h13M21 12h-1"/><circle cx="18.5" cy="12" r="0"/>'),globe:ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>'),users:ic('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.3.2 3.9 1.8 4.5 4.3"/>'),grid:ic('<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>'),hand:ic('<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-.5V7a1.5 1.5 0 0 1 3 0v7c0 3.9-2.7 7-6.5 7-3 0-4.4-1.6-6-4l-2-3.2a1.4 1.4 0 0 1 2.3-1.6L9 14"/>'),cal:ic('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>'),ball:ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 2.6 3 10.2 0 12.8M18.4 5.6c-3 2.6-3 10.2 0 12.8"/>'),down:ic('<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/>'),up:ic('<path d="M12 16V5m0 0-4 4m4-4 4 4"/><path d="M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/>')};
const KEYS=['T2+','T2-','T3+','T3-','TL+','TL-','RE','RO','RD','AS','RB','TP','PE','FA','FR'];
const hoy=()=>new Date().toISOString().slice(0,10);
let CL={clubs:[],equipos:[],activo:null};
let S={jug:[],ev:[],q:1,pista:[],jugaron:[],rival:'',fecha:hoy(),rp:''},cur=null,hSel=null,cambio=false,cSel=null,OUT=[],IN=[],fsel=null,curTab='equipo';
const cl=o=>JSON.parse(JSON.stringify(o));
const DB={db:null,open(){return new Promise((ok,ko)=>{const r=indexedDB.open(CFG.db,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('kv'))r.result.createObjectStore('kv')};r.onsuccess=()=>{this.db=r.result;ok()};r.onerror=()=>ko(r.error)})},
get(k){return new Promise(ok=>{try{const q=this.db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(undefined)}catch(e){ok(undefined)}})},
set(k,v){return new Promise((ok,ko)=>{try{const t=this.db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>ok(true);t.onerror=()=>ko(t.error);t.onabort=()=>ko(t.error)}catch(e){ko(e)}})}};
const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const av=j=>j&&j.f?`<img class="av" src="${j.f}">`:'';
const tav=j=>j&&j.f?`<img class="tav" src="${j.f}">`:'';
const dn=j=>(j.d!==''&&j.d!=null?'#'+j.d+' ':'')+j.n;
const actual=j=>S.jug.find(x=>x.id===j.id)||j;
const ord=(a,b)=>(a.d===''?999:+a.d)-(b.d===''?999:+b.d);
const qn=q=>q<5?'C'+q:q===5?'PR':'PR'+(q-4);
const fmtF=f=>f?f.split('-').reverse().join('/'):'';
const resTxt=(a,b)=>b===''||b==null?`${a} ${L.pts}`:`${a} - ${b}`;
function save(){if(DB.db&&CL.activo)DB.set('S:'+CL.activo,cl(S)).catch(()=>{});livePub()}

const CSS=`*{box-sizing:border-box;margin:0;padding:0;font-family:system-ui,sans-serif}
body{background:#141010;color:#eee;padding:10px;max-width:600px;margin:auto}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
h1{font-size:18px}h2{font-size:16px;margin:4px 0 8px}
.lang button{padding:6px 10px;font-size:13px}
.tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px}
button{background:#2a2a2a;color:#eee;border:1px solid #444;border-radius:8px;padding:12px 6px;font-size:15px;font-weight:600}
button:active{background:#444}
.tabs button{font-size:12px;padding:10px 2px}
h1{color:#fff}h1 b{color:#f6c500}
.top{border-bottom:3px solid var(--acc);padding-bottom:8px;box-shadow:0 3px 0 #f6c500}
button.on{background:var(--acc);border-color:var(--acc);color:#fff}
.players,.bench{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px}
.players button,.bench button{padding:6px 2px;font-size:11px;height:112px;overflow:hidden;word-break:break-word;line-height:1.15;display:flex;flex-direction:column;align-items:center;justify-content:center}
.bench button{opacity:.75}
.players .d,.bench .d{font-size:20px;display:block;min-height:24px}
.bench button.sel{background:#1a5fb4!important;border-color:#1a5fb4!important;opacity:1}
.players button.sel{background:#1a5fb4;border-color:#1a5fb4}
.av{width:40px;height:40px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 3px}
.tav{width:22px;height:22px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:4px}
.lbl{font-size:13px;color:#999;margin:4px 0}
.score{display:flex;justify-content:space-between;align-items:center;background:#1c1c1c;border-radius:10px;padding:10px;margin-bottom:10px}
.score b{font-size:34px}
.q{display:flex;gap:4px}.q button{padding:8px 10px}
.match{display:flex;gap:6px;margin-bottom:8px}
.match input:first-child{flex:1}.match input[type=date]{width:140px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.ok{background:#1d4d2b;border-color:#2e7d45}
.ok.main{background:var(--acc);border-color:var(--acc)}.ko{background:#5a1f1f;border-color:#8a2f2f}
input,textarea{background:#222;color:#eee;border:1px solid #444;border-radius:8px;padding:12px;font-size:16px;min-width:0}
textarea{width:100%;height:80px;font-size:12px;margin:6px 0}
.row{display:flex;gap:6px;margin-bottom:8px}
.row input:first-child{width:70px}.row input:nth-child(2){flex:1}
.list>div{display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid #333;gap:6px}
.list .info{flex:1}.plnm{font-size:17px;font-weight:700;letter-spacing:.3px;line-height:1.15;padding-left:4px}.list small{color:#999}
.tw{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:12px}
th,td{padding:5px 3px;text-align:center;border-bottom:1px solid #333;white-space:nowrap}
th{color:#f6c500;vertical-align:bottom}
th.v{writing-mode:vertical-rl;transform:rotate(180deg);padding:6px 2px;font-size:11px;line-height:1.1;text-align:left}
td:first-child,th:first-child{text-align:left;position:sticky;left:0;background:#111}
.log{font-size:13px;color:#aaa;margin-top:10px;max-height:150px;overflow:auto}
.warn{color:#ff5555}.hide{display:none!important}
.modal{position:fixed;inset:0;z-index:300;background:#000c;display:flex;align-items:center;justify-content:center;padding:20px}
.modal>div{background:#222;padding:20px;border-radius:10px;text-align:center}
.modal button{margin:10px 5px 0}
.msg{margin-top:8px;font-size:13px;color:#8c8}
.res{font-size:22px;font-weight:700;margin-bottom:8px}
.win{color:#5c5}.lose{color:#f66}
.sh{position:fixed;inset:0;background:#000;overflow:auto;padding:12px;z-index:9}
.card{max-width:420px;margin:0 auto;background:linear-gradient(160deg,#5a0d10,#1a0b0c 45%,#0d0d0d);border:1px solid #333;border-radius:18px;padding:18px;box-shadow:0 0 0 2px color-mix(in srgb,var(--acc) 40%,transparent)}
.card .hd{text-align:center}.card .vs{font-size:13px;color:#aaa;letter-spacing:1px;text-transform:uppercase}
.card .riv{font-size:22px;font-weight:800;margin:2px 0}
.card .sc{font-size:54px;font-weight:900;line-height:1;margin:10px 0 4px;letter-spacing:-1px}
.card .sc span{color:var(--acc)}
.badge{display:inline-block;padding:3px 12px;border-radius:20px;font-size:12px;font-weight:800;letter-spacing:1px}
.bw{background:#1d4d2b;color:#7f7}.bl{background:#5a1f1f;color:#f99}.bd{background:#333;color:#ddd}
.card h3{font-size:12px;color:#f6c500;text-transform:uppercase;letter-spacing:1px;margin:16px 0 8px}
.tops{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.tops div{background:#ffffff0d;border-radius:12px;padding:8px 4px;text-align:center;font-size:11px;color:#aaa}
.tops b{display:block;font-size:22px;color:#fff}.tops i{display:block;font-style:normal;color:#eee;font-size:12px;margin-top:2px}
.pl{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #ffffff12}
.pl .ph{width:38px;height:38px;border-radius:50%;object-fit:cover;background:#333;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;color:var(--acc)}
.pl .nm{flex:1;font-size:14px;font-weight:700}.pl .nm small{display:block;font-weight:400;color:#999;font-size:11px;margin-top:2px}
.pl .p{font-size:22px;font-weight:900;color:#f6c500;text-align:right}.pl .p small{display:block;font-size:10px;color:#999;font-weight:400}
.pb{padding:10px 0;border-bottom:1px solid #ffffff12}
.pb .pl{border:0;padding:0 0 8px}
.sg{display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-bottom:3px}
.sg.s3{grid-template-columns:repeat(3,1fr)}
.sg div{background:#ffffff0a;border-radius:6px;padding:4px 1px;text-align:center}
.sg b{display:block;font-size:15px;font-weight:800;color:#fff}
.sg small{display:block;font-size:8.5px;color:#999;text-transform:uppercase;letter-spacing:.3px;white-space:nowrap}
.sg.s3 b{font-size:15px}.sg.s3 i{font-style:normal;color:#f6c500;font-size:11px;font-weight:700;margin-left:4px}
.sg .z b{color:#555}
.ft{margin-top:12px;font-size:12px;color:#aaa;text-align:center;line-height:1.6}
.shb{max-width:420px;margin:12px auto;display:grid;gap:8px}
.box{margin-top:18px;padding-top:10px;border-top:1px solid #333}`;

function build(){
const t=L.tabs,ids=['equipo','partido','resumen','historial','temporada'];
document.body.innerHTML=`<style>${CSS}</style>
<div class="top"><div class="brand"><img src="${LOGO}" class="logo" alt=""><div onclick="ajOn();ajSub(3)" style="cursor:pointer"><div class="tname">${esc(TEAM)}</div><div class="tcat">${esc(CAT())}</div></div></div><span id="bMenu" aria-hidden="true"></span></div>
<div id="menu" class="hide"><button onclick="menuOff();tab('partido');setView('cfg')">🏀 ${L.mMatch}</button><button onclick="menuOff();calOn()">📅 ${L.mCal}</button><button onclick="menuOff();ajOn()">⚙️ ${L.mSettings}</button></div>

<div id="ajustes" class="hide"><div class="sx"><div class="sxh"><button class="sxc" onclick="ajSub(0)" id="sxBack">‹</button><button class="sxc" onclick="ajOff()" id="sxClose">✕</button><b id="sxT">${L.mSettings}</b></div>
<div class="sxb" id="sxMain">
<div class="sxtabs" id="sxTabs"><button data-p="eq" onclick="ajPan('eq')">${L.pEq}</button><button data-p="pa" onclick="ajPan('pa')">${L.pPa}</button><button data-p="as" onclick="ajPan('as')">${L.pAs}</button><button data-p="da" onclick="ajPan('da')">${L.pDa}</button></div>
<div data-pan="eq"><div class="sxg">${L.gClub}</div><div class="sxs"><div class="sxr" onclick="ajSub(3)"><img class="clogo" src="${LOGO}" alt=""><div class="sxt"><b>${esc(TEAM)}</b><small>${esc(CAT())} · ${L.myTeamsD}</small></div><span class="chev">›</span></div></div></div>
<div data-pan="as"><div class="sxg">${L.gPers}</div><div class="sxs">
<div class="sxr">${ICO.globe}<div class="sxt"><b>${L.langL}</b><small>${L.langD}</small></div><div class="seg"><button id="l-es" onclick="setLang('es')">ES</button><button id="l-ca" onclick="setLang('ca')">CA</button></div></div>
<div class="sxr">${ICO.users}<div class="sxt"><b>${L.soloJ}</b><small>${L.compD}</small></div><label class="tg"><input type="checkbox" id="swC" onchange="setCompact(this.checked)"><i></i></label></div>
<div class="sxr">${ICO.vib}<div class="sxt"><b>${L.vibT}</b><small>${L.vibD}</small></div><label class="tg"><input type="checkbox" id="swV" onchange="S.vib=this.checked;save();if(this.checked)vibra()"><i></i></label></div>
<div class="sxr" onclick="bPersonaliza()">${ICO.grid}<div class="sxt"><b>${L.bCustom}</b><small>${L.bCustD}</small></div><span class="chev">›</span></div>
<div class="sxr" onclick="ajSub(1)">${ICO.hand}<div class="sxt"><b>${L.gShort}</b><small>${L.gD}</small></div><span class="chev">›</span></div>
</div></div>
<div data-pan="pa"><div class="sxg">${L.gMatch}</div><div class="sxs">
<div class="sxr" onclick="ajSub(2)">${ICO.cal}<div class="sxt"><b>${L.mCal}</b><small>${L.calD}</small></div><span class="chev">›</span></div>
<div class="sxr" onclick="ajOff();tab('partido');setView('cfg')">${ICO.ball}<div class="sxt"><b>${L.mMatch}</b><small>${L.mMatchD}</small></div><span class="chev">›</span></div>
</div>
<div class="sxg">${L.gRules}</div><div class="sxs">
<div class="sxr">${ICO.ball}<div class="sxt"><b>${L.f2T}</b><small>${L.f2D}</small></div><label class="tg"><input type="checkbox" id="swF2" onchange="S.fiba2=this.checked;save()"><i></i></label></div>
</div></div>
<div data-pan="da"><div class="sxg">${L.gData}</div><div class="sxs">
<div class="sxr" onclick="exportar()">${ICO.down}<div class="sxt"><b>${L.expT}</b><small>${L.expD}</small></div><span class="act">${ICO.down}</span></div>
<div class="sxr" onclick="pideImport()">${ICO.up}<div class="sxt"><b>${L.impT}</b><small>${L.impD}</small></div><span class="act">${ICO.up}</span></div>
</div></div><p class="sxv">Marcador Basket</p></div>
<div class="sxb hide" id="sxSub"><div class="sxs" style="padding:4px 14px 10px"><div id="gcfg"></div></div></div>
<div class="sxb hide" id="sxCal"><div id="calb"></div></div>
<div class="sxb hide" id="sxEq"><div id="eqb"></div></div>
</div></div>
<div id="aviso"></div>
<div class="tabs">${ids.map((x,i)=>`<button id="t-${x}" onclick="if(TLP){TLP=0;return}tab('${x}');scrollTo(0,0)">${TICO[x]}<span>${t[i]}</span></button>`).join('')}<button id="t-mas" onclick="ajOn()">${ICO.sliders}<span>${L.more}</span></button></div>
<section id="equipo">
<div class="row"><input id="dorsal" type="number" inputmode="numeric" placeholder="${L.num}"><input id="nombre" placeholder="${L.name}"><button onclick="addP()">＋</button></div>
<div class="list" id="lista"></div>
<button class="ok" style="width:100%;margin-top:8px" onclick="guardarPl()">${L.savePl}</button>
<p id="plmsg" class="msg"></p>
<input type="file" id="finput" accept="image/*" class="hide" onchange="cargaFoto(this)">
</section>
<section id="partido" class="hide">
<div id="pcfg"><h2 class="cfgt">${L.setup}</h2>
<div id="proxc"></div>
<div class="duel" id="duel"><div class="dlab"><span>🏠 ${L.homeS}</span><span>${L.awayS} 🚌</span></div>
<div class="dteams" id="dteams"><div class="tcard us" id="tUs"><img src="${LOGO}" alt=""><b>${esc(TEAM)}</b></div>
<button class="swp" onclick="setLoc(S.loc==='V'?'L':'V')" aria-label="⇄">⇄</button>
<div class="tcard them" id="tThem"><div class="rsh" id="rsh">?</div><input id="rival" placeholder="${L.rivalPh}" oninput="S.rival=this.value;save();rsh()"></div></div>
<small class="dhint">${L.dragHint}</small></div>
<label class="dpill"><span>📅</span><b id="fechaTxt"></b><small>${L.change}</small><input id="fecha" type="date" onchange="S.fecha=this.value;save();render()"></label>
<div id="livebox"></div>
<div class="convb" id="convb"><div class="convh" onclick="$('convb').classList.toggle('op')"><b>📋 ${L.convL2}</b><span><span id="convN"></span> <i class="cvch">›</i></span></div><div class="convl" id="convl"></div></div>
<button class="on" style="width:100%;margin-top:14px;padding:16px;font-size:17px" onclick="setView('play')" id="bStart">${L.start}</button>
<button class="ok" style="width:100%;margin-top:10px;padding:14px" onclick="guardar()">${L.endMatch}</button>
<div class="cfgx"><button onclick="nuevo()">${L.reset}</button><button class="kx" onclick="eliminarM()">${L.delMatch}</button></div>
<p id="msg" class="msg"></p>
</div>
<div id="pplay">
<div class="score sb" id="marc"></div>
<div class="tinfo"><span id="tfal"></span><div class="q" id="cuartos"></div></div>
<div class="lbl" id="lblPista"></div>
<div class="players" id="sel"></div>
<div id="subm"></div>
<div class="ckrow"><div id="clkw"></div><button id="bCambio" onclick="modoCambio()"></button></div>
<div id="zonaBanco" class="hide"><div class="bench" id="banco"></div></div>
<div class="grid" id="acts"></div>
<div class="urow"><button onclick="undo()">${L.undo}</button><button id="bRedo" onclick="redo()">${L.redo}</button></div>
<div id="btray"></div>
<div id="toastb"></div>
<div class="log" id="log"></div>
</div>
</section>
<section id="resumen" class="hide">
<h2 id="titRes"></h2>
<div id="rparc"></div>
<div class="tw"><table id="tabla"></table></div>
<div class="grid">
<button class="on" style="grid-column:span 3" onclick="compartir(null)">${L.share}</button>
<button onclick="copiar(_rows)" style="grid-column:span 2">${L.copy}</button><button onclick="nuevo()">${L.del}</button>
</div>
</section>
<section id="historial" class="hide">
<div id="hlist" class="list"></div>
<div id="hdet" class="hide">
<button onclick="verH(null)" style="margin-bottom:10px">${L.back}</button>
<div id="hhead"></div>
<div id="hparc"></div>
<div class="tw"><table id="htabla"></table></div>
<button style="width:100%;margin-top:10px" id="bEdit" onclick="editH()">${L.editBtn}</button><div id="hedit"></div>
<div class="grid" style="margin-top:10px"><button class="on" style="grid-column:span 3" onclick="compartir(hSel)">${L.share}</button><button style="grid-column:span 2" onclick="copiar(_hrows)">${L.copy}</button><button class="ko" onclick="borrarH()">${L.remove}</button></div>
<p id="hmsg" class="msg"></p>
</div>
<div class="box" id="bkbox"><h2>${L.backup}</h2><p class="lbl">${L.bkHint}</p>
<button style="width:100%" onclick="exportar()">${L.bkCopy}</button>
<input type="file" id="bkfile" class="hide" onchange="importar(this)">
<button style="width:100%" onclick="pideImport()">${L.bkRestore}</button><button class="ko" style="width:100%;margin-top:8px" onclick="pideImport(1)">${L.bkFull}</button><p id="bkmsg" class="msg"></p></div>
</section>
<section id="temporada" class="hide">
<div id="tmain"><div class="tfil"><select id="fLoc" onchange="TF.loc=this.value;renderTemp()"></select><select id="fRiv" onchange="TF.riv=this.value;renderTemp()"></select><select id="fN" onchange="TF.n=+this.value;renderTemp()"></select></div>
<div id="tresumen" class="res"></div><p class="lbl">${L.tapP}</p>
<div class="lbl">${L.totals}</div>
<div class="tw"><table id="ttot"></table></div>
<div class="lbl" style="margin-top:12px">${L.avgs}</div>
<div class="tw"><table id="tmed"></table></div>
<div class="grid" style="margin-top:10px"><button style="grid-column:span 3" onclick="copiar(_trows)">${L.copySeason}</button></div></div>
<div id="ficha" class="hide"></div>
</section>
<div class="sh hide" id="share"></div>
<div class="modal hide" id="modal"><div><p id="mtxt"></p><button id="msi">${L.yes}</button><button onclick="cerrar()">${L.no}</button></div></div>`;
document.documentElement.lang=LANG;if(CFG.label){const e=document.createElement('div');e.className='envb';e.textContent=CFG.label;(document.querySelector('.tcat')||document.body).appendChild(e)}
if(!document.getElementById('corp')){const cs=document.createElement('style');cs.id='corp';cs.textContent=`body{background:#121212!important}
button.on{background:var(--acc)!important;border-color:var(--acc)!important;color:#fff!important}
.top{background:linear-gradient(90deg,var(--acc),var(--acc2));margin:-10px -10px 12px!important;padding:10px 12px;border-bottom:3px solid #fff;box-shadow:none!important}
.brand{display:flex;align-items:center;gap:10px}
.logo{width:52px;height:48px;object-fit:cover;border-radius:10px;background:#fff;border:2px solid #fff}
.club{font-size:11px;font-weight:800;letter-spacing:1.5px;color:#fff;opacity:.9}
.top h1{color:#fff;font-size:17px}
.lang button{background:#ffffff22;border-color:#ffffff66;color:#fff}
.lang button.on{background:#fff!important;color:var(--acc)!important;border-color:#fff!important}
th{color:#fff!important;background:color-mix(in srgb,var(--acc) 13%,transparent)}
td:first-child,th:first-child{background:#121212!important}
.score{background:linear-gradient(135deg,var(--acc),var(--acc2))!important;color:#fff}
.card{background:linear-gradient(165deg,var(--acc),var(--acc2) 40%,#141010)!important;border:2px solid #fff!important;box-shadow:none!important}
.card h3{color:#fff!important;border-bottom:1px solid #ffffff44;padding-bottom:4px}
.pl .p,.sg.s3 i,.card .sc span{color:#fff!important}
.pl .ph{color:var(--acc)!important;background:#fff!important}
.card .vs{color:#fff!important}
.clogo{width:70px;height:64px;object-fit:cover;border-radius:12px;background:#fff;display:block;margin:0 auto 6px}
.sg div,.tops div{background:#ffffff14!important}`;document.head.appendChild(cs)}
if(!document.getElementById('bcf')){const lk=document.createElement('link');lk.id='bcf';lk.rel='stylesheet';lk.href='fonts/fonts.css';document.head.appendChild(lk)}
if(!document.getElementById('pro')){const ps=document.createElement('style');ps.id='pro';ps.textContent=`body{background:radial-gradient(130% 50% at 50% -10%,#4a0a0e 0%,#140708 45%,#0a0a0b 100%) fixed!important}
button{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:12px;transition:transform .08s}
button:active{transform:scale(.97)}
button.on{background:linear-gradient(135deg,var(--acc),#a50e13)!important;box-shadow:0 6px 18px color-mix(in srgb,var(--acc) 35%,transparent)}
.ok{background:linear-gradient(135deg,rgba(46,160,80,.35),rgba(30,90,50,.35))!important;border-color:rgba(80,200,120,.4)!important}
.ko{background:color-mix(in srgb,var(--acc) 22%,transparent)!important;border-color:rgba(255,80,90,.35)!important}
input,textarea{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:12px!important}
.top{background:linear-gradient(120deg,color-mix(in srgb,var(--acc) 96%,transparent),color-mix(in srgb,var(--acc2) 92%,transparent))!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);position:sticky;top:0;z-index:5;border-bottom:1px solid rgba(255,255,255,.35)!important;box-shadow:0 8px 24px rgba(0,0,0,.45)!important;border-radius:0 0 18px 18px}
.tabs button{border-radius:999px}
.score{border-radius:18px!important;border:1px solid rgba(255,255,255,.18)!important;box-shadow:0 10px 30px color-mix(in srgb,var(--acc) 25%,transparent)}
.tw{border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08)}
th{background:rgba(255,255,255,.06)!important}
td:first-child,th:first-child{background:rgba(22,9,10,.95)!important}
.list>div{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)!important;border-radius:12px;margin-bottom:6px}
.mb{border:1px solid rgba(255,255,255,.3)!important;box-shadow:0 12px 30px color-mix(in srgb,var(--acc) 30%,transparent)}
.players button,.bench button{border-radius:14px}
.fx{position:fixed;z-index:60;pointer-events:none;font:800 46px/1 'Barlow Condensed',system-ui,sans-serif;color:#fff;text-shadow:0 0 18px color-mix(in srgb,var(--acc) 95%,transparent),0 4px 10px rgba(0,0,0,.6);transform:translate(-50%,-50%);animation:fly 2.4s cubic-bezier(.2,.8,.3,1) forwards;display:flex;align-items:center;gap:4px;white-space:nowrap}
.fx3{font-size:52px;color:#fff3}.fx3{color:#fff}.fx span{font-size:40px}
@keyframes fly{0%{opacity:0;transform:translate(-50%,-30%) scale(.4)}10%{opacity:1;transform:translate(-50%,-70%) scale(1.3)}20%{transform:translate(-50%,-95%) scale(1)}70%{opacity:1;transform:translate(-50%,-200%) scale(1)}100%{opacity:0;transform:translate(-50%,-290%) scale(.9)}}
.fxr{position:fixed;z-index:59;pointer-events:none;width:30px;height:30px;border-radius:50%;border:3px solid #fff;transform:translate(-50%,-50%);animation:ring 1s ease-out forwards}
@keyframes ring{0%{opacity:.9;width:20px;height:20px}100%{opacity:0;width:150px;height:150px;border-width:1px}}
#sel button.pop{animation:pop .35s ease-out}@keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}
.players button,.bench button{touch-action:manipulation}
.rbb{padding-top:4px!important;padding-bottom:4px!important}
.rbk{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.rbk b{font-size:17px;font-weight:800}
.rbk small{font-size:10px;font-weight:500;margin-top:2px;white-space:nowrap;opacity:.85}
#sel button{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#bRedo:disabled{opacity:.35}
#sel button.gFA{box-shadow:0 0 0 3px #ffd60a,0 8px 20px rgba(255,214,10,.35)!important}#sel button.gRE{box-shadow:0 0 0 3px #30d158,0 8px 20px rgba(48,209,88,.35)!important}#sel button.gAS{box-shadow:0 0 0 3px #64d2ff,0 8px 20px rgba(100,210,255,.35)!important}#sel button.gRB{box-shadow:0 0 0 3px #bf5af2,0 8px 20px rgba(191,90,242,.35)!important}
.fxRE{color:#30d158!important}.fxAS{color:#64d2ff!important}.fxRB{color:#bf5af2!important}
.fxf{font-size:30px!important;color:#ffd60a!important;text-shadow:0 0 14px rgba(0,0,0,.8),0 2px 6px rgba(0,0,0,.6)!important}
.envb{display:inline-block;margin-left:6px;vertical-align:1px;letter-spacing:1px!important;background:#ffd60a;color:#000;font:800 11px system-ui;padding:3px 10px;border-radius:10px;letter-spacing:1px;pointer-events:none}
#updb{position:fixed;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom) + 10px);z-index:120;display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(30,30,32,.95);border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:10px 12px;color:#fff;font-size:14px}
#updb button{padding:8px 14px;background:var(--acc);border-color:var(--acc);color:#fff}
.imgv{position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:calc(env(safe-area-inset-top) + 10px) 10px calc(env(safe-area-inset-bottom) + 10px)}
.imgv img{max-width:100%;max-height:80vh;border-radius:12px;-webkit-touch-callout:default}
.imgv p{color:#fff;font-size:14px;text-align:center}
body{padding-top:calc(env(safe-area-inset-top) + 10px)!important}
.jer{display:block;margin:0 auto 5px;flex:none}
.tname{font:800 21px/1.05 'Barlow Condensed',system-ui,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#fff}
.tcat{font-size:11.5px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#fff;opacity:.85;margin-top:3px}
#sel button{position:relative;height:126px!important}
#sel .fb{position:absolute;top:3px;right:3px;width:17px;height:17px;border-radius:50%;font:800 10.5px/17px system-ui,sans-serif;text-align:center;background:rgba(255,255,255,.22);color:#fff}
#sel .fb.f3{background:#f5c400;color:#222}#sel .fb.f4{background:#e00000;color:#fff}#sel .fb.f5{background:#e00000;color:#fff;box-shadow:0 0 0 2px #fff}
#sel .ppl{margin-top:auto;margin-bottom:2px;padding:2px 8px;border-radius:8px;background:rgba(255,255,255,.14);font-size:11px;white-space:nowrap}#sel .ppl b{font-size:14px}#sel .ppl.z{opacity:.55}
.ptab{margin:4px 0 12px}.ptab table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.ptab th,.ptab td{padding:6px 3px;border-bottom:1px solid #333}.ptab tr>th:first-child{text-align:left;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px}.ptab td.qw{color:#30d158;font-weight:800}.ptab td.ql{color:#ff453a;font-weight:800}.ptab td.pt{font-weight:800;font-size:15px}.ptab tr.pacc th,.ptab tr.pacc td{font-size:11.5px;color:#999;font-weight:500;border-bottom:0;padding-top:5px;white-space:nowrap}
#parcPop{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}#parcPop>div{background:#1c1c1e;border:1px solid #444;border-radius:16px;padding:14px;width:100%;max-width:420px;color:#fff}#parcPop b{display:block;margin-bottom:6px;font-size:16px}#parcPop button{width:100%}.sbt.us{cursor:pointer}
body.compact #pplay .grid>button{display:none}
body.compact #sel button{height:192px!important;padding-top:28px!important}
body.compact #sel .jer{width:68px;height:79px;margin-bottom:4px}
body.compact #sel .nm2{font-size:13.5px;letter-spacing:-.2px}body.compact #sel .nm2 b{font-size:12px}
body.compact #sel .ppl{font-size:12px;padding:3px 9px}body.compact #sel .ppl b{font-size:17px}
body.compact #sel .fb{width:21px;height:21px;font-size:12px;line-height:21px}
#subm{display:none;position:relative;gap:6px;justify-content:space-between;background:#1c1c1e;border:1px solid #444;border-radius:16px;padding:10px 8px;margin:4px 0 12px}
#subm.on{display:flex;animation:subIn .2s ease-out}@keyframes subIn{from{opacity:0;transform:translateY(-8px)}}
#subm>i{position:absolute;top:-8px;width:14px;height:14px;background:#1c1c1e;border-left:1px solid #444;border-top:1px solid #444;transform:translateX(-50%) rotate(45deg)}
#sel button.gOK{box-shadow:0 0 0 3px #30d158,0 8px 20px rgba(48,209,88,.35)!important}#sel button.gKO{box-shadow:0 0 0 3px #ff453a,0 8px 20px rgba(255,69,58,.35)!important}
.lrow{display:flex;align-items:center;justify-content:space-between;gap:8px}.lrow .lbl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}
#bSw{flex:none;display:flex;align-items:center;gap:6px;padding:4px 9px 4px 5px;font-size:12px;border-radius:999px;margin-bottom:4px}
.swt{width:30px;height:18px;border-radius:9px;background:#555;position:relative;transition:background .2s}.swt i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .2s}
#bSw.son .swt{background:#30d158}#bSw.son .swt i{left:14px}

.brand{flex:1;min-width:0}.brand>div{flex:1;text-align:center}.brand .tname{font-size:23px;letter-spacing:2px}
.cfgt{margin:2px 0 10px;font-size:18px}
.duel{background:linear-gradient(160deg,#1e1e21,#141416);border:1px solid #333;border-radius:18px;padding:10px 10px 8px}
.dlab{display:flex;justify-content:space-between;font-size:11px;font-weight:800;letter-spacing:1.5px;color:#bbb;padding:0 6px 6px}
.dteams{display:flex;align-items:stretch;gap:8px;position:relative}
.tcard{flex:1;min-width:0;height:118px;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:8px;touch-action:pan-y;-webkit-user-select:none;user-select:none;transition:transform .3s cubic-bezier(.3,1.4,.5,1),box-shadow .2s;cursor:grab}
.tcard.us{order:1;background:linear-gradient(150deg,var(--acc),var(--acc2));border:1px solid rgba(255,255,255,.35);box-shadow:0 8px 20px color-mix(in srgb,var(--acc) 30%,transparent)}
.tcard.us img{width:46px;height:42px;border-radius:9px}.tcard.us b{font:800 17px/1.05 'Barlow Condensed',system-ui;letter-spacing:1px;text-transform:uppercase;text-align:center}
.tcard.them{order:3;background:#262629;border:1px solid #444}
.rsh{width:44px;height:44px;border-radius:50%;background:#3a3a3e;border:2px solid #666;display:flex;align-items:center;justify-content:center;font:800 22px 'Barlow Condensed',system-ui;color:#ddd}
.tcard.them input{width:100%;text-align:center;background:transparent;border:0;border-bottom:1px solid #555;border-radius:0;padding:4px 2px;font-size:16px;font-weight:700;color:#fff}
.swp{order:2;align-self:center;width:38px;height:38px;padding:0;border-radius:50%;font-size:17px;flex:none;background:#2c2c2e}
.dteams.away .tcard.us{order:3}.dteams.away .tcard.them{order:1}
.tcard.drag{transition:none;z-index:4;box-shadow:0 16px 34px rgba(0,0,0,.7);cursor:grabbing}
.dteams.will .swp{background:#30d158;color:#000;transform:scale(1.15)}
.dteams.swapped .tcard{animation:swIn .45s ease-out}@keyframes swIn{0%{transform:scale(.9);opacity:.6}60%{transform:scale(1.04)}100%{transform:none;opacity:1}}
.dhint{display:block;text-align:center;font-size:10.5px;color:#777;margin-top:7px}
.dpill{position:relative;display:flex;align-items:center;gap:10px;margin-top:10px;background:#1c1c1e;border:1px solid #333;border-radius:14px;padding:11px 14px}
.dpill b{flex:1;font-size:16px}.dpill small{color:#888;font-size:12px}
.dpill input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.cfgx{display:flex;justify-content:center;gap:10px;margin-top:14px}.cfgx button{background:transparent!important;border:0!important;box-shadow:none!important;color:#999;font-size:13px;padding:6px 8px}.cfgx .kx{color:#ff6b6b}
.urow{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
#acts button{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}#acts button.wide{grid-column:span 2}#acts .bx{display:none}
body.bedit #acts .hp{display:none}body.bedit #acts button{animation:wig .3s ease-in-out infinite alternate;touch-action:none;-webkit-user-select:none;user-select:none}
body.bedit #acts button:nth-child(2n){animation-delay:.15s}@keyframes wig{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}
body.bedit #acts .bx{display:flex;position:absolute;top:-7px;left:-7px;width:22px;height:22px;border-radius:50%;background:#ff453a;color:#fff;font-weight:900;font-size:16px;line-height:1;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.5)}
#acts button.drag{animation:none!important;transform:scale(1.08)!important;box-shadow:0 14px 30px rgba(0,0,0,.7)!important;opacity:.95}
#acts .bslot{border:1.5px dashed #444;border-radius:12px;min-height:52px}#acts .bind{border:2px solid #30d158;border-radius:12px;background:rgba(48,209,88,.15);min-height:52px;pointer-events:none;z-index:1}#acts .bind.swp2{border-color:#64d2ff;background:rgba(100,210,255,.15)}#acts .bind.no{border-color:#ff453a;background:rgba(255,69,58,.12)}#btray .rst{color:#ffd60a}
body.bedit #pplay{padding-bottom:110px}#ebar{position:fixed;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom) + 10px);z-index:150;display:flex;align-items:center;gap:8px;background:#1c1c1e;border:1px solid #30d158;border-radius:14px;padding:8px 10px;box-shadow:0 10px 30px rgba(0,0,0,.6)}#ebar span{flex:1;font-size:12px;color:#ccc}#ebar button{padding:8px 12px}
#btray{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#btray .lbl{flex-basis:100%}#btray .trk{font-size:13px;padding:8px 10px}
.sbt{position:relative}.racha{position:absolute;top:24px;right:2px;font-style:normal;padding:2px 7px;border-radius:999px;font-size:11.5px;font-weight:800;letter-spacing:.3px;animation:rIn .4s ease-out}.racha.rU{background:#fff;color:var(--acc)}.racha.rT{background:rgba(0,0,0,.35);color:#ffd60a;border:1px solid #ffd60a}@keyframes rIn{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08)}100%{transform:none;opacity:1}}
.avb{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:linear-gradient(90deg,#2b2410,#1c1c1e);border:1px solid #ffd60a;color:#fff;font-size:14px;cursor:pointer}.avb b{color:#ffd60a}
.proxc{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:9px 10px;border-radius:12px;background:#1c1c1e;border:1px solid #ffd60a}.proxc span{flex:1;font-size:13.5px}.proxc button{padding:8px 14px;flex:none}
#calp{position:fixed;inset:0;z-index:125;background:rgba(0,0,0,.6);display:flex;align-items:flex-end}#calp.hide{display:none}
.crow{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2a2a2d}.crow:last-child{border-bottom:0}.crow.cpast{opacity:.55}.crow.cnext{background:rgba(255,255,255,.05)}.crow.cnext .cdate b{color:var(--acc)}
.cdate{width:118px;flex:none;display:flex;flex-direction:column}.cdate b{font-size:13px;text-transform:capitalize}.cdate small{font-size:11px;color:#999}
.criv{flex:1;min-width:0;font-weight:700;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cres{display:inline-block;margin-left:6px;font-size:12px;padding:1px 6px;border-radius:6px;background:#333}.cres.w{color:#30d158}.cres.l{color:#ff453a}
.cact{display:flex;gap:4px}.cact button{width:34px;height:34px;padding:0;border-radius:50%}
.cfrow{display:flex;align-items:center;gap:10px;min-height:52px}.cft{width:92px;flex:none;font:800 12px 'Barlow Condensed',system-ui;letter-spacing:1.2px;color:#aaa}
.cfrow input{flex:1;min-width:0}.cfus{flex:1;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;background:linear-gradient(150deg,var(--acc),var(--acc2))}.cfus img{width:26px;height:24px;border-radius:5px}.cfus b{font:800 16px 'Barlow Condensed',system-ui;letter-spacing:.8px;text-transform:uppercase}
#cfTm{display:flex;flex-direction:column;gap:6px}.cfsw{align-self:center;padding:6px 14px;font-size:12.5px;border-radius:999px;margin:-2px 0}
.cfl{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}.cfl span{font-size:11.5px;color:#999;padding-left:4px}
.cform{display:flex;flex-direction:column;gap:8px;margin:10px 0 0;padding:12px 14px;background:#1c1c1e;border-radius:18px}.cform .row{display:flex;gap:8px}.cform .row input{flex:1;min-width:0}
.kblk{border:1px solid #333;border-radius:12px;padding:8px 10px;margin-bottom:8px}.kprev{display:flex;align-items:center;gap:10px;margin-bottom:4px}.kprev b{font-size:15px}
.krow{display:flex;align-items:center;gap:8px;margin:5px 0}.krow span{width:74px;font-size:12.5px;color:#bbb;flex:none}.kdots{display:flex;flex-wrap:wrap;gap:5px}.kdots button{width:22px;height:22px;border-radius:50%;padding:0;border:1.5px solid #555!important}.kdots button.sel{border:2.5px solid #fff!important;box-shadow:0 0 0 2px #30d158}
.convb{margin-top:10px;background:#1c1c1e;border:1px solid #333;border-radius:14px;padding:10px 12px}.convh{display:flex;justify-content:space-between;align-items:center;cursor:pointer}.convb:not(.op) .convl{display:none}.convb.op .convh{margin-bottom:8px}.cvch{display:inline-block;font-style:normal;color:#888;transition:transform .2s;margin-left:4px}.convb.op .cvch{transform:rotate(90deg)}.convh span{color:#30d158;font-weight:800}
.convl{display:flex;flex-wrap:wrap;gap:6px}.cvc{display:flex;align-items:center;gap:5px;padding:6px 10px;font-size:13px;border-radius:999px;opacity:.45;text-decoration:line-through}.cvc b{font-size:12px;background:#444;border-radius:50%;min-width:20px;height:20px;line-height:20px;text-align:center}.cvc.on{opacity:1;text-decoration:none;border-color:#30d158!important;background:#1f2a22!important;box-shadow:none!important;color:#fff!important}.cvc.on b{background:#D7141A}
:root{--acc:#D7141A;--acc2:color-mix(in srgb,var(--acc) 55%,#000)}
div#ajustes{position:fixed;inset:0;z-index:125;background:#0b0b0c!important;display:block}div#ajustes.hide{display:none}
.sx{position:absolute;inset:0;overflow:auto;padding:calc(env(safe-area-inset-top) + 6px) 14px calc(30px + env(safe-area-inset-bottom));animation:ajIn .25s ease-out}
.sxh{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:center;height:52px;background:#0b0b0c;margin:0 -14px;padding:0 14px}
.sxh b{font:800 21px 'Barlow Condensed',system-ui;letter-spacing:2px;text-transform:uppercase}
.sxc{position:absolute;left:12px;width:38px;height:38px;padding:0;border-radius:50%;font-size:19px;background:#1f1f22!important;border:1px solid #333!important}
#pmenu.hide{display:none}#pmenu .pmb{position:fixed;inset:0;z-index:400;background:rgba(0,0,0,.35)}#pmenu .pmc{position:fixed;z-index:401;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 96px);background:#2c2c2e;border-radius:18px;padding:6px;min-width:240px;box-shadow:0 12px 40px rgba(0,0,0,.6);animation:pmI .18s ease-out}#pmenu button{display:block;width:100%;text-align:left;border:0;background:none;color:#fff;font-size:17px;font-weight:600;padding:14px 16px;border-radius:12px}#pmenu button:active{background:#3a3a3c}@keyframes pmI{from{opacity:0;transform:translate(-50%,12px) scale(.95)}}
.sxtabs{display:flex;gap:4px;background:#1c1c1e;border-radius:14px;padding:4px;margin:6px 0 4px;position:sticky;top:0;z-index:2}.sxtabs button{flex:1;border:0;background:none;color:#aaa;font-weight:700;font-size:14px;padding:9px 2px;border-radius:10px}.sxtabs button.on{background:var(--acc);color:#fff}
.mgear{position:absolute;top:8px;left:8px;width:36px;height:36px;border-radius:12px;border:0;background:rgba(0,0,0,.28);font-size:18px;display:flex;align-items:center;justify-content:center;padding:0}
.sxg{margin:20px 4px 7px;font:800 13px 'Barlow Condensed',system-ui;letter-spacing:1.5px;text-transform:uppercase;color:#d0d0d0}
.sxs{background:#1c1c1e;border-radius:18px;overflow:hidden}
.sxr{display:flex;align-items:center;gap:13px;padding:13px 14px;border-bottom:1px solid #2a2a2d;cursor:pointer}.sxr:last-child{border-bottom:0}
.sxr .ico{width:26px;height:26px;flex:none;color:#e8e8e8}
.sxt{flex:1;min-width:0}.sxt b{display:block;font-size:16px;font-weight:600}.sxt small{display:block;font-size:12.5px;line-height:1.35;color:#8e8e93;margin-top:2px}
.chev{font-size:24px;color:var(--acc);line-height:1}.sxr .act .ico{width:22px;height:22px;color:var(--acc)}
.seg{display:flex;background:#2c2c2e;border-radius:999px;padding:3px;flex:none}.seg button{padding:6px 14px;border-radius:999px;font-size:13px;background:transparent!important;border:0!important;box-shadow:none!important;color:#ddd}.seg button.on{background:#48484a!important;color:#fff!important}
.tg{position:relative;width:51px;height:31px;flex:none}.tg input{opacity:0;width:0;height:0}.tg i{position:absolute;inset:0;border-radius:999px;background:#39393d;transition:.2s}.tg i:before{content:'';position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.4);transition:.2s}.tg input:checked+i{background:var(--acc)}.tg input:checked+i:before{transform:translateX(20px)}
.sxv{text-align:center;color:#555;font-size:11.5px;margin-top:22px}
.tabs{position:fixed!important;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 8px);z-index:110;margin:0!important;display:grid;grid-template-columns:repeat(6,1fr)!important;gap:1px!important;padding:5px;border-radius:30px;background:rgba(44,44,46,.82);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);border:1px solid rgba(255,255,255,.1);box-shadow:0 10px 30px rgba(0,0,0,.55)}
.tabs button{display:flex!important;flex-direction:column;align-items:center;gap:2px;padding:7px 0 6px!important;border-radius:24px!important;background:transparent!important;border:0!important;box-shadow:none!important;color:#f2f2f2!important;font-size:10.5px!important;font-weight:600}
.tabs button .ico{width:24px;height:24px}.tabs button.on{background:rgba(255,255,255,.1)!important;color:var(--acc)!important}
body{padding-bottom:calc(env(safe-area-inset-bottom) + 92px)!important}
body.bedit .tabs{display:none!important}#toastb.flt{bottom:calc(env(safe-area-inset-bottom) + 86px)!important}
#acts button{position:relative}#acts .bc{position:absolute;top:4px;left:7px;font-style:normal;font-size:13px;font-weight:900;opacity:0;transition:opacity .2s}#acts .bc.on{opacity:.95}
#acts .bp{position:absolute;left:0;right:0;bottom:3px;font-size:10.5px;font-weight:600;opacity:.8;text-align:center;line-height:1}
#subm .hp{position:absolute;inset:0;opacity:.011;z-index:1;margin:0;border-radius:50%;overflow:hidden}#subm .hp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:.011}#subm.drg .hp{display:none}
#acts .hp{position:absolute;inset:0;opacity:.011;z-index:1;margin:0}#acts .hp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:.011}
.clogo{width:30px;height:30px;border-radius:7px;object-fit:contain;background:#fff;flex:none}
.clh{display:flex;align-items:center;gap:8px}.clh img{width:24px;height:24px;border-radius:5px;object-fit:contain;background:#fff}.clh span{flex:1}.clh i{width:14px;height:14px;border-radius:50%;border:1px solid #fff}.clh button{width:30px;height:30px;padding:0;border-radius:50%;font-size:13px}
.sxr.eqon{background:color-mix(in srgb,var(--acc) 14%,transparent)}.sxr.eqon small{color:var(--acc)}.eqed{width:32px;height:32px;padding:0;border-radius:50%;flex:none}
.kmini{display:flex;gap:2px}.kmini .jer{width:20px;height:24px}
.cerow{display:flex;align-items:center;gap:10px}.cerow img{width:54px;height:54px;border-radius:10px;object-fit:contain;background:#fff}
.kpick{display:flex;gap:10px}.kpick button{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px}.kpick button.sel{border-color:var(--acc)!important;box-shadow:0 0 0 2px var(--acc)}
.livb{margin-top:10px}.livec{grid-column:1/-1;justify-self:center;font-style:normal;font-size:10.5px;font-weight:800;letter-spacing:1px;background:rgba(0,0,0,.3);border-radius:999px;padding:2px 9px;margin-bottom:2px;animation:lvp 1.6s ease-in-out infinite}@keyframes lvp{50%{opacity:.45}}
.ckrow{display:flex;gap:8px;align-items:stretch;margin:2px 0 8px}.ckrow #bCambio{flex:none;width:96px;padding:6px;font-size:13px;line-height:1.2;white-space:normal}.ckrow #clkw:empty+#bCambio{flex:1;width:auto}
#clkw{flex:1;min-width:0;display:flex;align-items:center;gap:10px;margin:0;padding:8px 10px;border-radius:16px;background:#1c1c1e;border:1px solid #333}#clkw:empty{display:none}
#clkw .ckt{font:800 34px/1 'Barlow Condensed',system-ui;letter-spacing:1px;background:transparent!important;border:0!important;box-shadow:none!important;padding:0 4px;min-width:96px;text-align:left}
#clkw .cks{flex:1;min-width:0;font-size:11px;font-weight:800;letter-spacing:1.5px}
#clkw .ckb{width:72px;height:56px;padding:0;border-radius:14px;font-size:24px}
#clkw.run{border-color:#30d158}#clkw.run .ckt,#clkw.run .cks{color:#30d158}#clkw.run .ckb{background:#2c2c2e!important}
#clkw.stop{border-color:#ffd60a;background:#2b2410}#clkw.stop .ckt,#clkw.stop .cks{color:#ffd60a;animation:ckp 1.2s ease-in-out infinite}#clkw.stop .ckb{background:#30d158!important;color:#000!important;border-color:#30d158!important}
#clkw.fin{border-color:var(--acc)}#clkw.fin .ckt{color:var(--acc)}#clkw .ckb.nx{width:auto;padding:0 14px;font-size:16px;background:var(--acc)!important}
#clkw.nag{animation:ckn .5s ease-in-out 3}#nagb{position:fixed;inset:0;pointer-events:none;z-index:250;border-radius:44px;box-shadow:inset 0 0 0 6px #ffd60a,inset 0 0 40px 10px rgba(255,214,10,.55);animation:nagP 1s ease-in-out infinite}#nagb span{position:absolute;top:calc(env(safe-area-inset-top) + 6px);left:50%;transform:translateX(-50%);background:#ffd60a;color:#000;font-weight:800;font-size:13px;padding:5px 12px;border-radius:999px;white-space:nowrap}@keyframes nagP{50%{box-shadow:inset 0 0 0 3px #ffd60a,inset 0 0 18px 4px rgba(255,214,10,.25)}}@keyframes ckn{50%{transform:scale(1.04);box-shadow:0 0 0 4px #ffd60a}}@keyframes ckp{50%{opacity:.45}}
.pal{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:6px}.pal button{aspect-ratio:1;border-radius:50%;padding:0;border:2px solid #555!important}.pal button.sel{border:3px solid #fff!important;box-shadow:0 0 0 3px #30d158}
.rsh{cursor:pointer}.rshh{font-size:10.5px;color:#999;margin-top:-3px;cursor:pointer}
.rdot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle;border:1px solid rgba(255,255,255,.6)}
#kitInfo{text-align:center}.kchip{display:inline-flex;align-items:center;gap:6px;margin-top:7px;font-size:11.5px;color:#ddd;background:#2a2a2c;border-radius:999px;padding:3px 10px 3px 4px}.kchip .jer{width:18px;height:21px}
#palPop{position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.6);display:flex;align-items:flex-end}
#bMenu{visibility:hidden;width:42px;height:38px;padding:9px 9px;display:flex;flex-direction:column;justify-content:space-between;background:rgba(0,0,0,.2)!important;border:1px solid rgba(255,255,255,.35)!important;border-radius:11px;flex:none;align-self:center}#bMenu i{display:block;height:2.5px;border-radius:2px;background:#fff}
#menu{position:fixed;right:12px;top:calc(env(safe-area-inset-top) + 64px);z-index:130;background:#1c1c1e;border:1px solid #444;border-radius:14px;padding:6px;display:flex;flex-direction:column;gap:4px;min-width:250px;box-shadow:0 12px 30px rgba(0,0,0,.6);animation:subIn .18s ease-out}#menu.hide{display:none}#menu button{text-align:left;padding:13px 14px;font-size:15px;background:transparent;border:0}
#ajustes{position:fixed;inset:0;z-index:125;background:rgba(0,0,0,.6);display:flex;align-items:flex-end}#ajustes.hide{display:none}.ajc{width:100%;max-height:88vh;overflow:auto;background:#141416;border-top:1px solid #444;border-radius:20px 20px 0 0;padding:14px 14px calc(20px + env(safe-area-inset-bottom));animation:ajIn .25s ease-out}@keyframes ajIn{from{transform:translateY(40%)}}
.ajh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.ajh b{font-size:18px}.ajh button{width:38px;height:38px;padding:0;border-radius:50%}
#ajustes .lang{display:flex;width:100%}#ajustes .lang button{flex:1;padding:10px}
.gdet{margin-top:14px;border:1px solid #333;border-radius:12px;padding:8px 10px}.gdet summary{font-weight:700;cursor:pointer;padding:4px 0}
.grow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0}.grow span{font-size:14px}.grow select{width:52%;background:#2a2a2c;color:#fff;border:1px solid #444;border-radius:9px;padding:7px 8px;font-size:14px}
#subm{flex-wrap:wrap}#subm em{flex-basis:100%;text-align:center;font-size:10.5px;color:#888;font-style:normal;margin-top:2px}
#subm button{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:transform .15s}#subm button.drag{transition:none;z-index:3;box-shadow:0 8px 20px rgba(0,0,0,.6);opacity:.95}#subm .ins{position:absolute;width:4px;height:66px;margin-left:-2px;border-radius:2px;background:#30d158;box-shadow:0 0 10px #30d158;pointer-events:none;z-index:2}#subm button{transition:transform .18s ease}#subm button.placed{animation:bHit .4s}
#subm button{width:58px;height:58px;border-radius:50%;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;position:relative}
#subm button b{font-size:17px}#subm button small{font-size:13px;margin-top:2px}
#subm button.hit{animation:bHit .45s ease-out}
body.playing #marc{margin:14px 0 16px}body.playing .tinfo{margin:0 0 20px}
.top .hr{display:flex;align-items:center;gap:10px;align-self:flex-start;flex:none}.hr .lang{align-self:center}
#bCfg{display:none;height:30px;padding:0 10px;font-size:12.5px;font-weight:700;line-height:28px;border-radius:999px;color:#fff;white-space:nowrap;background:rgba(0,0,0,.25)!important;border:1px solid rgba(255,255,255,.45)!important}
body.playing #bCfg{display:block}
.lang{display:flex;align-self:flex-start;border:1px solid rgba(255,255,255,.45);border-radius:999px;overflow:hidden;flex:none}
.top .lang button{padding:3px 8px!important;font-size:10.5px!important;font-weight:700;border:0!important;border-radius:0!important;background:transparent!important;color:rgba(255,255,255,.8)!important;box-shadow:none!important}
.top .lang button.on{background:#fff!important;color:var(--acc)!important}
.mup{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:12px}
.mrow{display:flex;flex-direction:column;gap:5px}.mlab{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#999}
.mteam{display:flex;align-items:center;gap:8px;font:800 20px 'Barlow Condensed',system-ui;text-transform:uppercase;letter-spacing:1px;padding:8px 10px;border-radius:12px;background:color-mix(in srgb,var(--acc) 25%,transparent);border:1px solid color-mix(in srgb,var(--acc) 50%,transparent)}
.mteam img{width:28px;height:28px;border-radius:6px;object-fit:cover;background:#fff}
.mvs{text-align:center;font:800 14px 'Barlow Condensed',system-ui;color:#888;margin:6px 0;letter-spacing:2px}
#rival{width:100%}
.tinfo{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:-4px 0 10px}
.tinfo .q{gap:4px}.tinfo .q button{padding:6px 9px;font-size:13px;min-width:0}
.score.sb{display:grid;grid-template-columns:1fr auto 1fr;align-items:start;gap:6px;padding:12px 10px}
.sbt{display:flex;flex-direction:column;align-items:center;min-width:0;text-align:center}
.sbt span{font:800 15px 'Barlow Condensed',system-ui;letter-spacing:1px;text-transform:uppercase;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.95}
.score.sb .sbt b{font:800 52px/1 'Barlow Condensed',system-ui;margin-top:2px}
.score.sb .sbt.rv b{opacity:.8}.score.sb .sbd{font:800 34px/1 'Barlow Condensed',system-ui;opacity:.6;padding-top:26px}
#rvb{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:pointer;border-radius:12px;padding:2px 4px}
#rvb.pop{animation:pop .35s ease-out}#rvb.gdel{background:rgba(0,0,0,.25)}
.rhint{font-size:10.5px;opacity:.7;margin-top:4px;white-space:nowrap}
#tfal{font-size:13px;color:#ccc;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.06)}#tfal b.bR{color:#30d158}#tfal.bonus{background:rgba(255,214,10,.2);color:#ffd60a;border:1px solid rgba(255,214,10,.5)}
#bTM{padding:7px 12px;font-size:13px}#bTM:disabled{opacity:.4}
#toastb{margin-top:10px;max-height:0;opacity:0;overflow:hidden;border-radius:12px;background:#1f3a26;border:1px solid #30d158;color:#fff;font-size:16px;font-weight:700;text-align:center;padding:0 12px;transition:max-height .25s,opacity .25s,padding .25s}
#toastb{pointer-events:none}#toastb.flt{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 12px);z-index:115;margin:0;box-shadow:0 10px 30px rgba(0,0,0,.6)}#toastb.mal{background:#3a1f1f;border-color:#ff453a}#toastb.on{max-height:60px;opacity:1;padding:11px 12px;animation:tIn .35s ease-out}@keyframes tIn{0%{transform:scale(.92)}60%{transform:scale(1.03)}100%{transform:none}}
#pplay .grid button.hit{animation:bHit .45s ease-out}@keyframes bHit{0%{transform:scale(1)}30%{transform:scale(.9);filter:brightness(1.9);box-shadow:0 0 0 3px #30d158}65%{transform:scale(1.06)}100%{transform:scale(1)}}
#pplay .grid button.hit::after{content:'✓';position:absolute;right:8px;top:4px;font-size:16px;font-weight:900;color:#30d158;animation:chk .6s ease-out forwards}@keyframes chk{0%{opacity:0;transform:scale(.4)}30%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:translateY(-8px)}}
#pplay .grid button{position:relative}#pplay .grid button.nohit{animation:bNo .4s}@keyframes bNo{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
body.playing .top{padding:11px 12px!important;margin-bottom:8px!important}body.playing .logo{width:42px;height:39px;border-radius:9px}body.playing .tname{font-size:23px}body.playing .tcat{display:none}

body.playing .score{padding:6px 10px!important;margin-bottom:8px}body.playing .score b{font-size:28px}body.playing .q button{padding:6px 9px}
body.playing #pplay>div:first-child{margin-bottom:4px!important}
.er{display:grid;grid-template-columns:52px 1fr 1fr 40px;gap:4px;margin-bottom:4px}
.er select{background:rgba(255,255,255,.06);color:#eee;border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:8px 4px;font-size:13px;min-width:0}
.er button{padding:6px 0}
.tfil{display:grid;grid-template-columns:1fr 1.3fr 1.2fr;gap:6px;margin-bottom:10px}
.tfil select{background:rgba(255,255,255,.06);color:#eee;border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:9px 6px;font-size:13px;min-width:0}
tr.clk{cursor:pointer}tr.clk td:first-child{text-decoration:underline dotted rgba(255,255,255,.4)}
.fhd{display:flex;align-items:center;gap:12px;margin-bottom:10px}.fhd .jer{flex:none;margin:0}.fav{width:56px;height:56px;border-radius:50%;object-fit:cover}
.fnm{font:800 24px 'Barlow Condensed',system-ui;text-transform:uppercase;letter-spacing:1px}
.fch{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:6px}.fch.f3{grid-template-columns:repeat(3,1fr)}
.fch div{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:8px 4px;text-align:center}.fch b{display:block;font:800 24px 'Barlow Condensed',system-ui}.fch span{font-size:10px;color:#aaa}
#ficha h2{margin-top:14px}.chart{width:100%;height:auto;display:block}
.mprev{margin-top:12px;font-size:13px;color:#bbb;text-align:center}.mprev b{color:#fff}
.players button,.bench button{justify-content:flex-start!important;padding-top:10px!important;height:100px!important}
.players .av,.bench .av{width:46px!important;height:46px!important;margin:0 auto 5px!important;flex:none}
.nm2{display:block;width:100%;line-height:1.2;font-size:11.5px}
.nm2 b{display:block;font-weight:600;font-size:9.5px;letter-spacing:-.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.modal>div{background:rgba(30,30,32,.88)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.12);border-radius:18px!important}`;document.head.appendChild(ps)}
$('l-'+LANG).classList.add('on');
tab(curTab);gestos();rivGestos();subGestos();duelGestos();renderActs();actsGestos()}
function setLang(l){LANG=l;L=T[l];if(DB.db)DB.set('L',l).catch(()=>{});build();ajOn()}
function menuTg(e){e.stopPropagation();$('menu').classList.toggle('hide')}
function menuOff(){$('menu').classList.add('hide')}
document.addEventListener('click',e=>{const m=$('menu');if(m&&!m.classList.contains('hide')&&!e.target.closest('#menu'))menuOff()});
function ajPan(p){S.ajP=p;try{localStorage.setItem('ajP',p)}catch(_){}document.querySelectorAll('#sxMain [data-pan]').forEach(x=>x.classList.toggle('hide',x.dataset.pan!==p));document.querySelectorAll('#sxTabs button').forEach(b=>b.classList.toggle('on',b.dataset.p===p))}
function ajOn(){$('ajustes').classList.remove('hide');ajSub(0);let p='eq';try{p=localStorage.getItem('ajP')||'eq'}catch(_){}ajPan(p)}
function ajSub(n){$('sxMain').classList.toggle('hide',!!n);$('sxSub').classList.toggle('hide',n!==1);$('sxCal').classList.toggle('hide',n!==2);if(n===2)$('calb').innerHTML=calHTML();$('sxEq').classList.toggle('hide',n!==3);if(n===3)$('eqb').innerHTML=eqHTML();$('sxBack').style.display=n?'':'none';$('sxClose').style.display=n?'none':'';$('sxT').textContent=n===1?L.gShort:n===2?L.mCal:n===3?L.myTeams:L.mSettings;$('ajustes').querySelector('.sx').scrollTop=0}
let TLP=0,TLT=null;
function tabLP(){const b=$('t-partido');if(!b||b.dataset.lp)return;b.dataset.lp=1;b.addEventListener('touchstart',()=>{clearTimeout(TLT);TLT=setTimeout(()=>{TLP=1;vibra();pmOn()},450)},{passive:true});['touchend','touchmove','touchcancel'].forEach(e=>b.addEventListener(e,()=>clearTimeout(TLT),{passive:true}));b.addEventListener('contextmenu',e=>e.preventDefault())}
function pmOn(){let m=$('pmenu');if(!m){m=document.createElement('div');m.id='pmenu';document.body.appendChild(m)}m.innerHTML=`<div class="pmb" onclick="pmOff()"></div><div class="pmc"><button onclick="pmOff();tab('partido');setView('cfg');scrollTo(0,0)">⚙️ ${L.mCfgP}</button><button onclick="pmOff();tab('partido');setView('play');scrollTo(0,0)">🏀 ${L.mPlayP}</button></div>`;m.classList.remove('hide')}
function pmOff(){const m=$('pmenu');if(m)m.classList.add('hide')}
function swBack(){const aj=$('ajustes');if(aj&&!aj.classList.contains('hide')){const sub=['sxSub','sxCal','sxEq'].some(i=>$(i)&&!$(i).classList.contains('hide'));if(sub)ajSub(0);else ajOff();return true}const m=$('modal');if(m&&!m.classList.contains('hide')){cerrar();return true}if(curTab==='partido'&&S.view==='cfg'&&S.ev.length){setView('play');scrollTo(0,0);return true}return false}
(()=>{let x0=0,y0=0,on=false,el=null;addEventListener('touchstart',e=>{const t=e.touches[0];on=t.clientX<28;x0=t.clientX;y0=t.clientY;el=null;if(on){const aj=$('ajustes');el=aj&&!aj.classList.contains('hide')?aj.querySelector('.sx'):null}},{passive:true});
addEventListener('touchmove',e=>{if(!on)return;const t=e.touches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>12){on=false;if(el)el.style.transform='';return}if(el&&dx>0){el.style.transition='none';el.style.transform=`translateX(${dx}px)`}},{passive:true});
addEventListener('touchend',e=>{if(!on)return;on=false;const dx=e.changedTouches[0].clientX-x0;if(el){el.style.transition='transform .2s';if(dx>90){el.style.transform=`translateX(100%)`;setTimeout(()=>{el.style.transition='';el.style.transform='';swBack()},180)}else el.style.transform=''}else if(dx>90)swBack()},{passive:true})})();
function ajOff(){$('ajustes').classList.add('hide')}
function tab(t){curTab=t;['equipo','partido','resumen','historial','temporada'].forEach(x=>{$(x).classList.toggle('hide',x!==t);$('t-'+x).classList.toggle('on',x===t)});render()}
function cambiaD(id,v){const j=S.jug.find(x=>x.id===id);j.d=v.trim();S.jug.sort(ord);save();render()}
function addP(){const d=$('dorsal').value.trim(),n=$('nombre').value.trim();if(!n)return;S.jug.push({id:Date.now(),d,n});S.jug.sort(ord);$('dorsal').value=$('nombre').value='';save();render();$('dorsal').focus()}
function delP(id){confirmar(L.confDelP,()=>{S.jug=S.jug.filter(j=>j.id!==id);S.pista=S.pista.filter(x=>x!==id);S.ev=S.ev.filter(e=>e.p!==id);S.redo=(S.redo||[]).filter(e=>e.p!==id);save();render()})}
function fotoP(id){fsel=id;$('finput').value='';$('finput').click()}
function cargaFoto(inp){const file=inp.files[0];if(!file)return;const img=new Image();img.onload=()=>{const z=140,c=document.createElement('canvas');c.width=c.height=z;const s=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,z,z);const j=S.jug.find(x=>x.id===fsel);if(j){j.f=c.toDataURL('image/jpeg',0.7);save();render();$('plmsg').textContent=L.photoSet}URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(file)}
async function guardarPl(){$('plmsg').textContent=L.savingD;const ok=await persistir();$('plmsg').textContent=ok?L.plSaved:L.localOnly}
function vibra(){if(S.vib===false)return;try{if(navigator.vibrate&&navigator.vibrate(12))return;const l=document.createElement('label');l.ariaHidden='true';l.style.display='none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');l.appendChild(i);document.head.appendChild(l);l.click();document.head.removeChild(l)}catch(_){}}
function bfx(b,c){if(!b||!b.classList)return;b.classList.remove('hit','nohit');void b.offsetWidth;b.classList.add(c);clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove(c),600)}
function act(k,b){if(cambio){bfx(b,'nohit');flash(L.endSubsFirst);return}if(!cur||!S.pista.includes(cur)){bfx(b,'nohit');flash(L.pickPlayer);return}bfx(b,'hit');vibra();if(k==='FA'||k==='FR'||((k==='T2+'||k==='T3+')&&fiba2()))clkStop(1);else if(S.clk&&!S.clk.run&&clkOn()&&clkRem()>0&&!/^TL/.test(k))clkNag();S.ev.push(evT({p:cur,k,q:S.q}));S.redo=[];{const pn={'T2+':2,'T3+':3,'TL+':1}[k];if(pn){const id=cur;setTimeout(()=>fx(id,pn),0)}}save();render();toast(cur,k);if(k==='FA'&&st(S.ev,cur).FA===5)flash(L.foul5(S.jug.find(j=>j.id===cur).n));if(k==='FA'&&tFal()===4)flash(L.bonus);if(k==='FR'&&tFalR()===4)flash(L.bonusR)}
const isR=e=>e.p===0&&/^R[123]$/.test(e.k);
const rivP=ev=>ev.filter(isR).reduce((a,e)=>a+ +e.k[1],0);
function syncRp(){if(S.ev.some(isR))S.rp=String(rivP(S.ev))}
function rivPt(n){vibra();if(n>1&&fiba2())clkStop(1);S.ev.push(evT({p:0,k:'R'+n,q:S.q}));S.redo=[];syncRp();save();render();toast(0,'R'+n);setTimeout(()=>fx(0,n,$('rvb')),0)}
function rivQuita(){let i=-1;for(let k=S.ev.length-1;k>=0;k--)if(isR(S.ev[k])){i=k;break}if(i<0)return;const e=S.ev.splice(i,1)[0];S.rp=S.ev.some(isR)?String(rivP(S.ev)):'';save();render();flash(`${S.rival||L.noRival} −${e.k[1]}`)}
let RG=null,rtN=0,rtT=null;
function rivGestos(){const z=$('marc');if(!z)return;
z.addEventListener('pointerdown',e=>{const b=e.target.closest('#rvb');RG=b?{x:e.clientX,y:e.clientY,p:e.pointerId,el:b}:null});
z.addEventListener('pointermove',e=>{if(!RG||e.pointerId!==RG.p)return;const dy=e.clientY-RG.y;if(Math.abs(dy)>4){RG.el.style.transition='none';RG.el.style.transform=`translateY(${Math.max(-10,Math.min(50,dy))}px)`;RG.el.classList.toggle('gdel',dy>=45)}});
const fin=e=>{if(!RG||e.pointerId!==RG.p){RG=null;return}const dx=e.clientX-RG.x,dy=e.clientY-RG.y,el=RG.el;RG=null;el.style.transition='transform .25s cubic-bezier(.3,1.4,.5,1)';el.style.transform='';el.classList.remove('gdel');
if(e.type==='pointercancel')return;if(dy>=45&&dy>Math.abs(dx)*1.5){rtN=0;clearTimeout(rtT);rivQuita();return}if(Math.hypot(dx,dy)>12)return;
rtN++;clearTimeout(rtT);rtT=setTimeout(()=>{const n=Math.min(rtN,3);rtN=0;rivPt(n)},330)};
z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',fin)}
function marcador(P){const R=rivP(S.ev),rn=esc(S.rival||L.noRival),btn=`<small class="rhint">${L.rivHint}</small>`;
const us=`<div class="sbt us" onclick="verParc()"><span>${esc(TEAM)}</span><b>${P}</b></div>`,them=`<div class="sbt rv" id="rvb"><span>${rn}</span><b>${R}</b>${btn}</div>`,
dash='<div class="sbd">–</div>',lv=EQ()&&EQ().live&&!EQ().liveOff?`<em class="livec">● ${L.liveChip}<span id="gradaN">${gradaTxt()}</span></em>`:'',rc=racha(S.ev),rb=t=>rc.n>=6&&rc.t===t?`<em class="racha ${t==='U'?'rU':'rT'}">${t==='U'?'🔥':'⚠️'}${rc.n}-0</em>`:'';return lv+(S.loc==='V'?them.replace('<b>',rb('T')+'<b>')+dash+us.replace('<b>',rb('U')+'<b>'):us.replace('<b>',rb('U')+'<b>')+dash+them.replace('<b>',rb('T')+'<b>'))}
function racha(ev){let t=null,n=0;ev.forEach(e=>{let x=null,p=0;if(isR(e)){x='T';p=+e.k[1]}else if(e.p&&PTSK[e.k]){x='U';p=PTSK[e.k]}if(!x)return;if(x===t)n+=p;else{t=x;n=p}});return{t,n}}
function parc(m){const nq=Math.max(4,...m.ev.map(e=>e.q||1),m===S?S.q:0),us=[],th=[],hasR=m.ev.some(isR),jq=Math.max(m===S?S.q:0,...m.ev.map(e=>e.q||1),1);for(let q=1;q<=nq;q++){const e=m.ev.filter(x=>x.q===q);us.push(st(e,null).PTS);th.push(rivP(e))}return{nq,jq,us,th:hasR?th:null}}
function ptab(m){const P=parc(m),V=m.loc==='V',rv=esc(m.rival||L.noRival),Ta=P.us.reduce((a,b)=>a+b,0),Tb=P.th?P.th.reduce((a,b)=>a+b,0):(m.rp===''||m.rp==null?'–':m.rp);
const c=i=>!P.th||i>=P.jq?'':P.us[i]>P.th[i]?'qw':P.us[i]<P.th[i]?'ql':'';
const rowU=`<tr><th>${esc(TEAM)}</th>${P.us.map((v,i)=>`<td class="${c(i)}">${i<P.jq?v:'–'}</td>`).join('')}<td class="pt">${Ta}</td></tr>`,rowT=`<tr><th>${rv}</th>${P.us.map((_,i)=>`<td>${P.th&&i<P.jq?P.th[i]:'–'}</td>`).join('')}<td class="pt">${Tb}</td></tr>`;
let acc='';if(P.th){let x=0,y=0;acc=`<tr class="pacc"><th>${L.accL}</th>${P.us.map((u,i)=>{if(i>=P.jq)return'<td></td>';x+=u;y+=P.th[i];return`<td>${V?`${y}-${x}`:`${x}-${y}`}</td>`}).join('')}<td></td></tr>`}
return`<div class="ptab"><table><tr><th></th>${P.us.map((_,i)=>`<th>${qn(i+1)}</th>`).join('')}<th>${L.total}</th></tr>${V?rowT+rowU:rowU+rowT}${acc}</table></div>`}
function parcTxt(m){const P=parc(m);if(!P.th)return'';return P.us.slice(0,P.jq).map((u,i)=>m.loc==='V'?P.th[i]+'-'+u:u+'-'+P.th[i]).join(' · ')}
function verParc(){let o=$('parcPop');if(!o){o=document.createElement('div');o.id='parcPop';o.onclick=()=>o.remove();document.body.appendChild(o)}o.innerHTML=`<div onclick="event.stopPropagation()"><b>${L.partials}</b>${ptab(S)}<button onclick="$('parcPop').remove()">${L.close}</button></div>`}
const tFal=()=>S.ev.filter(e=>e.k==='FA'&&(S.q>=4?e.q>=4:e.q===S.q)).length;
const tFalR=()=>S.ev.filter(e=>e.k==='FR'&&(S.q>=4?e.q>=4:e.q===S.q)).length;
const tmLeft=()=>{const h=S.q<=2?[1,2]:S.q<=4?[3,4]:[5],mx=S.q<=2?2:S.q<=4?3:1;return Math.max(0,mx-S.ev.filter(e=>e.k==='TM'&&h.includes(e.q)).length)};
function tiempoMuerto(){if(!tmLeft())return;S.ev.push({p:0,k:'TM',q:S.q});S.redo=[];save();render();toast(0,'TM')}
let toastT=null;
function toast(id,k){let t=$('toastb');if(!t)return;const j=S.jug.find(x=>x.id===id);const sn=j?(j.d!==''?'#'+j.d+' ':'')+String(j.n).split(' ')[0]:'';
t.innerHTML=`<span>${k==='TM'?L.tmLog:/^R[123]$/.test(k)?esc(S.rival||L.noRival)+' +'+k[1]:esc(sn)+' · '+(L.ev[k]||k)}</span>`;t.classList.remove('on','flt');t.classList.toggle('mal',/-$/.test(k)||k==='FA');{const rr=t.parentNode.querySelector('.urow')||t;if(rr.getBoundingClientRect().bottom+60>innerHeight)t.classList.add('flt')}void t.offsetWidth;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3000)}
let WL=null;
async function wakeOn(){const want=curTab==='partido'&&S.view==='play'&&document.visibilityState==='visible';try{if(want&&!WL&&navigator.wakeLock){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}else if(!want&&WL){await WL.release();WL=null}}catch(e){WL=null}}
document.addEventListener('visibilitychange',()=>{WL=null;wakeOn()});
function undo(){const e=S.ev.pop();if(e)(S.redo=S.redo||[]).push(e);if(e&&isR(e))S.rp=S.ev.some(isR)?String(rivP(S.ev)):'';save();render()}
function redo(){const r=S.redo||[];if(!r.length)return;const e=r.pop();S.ev.push(e);if(isR(e))syncRp();save();render();if(e.k==='FA'&&st(S.ev,e.p).FA===5){const j=S.jug.find(x=>x.id===e.p);if(j)flash(L.foul5(j.n))}}
let swallowT=0,G=null,LPT=null;
function gestos(){const z=$('sel');if(!z)return;
z.addEventListener('pointerdown',e=>{if(cambio||e.pointerType==='mouse'&&e.button!==0){G=null;return}const b=e.target.closest('button[data-id]');G=b?{id:+b.dataset.id,x:e.clientX,y:e.clientY,p:e.pointerId,el:b}:null;clearTimeout(LPT);if(G&&compacto()){const g=G;LPT=setTimeout(()=>{if(G!==g)return;g.lp=true;clearTimeout(tapT);tapN=0;tapId=null;cur=g.id;document.querySelectorAll('#sel button[data-id]').forEach(b=>b.classList.toggle('on',+b.dataset.id===g.id));subOn(g.id);try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}},450)}});
const dirK=(dx,dy)=>{const ax=Math.abs(dx),ay=Math.abs(dy),g=GM();if(ay>=45&&ay>ax*1.5)return dy>0?g.d:g.u;if(ax>=45&&ax>ay*1.5)return dx>0?g.r:g.l;return null};
const gCls=k=>['FA','RE','AS','RB'].includes(k)?'g'+k:/-$/.test(k)?'gKO':'gOK';
z.addEventListener('pointermove',e=>{if(!G||e.pointerId!==G.p)return;const dx=e.clientX-G.x,dy=e.clientY-G.y,el=G.el;const ax=Math.abs(dx),ay=Math.abs(dy);if(Math.max(ax,ay)>10)clearTimeout(LPT);if(Math.max(ax,ay)>4){const c=v=>Math.max(-70,Math.min(70,v));el.style.transition='none';el.style.position='relative';el.style.zIndex=5;el.style.transform=ay>=ax?`translateY(${c(dy)}px)`:`translateX(${c(dx)}px)`;const k=dirK(dx,dy);el.classList.remove('gFA','gRE','gAS','gRB','gOK','gKO');if(k)el.classList.add(gCls(k))}});
const suelta=el=>{if(!el)return;el.style.transition='transform .25s cubic-bezier(.3,1.4,.5,1)';el.style.transform='';el.style.zIndex='';el.classList.remove('gFA','gRE','gAS','gRB','gOK','gKO')};
z.addEventListener('pointerup',e=>{clearTimeout(LPT);if(!G||e.pointerId!==G.p){G=null;return}const dx=e.clientX-G.x,dy=e.clientY-G.y,id=G.id,lp=G.lp;suelta(G.el);G=null;if(cambio||lp)return;
const k=dirK(dx,dy);if(k){anulaToques();gesto(id,k)}else if(Math.hypot(dx,dy)>22){anulaToques()}else{e.preventDefault();tocaPista(id)}});
z.addEventListener('pointercancel',()=>{clearTimeout(LPT);if(G){suelta(G.el);G=null;anulaToques()}})}
function anulaToques(){swallowT=Date.now();clearTimeout(tapT);tapN=0;tapId=null}
function falta(id){gesto(id,'FA')}
function gesto(id,k){if(!S.pista.includes(id))return;cur=id;if(PTSK[k]){anota(id,k);return}act(k);const b=document.querySelector(`#sel button[data-id="${id}"]`);if(!b)return;const r=b.getBoundingClientRect();const d=document.createElement('div');d.className='fx fxf fx'+k;d.textContent=L.gFx[k]||('+1 '+SHK[k]);d.style.left=(r.left+r.width/2)+'px';d.style.top=(r.top+r.height/2)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),2500);try{navigator.vibrate&&navigator.vibrate(25)}catch(x){}}
function flash(t){$('log').innerHTML='<div class="warn">'+esc(t)+'</div>'+$('log').innerHTML}
function st(ev,id){const s={};KEYS.forEach(k=>s[k]=0);ev.filter(e=>id==null||e.p===id).forEach(e=>{if(e.k in s)s[e.k]++});s.PTS=s['T2+']*2+s['T3+']*3+s['TL+'];s.REB=s.RE+s.RO+s.RD;return s}
const pct=(a,b)=>a+b?Math.round(a*100/(a+b))+'%':'-';
const tiro=(s,k)=>{const m=s[k+'+'],f=s[k+'-'];return`${m}/${m+f} ${pct(m,f)}`};
const fila=(n,s)=>[n,s.PTS,tiro(s,'T2'),tiro(s,'T3'),tiro(s,'TL'),s.REB,s.AS,s.RB,s.TP,s.FA,s.FR||0];
const head=ks=>ks.map(k=>L.cols[k]);
function pinta(el,ks,rows,ph){
el.innerHTML='<tr>'+ks.map(k=>VERT.includes(k)?`<th class="v">${L.cols[k]}</th>`:`<th>${SHORT[k]||L.cols[k]}</th>`).join('')+'</tr>'+rows.map((r,i)=>'<tr>'+r.map((c,ci)=>i===rows.length-1?`<td><b>${esc(c)}</b></td>`:`<td>${ci===0&&ph[i]?tav(ph[i]):''}${esc(c)}</td>`).join('')+'</tr>').join('')}
const VERT=['REB','AS','RB','TP','FA','FR','MIN'];
const SHORT={PJ:'PJ',PTS:'PTS',T2:'T2',T3:'T3',TL:'TL'};
const KM=['J','PTS','T2','T3','TL','REB','AS','RB','TP','FA','FR'];
function tablaDe(jug,ev,el,mn){const ph=jug.map(actual),hm=mn&&Object.values(mn).some(v=>v>0),ks=hm?[...KM,'MIN']:KM;const rows=ph.map(j=>{const f=fila(dn(j),st(ev,j.id));if(hm)f.push(Math.round((mn[j.id]||0)/60000));return f});const t=fila(L.total,st(ev,null));if(hm)t.push('');rows.push(t);pinta(el,ks,rows,ph);return[head(ks),...rows]}
function render(){try{tabLP()}catch(_){}
$('lista').innerHTML=S.jug.map(j=>`<div><input type="number" inputmode="numeric" placeholder="${L.num}" value="${esc(j.d)}" style="width:64px;padding:8px" onchange="cambiaD(${j.id},this.value)"><span class="info plnm">${esc(j.n)}</span><button onclick="delP(${j.id})">✕</button></div>`).join('')||`<p style="color:#888">${L.addHint}</p>`;
const ae=document.activeElement;if(ae!==$('rival'))$('rival').value=S.rival||'';$('fecha').value=S.fecha||'';
$('sel').innerHTML=S.jug.filter(j=>S.pista.includes(j.id)).map(j=>{const x=st(S.ev,j.id),f=x.FA;return`<button class="${cambio?(OUT.includes(j.id)?'sel':''):(cur===j.id?'on':'')}" data-id="${j.id}" onclick="if(cambio)tocaPista(${j.id})">${j.f?av(j):jer(j.d,1)}${nm2(j)}${f?`<span class="fb f${Math.min(f,5)}">${f}</span>`:''}<span class="ppl${x.PTS?'':' z'}"><b>${x.PTS}</b> pts</span></button>`}).join('');
$('cuartos').innerHTML=[...Array(Math.max(5,S.q)).keys()].map(i=>i+1).map(q=>`<button class="${S.q===q?'on':''}" onclick="setQ(${q})">${qn(q)}</button>`).join('');
const P=st(S.ev,null).PTS;$('marc').innerHTML=marcador(P);{const r=$('bRedo');if(r)r.disabled=!(S.redo&&S.redo.length)}{const v=S.loc==='V',d=$('dteams');if(d)d.classList.toggle('away',v);rsh();const ft=$('fechaTxt');if(ft&&S.fecha){const dt=new Date(S.fecha+'T12:00');{const t=dt.toLocaleDateString(LANG==='ca'?'ca-ES':'es-ES',{weekday:'long',day:'numeric',month:'long'});ft.textContent=t[0].toUpperCase()+t.slice(1)}}}clkDraw();{const lb=$('livebox');if(lb)lb.innerHTML=liveBox();const w=$('swC');if(w)w.checked=compacto();const v=$('swV');if(v)v.checked=S.vib!==false;const f2=$('swF2');if(f2)f2.checked=S.fiba2===true}actBadges();{const cl=$('convl');if(cl){const nc=S.noConv||[];cl.innerHTML=S.jug.map(j=>{const a=actual(j),on=!nc.includes(j.id);return`<button class="cvc${on?' on':''}" onclick="togConv(${j.id})"><b>${esc(a.d||'–')}</b>${esc(String(a.n).split(' ')[0])}</button>`}).join('');$('convN').textContent=`${S.jug.length-nc.filter(id=>S.jug.some(j=>j.id===id)).length}/${S.jug.length}`}}{const k=kitDe(S);if(JSON.stringify(k)!==JSON.stringify(KIT)){KIT=k;setTimeout(()=>render(),0)}const kc=$('kitcfg');if(kc&&!$('ajustes').classList.contains('hide'))kc.innerHTML=kitHTML()}calRender();$('gcfg').innerHTML=gCfg();$('pcfg').classList.toggle('hide',S.view==='play');$('pplay').classList.toggle('hide',S.view!=='play');{const tf=tFal(),tr=tFalR();const e=$('tfal');if(e){e.innerHTML=L.tFouls(tf)+` · ${L.rivalS}: <b class="${tr>=4?'bR':''}">${tr}</b>`;e.className=tf>=4?'bonus':''}const b=$('bTM');if(b){const n=tmLeft();b.textContent=n?L.tmBtn(n):L.tmNone;b.disabled=!n}}document.body.classList.toggle('compact',compacto());document.body.classList.toggle('playing',curTab==='partido'&&S.view==='play');wakeOn();prevM();
$('log').innerHTML=S.ev.slice(-15).reverse().map(e=>{if(e.k==='TM')return`<div>${qn(e.q)} · ${L.tmLog}</div>`;if(isR(e))return`<div>${qn(e.q)} · ${esc(S.rival||L.noRival)} +${e.k[1]}</div>`;const j=S.jug.find(x=>x.id===e.p);return`<div>${qn(e.q)} · ${j?esc(dn(j)):'?'} — ${L.ev[e.k]||e.k}</div>`}).join('');
$('titRes').textContent=`${vsT(S,S.rival||L.noRival)} · ${fmtF(S.fecha)} · ${rsT(S,P,S.rp)}`;$('rparc').innerHTML=S.ev.length?ptab(S):'';
window._rows=tablaDe(S.jug.filter(j=>esConv(S,j)).sort((a,b)=>st(S.ev,b.id).PTS-st(S.ev,a.id).PTS||ord(a,b)),S.ev,$('tabla'),S.min);renderPista();renderTemp();
$('hlist').innerHTML=H.length?H.map(m=>{const a=st(m.ev,null).PTS,b=m.rp;const c=b===''?'':(a>b?'win':a<b?'lose':'');return`<div onclick="verH(${m.id})"><span class="info"><b>${esc(vsT(m,m.rival||L.noRival))}</b><br><small>${fmtF(m.fecha)} · ${m.loc==='V'?L.away:L.home}</small></span><span class="${c}"><b>${rsT(m,a,b)}</b></span></div>`}).join(''):`<p style="color:#888">${L.noMatchesH}</p>`;
if(hSel)verH(hSel)}
function modoCambio(){cambio=!cambio;if(cambio)clkStop(1);OUT=[];IN=[];render()}
const tg=(a,id)=>{const i=a.indexOf(id);i<0?a.push(id):a.splice(i,1)};
let tapN=0,tapT=null,tapId=null;
function tocaPista(id){if(cambio){tg(OUT,id);if(IN.length&&OUT.length===IN.length){hacerCambios();return}render();return}if(Date.now()-swallowT<350)return;
if(tapId!==id)tapN=0;tapId=id;tapN++;if(tapN>=2)vibra();clearTimeout(tapT);subOff();
if(tapN===1){tapWas=subAbierto===id;cur=id;document.querySelectorAll('#sel button[data-id]').forEach(b=>b.classList.toggle('on',+b.dataset.id===id));}
if(tapN>=3){tapN=0;tapId=null;anota(id,GM().t3);return}
tapT=setTimeout(()=>{const n=tapN;tapN=0;tapId=null;if(n===2)anota(id,GM().t2);else{const so=subAbierto;render();if(so)subOn(so)}},450)}
const compacto=()=>S.compact!==false;
let subT=null;
let subAbierto=null,tapWas=false,SD=null;
const ALLK=['T2+','T3+','TL+','TL-','T2-','T3-','RE','AS','RB','TP','FA','FR'];
const SUBK={'T2+':['2','ok','✔'],'T3+':['3','ok','✔'],'TL+':['TL','ok','✔'],'T2-':['2','ko','✘'],'T3-':['3','ko','✘'],'TL-':['TL','ko','✘'],RE:['REB','',''],AS:['AST','',''],RB:['REC','',''],TP:['TAP','',''],FA:['FAL','ko',''],FR:['FR','ok','']};
const SHK={'T2+':'+2','T3+':'+3','TL+':'+1','T2-':'2✘','T3-':'3✘','TL-':'TL✘',RE:'REB',AS:'AST',RB:'REC',TP:'TAP',FA:'FAL',FR:'FR'};
const GDEF={u:'RE',d:'FA',r:'AS',l:'RB',t2:'T2+',t3:'T3+'};
const GM=()=>Object.assign({},GDEF,S.gmap||{});
function setG(slot,k){S.gmap=Object.assign(GM(),{[slot]:k});save();render()}
function resetG(){S.gmap=null;save();render()}
const PTSK={'T2+':2,'T3+':3,'TL+':1};
function subOrd(){const used=Object.values(GM()),d=ALLK.filter(k=>!used.includes(k)),o=(S.subOrd||[]).filter(k=>d.includes(k));return o.concat(d.filter(k=>!o.includes(k)))}
function subOn(id){const z=$('subm'),i=S.jug.filter(j=>S.pista.includes(j.id)).findIndex(j=>j.id===id);if(!z||i<0)return;
z.innerHTML=`<i style="left:${10+i*20}%"></i>`+subOrd().map(k=>{const[a,c,m]=SUBK[k];return`<button class="${c}" data-k="${k}"><b>${a}</b>${m?`<small>${m}</small>`:''}<label class="hp" aria-hidden="true"><input type="checkbox" switch tabindex="-1"></label></button>`}).join('')+`<em>${L.subDrag}</em>`;
z.classList.add('on');subAbierto=id;subTimer()}
function subTimer(){clearTimeout(subT);subT=setTimeout(subOff,5000)}
function subOff(){const z=$('subm');if(z)z.classList.remove('on');clearTimeout(subT);subAbierto=null}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#subm')&&!e.target.closest('#sel'))subOff()},true);
function subGestos(){const z=$('subm');if(!z)return;
z.addEventListener('pointerdown',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const bs=[...z.querySelectorAll('button[data-k]')];SD={b,k:b.dataset.k,x:e.clientX,y:e.clientY,p:e.pointerId,mv:false,bs,oi:bs.indexOf(b),cs:bs.map(o=>{const q=o.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top}}),pos:bs.indexOf(b)}});
z.addEventListener('pointermove',e=>{if(!SD||e.pointerId!==SD.p)return;const dx=e.clientX-SD.x;if(!SD.mv&&Math.abs(dx)>10){SD.mv=true;SD.b.classList.add('drag');clearTimeout(subT);try{z.setPointerCapture(e.pointerId)}catch(_){}}if(SD.mv){SD.b.style.transform=`translateX(${dx}px) scale(1.15)`;const mid=SD.cs[SD.oi].x+dx;
let pos=0;SD.cs.forEach((c,j)=>{if(j!==SD.oi&&c.x<mid)pos++});SD.pos=pos;
const ord=SD.bs.map((_,j)=>j).filter(j=>j!==SD.oi);ord.splice(pos,0,SD.oi);
ord.forEach((j,ni)=>{if(j===SD.oi)return;const o=SD.bs[j],t=SD.cs[ni],f=SD.cs[j];o.style.transform=`translate(${t.x-f.x}px,${t.y-f.y}px)`});
const ln=z.querySelector('.ins')||z.appendChild(Object.assign(document.createElement('b'),{className:'ins'})),zr=z.getBoundingClientRect(),tc=SD.cs[pos];ln.style.left=(tc.x-zr.left)+'px';ln.style.top=(tc.y-zr.top-4)+'px'}});
const fin=e=>{if(!SD||e.pointerId!==SD.p)return;const d=SD;SD=null;if(e.type==='pointercancel'){subOn(subAbierto);return}
if(!d.mv){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<14){act(d.k,d.b);setTimeout(subOff,350)}return}
const ord=d.bs.filter(o=>o!==d.b).map(o=>o.dataset.k);ord.splice(d.pos,0,d.k);S.subOrd=ord;save();
const id=subAbierto;subOn(id);const nb=z.querySelector(`button[data-k="${d.k}"]`);if(nb){nb.classList.add('placed');setTimeout(()=>nb.classList.remove('placed'),400)}};
z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',fin)}
function gCfg(){const g=GM(),sl=[['u','↑ '+L.gUp],['d','↓ '+L.gDown],['r','→ '+L.gRight],['l','← '+L.gLeft],['t2','👆👆 '+L.g2],['t3','👆👆👆 '+L.g3]];
return sl.map(([k,t])=>`<label class="grow"><span>${t}</span><select onchange="setG('${k}',this.value)">${ALLK.map(a=>`<option value="${a}"${g[k]===a?' selected':''}>${esc(L.ev[a])}</option>`).join('')}</select></label>`).join('')+`<p class="lbl">${L.gNote}</p><button style="width:100%" onclick="resetG()">${L.gReset}</button>`}
const BDEF={ord:['TL+','T3+','T2+','TL-','T3-','T2-','RE','AS','RB','TP','FA','FR'],hid:[],wide:[]};
function flow(ord,wide,hid){const pos={};let i=0;ord.filter(k=>!hid.includes(k)).forEach(k=>{const w=wide.includes(k);if(w&&i%3===2)i++;pos[k]=i;i+=w?2:1});return pos}
const BT=()=>{const c=S.btns||{},hid=(c.hid||[]).filter(k=>BDEF.ord.includes(k)),wide=(c.wide||BDEF.wide).filter(k=>BDEF.ord.includes(k));let pos=c.pos;
if(!pos){pos=flow(c.ord||BDEF.ord,wide,hid)}pos=Object.assign({},pos);hid.forEach(k=>delete pos[k]);BDEF.ord.forEach(k=>{if(!hid.includes(k)&&pos[k]==null)pos[k]=libre(pos,wide,wide.includes(k))});return{pos,hid,wide}};
function ocup(pos,wide,skip){const o={};Object.keys(pos).forEach(k=>{if(k===skip)return;o[pos[k]]=k;if(wide.includes(k))o[pos[k]+1]=k});return o}
function cabe(pos,wide,k,i,w){if(i<0)return false;if(w&&i%3===2)return false;const o=ocup(pos,wide,k);return !o[i]&&!(w&&o[i+1])}
function libre(pos,wide,w){for(let i=0;i<99;i++)if(cabe(pos,wide,null,i,w))return i;return 0}
function bLab(k){const m={'TL+':'TL ✔','T3+':'3 ✔','T2+':'2 ✔','TL-':'TL ✘','T3-':'3 ✘','T2-':'2 ✘'};return m[k]||(k==='RE'?`<span class="rbk"><b>REB</b><small>${L.btn.RE}</small></span>`:L.btn[k])}
function bCls(k){return /\+$/.test(k)?'ok':/-$/.test(k)?'ko':k==='RE'?'rbb':''}
const bEd=()=>document.body.classList.contains('bedit');
function renderActs(){const z=$('acts');if(!z)return;const b=BT(),ks=Object.keys(b.pos);let max=-1;ks.forEach(k=>{max=Math.max(max,b.pos[k]+(b.wide.includes(k)?1:0))});const rows=Math.floor(max/3)+1+(bEd()?1:0);
const o=ocup(b.pos,b.wide);let h='';if(bEd())for(let i=0;i<rows*3;i++)if(!o[i])h+=`<div class="bslot" style="grid-row:${Math.floor(i/3)+1};grid-column:${i%3+1}"></div>`;
h+=ks.map(k=>{const i=b.pos[k],w=b.wide.includes(k);return`<button class="${bCls(k)}${w?' wide':''}" data-k="${k}" style="grid-row:${Math.floor(i/3)+1};grid-column:${i%3+1}/span ${w?2:1}">${bLab(k)}<em class="bc"></em>${/\+$/.test(k)?'<small class="bp"></small>':''}<span class="bx">–</span><label class="hp" aria-hidden="true"><input type="checkbox" switch tabindex="-1"></label></button>`}).join('');
z.innerHTML=h;actBadges();
const t=$('btray');if(t)t.innerHTML=bEd()?`<div class="lbl">${L.bHidden}</div>`+(b.hid.length?b.hid.map(k=>`<button data-k="${k}" class="trk">＋ ${bLab(k)}</button>`).join(''):`<small class="lbl">${L.bNone}</small>`)+`<button class="trk rst" onclick="bReset()">↺ ${L.bReset}</button>`:''}
function actBadges(){const z=$('acts');if(!z)return;const id=cur&&S.pista.includes(cur)?cur:null,ev=id?S.ev.filter(e=>e.p===id):[];const n=k=>ev.filter(e=>e.k===k||(k==='RE'&&(e.k==='RO'||e.k==='RD'))).length;
z.querySelectorAll('button[data-k]').forEach(b=>{const k=b.dataset.k,c=b.querySelector('.bc');if(c){const v=id?n(k):0;c.textContent=v||'';c.classList.toggle('on',!!v)}const p=b.querySelector('.bp');if(p){const m=n(k),f=n(k.replace('+','-')),t=m+f;p.textContent=id&&t?`${m}/${t} · ${Math.round(m*100/t)}%`:''}})}
function setB(b){S.btns={pos:b.pos,hid:b.hid,wide:b.wide};save();renderActs()}
function bReset(){confirmar(L.bResetQ,()=>{S.btns=null;save();renderActs()})}
function bEdit(on){document.body.classList.toggle('bedit',on);let e=$('ebar');if(on&&!e){e=document.createElement('div');e.id='ebar';document.body.appendChild(e)}if(e)e.innerHTML=on?`<span>${L.bEditT}</span><button onclick="bReset()">↺ ${L.bReset}</button><button class="on" onclick="bEdit(false)">✔ ${L.done}</button>`:'';if(!on&&e)e.remove();renderActs()}
function bPersonaliza(){ajOff();if(compacto())setCompact(false);tab('partido');setView('play');setTimeout(()=>{bEdit(true);$('acts').scrollIntoView({block:'center',behavior:'smooth'})},50)}
let BD=null,lpT=null,lpDone=false;
function celda(z,x,y){const r=z.getBoundingClientRect(),cs=getComputedStyle(z),g=parseFloat(cs.columnGap)||6,cw=(r.width-2*g)/3,bt=z.querySelector('button[data-k]:not(.drag)'),rh=(bt?bt.getBoundingClientRect().height:52)+(parseFloat(cs.rowGap)||6);
const c=Math.max(0,Math.min(2,Math.floor((x-r.left)/(cw+g)))),rw=Math.max(0,Math.floor((y-r.top)/rh));return{i:rw*3+c,r,cw,g,rh}}
function actsGestos(){const z=$('acts');if(!z)return;
z.addEventListener('pointerdown',e=>{const b=e.target.closest('button[data-k]');if(!b)return;lpDone=false;
if(!bEd()){clearTimeout(lpT);b._lp=[e.clientX,e.clientY];lpT=setTimeout(()=>{lpDone=true;bEdit(true)},650);return}
if(e.target.closest('.bx')){const bt=BT(),k=b.dataset.k;bt.hid.push(k);delete bt.pos[k];setB(bt);return}
const r=b.getBoundingClientRect();BD={b,k:b.dataset.k,x:e.clientX,y:e.clientY,p:e.pointerId,mv:false,ox:e.clientX-r.left,oy:e.clientY-r.top,w:r.width,h:r.height}});
z.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('button[data-k]');if(lpT&&!BD){if(b&&b._lp&&Math.hypot(e.clientX-b._lp[0],e.clientY-b._lp[1])>10)clearTimeout(lpT)}
if(!BD||e.pointerId!==BD.p)return;if(!BD.mv){if(Math.hypot(e.clientX-BD.x,e.clientY-BD.y)<8)return;BD.mv=true;try{z.setPointerCapture(e.pointerId)}catch(_){}
const ind=document.createElement('div');ind.className='bind';z.appendChild(ind);BD.ind=ind;Object.assign(BD.b.style,{position:'fixed',width:BD.w+'px',height:BD.h+'px',zIndex:200,pointerEvents:'none',gridRow:'',gridColumn:''});BD.b.classList.add('drag')}
BD.b.style.left=(e.clientX-BD.ox)+'px';BD.b.style.top=(e.clientY-BD.oy)+'px';
const bt=BT(),w=bt.wide.includes(BD.k);let c=celda(z,e.clientX-BD.ox+BD.w/2/(w?2:1),e.clientY-BD.oy+BD.h/2);let i=c.i;if(w&&i%3===2)i--;
const o=ocup(bt.pos,bt.wide,BD.k),occ=o[i]||(w&&o[i+1]),sw=occ&&!w&&!bt.wide.includes(occ);BD.t=i;BD.ok=!occ||sw;BD.sw=sw?occ:null;
Object.assign(BD.ind.style,{gridRow:Math.floor(i/3)+1,gridColumn:`${i%3+1}/span ${w?2:1}`});BD.ind.classList.toggle('no',!BD.ok);BD.ind.classList.toggle('swp2',!!sw)});
const fin=e=>{if(e.type==='pointerup')clearTimeout(lpT);if(!BD||e.pointerId!==BD.p)return;const d=BD;BD=null;if(!d.mv)return;
const bt=BT();if(e.type!=='pointercancel'&&d.ok&&d.t!=null){const old=bt.pos[d.k];if(d.sw)bt.pos[d.sw]=old;bt.pos[d.k]=d.t;setB(bt)}else renderActs()};
z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',fin);z.addEventListener('contextmenu',e=>e.preventDefault());
z.addEventListener('click',e=>{if(e.target.tagName==='LABEL')return;const b=e.target.closest('button[data-k]');if(!b)return;if(lpDone){lpDone=false;return}if(!bEd()){act(b.dataset.k,b);return}const now=Date.now(),k=b.dataset.k;if(!(z._lt&&z._lk===k&&now-z._lt<350)){z._lt=now;z._lk=k;return}z._lt=0;
const bt=BT();if(bt.wide.includes(k))bt.wide=bt.wide.filter(x=>x!==k);else{if(!cabe(bt.pos,bt.wide,k,bt.pos[k],true)){bfx(b,'nohit');return}bt.wide=bt.wide.concat(k)}setB(bt)});
const t=$('btray');if(t)t.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const bt=BT(),k=b.dataset.k;bt.hid=bt.hid.filter(x=>x!==k);bt.pos[k]=libre(bt.pos,bt.wide,bt.wide.includes(k));setB(bt)})}
const hoyS=()=>hoy();
function calSort(){return (S.cal||[]).slice().sort((a,b)=>(a.fecha+(a.hora||'')).localeCompare(b.fecha+(b.hora||'')))}
function calProx(){const h=hoyS();return calSort().find(c=>!c.hid&&c.fecha>=h)}
function fCorta(f,h){const d=new Date(f+'T12:00');const t=d.toLocaleDateString(LANG==='ca'?'ca-ES':'es-ES',{weekday:'short',day:'numeric',month:'short'});return t+(h?' · '+h:'')}
function diasA(f){return Math.round((new Date(f+'T12:00')-new Date(hoyS()+'T12:00'))/864e5)}
function cuando(f){const d=diasA(f);return d===0?L.today:d===1?L.tomorrow:L.inDays(d)}
function calRender(){const p=calProx(),a=$('aviso'),pc=$('proxc');
if(a){const playing=curTab==='partido'&&S.view==='play';a.innerHTML=p&&diasA(p.fecha)<=3&&!playing?`<div class="avb" onclick="calOn()">📅 <b>${cuando(p.fecha)}${p.hora?' '+esc(p.hora):''}</b> · ${esc(p.rival)} ${p.loc==='V'?'🚌':'🏠'}${p.lugar?' · '+esc(p.lugar):''}</div>`:''}
if(pc){pc.innerHTML=p&&!S.ev.length&&S.calId!==p.id?`<div class="proxc"><span>📅 ${L.next}: <b>${esc(p.rival)}</b> · ${fCorta(p.fecha,p.hora)} · ${p.loc==='V'?'🚌':'🏠'}</span><button class="on" onclick="calUsar(${p.id})">${L.use}</button></div>`:''}
const b=$('calb');if(b&&!$('sxCal').classList.contains('hide')&&!$('calf').innerHTML)b.innerHTML=calHTML()}
function calHTML(){const h=hoyS(),l=calSort(),pr=calProx();
const row=c=>{const m=c.hid&&H.find(x=>x.id===c.hid);let res='';if(m){const a=st(m.ev,null).PTS,b=m.rp;res=`<span class="cres ${b===''||b==null?'':a>b?'w':a<b?'l':''}">✔ ${m.loc==='V'?b+'-'+a:a+'-'+b}</span>`}
return`<div class="crow${pr&&c.id===pr.id?' cnext':''}${c.hid||c.fecha<h?' cpast':''}"><div class="cdate"><b>${fCorta(c.fecha,c.hora)}</b>${c.lugar?`<small>${esc(c.lugar)}</small>`:''}</div><div class="criv">${c.loc==='V'?'🚌':'🏠'} ${esc(c.rival)}${res}</div><div class="cact">${!c.hid?`<button onclick="calUsar(${c.id})" title="${L.use}">▶</button>`:''}<button onclick="calEdit(${c.id})">✎</button></div></div>`};
return`<div class="sxs" style="margin-top:10px"><div class="sxr" onclick="calEdit(0)">${ICO.cal}<div class="sxt"><b style="color:var(--acc)">＋ ${L.calAdd}</b><small>${L.calD}</small></div></div></div><div id="calf"></div><div class="sxg">${L.mCal}</div><div class="sxs">${l.length?l.map(row).join(''):`<p class="lbl" style="text-align:center;margin:18px 0">${L.calEmpty}</p>`}</div>`}
function calOn(){$('ajustes').classList.remove('hide');ajSub(2)}
function calOff(){ajOff()}
let CF={loc:'L'};
function cfTeams(){const rv=$('cfR')?$('cfR').value:CF.rival||'';CF.rival=rv;const us=`<div class="cfus"><img src="${LOGO}" alt=""><b>${esc(TEAM)}</b></div>`,them=`<input id="cfR" placeholder="${L.rivalPh}" value="${esc(rv)}">`;
$('cfTm').innerHTML=`<div class="cfrow"><span class="cft">🏠 ${L.homeS}</span>${CF.loc==='L'?us:them}</div><button class="cfsw" onclick="CF.rival=$('cfR').value;CF.loc=CF.loc==='L'?'V':'L';cfTeams()">⇅ ${L.swapLV}</button><div class="cfrow"><span class="cft">🚌 ${L.awayS}</span>${CF.loc==='V'?us:them}</div>`}
function calEdit(id){const c=(S.cal||[]).find(x=>x.id===id)||{id:0,rival:'',fecha:hoyS(),hora:'',loc:'L',lugar:''};CF={loc:c.loc||'L',rival:c.rival};
$('calf').innerHTML=`<div class="cform"><div id="cfTm"></div>
<div class="row"><label class="cfl"><span>${L.dateL}</span><input id="cfF" type="date" value="${c.fecha}"></label><label class="cfl"><span>${L.timeL}</span><input id="cfH" type="time" value="${c.hora||''}"></label></div>
<label class="cfl"><span>${L.placeL}</span><input id="cfP" placeholder="${L.placePh}" value="${esc(c.lugar||'')}"></label>
<div class="grid" style="grid-template-columns:${id?'1fr 1fr':'1fr'}">${id?`<button class="kx" onclick="calDel(${id})">🗑 ${L.del}</button>`:''}<button class="ok" onclick="calSave(${id})">✔ ${L.save}</button></div></div>`;cfTeams();$('calf').scrollIntoView({block:'start',behavior:'smooth'})}
function calSave(id){const rv=$('cfR').value.trim(),f=$('cfF').value;if(!rv||!f){flash(L.needRival);return}S.cal=S.cal||[];let c=S.cal.find(x=>x.id===id);if(!c){c={id:Date.now()};S.cal.push(c)}
Object.assign(c,{rival:rv,fecha:f,hora:$('cfH').value,loc:CF.loc,lugar:$('cfP').value.trim()});save();$('calf').innerHTML='';$('calb').innerHTML=calHTML();render()}
function calDel(id){confirmar(L.calDelQ,()=>{S.cal=(S.cal||[]).filter(x=>x.id!==id);save();$('calb').innerHTML=calHTML();render()})}
function calUsar(id){const c=(S.cal||[]).find(x=>x.id===id);if(!c)return;const go=()=>{S.rival=c.rival;S.fecha=c.fecha;S.loc=c.loc;S.calId=c.id;save();calOff();tab('partido');setView('cfg');render()};
if(S.ev.length&&S.calId!==id){ajOff();confirmar(L.calUseQ,go)}else go()}
const PAL=['#D7141A','#7A1022','#FF7A00','#FFD60A','#1E9E4A','#5AC8FA','#1E5BD7','#7D3CC8','#FF5FA2','#141414','#ffffff','#8E8E93'];
const KDEF={L:{b:'#D7141A',t:'#ffffff',n:'#ffffff'},V:{b:'#D7141A',t:'#ffffff',n:'#ffffff'}};
const kitsDe=e=>{const c=e&&CL.clubs.find(x=>x.id===e.club),base=c&&c.id!=='c1'?{b:c.acc,t:'#ffffff',n:'#ffffff'}:KDEF.L;return{L:Object.assign({},base,((e&&e.kits)||{}).L),V:Object.assign({},base,((e&&e.kits)||{}).V)}};const kits=()=>kitsDe(EQ());
function kitDe(m){return kits()[m&&m.loc==='V'?'V':'L']}
function setKit(w,part,c){S.kits=kits();S.kits[w][part]=c;save();KIT=kitDe(S);build();ajOn()}
function kitHTML(){const K=kits(),prev=KIT;const blk=w=>{KIT=K[w];const pv=jer('23',1);KIT=prev;
return`<div class="kblk"><div class="kprev">${pv}<b>${w==='L'?'🏠 '+L.kitHome:'🚌 '+L.kitAway}</b></div>${[['b',L.kBody],['t',L.kTrim],['n',L.kNum]].map(([pt,lb])=>`<div class="krow"><span>${lb}</span><div class="kdots">${PAL.map(c=>`<button style="background:${c}" class="${K[w][pt].toLowerCase()===c.toLowerCase()?'sel':''}" onclick="setKit('${w}','${pt}','${c}')"></button>`).join('')}</div></div>`).join('')}</div>`};
return blk('L')+blk('V')+`<button style="width:100%;margin-top:6px" onclick="S.kits=null;save();KIT=kitDe(S);build();ajOn()">↺ ${L.bReset}</button>`}
function togConv(id){S.noConv=S.noConv||[];if(S.noConv.includes(id))S.noConv=S.noConv.filter(x=>x!==id);else{S.noConv.push(id);S.pista=S.pista.filter(x=>x!==id);if(cur===id)cur=null}save();render()}
const EQ=()=>CL.equipos.find(e=>e.id===CL.activo)||CL.equipos[0];
const CLB=(e)=>CL.clubs.find(c=>c.id===(e||EQ()).club)||CL.clubs[0];
const CAT=()=>EQ()?EQ().cat:L.cat;
const ACC=()=>(CLB()&&CLB().acc)||'#D7141A';
function logoDe(c){if(!c)return'icon.svg';if(c.logo)return c.logo;const ini=(c.nombre||'?').replace(/^(CB|CE|UE|AE|Club|Bàsquet|Basket|Básquet)\s+/i,'').split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();return'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='18' fill='${c.acc}'/><circle cx='50' cy='50' r='40' fill='none' stroke='#fff' stroke-width='5'/><text x='50' y='63' font-family='Arial Black,Arial' font-weight='900' font-size='36' fill='#fff' text-anchor='middle'>${ini}</text></svg>`)}
function aplicaClub(){const c=CLB();TEAM=c?c.nombre:L.myTeam;LOGO=logoDe(c);document.documentElement.style.setProperty('--acc',ACC());KIT=kitDe(S)}
async function guardaCL(){try{await DB.set('CL',cl(CL))}catch(e){}}
const PREFS=['compact','subOrd','btns','gmap','vib','fiba2'];
async function activaEq(id){if(id===CL.activo){ajOff();return}if(CL.activo)await persistir();const pr={};PREFS.forEach(k=>pr[k]=S[k]);CL.activo=id;await guardaCL();
const s0=await DB.get('S:'+id);S=Object.assign({jug:[],ev:[],q:1,pista:[],jugaron:[],rival:'',fecha:hoy(),rp:'',loc:'L',view:'cfg',redo:[]},s0||{});PREFS.forEach(k=>{if(S[k]===undefined)S[k]=pr[k]});H=(await DB.get('H:'+id))||[];H.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
cur=null;hSel=null;OUT=[];IN=[];cambio=S.pista.length<5&&S.jug.length>0;aplicaClub();curTab=S.jug.length?'partido':'equipo';build();flash(`${TEAM} · ${CAT()}`)}
function eqHTML(){let h='';CL.clubs.forEach(c=>{const eqs=CL.equipos.filter(e=>e.club===c.id);
h+=`<div class="sxg clh"><img src="${logoDe(c)}" alt=""><span>${esc(c.nombre)}</span><i style="background:${c.acc}"></i><button onclick="clubEdit('${c.id}')">✎</button></div><div class="sxs">`+eqs.map(e=>`<div class="sxr${e.id===CL.activo?' eqon':''}" onclick="activaEq('${e.id}')">${ICO.users}<div class="sxt"><b>${esc(e.cat)}</b><small>${e.id===CL.activo?L.eqActive:L.eqTap}</small></div>${kitMini(e)}<button class="eqed" onclick="event.stopPropagation();eqEdit('${e.id}')">✎</button></div>`).join('')+`<div class="sxr" onclick="eqEdit('',${JSON.stringify(c.id).replace(/"/g,"'")})"><span class="ico" style="text-align:center;color:var(--acc);font-size:22px">＋</span><div class="sxt"><b style="color:var(--acc)">${L.newEq}</b></div></div></div>`});
return`<div id="eqf"></div>`+h+`<div class="sxs" style="margin-top:18px"><div class="sxr" onclick="clubEdit('')"><span class="ico" style="text-align:center;color:var(--acc);font-size:22px">＋</span><div class="sxt"><b style="color:var(--acc)">${L.newClub}</b><small>${L.newClubD}</small></div></div></div>`}
function kitMini(e){const K=kitsDe(e),prev=KIT;KIT=K.L;const a=jer('');KIT=K.V;const b=jer('');KIT=prev;return`<span class="kmini">${a}${b}</span>`}
function clubEdit(id){const c=CL.clubs.find(x=>x.id===id)||{id:'',nombre:'',logo:null,acc:'#1E5BD7'};window._CE=cl(c);
$('eqf').innerHTML=`<div class="cform"><b>${id?L.editClub:L.newClub}</b><label class="cfl"><span>${L.clubName}</span><input id="ceN" value="${esc(c.nombre)}" placeholder="${L.clubName}"></label>
<div class="cerow"><img id="ceL" src="${c.id?logoDe(c):'icon.svg'}" alt=""><button onclick="$('ceF').click()">${L.clubLogo}</button><input type="file" id="ceF" accept="image/*" class="hide" onchange="ceLogo(this)"></div>
<span class="cfl"><span>${L.clubColor}</span></span><div class="kdots">${PAL.map(x=>`<button style="background:${x}" class="${c.acc.toLowerCase()===x.toLowerCase()?'sel':''}" onclick="_CE.acc='${x}';this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('sel'));this.classList.add('sel')"></button>`).join('')}</div>
<div class="grid" style="grid-template-columns:${id&&CL.clubs.length>1?'1fr 1fr':'1fr'}">${id&&CL.clubs.length>1?`<button class="kx" onclick="clubDel('${id}')">🗑 ${L.del}</button>`:''}<button class="ok" onclick="clubSave()">✔ ${L.save}</button></div></div>`;$('eqf').scrollIntoView({block:'start',behavior:'smooth'})}
function ceLogo(inp){const f=inp.files[0];if(!f)return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=160,k=Math.min(z/im.width,z/im.height);c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);_CE.logo=c.toDataURL('image/png');$('ceL').src=_CE.logo;URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f)}
async function clubSave(){const n=$('ceN').value.trim();if(!n){flash(L.clubName);return}_CE.nombre=n;if(_CE.id){const c=CL.clubs.find(x=>x.id===_CE.id);Object.assign(c,_CE)}else{_CE.id='c'+Date.now();CL.clubs.push(_CE);CL.equipos.push({id:'e'+Date.now(),club:_CE.id,cat:L.newEqDef,kits:null})}await guardaCL();aplicaClub();build();ajOn();ajSub(3)}
function clubDel(id){confirmar(L.clubDelQ,async()=>{const eqs=CL.equipos.filter(e=>e.club===id).map(e=>e.id);if(eqs.includes(CL.activo)){flash(L.cantDelActive);return}CL.clubs=CL.clubs.filter(c=>c.id!==id);CL.equipos=CL.equipos.filter(e=>e.club!==id);await guardaCL();ajSub(3)})}
let EK=null;
function eqEdit(id,club){const e=CL.equipos.find(x=>x.id===id)||{id:'',club,cat:'',kits:null};EK={id:e.id,club:e.club,cat:e.cat,kits:kitsDe(e),w:'L'};eqForm()}
function eqForm(){const prev=KIT;KIT=EK.kits.L;const a=jer('23',1);KIT=EK.kits.V;const b=jer('23',1);KIT=prev;const K=EK.kits[EK.w];
$('eqf').innerHTML=`<div class="cform"><b>${EK.id?L.editEq:L.newEq}</b><label class="cfl"><span>${L.eqCat}</span><input id="eqC" value="${esc(EK.cat)}" placeholder="${L.newEqDef}"></label>
<span class="cfl"><span>${L.kitsL}</span></span><div class="kpick"><button class="${EK.w==='L'?'sel':''}" onclick="EK.cat=$('eqC').value;EK.w='L';eqForm()">${a}<small>🏠 ${L.kitHome}</small></button><button class="${EK.w==='V'?'sel':''}" onclick="EK.cat=$('eqC').value;EK.w='V';eqForm()">${b}<small>🚌 ${L.kitAway}</small></button></div>
${[['b',L.kBody],['t',L.kTrim],['n',L.kNum]].map(([pt,lb])=>`<div class="krow"><span>${lb}</span><div class="kdots">${PAL.map(c=>`<button style="background:${c}" class="${K[pt].toLowerCase()===c.toLowerCase()?'sel':''}" onclick="EK.cat=$('eqC').value;EK.kits[EK.w].${pt}='${c}';eqForm()"></button>`).join('')}</div></div>`).join('')}
<div class="grid" style="grid-template-columns:${EK.id&&EK.id!==CL.activo?'1fr 1fr':'1fr'}">${EK.id&&EK.id!==CL.activo?`<button class="kx" onclick="eqDel('${EK.id}')">🗑 ${L.del}</button>`:''}<button class="ok" onclick="eqSave()">✔ ${L.save}</button></div></div>`}
async function eqSave(){const c=$('eqC').value.trim()||L.newEqDef;if(EK.id){const e=CL.equipos.find(x=>x.id===EK.id);e.cat=c;e.kits=EK.kits}else CL.equipos.push({id:'e'+Date.now(),club:EK.club,cat:c,kits:EK.kits});await guardaCL();aplicaClub();build();ajOn();ajSub(3)}
function eqDel(id){confirmar(L.eqDelQ,async()=>{CL.equipos=CL.equipos.filter(e=>e.id!==id);await guardaCL();try{await DB.set('S:'+id,null);await DB.set('H:'+id,null)}catch(e){}ajSub(3)})}
const LIVEURL=()=>location.href.replace(/[#?].*$/,'').replace(/index\.html$/,'').replace(/\/?$/,'/')+'live.html#'+EQ().live;
let LT=null,LQ=null;
function liveMsg(fin){const P=parc(S),a=st(S.ev,null).PTS,b=rivP(S.ev);const c=CLB();return{v:1,t:TEAM,c:CAT(),r:S.rival||'',l:S.loc||'L',a,b,q:S.q,p:P.us.slice(0,P.jq).map((u,i)=>[u,P.th?P.th[i]:null]),hr:!!P.th,lg:LANG,ac:ACC(),f:fin?1:0,fe:S.fecha,ts:Date.now(),ck:clkOn()&&S.clk?[clkRem(),S.clk.run?1:0]:null,ra:(()=>{const x=racha(S.ev);return x.n>=6?[x.n,x.t==='U'?1:0]:null})(),...liveStats()}}
let LLG=null,LLS=null;function liveLogo(){const c=CLB();if(!c||!c.logo)return'';if(LLS===c.logo)return LLG;LLS=c.logo;LLG='';const im=new Image();im.onload=()=>{for(const z of[64,48,36]){const cv=document.createElement('canvas'),k=Math.min(z/im.width,z/im.height);cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);const d=cv.toDataURL('image/jpeg',.7);if(d.length<2600){LLG=d;break}}};im.src=c.logo;return LLG}
function livePub(fin){const e=EQ();if(!e||!e.live||e.liveOff)return;if(!fin&&!S.ev.length&&S.view!=='play')return;const m=liveMsg(fin);LQ=m;clearTimeout(LT);LT=setTimeout(liveSend,fin&&Date.now()>=LBLK?0:Math.max(700,LS+LMIN-Date.now(),LBLK-Date.now()));FQ=m;clearTimeout(FT);FT=setTimeout(fbSend,fin?0:Math.max(500,FS+1200-Date.now()))}
let LS=0,LBLK=0;const LMIN=30000;
const FB='https://marcadorbasket-f0345-default-rtdb.europe-west1.firebasedatabase.app';let FQ=null,FT=null,FS=0;
function fbSend(){if(!FQ)return;const e=EQ();if(!e||!e.live)return;const m={...FQ},mm=FQ;FS=Date.now();const li=liveLogo();if(li&&JSON.stringify(m).length+li.length<7800)m.li=li;fetch(FB+'/live/'+e.live+'/m.json',{method:'PUT',body:JSON.stringify(JSON.stringify(m)),keepalive:true}).then(r=>{if(r.ok){if(FQ===mm)FQ=null;liveOK=Date.now();const d=$('liveSt');if(d)d.textContent=L.liveSent}else{clearTimeout(FT);FT=setTimeout(fbSend,5000)}}).catch(()=>{const d=$('liveSt');if(d)d.textContent=L.liveWait;clearTimeout(FT);FT=setTimeout(fbSend,5000)})}
let LPN=0;
function lNom(j){const e=EQ(),f=e.liveNames||'ini',p=String(j.n||'').trim().split(/\s+/);if(f==='num')return j.d!==''&&j.d!=null?'#'+j.d:'—';if(f==='full')return j.n;return p[0]+(p[1]?' '+p[1][0].toUpperCase()+'.':'')}
function liveStats(){const e=EQ();if(!e.liveStats)return{};const js=S.jug.filter(j=>esConv(S,j)&&(S.jugaron.includes(j.id)||S.pista.includes(j.id)||S.ev.some(x=>x.p===j.id)));
const bx=js.map(j=>{const x=st(S.ev,j.id),c=k=>S.ev.filter(v=>v.p===j.id&&v.k===k).length;return[String(j.d??''),lNom(j),x.PTS,c('T2+'),c('T2+')+c('T2-'),c('T3+'),c('T3+')+c('T3-'),c('TL+'),c('TL+')+c('TL-'),x.REB,x.AS,x.RB,x.TP,x.FA,S.pista.includes(j.id)?1:0,x.FR||0,Math.round(((S.min||{})[j.id]||0)/60000)]}).sort((a,b)=>b[2]-a[2]);
const dn={};S.jug.forEach(j=>dn[j.id]=[String(j.d??''),lNom(j)]);const al=[];const sb=(S.subs||[]).filter(x=>x.at<=S.ev.length);let si=0;S.ev.forEach((v,ix)=>{while(si<sb.length&&sb[si].at<=ix)al.push({s:sb[si++]});al.push(v)});while(si<sb.length)al.push({s:sb[si++]});const lg=al.filter(v=>v.k!=='TM').slice(-14).reverse().map(v=>(v.s?[v.s.q,'S',...(dn[v.s.i]||['','']),...(dn[v.s.o]||['',''])]:v.p===0?[v.q,'R',v.k]:[v.q,...(dn[v.p]||['',''] ),v.k]).concat((v.s||v).t!=null?[(v.s||v).t]:[]));return{bx,lg2:lg}}
let GES=null,GTOP='';const GID={},PID={};
function gradaTxt(){const t=Date.now();let n=0,w=0;for(const k in GID){if(t-GID[k]<120000)n++;else delete GID[k]}for(const k in PID){if(t-PID[k]<75000)w++;else delete PID[k]}return(w?` · 👀 ${w}`:'')+(n?` · 🔥 ${n}`:'')}
function gradaSub(){const e=EQ(),tp=e&&e.live&&!e.liveOff?e.live:'';if(tp===GTOP)return;if(GES){try{GES.close()}catch(_){}GES=null}GTOP=tp;if(!tp||typeof EventSource==='undefined')return;const base=FB+'/live/'+tp;
['g','p'].forEach(x=>fetch(base+'/'+x+'.json?shallow=true').then(r=>r.json()).then(k=>{if(k&&typeof k==='object'){const z={};Object.keys(k).forEach(y=>z[y]=null);if(Object.keys(z).length)fetch(base+'/'+x+'.json',{method:'PATCH',body:JSON.stringify(z)}).catch(()=>{})}}).catch(()=>{}));
try{GES=new EventSource(base+'.json');GES.addEventListener('put',ev=>{try{const o=JSON.parse(ev.data),p=o.path||'/',d=o.data,now=Date.now();if(p.startsWith('/g/')&&typeof d==='string'){const m=JSON.parse(d);if(m&&m.id)GID[String(m.id).slice(0,16)]=now}else if(p.startsWith('/p/')&&typeof d==='number')PID[p.slice(3,19)]=now;const g=$('gradaN');if(g)g.textContent=gradaTxt()}catch(_){}})}catch(_){}}
setInterval(()=>{try{gradaSub();const g=$('gradaN');if(g)g.textContent=gradaTxt()}catch(_){}},5000);
function liveSend(){if(!LQ)return;const m={...LQ},e=EQ();if(m.lg2)m.lg2=m.lg2.slice();while(JSON.stringify(m).length>3800&&m.lg2&&m.lg2.length>4)m.lg2.pop();if(JSON.stringify(m).length>3800&&m.bx)m.bx=m.bx.map(b=>{const c=b.slice();c[1]=String(c[1]).split(' ')[0];return c});if(JSON.stringify(m).length>3800&&m.lg2)m.lg2=m.lg2.map(x=>x.map(y=>typeof y==='string'&&y.length>12?y.split(' ')[0]:y));LPN++;const li=liveLogo(),body0=JSON.stringify(m);if(li&&body0.length+li.length<3900)m.li=li;else if(li&&(LPN%12===1))fetch('https://ntfy.sh/'+e.live,{method:'POST',body:JSON.stringify({v:1,k:'logo',li,ts:m.ts}),keepalive:true}).catch(()=>{});
const mm=LQ;LS=Date.now();const rt=ms=>{clearTimeout(LT);LT=setTimeout(liveSend,ms)};fetch('https://ntfy.sh/'+e.live,{method:'POST',body:JSON.stringify(m),keepalive:true}).then(r=>{if(r.ok){if(LQ===mm)LQ=null;liveOK=Date.now();const d=$('liveSt');if(d)d.textContent=L.liveSent;return}if(r.status===429){const ra=+(r.headers.get('Retry-After')||0);const w=Math.min(600,Math.max(30,ra||60))*1000;LBLK=Date.now()+w;const d=$('liveSt');rt(w)}else rt(15000)}).catch(()=>{const d=$('liveSt');if(d)d.textContent=L.liveWait;rt(15000)})}
let liveOK=0;addEventListener('online',()=>{liveSend();fbSend()});
async function liveTog(on){const e=EQ();if(on&&!e.live){const a=new Uint8Array(12);crypto.getRandomValues(a);e.live='bsp-'+[...a].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,20)}e.liveOff=!on;await guardaCL();render();if(on){livePub();liveSend();fbSend()}}
async function liveShare(){const u=LIVEURL(),t=`🏀 ${TEAM} · ${CAT()} — ${L.liveShareT}`;try{if(navigator.share){await navigator.share({title:t,text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(u);flash(L.copied)}catch(e){prompt('',u)}}
function liveNew(){confirmar(L.liveNewQ,async()=>{EQ().live=null;await liveTog(true)})}
function liveBox(){const e=EQ(),on=!!(e&&e.live&&!e.liveOff);return`<div class="sxs livb"><div class="sxr">${ICO.live}<div class="sxt"><b>${L.liveT}</b><small>${L.liveD}</small></div><label class="tg"><input type="checkbox" ${on?'checked':''} onchange="liveTog(this.checked)"><i></i></label></div>${on?`<div class="sxr" onclick="liveShare()">${ICO.up}<div class="sxt"><b style="color:var(--acc)">${L.liveShare}</b><small id="liveSt">${L.liveLinkD}</small></div><span class="chev">›</span></div><div class="sxr">${ICO.users}<div class="sxt"><b>${L.liveSt}</b><small>${L.liveStD}</small></div><label class="tg"><input type="checkbox" ${e.liveStats?'checked':''} onchange="liveOpt('liveStats',this.checked)"><i></i></label></div>${e.liveStats?`<div class="sxr"><span class="ico"></span><div class="sxt"><b>${L.liveNm}</b></div><div class="seg">${[['ini',L.lnIni],['full',L.lnFull],['num','#']].map(([k,t])=>`<button class="${(e.liveNames||'ini')===k?'on':''}" onclick="liveOpt('liveNames','${k}')">${t}</button>`).join('')}</div></div>`:''}<div class="sxr" onclick="liveNew()"><span class="ico"></span><div class="sxt"><small>${L.liveNew}</small></div></div>`:''}</div>`}
async function liveOpt(k,v){EQ()[k]=v;await guardaCL();render();livePub();liveSend()}
const evT=o=>{if(clkOn()&&S.clk&&S.clk.q===S.q)o.t=Math.round(clkRem()/1000);return o};const fiba2=()=>S.fiba2===true&&clkOn()&&S.q>=4&&S.clk&&clkRem()<=120000;const clkOn=()=>!EQ()||EQ().clock!==false;
const qLen=q=>((q||S.q)>=5?(EQ().otMin||5):(EQ().qMin||10))*60000;
function clkInit(){if(!S.clk)S.clk={ms:qLen(),run:false,t0:0,q:S.q};if(S.clk.q!==S.q){S.clk={ms:qLen(),run:false,t0:0,q:S.q}}S.min=S.min||{}}
function clkRem(){const c=S.clk;if(!c)return qLen();return Math.max(0,c.run?c.ms-(Date.now()-c.t0):c.ms)}
let MT=0;
function minAcc(){if(!S.clk||!S.clk.run){MT=0;return}const n=Date.now();if(MT){const d=n-MT;S.min=S.min||{};S.pista.forEach(id=>S.min[id]=(S.min[id]||0)+d)}MT=n}
function clkStart(){if(S.pista.length<5){flash(L.pick5);return}return clkStart0(...arguments)}
function clkStart0(){nagOn(0);clkInit();if(clkRem()<=0)return;minAcc();S.clk.t0=Date.now();S.clk.run=true;MT=Date.now();vibra();save();clkDraw()}
function clkStop(auto){if(!S.clk||!S.clk.run)return;minAcc();MT=0;S.clk.ms=clkRem();S.clk.run=false;save();clkDraw();if(auto)flash(L.clkAuto)}
function clkTog(){S.clk&&S.clk.run?clkStop():clkStart()}
function nagOn(on){let d=$('nagb');if(on&&!d){d=document.createElement('div');d.id='nagb';d.innerHTML='<span>⏸ '+L.clkNagB+'</span>';document.body.appendChild(d)}if(!on&&d)d.remove()}
function clkNag(){nagOn(1);const w=$('clkw');if(w){w.classList.remove('nag');void w.offsetWidth;w.classList.add('nag')}flash(L.clkNag)}
function clkEdit(){const v=prompt(L.clkEditQ,fmtClk(clkRem()));if(!v)return;const m=v.match(/^(\d{1,2})(?:[:.,](\d{1,2}))?$/);if(!m)return;clkInit();const ms=Math.min(qLen(),(+m[1]*60+(+(m[2]||0)))*1000);if(S.clk.run){S.clk.t0=Date.now();}S.clk.ms=ms;save();clkDraw()}
const fmtClk=ms=>{const t=Math.ceil(ms/1000),m=Math.floor(t/60),s=t%60;return m+':'+String(s).padStart(2,'0')};
function setQ(q){nagOn(0);if(S.clk&&S.clk.run)clkStop();S.q=q;S.clk={ms:qLen(q),run:false,t0:0,q};save();render()}
function clkDraw(){const w=$('clkw');if(!w)return;if(!clkOn()||!(curTab==='partido'&&S.view==='play')){w.innerHTML='';w.dataset.k='';return}clkInit();const r=clkRem(),run=S.clk.run,fin=r<=0;
w.className=(run?'run':fin?'fin':'stop')+(w.classList.contains('nag')?' nag':'');
const lab=fin?L.clkEnd(qn(S.q)):run?L.clkRun:L.clkStopT,key=(fin?'f'+S.q+(S.q>=4&&st(S.ev,null).PTS===rivP(S.ev)?'e':''):run?'r':'s')+LANG;if(w.dataset.k===key&&w.firstChild){w.firstChild.textContent=fmtClk(r);return}w.dataset.k=key;w.innerHTML=`<button class="ckt" onclick="clkEdit()">${fmtClk(r)}</button><span class="cks">${lab}</span>${fin?(S.q<4||S.q>=4&&st(S.ev,null).PTS===rivP(S.ev)?`<button class="ckb nx" onclick="setQ(${S.q+1})">${qn(S.q+1)} ▶</button>`:`<button class="ckb nx fin" onclick="guardar()">🏁 ${L.finB}</button>`):`<button class="ckb" onclick="clkTog()">${run?'⏸':'▶'}</button>`}`}
setInterval(()=>{if(!S.clk||!S.clk.run)return;minAcc();if(clkRem()<=0){S.clk.ms=0;S.clk.run=false;MT=0;save();vibra();flash(L.clkEnd(qn(S.q)));livePub()}clkDraw();if(Date.now()%5000<260)save()},250);
function setCompact(v){S.compact=v;save();render()}
function anota(id,k){cur=id;if(!PTSK[k]){gesto(id,k);return}act(k)}
function fx(id,n,b0){const b=b0||document.querySelector(`#sel button[data-id="${id}"]`);if(!b)return;const r=b.getBoundingClientRect();
const d=document.createElement('div');d.className='fx'+(n===3?' fx3':'');d.innerHTML=n===3?'<svg width="50" height="48" viewBox="2 0 70 68" style="filter:drop-shadow(0 0 10px color-mix(in srgb,var(--acc) 90%,transparent))"><g fill="#fff" stroke="#c4121a" stroke-width="1.6"><rect x="22.5" y="3" width="9" height="34" rx="4.5" transform="rotate(-38 27 37)"/><rect x="31.5" y="1" width="9.5" height="36" rx="4.75" transform="rotate(-16 36 37)"/><rect x="47" y="24" width="10" height="27" rx="5" transform="rotate(35 52 49)"/><rect x="20" y="30" width="34" height="34" rx="11"/></g><g fill="#fff"><circle cx="26.5" cy="35" r="3.6"/><circle cx="35.5" cy="34" r="3.8"/><circle cx="50.5" cy="46" r="3.8"/></g><g fill="#fff" stroke="#c4121a" stroke-width="1.6"><rect x="13" y="43" width="25" height="8.5" rx="4.25"/><rect x="15" y="51.5" width="22" height="8" rx="4"/></g></svg>+3':'+'+n;d.style.left=(r.left+r.width/2)+'px';d.style.top=(r.top+r.height/2)+'px';document.body.appendChild(d);
const p=document.createElement('div');p.className='fxr';p.style.left=d.style.left;p.style.top=d.style.top;document.body.appendChild(p);
b.classList.add('pop');setTimeout(()=>{d.remove();p.remove();const bb=document.querySelector(`#sel button[data-id="${id}"]`);if(bb)bb.classList.remove('pop')},2500);try{navigator.vibrate&&navigator.vibrate(n===3?[30,40,30]:30)}catch(e){}}
function marca(id){if(!S.jugaron.includes(id))S.jugaron.push(id)}
function tocaBanco(id){
if(!OUT.length&&!IN.length&&S.pista.length<5){S.pista.push(id);marca(id);save();render();return}
tg(IN,id);if(OUT.length&&IN.length===OUT.length){hacerCambios();return}render()}
const esConv=(m,j)=>!((m&&m.noConv)||[]).includes(j.id);
function bancoOrd(){const b=S.jug.filter(j=>!S.pista.includes(j.id)&&esConv(S,j));const o=S.bOrd||[];return b.sort((x,y)=>{const a=o.indexOf(x.id),c=o.indexOf(y.id);return(a<0?999:a)-(c<0?999:c)||ord(x,y)})}
function hacerCambios(){S.bOrd=bancoOrd().map(j=>j.id);if(!OUT.length||OUT.length!==IN.length){flash(L.pickEq);return}
const R=q=>{const e=document.querySelector(q);return e?e.getBoundingClientRect():null};
const prs=OUT.map((o,k)=>({o,n:IN[k],oR:R(`#sel button[data-id="${o}"]`),iR:R(`#banco button[data-id="${IN[k]}"]`)}));
setTimeout(()=>prs.forEach(p=>{
const fl=(el,from,ex)=>{if(!el||!from)return;const to=el.getBoundingClientRect();try{el.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`,zIndex:5,...ex[0]},{transform:'none',...ex[1]}],{duration:750,easing:'cubic-bezier(.3,.9,.3,1.1)'})}catch(e){}};
fl(document.querySelector(`#sel button[data-id="${p.n}"]`),p.iR,[{boxShadow:'0 0 0 3px #34c759, 0 10px 30px rgba(52,199,89,.6)'},{boxShadow:'0 0 0 0 transparent'}]);
fl(document.querySelector(`#banco button[data-id="${p.o}"]`),p.oR,[{opacity:1,boxShadow:'0 0 0 3px #ff453a'},{opacity:.75,boxShadow:'0 0 0 0 transparent'}]);
}),0);
if(!S.subs)S.subs=[];OUT.forEach((o,k)=>{const n=IN[k],i=S.pista.indexOf(o);S.subs.push(evT({q:S.q,i:n,o,at:S.ev.length}));const sale=S.jug.find(j=>j.id===o),entra=S.jug.find(j=>j.id===n);S.pista[i]=n;marca(n);{const bi=S.bOrd.indexOf(n);if(bi>=0)S.bOrd[bi]=o;else S.bOrd.push(o)}if(cur===o)cur=null;flash(`🔄 ${qn(S.q)} · ${L.subIn} ${dn(entra)} · ${L.subOut} ${dn(sale)}`)});
OUT=[];IN=[];save();render()}
function quitarPista(){if(OUT.length){S.pista=S.pista.filter(x=>!OUT.includes(x));if(OUT.includes(cur))cur=null;OUT=[];IN=[];save();render()}}
function renderPista(){const n=S.pista.length;
{const g=GM();$('lblPista').textContent=n<5?L.onCourtN(n):`${compacto()?L.tap1+' · ':''}${L.taps23} ${SHK[g.t2]}/${SHK[g.t3]} · ↑${SHK[g.u]} ↓${SHK[g.d]} →${SHK[g.r]} ←${SHK[g.l]}`}
const b=$('bCambio');b.textContent=cambio?L.endSubs:L.subs;b.classList.toggle('on',cambio);
$('zonaBanco').classList.toggle('hide',!cambio);
$('banco').innerHTML=bancoOrd().map(j=>`<button data-id="${j.id}" class="${IN.includes(j.id)?'sel':''}" onclick="tocaBanco(${j.id})">${j.f?av(j):jer(j.d)}${nm2(j)}</button>`).join('')+(OUT.length&&!IN.length?`<button class="ko" style="grid-column:1/-1;opacity:1;height:auto!important;padding:10px!important;justify-content:center!important" onclick="quitarPista()">${L.benchOut}</button>`:'')}
let TF={loc:'',riv:'',n:0},FID=null;
function filtH(){let a=H.filter(m=>(!TF.loc||(m.loc||'L')===TF.loc)&&(!TF.riv||m.rival.trim()===TF.riv));if(TF.n)a=a.slice(0,TF.n);return a}
function renderTemp(){
const o=(v,t,sel)=>`<option value="${esc(v)}"${String(sel)===String(v)?' selected':''}>${esc(t)}</option>`;
const rivs=[...new Set(H.map(m=>m.rival.trim()))].sort();if(TF.riv&&!rivs.includes(TF.riv))TF.riv='';
$('fLoc').innerHTML=o('',L.fAll,TF.loc)+o('L',L.fHome,TF.loc)+o('V',L.fAway,TF.loc);
$('fRiv').innerHTML=o('',L.fRivAll,TF.riv)+rivs.map(r=>o(r,r,TF.riv)).join('');
$('fN').innerHTML=o(0,L.fNAll,TF.n)+[3,5,10].map(n=>o(n,L.fLast(n),TF.n)).join('');
const HF=filtH();
const pj=HF.length;let w=0,l=0;HF.forEach(m=>{if(m.rp===''||m.rp==null)return;const a=st(m.ev,null).PTS;if(a>m.rp)w++;else if(a<m.rp)l++});
$('tresumen').innerHTML=pj?`${pj} ${L.matches} · <span class="win">${w} ${L.W}</span> · <span class="lose">${l} ${L.L}</span>`:`<span style="font-size:14px;color:#888">${L.noMatches}</span>`;
const map={};HF.forEach(m=>{const jug=m.jugaron||[...new Set(m.ev.map(e=>e.p))];m.jug.forEach(j=>{const a=actual(j);if(!map[j.id])map[j.id]={id:j.id,d:a.d,n:a.n,f:a.f,pj:0,ev:[]};if(jug.includes(j.id))map[j.id].pj++;m.ev.filter(e=>e.p===j.id).forEach(e=>map[j.id].ev.push(e))})});
const Lp=Object.values(map).filter(p=>p.pj).sort(ord);
const KT=['J','PJ',...KM.slice(1)];
const tot=Lp.map(p=>{const r=fila(dn(p),st(p.ev,null));r.splice(1,0,p.pj);return r});
const all=[];HF.forEach(m=>all.push(...m.ev));const Tt=fila(L.team,st(all,null));Tt.splice(1,0,pj);tot.push(Tt);
const avg=(v,n)=>n?(v/n).toFixed(1):'-';
const md=(nm,n,s)=>[nm,n,avg(s.PTS,n),avg(s.REB,n),avg(s.AS,n),avg(s.RB,n),avg(s.TP,n),avg(s.FA,n)];
const med=Lp.map(p=>md(dn(p),p.pj,st(p.ev,null)));med.push(md(L.team,pj,st(all,null)));
const KA=['J','PJ','PTS','REB','AS','RB','TP','FA'];
pinta($('ttot'),KT,tot,Lp);pinta($('tmed'),KA,med,Lp);['ttot','tmed'].forEach(t=>[...$(t).rows].slice(1,Lp.length+1).forEach((r,i)=>{r.classList.add('clk');r.onclick=()=>ficha(Lp[i].id)}));if(FID)ficha(FID,1);
window._trows=[[L.totals],head(KT),...tot,[],[L.avgs],head(KA),...med]}
function cerrarFicha(){FID=null;$('ficha').classList.add('hide');$('tmain').classList.remove('hide');scrollTo(0,0)}
function datosJ(id){return filtH().slice().reverse().filter(m=>(m.jugaron||[]).includes(id)||m.ev.some(e=>e.p===id)).map(m=>({m,s:st(m.ev,id)}))}
function barras(vals,labs,fmt){const W=360,Hh=90,n=vals.length||1,bw=Math.min(36,(W-20)/n-6),mx=Math.max(1,...vals.filter(v=>v!=null));
return`<svg viewBox="0 -20 ${W} ${Hh+48}" class="chart">${vals.map((v,i)=>{const x=10+i*((W-20)/n)+((W-20)/n-bw)/2,h=v==null?0:Math.max(2,(v/mx)*Hh),y=Hh-h+4;return`<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="5" fill="${v==null?'#444':ACC()}"/><text x="${x+bw/2}" y="${y-4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${v==null?'–':fmt(v)}</text><text x="${x+bw/2}" y="${Hh+20}" text-anchor="middle" fill="#999" font-size="9">${esc(labs[i])}</text>`}).join('')}</svg>`}
function ficha(id,ns){FID=id;const j=S.jug.find(x=>x.id===id)||H.flatMap(m=>m.jug).find(x=>x.id===id);if(!j)return;
const D=datosJ(id),pj=D.length,T={};KEYS.forEach(k=>T[k]=0);T.PTS=0;T.REB=0;D.forEach(d=>{for(const k in d.s)T[k]=(T[k]||0)+d.s[k]});
const av=v=>pj?(v/pj).toFixed(1):'-',pc=k=>{const m=T[k+'+'],t=m+T[k+'-'];return t?Math.round(m*100/t)+'%':'-'};
const lab=d=>String(d.m.rival).trim().slice(0,7),fg=s=>{const m=s['T2+']+s['T3+'],t=m+s['T2-']+s['T3-'];return t?Math.round(m*100/t):null};
$('tmain').classList.add('hide');const z=$('ficha');z.classList.remove('hide');
z.innerHTML=`<button onclick="cerrarFicha()" style="margin-bottom:10px">${L.back}</button>
<div class="fhd">${j.f?`<img class="fav" src="${j.f}">`:jer(j.d)}<div><div class="fnm">${esc(j.n)}</div><div class="lbl">${j.d!==''?'#'+esc(j.d)+' · ':''}${pj} ${L.matches}</div></div></div>
<div class="fch">${[['PTS',av(T.PTS)],['REB',av(T.REB)],['AST',av(T.AS)],['REC',av(T.RB)]].map(([a,b])=>`<div><b>${b}</b><span>${a} / ${L.pg}</span></div>`).join('')}</div>
<div class="fch f3">${['T2','T3','TL'].map(k=>`<div><b>${pc(k)}</b><span>${k} · ${T[k+'+']}/${T[k+'+']+T[k+'-']}</span></div>`).join('')}</div>
<h2>${L.cPts}</h2>${pj?barras(D.map(d=>d.s.PTS),D.map(lab),v=>v):`<p class="lbl">${L.noMatches}</p>`}
<h2>${L.cFg}</h2>${pj?barras(D.map(d=>fg(d.s)),D.map(lab),v=>v+'%'):''}
<h2>${L.byMatch}</h2><div class="tw"><table><tr><th>${L.dateL.split(' ')[0]}</th><th>Rival</th><th>PTS</th><th>T2</th><th>T3</th><th>TL</th><th>REB</th><th>AST</th><th>REC</th><th>TAP</th><th>FAL</th></tr>${D.slice().reverse().map(d=>`<tr><td>${fmtF(d.m.fecha).slice(0,5)}</td><td>${esc(String(d.m.rival).trim())}</td><td><b>${d.s.PTS}</b></td><td>${d.s['T2+']}/${d.s['T2+']+d.s['T2-']}</td><td>${d.s['T3+']}/${d.s['T3+']+d.s['T3-']}</td><td>${d.s['TL+']}/${d.s['TL+']+d.s['TL-']}</td><td>${d.s.REB}</td><td>${d.s.AS}</td><td>${d.s.RB}</td><td>${d.s.TP}</td><td>${d.s.FA}</td></tr>`).join('')}</table></div>
<button class="on" style="width:100%;margin-top:12px" onclick="compartirJ(${id})">${L.shareJ}</button>`;if(!ns)scrollTo(0,0)}
function compartirJ(id){const j=S.jug.find(x=>x.id===id)||H.flatMap(m=>m.jug).find(x=>x.id===id);if(!j)return;const D=datosJ(id),pj=D.length,T={};KEYS.forEach(k=>T[k]=0);T.PTS=0;T.REB=0;D.forEach(d=>{for(const k in d.s)T[k]=(T[k]||0)+d.s[k]});
const av=v=>pj?(v/pj).toFixed(1):'-',pc=k=>{const m=T[k+'+'],t=m+T[k+'-'];return t?Math.round(m*100/t)+'%':'-'};const best=D.reduce((a,d)=>d.s.PTS>(a?a.s.PTS:-1)?d:a,null);
window.SHM={rival:j.n,fecha:hoy()};SHB=null;
$('share').innerHTML=`<style>#share{background:radial-gradient(120% 60% at 50% 0%,#5c0a0f 0%,#1a0507 55%,#070707 100%);display:flex;flex-direction:column;align-items:center;padding:0}
#share .sw{width:100%;display:flex;justify-content:center;padding:8px 6px 0;overflow:hidden}
#share .k{width:380px;flex:none;transform-origin:top center;border-radius:22px;padding:18px 14px;color:#fff;background:linear-gradient(165deg,#dc161c,#8c0a10 34%,#1c0608 72%);border:1px solid rgba(255,255,255,.25);display:flex;flex-direction:column;gap:12px;font-family:'Barlow Condensed',system-ui,sans-serif}
#share .k.cap{padding-top:60px!important;padding-bottom:26px!important}
#share .jh{display:flex;align-items:center;gap:12px}#share .jh img.fav,#share .jh .jer{width:64px;height:64px;border-radius:50%;object-fit:cover;flex:none}
#share .jn{font-size:30px;font-weight:800;text-transform:uppercase;line-height:1}#share .js{font:600 12px system-ui;letter-spacing:2px;text-transform:uppercase;opacity:.85;margin-top:4px}
#share .jg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#share .jg.g3{grid-template-columns:repeat(3,1fr)}
#share .jg div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:8px 4px;text-align:center}
#share .jg b{display:block;font-size:30px;font-weight:800;line-height:1}#share .jg span{display:block;font:600 9px system-ui;letter-spacing:1px;text-transform:uppercase;opacity:.8;margin-top:3px}
#share .jt{font:700 11px system-ui;letter-spacing:2px;text-transform:uppercase;opacity:.85}#share .chart{width:100%;height:auto;display:block;background:rgba(0,0,0,.25);border-radius:12px;padding:6px 0}
#share .jbest{font:600 13px system-ui;text-align:center;background:rgba(0,0,0,.25);border-radius:12px;padding:8px}
#share .shb2{position:fixed;left:0;right:0;bottom:0;display:flex;gap:8px;padding:10px;background:rgba(10,10,10,.6);backdrop-filter:blur(12px)}#share .shb2 button{flex:1;border-radius:12px;font-size:14px}
#wamsg{position:fixed;bottom:64px;left:0;right:0;text-align:center}</style>
<div class="sw"><div class="k" id="kard"><div class="jt" style="text-align:center">${esc(TEAM)} · ${esc(CAT())}</div>
<div class="jh">${j.f?`<img class="fav" src="${j.f}">`:jer(j.d)}<div><div class="jn">${esc(j.n)}</div><div class="js">${j.f&&j.d!==''?'#'+esc(j.d)+' · ':''}${pj} ${L.matches}</div></div></div>
<div class="jt">${L.avgs}</div><div class="jg">${[['PTS',av(T.PTS)],['REB',av(T.REB)],['AST',av(T.AS)],['REC',av(T.RB)]].map(([a,b])=>`<div><b>${b}</b><span>${a}</span></div>`).join('')}</div>
<div class="jg g3">${['T2','T3','TL'].map(k=>`<div><b>${pc(k)}</b><span>${k} ${T[k+'+']}/${T[k+'+']+T[k+'-']}</span></div>`).join('')}</div>
<div class="jt">${L.cPts}</div>${barras(D.map(d=>d.s.PTS),D.map(d=>String(d.m.rival).trim().slice(0,7)),v=>v)}
</div></div>
<p id="wamsg" class="msg"></p><div class="shb2"><button class="on" onclick="shareImg()">${L.shareImg}</button><button onclick="$('share').classList.add('hide')" style="flex:none;width:56px">✕</button></div>`;
$('share').classList.remove('hide');$('share').scrollTop=0;
const fit=()=>{const k=$('kard');if(!k)return;k.style.transform='';const sc=Math.min(1,(innerWidth-12)/380,(innerHeight-84)/k.offsetHeight);k.style.transform=`scale(${sc})`;k.parentNode.style.height=(k.offsetHeight*sc+8)+'px'};fit();setTimeout(fit,60);onresize=fit;setTimeout(()=>{SHB=genImg().catch(()=>null)},400)}
let EDIT=false;
const EKEYS=['T2+','T2-','T3+','T3-','TL+','TL-','RE','AS','RB','TP','FA'];
function editH(){EDIT=!EDIT;verH(hSel)}
function renderEdit(m){const z=$('hedit');if(!z)return;$('bEdit').textContent=EDIT?L.editDone:L.editBtn;if(!EDIT){z.innerHTML='';return}
const js=m.jug.map(actual);const opt=(v,o)=>o.map(([a,b])=>`<option value="${a}"${String(a)===String(v)?' selected':''}>${esc(b)}</option>`).join('');
const qs=[...Array(Math.max(5,...m.ev.map(e=>e.q||1))).keys()].map(i=>i+1).map(q=>[q,qn(q)]),ps=js.map(j=>[j.id,dn(j)]),ks=EKEYS.map(k=>[k,L.ev[k]]);
z.innerHTML=`<p class="lbl">${L.editHint}</p><button style="width:100%;margin:6px 0" onclick="addEv()">${L.addAct}</button>`+m.ev.map((e,i)=>e.k==='TM'||isR(e)?'':`<div class="er"><select onchange="setEv(${i},'q',+this.value)">${opt(e.q,qs)}</select><select onchange="setEv(${i},'p',+this.value)">${opt(e.p,ps)}</select><select onchange="setEv(${i},'k',this.value)">${opt(e.k,EKEYS.includes(e.k)?ks:[...ks,[e.k,L.ev[e.k]||e.k]])}</select><button class="ko" onclick="delEv(${i})">✕</button></div>`).reverse().join('')}
async function guardaEd(){await persistir();const y=scrollY;verH(hSel);scrollTo(0,y)}
function setEv(i,f,v){const m=H.find(x=>x.id===hSel);if(!m)return;m.ev[i][f]=v;if(f==='p'){m.jugaron=m.jugaron||[];if(!m.jugaron.includes(v))m.jugaron.push(v)}guardaEd()}
function delEv(i){confirmar(L.delAct,()=>{const m=H.find(x=>x.id===hSel);if(!m)return;m.ev.splice(i,1);guardaEd()})}
function addEv(){const m=H.find(x=>x.id===hSel);if(!m||!m.jug.length)return;const p=m.jug[0].id;m.ev.push({p,k:'T2+',q:4});m.jugaron=m.jugaron||[];if(!m.jugaron.includes(p))m.jugaron.push(p);guardaEd()}
function verH(id){if(id!==hSel)EDIT=false;hSel=id;const m=H.find(x=>x.id===id);$('hlist').classList.toggle('hide',!!m);document.querySelector('.tabs').classList.toggle('hide',!!m);$('bkbox').classList.toggle('hide',!!m);$('hdet').classList.toggle('hide',!m);if(!m){hSel=null;return}
$('hparc').innerHTML=ptab(m);
const a=st(m.ev,null).PTS,b=m.rp,c=b===''||b==null?'':(a>b?'win':a<b?'lose':'');
const nob=b===''||b==null,bd=nob?'':(a>b?['bw',L.win]:a<b?['bl',L.loss]:['bd',L.draw]);
$('hhead').innerHTML=`<style>.mb{background:linear-gradient(135deg,var(--acc),var(--acc2));border:2px solid #fff;border-radius:14px;padding:12px 8px;text-align:center;margin-bottom:12px;color:#fff}.mbd{font-size:12px;opacity:.85;margin-bottom:6px}.mbr{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px}.mbt{font-weight:800;font-size:15px;text-transform:uppercase;line-height:1.15;word-break:break-word}.mbs{font-size:42px;font-weight:900;white-space:nowrap}.mbs span{opacity:.6;margin:0 4px}.mb .badge{margin-top:8px}</style><div class="mb"><div class="mbd">${fmtF(m.fecha)} · <span onclick="locH(m2loc())" style="text-decoration:underline dotted;cursor:pointer">${m.loc==='V'?L.away:L.home} ⇄</span></div>${(()=>{const V=m.loc==='V',n1=V?esc(m.rival||L.noRival):TEAM,n2=V?TEAM:esc(m.rival||L.noRival),s1=V?(nob?'?':b):a,s2=V?a:(nob?'?':b);return`<div class="mbr"><div class="mbt">${n1}</div><div class="mbs">${(()=>{const oc='#fff',o=x=>`<em style="font-style:normal;color:${oc}">${x}</em>`;return V?`${s1}<span>-</span>${o(s2)}`:`${o(s1)}<span>-</span>${s2}`})()}</div><div class="mbt">${n2}</div></div>`})()}${bd?`<span class="badge ${bd[0]}">${bd[1]}</span>`:''}</div>${nob?`<div class="row" style="align-items:center"><span style="flex:1">${L.rivalPts}</span><input type="number" inputmode="numeric" style="width:90px" id="hrp"><button onclick="guardaRP()">OK</button></div>`:''}`;
{const r=document.querySelector('#hhead .mbr');if(r){let x0=null;r.style.touchAction='pan-y';r.onpointerdown=e=>{x0=e.clientX};r.onpointerup=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>50)locH(m2loc());x0=null}}}
renderEdit(m);window._hrows=tablaDe(m.jug.filter(j=>esConv(m,j)).sort((a,b)=>st(m.ev,b.id).PTS-st(m.ev,a.id).PTS||ord(actual(a),actual(b))),m.ev,$('htabla'),m.min)}
async function persistir(){try{await DB.set('H:'+CL.activo,cl(H));await DB.set('S:'+CL.activo,cl(S));await DB.set('CL',cl(CL));return true}catch(e){return false}}
function guardar(){
if(!S.ev.length){$('msg').textContent=L.nothing;return}
if(!S.rival){tab('partido');$('rival').focus();flash(L.needRival);return}
confirmar(L.confSave(S.rival),async()=>{
const hid=Date.now();if(S.calId){const c=(S.cal||[]).find(x=>x.id===S.calId);if(c)c.hid=hid}livePub(true);S.calId=null;H.unshift({id:hid,rival:S.rival,fecha:S.fecha,rp:S.rp===''?'':+S.rp,loc:S.loc||'L',min:cl(S.min||{}),noConv:[...(S.noConv||[])],jug:S.jug.map(({f,...j})=>j),ev:S.ev,jugaron:[...new Set([...S.jugaron,...S.ev.map(e=>e.p).filter(Boolean)])]});
S.ev=[];S.subs=[];S.redo=[];S.pista=[];S.jugaron=[];S.noConv=[];S.min={};S.clk=null;cambio=false;S.q=1;S.rival='';S.rp='';S.fecha=hoy();S.loc='L';S.view='cfg';cur=null;save();
$('msg').textContent=L.savingD;const ok=await persistir();tab('historial');
if(!ok)$('hlist').insertAdjacentHTML('afterbegin',`<p class="msg">${L.localOnly}</p>`);setTimeout(()=>confirmar(L.askBk,exportar),300)})}
function m2loc(){const m=H.find(x=>x.id===hSel);return m&&m.loc==='V'?'L':'V'}
async function locH(v){const m=H.find(x=>x.id===hSel);if(!m||m.loc===v)return;m.loc=v;render();$('hmsg').textContent=L.savingD;await persistir();$('hmsg').textContent=L.resSaved}
async function guardaRP(){const m=H.find(x=>x.id===hSel);if(!m)return;const v=$('hrp').value.trim();m.rp=v===''?'':+v;render();$('hmsg').textContent=L.savingD;await persistir();$('hmsg').textContent=L.resSaved}
function borrarH(){confirmar(L.confDelH,async()=>{H=H.filter(m=>m.id!==hSel);verH(null);render();await persistir()})}
function copiar(rows){const t=rows.map(r=>r.join('\t')).join('\n');const ms=[$('msg'),$('hmsg')];navigator.clipboard.writeText(t).then(()=>ms.forEach(m=>m.textContent=L.copied)).catch(()=>ms.forEach(m=>m.textContent=L.copyFail))}
function datos(){const c=cl(S);delete c.jug;return{app:'marcadorbasket',schema:1,exportado:new Date().toISOString(),jugadoras:cl(S.jug),partidos:cl(H),enCurso:c,control:{jugadoras:S.jug.length,partidos:H.length,acciones:H.reduce((a,m)=>a+m.ev.length,0),enCurso:S.ev.length}}}
async function exportar(){const d=datos();await persistir();d.schema=2;d.clubs=cl(CL);d.equipos={};for(const e of CL.equipos){d.equipos[e.id]={S:e.id===CL.activo?cl(S):((await DB.get('S:'+e.id))||null),H:e.id===CL.activo?cl(H):((await DB.get('H:'+e.id))||[])}}const t=JSON.stringify(d);const fn=`MarcadorBasket_copia_${new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')}.json`;const file=new File([t],fn,{type:'application/json'});
try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});$('bkmsg').textContent=L.expOk(d.control);return}}catch(e){if(e&&e.name==='AbortError')return}
const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=fn;document.body.appendChild(a);a.click();a.remove();$('bkmsg').textContent=L.expOk(d.control)}
let impFull=false;function pideImport(f){impFull=!!f||(!S.jug.length&&!H.length&&!S.ev.length&&CL.clubs.length===1&&CL.equipos.length===1);$('bkfile').value='';$('bkfile').click()}
async function importar(inp){const f=inp.files[0];if(!f)return;let d;try{d=JSON.parse(await f.text())}catch(e){$('bkmsg').textContent=L.bkBad;return}
let jug,par,enc=null;if(d&&(d.app==='santpere-stats'||d.app==='marcadorbasket')&&Array.isArray(d.partidos)){jug=d.jugadoras||[];par=d.partidos;enc=d.enCurso||null}else if(d&&d.app==='bk'&&Array.isArray(d.hist)){jug=d.jug||[];par=d.hist}else{$('bkmsg').textContent=L.bkBad;return}
if(impFull&&d.schema===2&&d.clubs&&d.equipos){confirmar(L.bkFullConf(par.length,jug.length),async()=>{try{await DB.set('copia_antes_restaurar',{t:Date.now(),CL:cl(CL),S:cl(S),H:cl(H)})}catch(e){}
for(const id in d.equipos){const x=d.equipos[id];if(x.S)await DB.set('S:'+id,x.S);await DB.set('H:'+id,x.H||[])}CL=d.clubs;await DB.set('CL',cl(CL));const a=CL.activo;CL.activo=null;await activaEq(a)});return}
if(impFull){confirmar(L.bkFullConf(par.length,jug.length),async()=>{try{await DB.set('copia_antes_restaurar',{t:Date.now(),S:cl(S),H:cl(H)})}catch(e){$('bkmsg').textContent=L.bkBad;return}
H=cl(par);H.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));const nS={jug:cl(jug),ev:[],q:1,pista:[],jugaron:[],rival:'',fecha:hoy(),rp:'',loc:'L',view:'cfg',redo:[],compact:S.compact,subOrd:S.subOrd,btns:S.btns,gmap:S.gmap,cal:S.cal,vib:S.vib,fiba2:S.fiba2,kits:S.kits};if(enc&&typeof enc==='object')Object.assign(nS,cl(enc),{jug:cl(jug)});S=nS;S.jug.sort(ord);cur=null;cambio=S.pista.length<5&&S.jug.length>0;OUT=[];IN=[];hSel=null;
const ok=await persistir();render();$('bkmsg').textContent=ok?L.bkFullOk(H.length,S.jug.length):L.localOnly});return}
confirmar(L.bkConf,async()=>{try{await DB.set('copia_antes_importar',{t:Date.now(),S:cl(S),H:cl(H)})}catch(e){$('bkmsg').textContent=L.bkBad;return}
let np=0,nj=0;par.forEach(m=>{if(!H.some(x=>x.id===m.id)){H.push(m);np++}});H.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
jug.forEach(p=>{const j=S.jug.find(x=>x.id===p.id);if(!j){S.jug.push(p);nj++}else if(!j.f&&p.f)j.f=p.f});S.jug.sort(ord);
if(enc&&Array.isArray(enc.ev)&&enc.ev.length&&!S.ev.length){Object.assign(S,enc,{jug:S.jug})}
if(!S.view)S.view=S.ev.length?'play':'cfg';
const ok=await persistir();render();$('bkmsg').textContent=ok?L.impOk(np,nj):L.localOnly})}
function compartir(id){
const AB=LANG==='ca'?{AS:'AST',RB:'REC',TP:'TAP',PE:'PÈR',FA:'FAL'}:{AS:'AST',RB:'REC',TP:'TAP',PE:'PÉR',FA:'FAL'};
const m=id?H.find(x=>x.id===id):{rival:S.rival,fecha:S.fecha,loc:S.loc,rp:S.rp===''?'':+S.rp,jug:S.jug,ev:S.ev,jugaron:[...S.jugaron],noConv:S.noConv};if(!m)return;
const jug=m.jug.filter(j=>esConv(m,j)).map(actual),jg=m.jugaron||[];
const ps=jug.map(j=>({j,s:st(m.ev,j.id)})).filter(x=>jg.includes(x.j.id)||m.ev.some(e=>e.p===x.j.id));
ps.sort((a,b)=>b.s.PTS-a.s.PTS||ord(a.j,b.j));
window.SHM=m;const T=st(m.ev,null),a=T.PTS,b=m.rp,hasB=!(b===''||b==null),V=m.loc==='V';
const res=hasB?(a>b?['w',L.win,'✅']:a<b?['l',L.loss,'❌']:['d',L.draw,'🤝']):null;
const reb=s=>s.REB;
const best=f=>{let x=null;ps.forEach(p=>{if(f(p.s)>0&&(!x||f(p.s)>f(x.s)))x=p});return x};
const tp=best(s=>s.PTS),tr=best(reb),ta=best(s=>s.AS);
const nm=j=>j.n.split(' ')[0];
const sn=j=>{const p=j.n.split(' ');return p[0]+(p[1]?' '+p[1][0]+'.':'')};
const rv=esc(m.rival||L.noRival);
const t1=V?rv:TEAM,t2=V?TEAM:rv,s1=V?(hasB?b:'–'):a,s2=V?a:(hasB?b:'–');
const z=v=>v?'':' z';
const sh=(s,k)=>{const mk=s[k+'+'],t=mk+s[k+'-'];return`<div class="c qs${z(t)}"><b>${mk}/${t}</b><i>${t?Math.round(mk*100/t)+'%':'&nbsp;'}</i></div>`};
const row=(lab,s,cls)=>`<div class="r ${cls||''}">${lab}<div class="c pt">${s.PTS}</div>${sh(s,'T2')}${sh(s,'T3')}${sh(s,'TL')}<div class="c sep${z(reb(s))}"><b>${reb(s)}</b></div>${['AS','RB','TP','FA'].map(k=>`<div class="c${z(s[k])}"><b>${s[k]}</b></div>`).join('')}</div>`;
const hd=`<div class="r h"><div class="n"></div><div class="c pt">${L.pts.toUpperCase()}</div><div class="c qs">T2</div><div class="c qs">T3</div><div class="c qs">TL</div><div class="c sep">REB</div>${['AS','RB','TP','FA'].map(k=>`<div class="c">${AB[k]}</div>`).join('')}</div>`;
const chip=(p,lab,v)=>`<div class="ch"><b>${p?v(p.s):'–'}</b><span>${lab}</span><em>${p?esc(p.j.n):''}</em></div>`;
$('share').innerHTML=`<style>
#share{background:radial-gradient(120% 60% at 50% 0%,#5c0a0f 0%,#1a0507 55%,#070707 100%);padding:0;display:flex;flex-direction:column;align-items:center}
#share .sw{width:100%;display:flex;justify-content:center;padding:8px 6px 0;overflow:hidden}
#share .k{width:380px;flex:none;transform-origin:top center;position:relative;border-radius:22px;padding:14px 10px 10px;color:#fff;background:linear-gradient(160deg,color-mix(in srgb,var(--acc) 95%,transparent),rgba(130,10,16,.85) 38%,rgba(25,6,8,.9) 75%);border:1px solid rgba(255,255,255,.25);box-shadow:0 20px 60px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.3);overflow:hidden;font-family:system-ui,-apple-system,sans-serif}
#share .k:before{content:"";position:absolute;inset:-40% -20% auto auto;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.18),transparent 65%);pointer-events:none}
#share .k:after{display:none;content:"";position:absolute;right:-30px;bottom:-30px;width:180px;height:180px;background:none;opacity:0;border-radius:50%;pointer-events:none}
#share .top2{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;opacity:.85;margin-bottom:8px}
#share .top2 img{width:34px;height:31px;border-radius:8px;object-fit:cover;box-shadow:0 2px 8px rgba(0,0,0,.4)}
#share .sb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;padding:10px 6px;border-radius:16px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(8px)}
#share .sb .t{font-weight:800;font-size:13px;text-transform:uppercase;letter-spacing:.5px;line-height:1.1;text-align:center}
#share .top2 b{font-size:11px;letter-spacing:2px;opacity:1}#share .top2 span{font-size:10px;letter-spacing:1.2px;opacity:.85}#share .top2 em{font-style:normal;font-size:9px;opacity:.65;margin-top:2px}
#share .sb .t i{display:block;font-style:normal;font-size:8.5px;font-weight:700;letter-spacing:1.5px;opacity:.65;margin-bottom:4px}
#share .sb .s{font-size:44px;font-weight:900;letter-spacing:-1px;line-height:1;text-shadow:0 4px 18px rgba(0,0,0,.45);white-space:nowrap}
#share .sb .s span{opacity:.45;font-weight:300;margin:0 4px}
#share .bd2{display:flex;justify-content:center;margin:-9px 0 8px;position:relative}
#share .bd2 span{font-size:10px;font-weight:900;letter-spacing:2px;padding:3px 12px;border-radius:20px;border:1px solid rgba(255,255,255,.3);backdrop-filter:blur(6px)}
#share .bd2 .w{background:rgba(40,170,80,.85)}.bd2 .l{background:rgba(0,0,0,.55)}.bd2 .d{background:rgba(255,255,255,.2)}
#share .chs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}
#share .ch{border-radius:12px;padding:6px 4px;text-align:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15)}
#share .ch b{display:block;font-size:20px;line-height:1}.ch span{display:block;font-size:8.5px;text-transform:uppercase;letter-spacing:.6px;opacity:.75;margin-top:2px}.ch em{display:block;font-style:normal;font-size:11px;font-weight:700}
#share .k{display:flex;flex-direction:column}#share .tb{flex:1;display:flex;flex-direction:column;border-radius:14px;overflow:hidden;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.12)}
#share .r{display:grid;grid-template-columns:1fr 30px repeat(3,35px) 28px repeat(4,25px);align-items:center;min-height:31px;flex:1;padding:0 4px;border-top:1px solid rgba(255,255,255,.07)}
#share .r:nth-child(even){background:rgba(255,255,255,.035)}
#share .r.h{flex:none;min-height:24px;border:0;background:rgba(255,255,255,.1);font-size:7.5px;font-weight:800;letter-spacing:.3px;text-transform:uppercase;opacity:.95}
#share .r.h .c i{font-size:6.5px;opacity:.7}
#share .r.tt{background:rgba(255,255,255,.14)!important;border-top:1px solid rgba(255,255,255,.3)}
#share .n{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden}
#share .n u{text-decoration:none;flex:none;display:inline-block;min-width:18px;height:18px;line-height:18px;padding:0 3px;border-radius:9px;background:#fff;color:#c4121a;font:900 9.5px/18px system-ui,-apple-system,sans-serif!important;text-align:center;box-sizing:border-box}
#share .n img{width:18px;height:18px;border-radius:50%;object-fit:cover;flex:none}
#share .c{text-align:center;line-height:1.05}.c b{font-size:12px;font-weight:700}.c i{display:block;font-style:normal;font-size:7.5px;opacity:.6}
#share .c.pt{font-size:17px;font-weight:900}.c.qs b{font-size:11px}
#share .c.z b,#share .c.z{opacity:.35}
#share .k,#share .k *{font-family:'Barlow Condensed',system-ui,sans-serif}
#share .n,#share .lg,#share .ch span{font-family:system-ui,-apple-system,sans-serif}
#share .sb .s{font-size:42px!important;font-weight:800!important;letter-spacing:0!important}
#share .sb .t{font-size:15px!important;font-weight:700!important;letter-spacing:1px!important}
#share .ch b{font-size:24px!important;font-weight:800}
#share .ch em{font-size:13px!important}
#share .c b{font-size:15px!important;font-weight:600}
#share .n{font-size:11.5px!important;gap:3px!important}
#share .c.pt{font-size:17px!important;font-weight:800;background:rgba(255,255,255,.08);align-self:stretch;display:flex;align-items:center;justify-content:center;flex-direction:column}
#share .r.h .c.pt{font-size:9px!important;font-weight:800}
#share .c.qs b{font-size:13.5px!important}#share .r.tt .c.qs b{font-size:12px!important}#share .r.tt .c.pt{font-size:17px!important}
#share .c i{font-size:9px!important;opacity:.7}
#share .c.sep{border-left:1px solid rgba(255,255,255,.15)}
#share .r.h{font-size:9px!important;letter-spacing:0!important}
#share .r.h .c i{font-size:7px!important}
#share .k{background:linear-gradient(165deg,color-mix(in srgb,var(--acc) 97%,transparent),color-mix(in srgb,var(--acc2) 90%,transparent) 34%,rgba(28,6,8,.95) 72%)!important}
#share .k:before{background:repeating-linear-gradient(115deg,rgba(255,255,255,.05) 0 2px,transparent 2px 14px)!important;inset:0 0 auto 0!important;width:auto!important;height:210px!important;border-radius:0!important;-webkit-mask:linear-gradient(#000,transparent);mask:linear-gradient(#000,transparent)}
#share .top2 b{font-size:15px!important;letter-spacing:4px!important;font-weight:800}
#share .top2 span{font-size:12px!important;letter-spacing:3px!important;font-weight:600}
#share .bd2 span{font-size:12px!important;letter-spacing:3px!important;font-weight:800}
#share .k.cap:before,#share .k.cap:after{display:none!important}#share .k.cap{padding-top:60px!important;padding-bottom:26px!important}#share .k.cap .esc{top:60px!important}
#share .k.cap{background:linear-gradient(165deg,#dc161c,#8c0a10 34%,#1c0608 72%)!important;box-shadow:none!important}
#share .top2{padding:0 58px;min-height:46px;justify-content:center}
#share .esc{position:absolute;top:12px;left:12px;width:48px;height:44px;object-fit:cover;border-radius:10px;border:2px solid rgba(255,255,255,.85);box-shadow:0 4px 12px rgba(0,0,0,.35);z-index:2}

#share .lg{font-size:8.5px;opacity:.7;text-align:center;margin-top:7px;line-height:1.4}
#share .lg span{white-space:nowrap}#share .lg b{font-weight:800}
#share .shb2{position:fixed;left:0;right:0;bottom:0;display:flex;gap:8px;padding:10px;background:rgba(10,10,10,.6);backdrop-filter:blur(12px);border-top:1px solid rgba(255,255,255,.1)}
#share .shb2 button{flex:1;border-radius:12px;font-size:14px}
#share #wamsg{position:fixed;bottom:64px;left:0;right:0;text-align:center}
</style>
<div class="sw"><div class="k" id="kard">
<img class="esc" src="${LOGO}" alt=""><div class="top2"><b>${esc(TEAM)}</b><span>${esc(CAT())}</span><em>${fmtF(m.fecha)}</em></div>
<div class="sb"><div class="t">${t1}</div><div class="s">${(()=>{const oc='#fff',o=x=>`<em style="font-style:normal;color:${oc}">${x}</em>`;return V?`${s1}<span>-</span>${o(s2)}`:`${o(s1)}<span>-</span>${s2}`})()}</div><div class="t">${t2}</div></div>
${parcTxt(m)?`<div style="text-align:center;font-size:12px;letter-spacing:.5px;opacity:.85;margin:-2px 0 8px;font-weight:600">${parcTxt(m)}</div>`:''}${res?`<div class="bd2"><span class="${res[0]}">${res[1]}</span></div>`:'<div style="height:8px"></div>'}
<div class="chs">${chip(tp,L.topPts,s=>s.PTS)}${chip(tr,L.topReb,reb)}${chip(ta,L.topAs,s=>s.AS)}</div>
<div class="tb">${hd}${ps.map(p=>row(`<div class="n">${p.j.f?`<img src="${p.j.f}">`:''}${p.j.d!==''&&p.j.d!=null?`<u>${esc(p.j.d)}</u>`:''}${esc(sn(p.j))}</div>`,p.s)).join('')}${row(`<div class="n">${L.teamW.toUpperCase()}</div>`,T,'tt')}</div>
<div class="lg"><span><b>REB</b> ${L.cols.REB.toLowerCase()}</span> · ${['AS','RB','TP','FA'].map(k=>`<span><b>${AB[k]}</b> ${L.cols[k].toLowerCase()}</span>`).join(' · ')}</div>
</div></div>
<p id="wamsg" class="msg"></p>
<div class="shb2"><button class="on" onclick="shareImg()">${L.shareImg}</button><button class="ok" onclick="copiaWA()" style="flex:none;width:56px">💬</button><button onclick="$('share').classList.add('hide')" style="flex:none;width:56px">✕</button></div>`;
WA=[`🏀 *${vsT(m,m.rival||L.noRival)}* — ${fmtF(m.fecha)}`,`_${TEAM} · ${CAT()}_`,`*${hasB?rsT(m,a,b):a}*${res?' '+res[2]+' '+res[1]:''}`,'',
`⭐ *${L.top}*`,tp?`• ${L.topPts}: ${nm(tp.j)} (${tp.s.PTS} ${L.pts})`:'',tr?`• ${L.topReb}: ${nm(tr.j)} (${reb(tr.s)})`:'',ta?`• ${L.topAs}: ${nm(ta.j)} (${ta.s.AS})`:'','',
`👟 *${L.players}*`,...ps.map(p=>`${dn(p.j)}: *${p.s.PTS} ${L.pts}*\n   ${line(p.s).replace('<br>','\n   ')}\n   ${shots(p.s)}`),'',
`📊 *${L.teamW}*`,line(T).replace('<br>','\n'),shots(T)].filter((x,i,arr)=>x!==''||arr[i-1]!=='').join('\n');
$('share').classList.remove('hide');$('share').scrollTop=0;
const fit=()=>{const k=$('kard');if(!k)return;k.style.transform='';k.style.minHeight='';const avW=innerWidth-12,avH=innerHeight-84;let sc=Math.min(1,avW/380);const want=Math.min(avH/sc,k.offsetHeight+(ps.length+2)*26);if(want>k.offsetHeight)k.style.minHeight=want+'px';sc=Math.min(sc,avH/k.offsetHeight);k.style.transform=`scale(${sc})`;k.parentNode.style.height=(k.offsetHeight*sc+8)+'px'};
fit();setTimeout(fit,60);onresize=fit;SHB=null;setTimeout(()=>{SHB=genImg().catch(()=>null)},400)}
function line(s){return`${s.REB} ${L.reb} · ${s.AS} ${L.ast}<br>${s.RB} ${L.stl} · ${s.TP} ${L.blk} · ${s.FA} ${L.pf}`}
function shots(s){return['T2','T3','TL'].map(k=>{const mk=s[k+'+'],t=mk+s[k+'-'];return`${k} ${mk}/${t}${t?` (${Math.round(mk*100/t)}%)`:''}`}).join(' · ')}
function cargaH2C(){return window.html2canvas?Promise.resolve():new Promise((ok,ko)=>{const sc=document.createElement('script');sc.src='vendor/html2canvas.min.js';sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc)})}
async function genImg(){await cargaH2C();try{await document.fonts.ready}catch(e){}
const k=$('kard');if(!k)throw new Error('no card');const off=document.createElement('div');off.style.cssText='position:fixed;left:-10000px;top:0;width:380px;pointer-events:none';
const c=k.cloneNode(true);c.removeAttribute('id');c.style.transform='none';const rt=Math.max(screen.height,screen.width)/Math.min(screen.height,screen.width)||2.16;c.style.minHeight=Math.round(380*rt)+'px';c.classList.add('cap');off.appendChild(c);$('share').appendChild(off);
try{const cv=await html2canvas(c,{scale:3,backgroundColor:'#0a0a0b',logging:false});return await new Promise(r=>cv.toBlob(r,'image/png'))}finally{off.remove()}}
let SHB=null;
function verImg(blob){const u=URL.createObjectURL(blob);const o=document.createElement('div');o.className='imgv';o.innerHTML=`<p>${L.holdImg}</p><img src="${u}" alt=""><button onclick="this.parentNode.remove()">✕</button>`;document.body.appendChild(o)}
async function shareImg(){const me=$('wamsg');me.textContent=L.genImg;try{
const blob=await (SHB||(SHB=genImg()));if(!blob)throw new Error('blob');
const m=window.SHM||{};const fn=`Marcador_${String(m.rival||'partit').trim().replace(/[^\wÀ-ÿ]+/g,'_')}_${m.fecha||''}.png`;
const file=new File([blob],fn,{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});me.textContent=''}catch(e){if(e&&e.name==='AbortError')me.textContent='';else{me.textContent='';verImg(blob)}}}
else{me.textContent='';verImg(blob)}}
catch(e){me.textContent=L.noShare;SHB=null}}
function copiaWA(){navigator.clipboard.writeText(WA).then(()=>$('wamsg').textContent=L.copied).catch(()=>$('wamsg').textContent=L.copyFail)}
function setView(v){try{const b=$('bStart');if(b)b.textContent=S.ev.length?L.backPlay:L.start}catch(_){}if(v==='play'&&S.pista.length<5&&S.jug.length){cambio=true;OUT=[];IN=[];setTimeout(()=>flash(L.pick5),0)}S.view=v;save();render();scrollTo(0,0)}
function prevM(){const e=$('mprev');if(e)e.innerHTML=L.prev(esc(vsT(S,S.rival||L.rivalPh)))}
function setLoc(v){S.loc=v;save();render()}
function rsh(){const e=$('rsh');if(e){const n=(S.rival||'').trim();e.textContent=n?n[0].toUpperCase():'?'}}
let DG=null;
function duelGestos(){const z=$('dteams');if(!z)return;
z.addEventListener('pointerdown',e=>{const c=e.target.closest('.tcard');if(!c||document.activeElement===$('rival')&&e.target.id==='rival')return;DG={c,x:e.clientX,y:e.clientY,p:e.pointerId,mv:false}});
z.addEventListener('pointermove',e=>{if(!DG||e.pointerId!==DG.p)return;const dx=e.clientX-DG.x,dy=e.clientY-DG.y;if(!DG.mv){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)){DG.mv=true;DG.c.classList.add('drag');try{DG.c.setPointerCapture(e.pointerId)}catch(_){}if(e.target.id==='rival')e.target.blur()}else return}
DG.c.style.transform=`translateX(${dx}px) rotate(${dx/40}deg) scale(1.05)`;const w=z.getBoundingClientRect().width;z.classList.toggle('will',Math.abs(dx)>w*0.25)});
const fin=e=>{if(!DG||e.pointerId!==DG.p)return;const d=DG;DG=null;z.classList.remove('will');if(!d.mv)return;d.c.classList.remove('drag');const dx=e.clientX-d.x,w=z.getBoundingClientRect().width;d.c.style.transform='';
if(e.type!=='pointercancel'&&Math.abs(dx)>w*0.25){const left=d.c.getBoundingClientRect().left<z.getBoundingClientRect().left+w/2;const usLeft=S.loc!=='V';const isUs=d.c.id==='tUs';const goingRight=dx>0;
if((isUs&&usLeft&&goingRight)||(isUs&&!usLeft&&!goingRight)||(!isUs&&usLeft&&!goingRight)||(!isUs&&!usLeft&&goingRight)){setLoc(S.loc==='V'?'L':'V');z.classList.add('swapped');setTimeout(()=>z.classList.remove('swapped'),450)}}};
z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',fin)}
function eliminarM(){confirmar(L.confDelM,()=>{S.ev=[];S.subs=[];S.redo=[];S.q=1;S.rp='';S.pista=[];S.jugaron=[];S.rival='';S.fecha=hoy();S.loc='L';S.view='cfg';cur=null;cambio=S.jug.length>0;OUT=[];IN=[];save();render()})}
const vsT=(m,rv)=>m.loc==='V'?`${rv} vs ${TEAM}`:`${TEAM} vs ${rv}`;
const rsT=(m,a,b)=>b===''||b==null?`${a} ${L.pts}`:(m.loc==='V'?`${b} - ${a}`:`${a} - ${b}`);
function confirmar(t,f){$('mtxt').textContent=t;$('msi').onclick=()=>{cerrar();f()};$('modal').classList.remove('hide')}
function cerrar(){$('modal').classList.add('hide')}
function nuevo(){confirmar(L.confNew,()=>{S.ev=[];S.subs=[];S.redo=[];S.q=1;S.rp='';S.pista=[];S.jugaron=[];cur=null;save();render();$('msg').textContent=''})}
function swInit(){if(!('serviceWorker' in navigator))return;navigator.serviceWorker.register('sw.js').then(reg=>{
const show=()=>{if(document.getElementById('updb'))return;const b=document.createElement('div');b.id='updb';b.innerHTML=`<span>${L.upd}</span><button>${L.updBtn}</button>`;b.querySelector('button').onclick=()=>{const w=reg.waiting;if(w)w.postMessage('skip')};document.body.appendChild(b)};
if(reg.waiting&&navigator.serviceWorker.controller)show();
reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)show()})});
setInterval(()=>reg.update().catch(()=>{}),3600000)}).catch(()=>{});
let rl=!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rl){rl=false;return}rl=true;location.reload()})}
(async()=>{try{await DB.open()}catch(e){document.body.innerHTML='<p style="color:#fff;padding:20px">No se puede abrir el almacenamiento del dispositivo.</p>';return}
CL=await DB.get('CL');if(!CL||!CL.equipos||!CL.equipos.length){const s1=await DB.get('S'),h1=await DB.get('H');CL={clubs:[{id:'c1',nombre:L.myClub,logo:null,acc:'#D7141A'}],equipos:[{id:'e1',club:'c1',cat:L.myTeam,kits:(s1&&s1.kits)||null}],activo:'e1'};if(s1)await DB.set('S:e1',s1);if(h1)await DB.set('H:e1',h1);await DB.set('CL',cl(CL))}
const s0=await DB.get('S:'+CL.activo);if(s0)S=Object.assign(S,s0);H=(await DB.get('H:'+CL.activo))||[];aplicaClub();const l0=await DB.get('L');if(l0&&T[l0]){LANG=l0;L=T[l0]}
if(!S.jug.length&&!H.length&&Array.isArray(CFG.seed)){S.jug=CFG.seed.map((n,i)=>({id:1000+i,d:String(n[0]),n:n[1]}));save()}
H.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
if(!S.view)S.view=S.ev.length?'play':'cfg';
if(S.pista.length<5&&S.jug.length)cambio=true;
curTab=S.jug.length?'partido':'equipo';
build();swInit()})();
