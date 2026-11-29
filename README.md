# Fan D Porter

I'm Zephiro.

Fan D Porter is a Windows porter. You drop in a PC fan game (RPG Maker XP / Pokémon Essentials) and I build a folder you copy to the SD card and launch from Atmosphere homebrew. No Android emulation, no extra steps: `sdmc:/switch/<slug>/`, hold R on an installed title.

I've tried several games. Pokémon Z I played through. The others I ran for about an hour each. They boot and they play, but this is still early. If you pick it up, you can take it much further.

I built it entirely with vibe coding. I put everything I had into testing the games and fixing what broke on the console.

This is version **1.0**. Use is free: if you use it, change it, or share it, credit me. Terms are in `LICENZA.txt`.

Download the zip from the [release](https://github.com/Z3ph1r0/fan-porter/releases/latest), not this repository's source tree. Extract everything and run `Fan D Porter.exe`. Python has to sit next to the exe. If you only clone the code from GitHub, it is missing, and the program will tell you.

The console engine is not mine. It is [rgss-switch](https://github.com/randygil/rgss-switch) 0.2.4 by randygil, GPL-2.0+ (`LICENZA-MOTORE.txt`), on mkxp-z and CRuby. I do not recompile it. I download his zip, then I add Ruby shims and a profile per game.

Fan games are not in this repo. They stay with their authors. They are not Nintendo's and not The Pokémon Company's.

An update replaces the program files with `fdp-aggiornamento.zip`. Python, the engine, your games and your settings stay put. The build id is `versione.txt`.

The app can switch between English and Italiano. Public pages are English.

Which games I actually launched, and how to add one, is in [GIOCHI.md](GIOCHI.md).

## If you want to hack on it

The program is Python and tkinter. Start with `app.py`, `ui.py`, `i18n.py`, `engine.py`, `icona.py`, `splash.py`, `runtime/` and `profili/`.

`runtime/nx-porter.rb` is the last shim copied into `lib/`. `runtime/nx-ruby18.rb` loads only for Ruby 1.8 games.

`Lib/`, `python.exe` and `pythonw.exe` next to these files are the runtime that starts the exe. They are not the project. `LICENSE.txt` is that Python's license, not Fan D Porter's. Do not put fan games, console keys (`prod.keys`, `.switch`) or a rebuilt engine in the public repo: download randygil's 0.2.4 release. `.gitignore` keeps that runtime out.
