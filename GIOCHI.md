# Games

I'm Zephiro. This is what I launched on my Switch, not a marketing list.

In November 2026 I exported the titles I already had and opened them from homebrew. **Everything below boots.** Pokémon Z I played through: for me it is 100%. The others I ran for about an hour each.

Light games are capped at 40 fps: at 60 they run too fast. Rejuvenation and Xenoverse are heavy, so I leave the cap off.

## I launched these

- Nova
- Relict
- Reminiscencia
- Pokémon GS Vitro
- Pokémon Z (played through)
- Realidea System
- Pokémon Añil
- Pokémon Rejuvenation (boots, heavy: uncapped)
- Pokémon Ópalo
- Pokémon Xenoverse (boots, heavy: uncapped)

A virgin PC folder plus the profile should give the same output. If a Ruby 1.8 export does not start, `lib/nx-ruby18.rb` is usually stale (Realidea, Z, Vitro, Ópalo, Xenoverse).

## Engine profiles I have not checked myself

Pokémon Reborn, Iberia, Titan and Vanguard come from the engine author's emulator notes, September 2026. Reborn is not Rejuvenation. Uranium starts and dies before a playable map. Those are leads, not a promise from me.

Reborn and Uranium are heavy: uncapped. Iberia, Titan and Vanguard stay at 40 until I know how they feel.

## Adding a game

I copy `profili/esempio/` to `profili/<slug>/` and edit `perfil.json`:

- `slug` is the folder name on the SD.
- `detectar.titulo` is the regex on Game.ini's title. A shared file is not enough: Rejuvenation and Reborn both ship `ScriptLoader.rb` and need two profiles. Reborn is `^Pokemon Reborn$`.
- `motor` is `ruby31` or `ruby18`.
- `ritmo` is `40` for a light game, `libero` for one that already sits around 30 fps. `libero` does not slow it down. In-game the menu can still switch to 40, 45 or 30.
- `mkxp` is the screen. `shims`, `preload`, `sueltos`, `excluir` say what to copy and what to leave out of the zip.

If the same folder has a Ruby 3 DLL and `RGSS102`, family detection would guess wrong. Then I add a row in `INPUT_PROFILES` inside `engine.py`, with `family` and `tasti`. Realidea has a Ruby 3 DLL but 1.8 scripts: the row forces `ruby18`. Reminiscencia also has `RGSS102` but Ruby 3 scripts: the row forces `ruby31`.

Then I prepare the card and try it on the Switch. Until I have launched it myself, it stays off the list above.
