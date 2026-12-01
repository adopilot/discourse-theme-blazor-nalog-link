# Blazor linkovi naloga

Theme component (forum.robot.ba, ID 58). Linkovi u postovima na `https://blazor.robot.ba/ss/Akcija/{tip}/{id}?broj=...`
(nalog za izmjenu cijena, odbijenica) obično otvaraju novi tab i novo učitavanje Blazor WASM-a.
Ova komponenta presreće običan lijevi klik i šalje zahtjev u Blazor koji je korisnik već otvorio.

## Tok
1. Klik (bez Ctrl/Shift/Alt/Meta, samo lijevi taster) na link unutar `.cooked` koji odgovara obrascu.
2. `fetch(href, {method: "POST", mode: "cors", credentials: "include", body: ""})`. Prazno tijelo je potrebno
   jer IIS na POST bez Content-Length vraća 411.
3. Blazor odgovara JSON-om `{status, url, naslov, konekcija}`:
   - `poslano` → toast "Nalog poslan u Blazor"; Blazor preko SignalR-a otvara nalog u postojećem tabu
     (naslov taba treperi, desktop obavještenje).
   - `nije_otvoren`, `nije_prijavljen`, `zabranjeno`, ili bilo koja greška → toast s dugmetom "Otvori u Blazoru"
     koji otvara `url` (ili originalni href) u novom tabu.
4. Srednji klik i Ctrl+klik ostaju na običnom GET-u (stranica s linkom ako Blazor nije otvoren).

## Blazor strana (repo `adopilot/blazor`, privatan)
- Ruta `POST /ss/Akcija/{tip}/{id:int}?broj=` s CORS-om samo za `https://forum.robot.ba` (+ `Allow-Credentials`, `Vary: Origin`),
  i na 403/404 odgovorima. Dozvoljeni origini su u konfiguraciji `Forum:AkcijaOrigini`.
- Autentikacija: ASP.NET cookie (host-only, Lax); `forum.robot.ba` i `blazor.robot.ba` su isti site pa se cookie šalje.
- Provjera `Origin` i `Sec-Fetch-Site` na serveru; običan GET s cross-site zahtjeva ne šalje ništa u Blazor.

## Instalacija
Discourse → Admin → Appearance → Components → Install → From a git repository. Ovaj repo sadrži više komponenti,
pa komponentu dodajte iz foldera `blazor-nalog-link/` (kopirajte sadržaj u zaseban theme ili ga uvezite kao .zip).
Na forumu je komponenta kreirana direktno i uključena na svim temama.

## Povratak
Isključiti ili obrisati komponentu. Linkovi tada rade kao prije (novi tab).
