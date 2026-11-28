# Šķērslaukumu uzskaite

Lauka aplikācija meža inventarizācijai. Tajā ievada šķērslaukumu (G), caurmēru (D) un augstumu (H) pa sugām un stāviem vairākos parauglaukumos. Aplikācija rēķina vidējos rādītājus, sastāva formulu un krāju katram nogabalam.

Darbojas iPhone kā lietotne no sākuma ekrāna, arī bez interneta. Dati glabājas tikai telefonā.

## Ko aplikācija dara

- Cirsmas ar vairākiem nogabaliem (kv. apgabals, kvartāls, nogabals, līdz 3 cipariem) un komentāriem
- Parauglaukumu tabula: sugas rindās, parauglaukumi kolonnās, ievade pa G / D / H
- Viena suga vairākos stāvos (I, II, III)
- Vidējais G, ar G svērtais vidējais D un H, sastāva formula pa stāviem
- Krāja M, m³/ha pēc I. Liepas stumbra tilpuma formulas (stumbri ar mizu)
- Sugu krāsas pēc vecuma grupas
- PDF kopsavilkums un Excel fails vienai vai vairākām cirsmām
- Rezerves kopija (JSON), lai datus pārnestu uz citu ierīci

## Publicēšana ar GitHub Pages

1. Augšupielādē visus šīs mapes failus repozitorija saknē (`index.html` jābūt saknē).
2. **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, zars **main**, mape **/(root)**, **Save**.
3. Pēc 1–2 minūtēm lapa būs pieejama adresē `https://<lietotājvārds>.github.io/<repozitorijs>/`.

## Uzstādīšana iPhone

1. Atver lapas adresi **Safari** pārlūkā.
2. **Kopīgot → Pievienot sākuma ekrānam → Pievienot**.
3. Pirmo reizi atver ar internetu, pēc tam lietotne strādā arī bez zonas.

Jau ievadītos datus no citas ierīces pārnes ar rezerves kopiju: sadaļā "Saglabātās cirsmas" izmanto **Rezerves kopija** vienā ierīcē un **Ielādēt rezerves kopiju** otrā.

## Svarīgi

- Dati glabājas tikai konkrētajā telefonā un pārlūkā. Regulāri taisi rezerves kopiju un saglabā to Failos, iCloud Drive vai e-pastā.
- Atjauninot aplikāciju, `sw.js` failā palielini versiju (`skerslaukumi-v1` → `skerslaukumi-v2`), lai telefoni ielādētu jaunos failus.

## Faili

| Fails / mape | Kas tas ir |
|---|---|
| `index.html` | Pati aplikācija |
| `sw.js` | Bezsaistes darbs (kešatmiņa) |
| `manifest.webmanifest` | Lietotnes nosaukums un ikonas |
| `icon/` | Aplikācijas ikonas |
| `fonts/` | IBM Plex Sans fonti un PDF fonts (DejaVu) |
| `lib/` | jsPDF, jsPDF-AutoTable un SheetJS PDF un Excel failu veidošanai |
