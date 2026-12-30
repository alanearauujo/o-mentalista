T = [
("motorista particular", "private chauffeur", "chófer particular"), ("chef da casa", "house chef", "chef de la casa"),
("assistente pessoal", "personal assistant", "asistente personal"), ("personal trainer", "personal trainer", "entrenador personal"),
("jardineiro da propriedade", "estate gardener", "jardinero de la finca"), ("jardineira da propriedade", "estate gardener", "jardinera de la finca"),
("h e", "h and", "h y"), ("pagou uma conta", "paid a bill", "pagó una cuenta"), ("num restaurante", "at a restaurant", "en un restaurante"),
("num posto", "at a gas station", "en una gasolinera"), ("vivia brigando com", "was always fighting with", "siempre se peleaba con"),
("h30 eu estava resolvendo umas coisas na cidade.", ":30 I was running some errands in town.", "h30 estaba haciendo unos recados en la ciudad."),
("pistas essenciais", "more essential clues", "pistas esenciales"),
("Dizer a verdade", "Tell the truth", "Decir la verdad"), ("Paciência", "Patience", "Paciencia"),
("Português", "Português", "Português"), ("English", "English", "English"), ("Español", "Español", "Español"),
# arco: destaque, lembrete e "Anteriormente"
("Me lembre no dia", "Remind me on the day", "Recuérdamelo ese día"),
("Jane &amp; Lisbon · capítulo novo", "Jane &amp; Lisbon · new chapter", "Jane &amp; Lisbon · capítulo nuevo"),
("Jane &amp; Lisbon · próximo capítulo:", "Jane &amp; Lisbon · next chapter:", "Jane &amp; Lisbon · próximo capítulo:"),
("Jane & Lisbon:", "Jane & Lisbon:", "Jane & Lisbon:"),
("Abra o arquivo baixado para pôr o capítulo na sua agenda.", "Open the downloaded file to add the chapter to your calendar.", "Abre el archivo descargado para añadir el capítulo a tu calendario."),
("Vínculo entre os dois:", "Bond between them:", "Vínculo entre los dos:"),
("Anteriormente…", "Previously…", "Anteriormente…"),
("Momento", "Moment", "Momento"),
# erros do servidor
("__srv:muitas tentativas nesta conta, espere alguns minutos", "too many attempts on this account, wait a few minutes", "demasiados intentos en esta cuenta, espera unos minutos"),
("__srv:o jogo chegou ao limite de contas, tente mais tarde", "the game has reached its account limit, try later", "el juego llegó al límite de cuentas, inténtalo más tarde"),
("Sair de todos os aparelhos", "Sign out everywhere", "Cerrar sesión en todos los dispositivos"),
("Sair desta conta em todos os aparelhos, inclusive neste?", "Sign out of this account on every device, including this one?", "¿Cerrar sesión de esta cuenta en todos los dispositivos, incluido este?"),
("Você saiu da conta em todos os aparelhos.", "You signed out on every device.", "Cerraste sesión en todos los dispositivos."),
("O jogo mudou de endereço e o seu progresso veio junto. Entre de novo na sua conta e salve este link!", "The game moved and your progress came along. Sign in to your account again and save this link!", "El juego cambió de dirección y tu progreso vino contigo. ¡Vuelve a entrar en tu cuenta y guarda este enlace!"),
("__srv:JSON inválido", "invalid JSON", "JSON no válido"),
("__srv:o apelido precisa ter de 2 a 16 caracteres", "the nickname must be 2 to 16 characters", "el apodo debe tener de 2 a 16 caracteres"),
("__srv:progresso grande demais ou inválido", "progress too large or invalid", "progreso demasiado grande o no válido"),
("__srv:calma, tente de novo daqui a pouco", "easy, try again in a bit", "tranquilo, inténtalo de nuevo en un rato"),
("__srv:calma, um envio a cada poucos segundos", "easy, one submission every few seconds", "tranquilo, un envío cada pocos segundos"),
("__srv:muitas contas criadas daqui, tente mais tarde", "too many accounts created from here, try later", "demasiadas cuentas creadas desde aquí, inténtalo más tarde"),
("__srv:muitas tentativas, espere um minuto", "too many attempts, wait a minute", "demasiados intentos, espera un minuto"),
("__srv:salvando rápido demais, tente daqui a pouco", "saving too fast, try again in a bit", "guardando demasiado rápido, inténtalo en un rato"),
("__srv:você já trocou o apelido muitas vezes, tente daqui a uma hora", "you've changed your nickname too many times, try again in an hour", "ya has cambiado el apodo demasiadas veces, inténtalo dentro de una hora"),
("__srv:não consegui ler agora, tente de novo", "couldn't load right now, try again", "no se pudo leer ahora, inténtalo de nuevo"),
("__srv:não consegui salvar agora, tente de novo", "couldn't save right now, try again", "no se pudo guardar ahora, inténtalo de nuevo"),
("__srv:a senha precisa ter de 6 a 72 caracteres", "the password must be 6 to 72 characters", "la contraseña debe tener de 6 a 72 caracteres"),
("__srv:avatar inválido", "invalid avatar", "avatar no válido"),
("__srv:esse apelido já está em uso", "that nickname is already taken", "ese apodo ya está en uso"),
("__srv:esse nome já tem dono", "that name is already taken", "ese nombre ya tiene dueño"),
("__srv:modo desconhecido", "unknown mode", "modo desconocido"),
("__srv:nome ou senha incorretos", "wrong name or password", "nombre o contraseña incorrectos"),
("__srv:nome precisa ter de 2 a 16 caracteres", "the name must be 2 to 16 characters", "el nombre debe tener de 2 a 16 caracteres"),
("__srv:o progresso mudou em outro aparelho", "your progress changed on another device", "tu progreso cambió en otro dispositivo"),
("__srv:pontuação fora do limite", "score out of range", "puntuación fuera de límite"),
("__srv:progresso inválido", "invalid progress", "progreso no válido"),
("__srv:sessão inválida ou expirada, entre de novo", "invalid or expired session, sign in again", "sesión no válida o caducada, vuelve a entrar"),
]
T += [
("perguntas", "questions", "preguntas"), ("vistas", "seen", "vistas"),
("Recorde: 0 dias", "Best: 0 days", "Récord: 0 días"),
]
T += [("Ranking online ·", "Online leaderboard ·", "Ranking en línea ·"), ("jogador", "player", "jugador"), ("jogadores", "players", "jugadores")]
T += [("Ver mais", "Show", "Ver"), ("capítulos", "more chapters", "capítulos más"), ("Ver mais 1 capítulo", "Show 1 more chapter", "Ver 1 capítulo más"),
      ("Ver mais 1 momento", "Show 1 more moment", "Ver 1 momento más"), ("Mostrar menos", "Show less", "Mostrar menos"),
      ("Silhueta", "Build", "Silueta"), ("Reta", "Straight", "Recta"), ("Curvilínea", "Curvy", "Curvilínea"), ("Seu agente", "Your agent", "Tu agente")]
T += [("momentos", "more moments", "momentos más")]
T += [("Sair da prévia", "Leave preview", "Salir de la vista previa"), ("Prévia", "Preview", "Vista previa"), ("PRÉVIA", "PREVIEW", "VISTA PREVIA"),
      ("Prévia: nada deste capítulo foi salvo. Vínculo que você teria:", "Preview: nothing from this chapter was saved. Bond you would have:", "Vista previa: nada de este capítulo se guardó. Vínculo que tendrías:"),
      ("neste capítulo).", "this chapter).", "en este capítulo)."),
      ("Modo prévia: capítulos futuros abertos, nada deles é salvo.", "Preview mode: future chapters unlocked, nothing from them is saved.", "Modo vista previa: capítulos futuros abiertos, nada de ellos se guarda.")]
T += [("Trilha sonora", "Soundtrack", "Banda sonora"), ("Trilha sonora nas histórias", "Soundtrack in the stories", "Banda sonora en las historias"),
      ("Música original que muda com cada cena e aperta nos momentos de tensão.", "Original music that changes with every scene and tightens in the tense moments.", "Música original que cambia con cada escena y aprieta en los momentos de tensión."),
      ("ABERTO 24H", "OPEN 24H", "ABIERTO 24H"), ("MENTES & MISTÉRIOS", "MINDS & MYSTERIES", "MENTES Y MISTERIOS"), ("NO AR", "ON AIR", "AL AIRE")]
T += [("Testar som", "Test sound", "Probar sonido"),
      ("Os efeitos sonoros estão desligados. Marque \"Efeitos sonoros\" aqui em cima e teste de novo.", "Sound effects are off. Tick \"Sound effects\" above and test again.", "Los efectos de sonido están apagados. Marca \"Efectos de sonido\" arriba y prueba de nuevo."),
      ("Este navegador não deixou o jogo tocar som.", "This browser didn't let the game play sound.", "Este navegador no dejó que el juego reprodujera sonido."),
      ("O jogo tocou 4 notas agora. Se você não ouviu, aumente o volume de mídia do celular (é outro, separado do volume da campainha) e confira se o fone ou o Bluetooth não estão conectados.", "The game just played 4 notes. If you didn't hear them, turn up your phone's media volume (it's separate from the ringer volume) and check no headphones or Bluetooth are connected.", "El juego acaba de tocar 4 notas. Si no las oíste, sube el volumen multimedia del móvil (es distinto del volumen del timbre) y comprueba que no haya auriculares ni Bluetooth conectados."),
      ("O navegador está segurando o som (estado:", "The browser is holding the sound back (state:", "El navegador está reteniendo el sonido (estado:"),
      ("). Toque em qualquer lugar da página e teste de novo.", "). Tap anywhere on the page and test again.", "). Toca en cualquier parte de la página y prueba de nuevo.")]
T += [("Cho (mensagem)", "Cho (text)", "Cho (mensaje)"), ("Rigsby (mensagem)", "Rigsby (text)", "Rigsby (mensaje)")]
T += [("Annie (mensagem)", "Annie (text)", "Annie (mensaje)")]
T += [("Jane (mensagem)", "Jane (text)", "Jane (mensaje)"), ("Lisbon (mensagem)", "Lisbon (text)", "Lisbon (mensaje)")]
T += [("Jane (de olhos fechados)", "Jane (eyes closed)", "Jane (con los ojos cerrados)")]

T += [('Cho (no rádio)', 'Cho (radio)', 'Cho (radio)'), ('Rigsby (no rádio)', 'Rigsby (radio)', 'Rigsby (radio)'), ('Van Pelt (no rádio)', 'Van Pelt (radio)', 'Van Pelt (radio)'), ('Homem grisalho', 'Gray-haired man', 'Hombre canoso')]
T += [("Mercer","Mercer","Mercer"),("Vivian","Vivian","Vivian")]
