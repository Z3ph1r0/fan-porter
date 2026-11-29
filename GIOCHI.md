# Giochi

Sono Zephiro. Qui segno quello che ho acceso io sulla Switch, non una lista di marketing.

A novembre 2026 ho esportato di nuovo i titoli che avevo già in mano e li ho aperti dall'homebrew. **Tutti quelli sotto partono.** Pokémon Z l'ho giocato per intero: per me è al 100%. Sugli altri ho fatto circa un'ora ciascuno.

Il ritmo è 40 fps sui giochi leggeri: a 60 vanno troppo forti. Rejuvenation e Xenoverse sono pesanti, li lascio senza tetto.

## Li ho accesi io

- Nova
- Relict
- Reminiscencia
- Pokémon GS Vitro
- Pokémon Z (giocato in fondo)
- Realidea System
- Pokémon Añil
- Pokémon Rejuvenation (parte, è pesante: ritmo libero)
- Pokémon Ópalo
- Pokémon Xenoverse (parte, è pesante: ritmo libero)

Il profilo, da una cartella vergine del PC, deve darti la stessa uscita. Se un export Ruby 1.8 non parte, di solito manca `lib/nx-ruby18.rb` aggiornato (Realidea, Z, Vitro, Ópalo, Xenoverse).

## Profili del motore, non li ho controllati io

Pokémon Reborn, Iberia, Titan e Vanguard arrivano dalle note sull'emulatore dell'autore del motore, settembre 2026. Reborn non è Rejuvenation. Uranium parte e si ferma prima della prima mappa giocabile. Sono piste, non una promessa mia.

Reborn e Uranium sono pesanti: ritmo libero. Iberia, Titan e Vanguard restano a 40 finché non so come girano.

## Aggiungere un gioco

Copio `profili/esempio/` in `profili/<slug>/` e cambio `perfil.json`:

- `slug` è il nome della cartella sulla SD.
- `detectar.titulo` è la regex sul titolo di Game.ini. Un file in comune non basta: Rejuvenation e Reborn condividono `ScriptLoader.rb` e sono due profili. Reborn ha `^Pokemon Reborn$`.
- `motor` è `ruby31` o `ruby18`.
- `ritmo` è `40` per un gioco leggero, `libero` per uno che già sta intorno ai 30 fps. `libero` non lo rallenta. In gioco il menu può ancora passare a 40, 45 o 30.
- `mkxp` è lo schermo. `shims`, `preload`, `sueltos`, `excluir` dicono cosa copiare e cosa lasciare fuori dallo zip.

Se nella stessa cartella ci sono una DLL Ruby 3 e `RGSS102`, la stima della famiglia sbaglierebbe. Allora aggiungo una riga in `INPUT_PROFILES`, dentro `engine.py`, con `family` e `tasti`. Realidea ha la DLL Ruby 3 ma gli script sono 1.8: la riga forza `ruby18`. Reminiscencia ha anche `RGSS102` ma gli script sono Ruby 3: la riga forza `ruby31`.

Poi preparo la scheda e la provo sulla Switch. Finché non l'ho accesa io, non la metto nella lista sopra.
