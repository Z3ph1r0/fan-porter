# Fan D Porter

Sono Zephiro.

Fan D Porter è un porter per Windows. Ci metti un fan game per PC (RPG Maker XP / Pokémon Essentials) e ti preparo una cartella da copiare sulla SD e aprire dall'homebrew di una Switch con Atmosphere. Niente emulazione Android, niente altri giri: `sdmc:/switch/<slug>/` e via, tenendo R su un gioco installato.

L'ho provato su diversi titoli. Pokémon Z l'ho portato in fondo; sugli altri ho fatto circa un'ora ciascuno. Partono e si giocano, ma il progetto è ancora embrionale. Se ti ci metti, puoi farlo crescere molto più di così.

L'ho sviluppato interamente in vibe coding. Ci ho messo anima e corpo a testare i giochi e a sistemare i buchi che uscivano sulla console.

Questa è la versione **1.0**. L'uso è gratuito: se lo usi, lo modifichi o lo condividi, citami. Le condizioni sono in `LICENZA.txt`.

Scarica lo zip della [release](https://github.com/Z3ph1r0/fan-porter/releases/latest), non il codice di questo repository. Estrailo tutto e avvia `Fan D Porter.exe`. Accanto all'exe deve esserci Python: se apri solo il codice da GitHub, manca, e il programma te lo dice.

Il motore sulla console non l'ho scritto io. È [rgss-switch](https://github.com/randygil/rgss-switch) 0.2.4 di randygil, GPL-2.0+ (`LICENZA-MOTORE.txt`), sopra mkxp-z e CRuby. Non lo ricompilo. Scarico lo zip che ha pubblicato lui, poi ci metto gli shim Ruby e un profilo per gioco.

I fan game non stanno in questo repository. Restano dei loro autori. Non sono di Nintendo né di The Pokémon Company.

Un aggiornamento sostituisce i file del programma con `fdp-aggiornamento.zip`. Python, il motore, i giochi e le impostazioni restano dove sono. Il numero di build è `versione.txt`.

Quali giochi ho visto partire, e come se ne aggiunge uno, sta in [GIOCHI.md](GIOCHI.md).

## Se vuoi metterci le mani

Il programma è Python e tkinter. I file da leggere sono `app.py`, `ui.py`, `i18n.py`, `engine.py`, `icona.py`, `splash.py`, `runtime/` e `profili/`.

`runtime/nx-porter.rb` è lo shim che finisce per ultimo in `lib/`. `runtime/nx-ruby18.rb` entra solo per i giochi Ruby 1.8.

`Lib/`, `python.exe` e `pythonw.exe` accanto a questi file sono il runtime con cui parte l'exe. Non sono il progetto. `LICENSE.txt` è la licenza di quel Python, non di Fan D Porter. Nel repository pubblico non vanno i fan game, non vanno le chiavi della console (`prod.keys`, `.switch`) e non va il motore ricompilato: si scarica la release 0.2.4 di randygil. Il `.gitignore` tiene fuori quel runtime.
