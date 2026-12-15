# Troldeikon-opdatering – app 16.6-beta.1

Denne opdatering udskifter **32 eksisterende ikonfiler** i `pwa/art/` uden at ændre deres nøgler, så tidligere oprettede opgaver og belønninger automatisk bruger de nye billeder.

- **Opgaver:** `task-01` til `task-19`, inklusive Familiesamvær og Fyld vandflasken op.
- **Belønninger:** `reward-01` til `reward-10` samt `reward-17` (Penge på skolen), `reward-18` (V-Bucks) og `reward-19` (Kørsel).
- De nye filer er individuelle transparente WebP-billeder i 128 × 128 px, optimeret til ikonvisning.
- Opgaveillustrationerne blev adskilt og gennemgået individuelt for at undgå motivdele fra nabobilleder.
- Avatarerne og de originale fejringsanimationer er uændrede.
- **Belønninger 11–16** (Slik, Gavekort, Forlystelsespark, Vælg aftensmad, Familietur, Gave) beholder foreløbig deres eksisterende ikonfiler. Der er endnu ikke fremstillet nye, særskilte troldemotiver til disse seks.

## Opdatering

Genbyg Familieopgaver-containeren med den nye `app.py` og hele `pwa/art/`-mappen; bevar databasevolumen og `.env`. Genindlæs derefter appen. Genstart Home Assistant-integrationen, så dens server-side billedcache henter de nye billeder igen; selve integrationsversionen behøver ikke ændres.

## Kontrol

De nye billedfiler har gennemsigtig baggrund, anvender eksisterende ikon-ID'er og kan hentes over appens normale `/pwa/art/<id>.webp`-ruter. Automatiske tests kontrollerer billedernes format, dimensioner og alpha-kanal.
