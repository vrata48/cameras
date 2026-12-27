# Foťáky Fujifilm a Canon

Databáze foťáků a stránka na jejich porovnání. Čisté HTML, CSS a JavaScript, nic se nesestavuje.

- `data/fotaky.json`: databáze, jeden záznam na model
- `img/<id>-t|f|b.jpg`: fotky shora, zepředu a zezadu
- `img/thumb/<id>.jpg`: náhled 132 × 90 px
- `index.html`, `style.css`, `app.js`: stránka

Stránka: https://vrata48.github.io/cameras/

## Spuštění

```
python3 -m http.server
```

Pak otevři http://localhost:8000. Přímo ze souboru stránka data nenačte.

## Přidání modelu

Zkopíruj záznam v `data/fotaky.json`, dej mu nové `id` a uprav hodnoty.

| Pole | Význam |
|---|---|
| `stav` | text u názvu (`mám`, `sleduji`), prázdný = nic. Vyplněný stav model rovnou označí hvězdičkou |
| `rada` | klíč řady, popisy jsou v `RADY` v `app.js` |
| `kolecka` | popsaná kolečka: `cas`, `kompenzace` (true/false), `iso` (`ano`, `ne`, `v kolečku času`) |
| `vyklapeni` | `nahoru`, `do strany`, `pevný`, `dolů` |
| `stabilizace` | EV podle výrobce, 0 = nemá |
| `sirka`, `vyska`, `hloubka` | mm |
| `hmotnost` | g s baterií |
| `cena` | Kč, nejnižší za kus aspoň v dobrém stavu, 0 = bez nabídky |
| `fotky` | cesta, název na Wikimedia Commons, autor a licence |

## Zdroje a licence

Ceny Fujifilmu jsou z 25. 12. 2026, Canonu z 27. 12. 2026. Fotky jsou z Wikimedia Commons pod licencemi uvedenými u každé z nich.
