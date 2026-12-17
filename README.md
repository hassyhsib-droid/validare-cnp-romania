# Generator CNP România și validare CNP în JavaScript pentru date sintetice de test

## Validare CNP pe straturi pentru formulare românești și API-uri și testare software sigură

Acest depozit GitHub oferă un exemplu mic și clar de validare CNP în JavaScript pentru echipe care construiesc formulare românești și API-uri și produse digitale pentru piața din România. Codul arată cum se verifică structura S AA LL ZZ JJ NNN C dincolo de un regex CNP simplu. El tratează data calendaristică reală și codul de județ sau sector și cifra de control calculată cu cheia 279146358279 și regula specială a restului 10. Scopul este educațional și practic pentru dezvoltatori și testeri QA și studenți care vor să înțeleagă validarea formatului fără să folosească date personale reale în dezvoltare sau în demonstrații sau în documentație.

Un principiu trebuie stabilit de la început și repetat în fiecare proiect care atinge date personale. Testarea și demonstrațiile și capturile de ecran și tichetele de suport nu au nevoie de coduri personale reale. Valorile folosite în acest depozit sunt sintetice și sunt create doar pentru testare și demo și educație. Ele nu sunt coduri oficiale și nu trebuie folosite pentru identitate sau documente sau contracte sau conturi sau verificarea vârstei sau acces la servicii. Validarea formatului arată doar o relație între cifre și reguli cunoscute. Ea nu dovedește identitatea unei persoane și nu dovedește emiterea oficială a unui cod și nu dovedește vârsta sau eligibilitatea cuiva.

## De ce este util un validator CNP pentru dezvoltatori români

Multe produse românești au un câmp pentru codul numeric personal în formulare de înregistrare sau în fluxuri de verificare a datelor sau în panouri administrative sau în integrări cu parteneri. Echipa are nevoie de o regulă clară și testabilă pentru a respinge greșelile evidente de tastare înainte ca datele să ajungă în baza de date. O validare bună îmbunătățește calitatea datelor și reduce tichetele de suport și ajută utilizatorul să corecteze câmpul fără frustrare. Ea ajută și echipa de testare să construiască cazuri pozitive și negative și de limită cu exemple sintetice fixe și ușor de explicat.

Problema apare atunci când validarea este redusă la o singură expresie regulată copiată dintr-un articol vechi. Un regex CNP simplu poate confirma treisprezece cifre și poate limita prima cifră la un interval acceptat. El nu poate înțelege calendarul și nu poate calcula cifra de control și nu poate decide dacă un cod de județ este acceptat de produs. O valoare cu luna 13 poate trece printr-un filtru slab. O valoare cu ziua 31 într-o lună cu treizeci de zile poate trece la fel. O valoare cu ultima cifră greșită poate ajunge în sistem dacă nimeni nu verifică suma ponderată. Formularul pare strict din exterior, dar calitatea datelor rămâne slabă în interior.

Acest exemplu separă regulile în straturi mici și lizibile. Fiecare strat are un rol clar și poate fi testat separat. Regexul verifică forma de bază. Codul obișnuit verifică data și lista de coduri JJ și cifra de control. Această separare este mai ușor de revizuit de colegi și mai ușor de actualizat atunci când regulile de produs se schimbă. Ea este și mai ușor de explicat în documentația API și în mesajele de eroare pentru utilizatori români.

## Ce conține acest depozit de validare CNP

Depozitul conține un fișier principal cu funcția de validare și un fișier de teste simple cu opt cazuri sintetice și o licență MIT și o imagine de previzualizare socială pentru prezentarea proiectului. Codul este scris în JavaScript simplu și nu cere biblioteci externe. El poate fi citit rapid de un dezvoltator junior și poate fi adaptat într-un proiect Node sau într-un serviciu backend sau într-o bibliotecă internă de validare. Structura mică este intenționată, deoarece scopul este învățarea regulilor și nu ascunderea lor într-un cadru mare de lucru.

Fișierul principal se află în directorul src și exportă funcția validateCnp. Funcția primește o valoare și returnează adevărat sau fals. Ea respinge valorile care nu sunt text și valorile cu lungime greșită și valorile cu litere și valorile cu prima cifră în afara intervalului acceptat. Apoi verifică data pentru cazurile obișnuite și verifică luna și ziua la nivel de bază pentru cazurile de rezident și verifică codul JJ dintr-o listă întreținută și verifică cifra de control. Ordinea verificărilor este vizibilă în cod și urmează structura naturală a codului numeric personal.

Fișierul de teste se află în directorul test și rulează opt cazuri sintetice. Trei cazuri sunt valide ca format și includ regula restului 10. Cinci cazuri sunt invalide și acoperă cifra de control greșită și luna imposibilă și ziua imposibilă în februarie și codul de județ necunoscut și lungimea greșită. Testele sunt simple și pot fi extinse de echipă cu cazuri pentru ani bisecți și sectoare din București și codul 70 și spații interne și câmp gol și valori care nu sunt text.

## Structura CNP explicată pentru validare corectă

Codul numeric personal românesc are treisprezece cifre și este prezentat frecvent în forma S AA LL ZZ JJ NNN C. Fiecare grup are o semnificație diferită și fiecare grup cere o verificare diferită. Validarea pe straturi respectă această structură în loc să trateze valoarea ca pe un șir opac de cifre. Această abordare ajută echipa să scrie teste pe grupuri de reguli și să diagnosticheze rapid un eșec atunci când o regulă se schimbă sau când un exemplu vechi devine greșit.

Prima cifră este S. În cazurile obișnuite, ea oferă informații despre sex și secol. Valorile 1 și 2 trimit la anii o mie nouă sute. Valorile 3 și 4 trimit la anii o mie opt sute. Valorile 5 și 6 trimit la anii două mii. Valorile 7 și 8 apar în cazuri de rezident și cer o decizie explicită de produs, deoarece secolul nu se deduce la fel de direct doar din prima cifră. Un regex poate limita prima cifră, dar nu poate documenta decizia de produs și nu poate construi data completă pentru verificarea calendarului.

Următoarele șase cifre sunt AA LL ZZ. AA este anul cu două cifre în secolul indicat de S. LL este luna. ZZ este ziua. Aceste cifre trebuie să formeze o dată reală. Luna trebuie să fie între 01 și 12. Ziua trebuie să existe în luna respectivă. Februarie trebuie tratat cu reguli de an bisect. O verificare separată a lunii și a zilei nu este suficientă, deoarece ziua 31 nu există în fiecare lună și ziua 30 februarie nu există niciodată și ziua 29 februarie există doar în anii bisecți.

Următoarele două cifre sunt JJ. Acesta este codul de județ sau codul de sector pentru București. Nu este un cod de țară. Lista acceptată trebuie revizuită periodic, deoarece exemplele vechi copiate din articole pot lipsi valori importante. Codul 70 trebuie inclus acolo unde regulile produsului îl cer. Sectoarele Bucureștiului trebuie tratate corect prin codurile lor cunoscute. O listă păstrată într-un singur loc este mai sigură decât o expresie regulată lungă care îngheață codurile într-un text greu de citit și greu de actualizat.

Următoarele trei cifre sunt NNN. Aceasta este partea de secvență. Pentru validarea de format, verificarea principală este că cele trei caractere sunt cifre. Orice regulă suplimentară de produs trebuie documentată separat și testată separat. Partea de secvență nu trebuie folosită pentru a ghici identitatea unei persoane și nu trebuie expusă inutil în jurnale sau rapoarte sau evenimente de analiză. Chiar și atunci când valoarea este sintetică, obiceiul de a proteja câmpul complet ajută echipa să evite scurgerile atunci când lucrează cu date reale în producție.

Ultima cifră este C. Aceasta este cifra de control calculată din primele douăsprezece cifre cu cheia 279146358279. Fiecare cifră se înmulțește cu greutatea corespunzătoare din cheie și produsele se adună. Suma se împarte la 11 și restul se compară cu ultima cifră. Dacă restul este 10, cifra de control așteptată este 1. Această regulă specială trebuie testată permanent, deoarece multe implementări copiate o omit și resping valori sintetice corecte ca format. Cifra de control prinde multe greșeli de tastare, dar nu transformă o valoare sintetică într-un cod oficial.

## Cum folosești funcția de validare CNP în JavaScript

Funcția poate fi importată într-un proiect Node prin mecanismul obișnuit de module CommonJS. Exemplul de mai jos folosește o valoare sintetică din suita de teste și afișează rezultatul validării formatului. Într-un produs real, aceeași funcție trebuie apelată pe server la fiecare punct de intrare, chiar dacă interfața face și o verificare rapidă în browser pentru experiența utilizatorului.

```js
const validateCnp = require("./src/validate-cnp.js");
const rezultat = validateCnp("1850315123455");
console.log(rezultat);
```

Rezultatul așteptat pentru exemplul sintetic de mai sus este adevărat. Asta înseamnă doar că valoarea respectă regulile de format implementate în acest depozit. Nu înseamnă că valoarea aparține unei persoane și nu înseamnă că a fost emisă oficial și nu înseamnă că poate fi folosită în afara testării și demonstrației și educației. Documentația produsului și mesajele din interfață trebuie să păstreze această limită clară pentru utilizatori și pentru echipa de suport.

Pentru exemple suplimentare de test poți folosi un [generator CNP pentru date sintetice](https://generatorcnp.com) atunci când ai nevoie de valori valide ca format pentru dezvoltare și QA și documentație. Important este să marchezi mediile de test ca date fictive și să nu amesteci valorile sintetice cu nume reale sau adrese reale sau telefoane reale. O persoană fictivă coerentă pentru staging trebuie inventată complet și trebuie să fie ușor de recunoscut ca dată de test de către orice membru al echipei.

## Cum rulezi testele cu date sintetice

Testele se rulează cu Node dintr-un terminal deschis în rădăcina depozitului. Nu este nevoie de instalare de pachete pentru exemplul simplu. Comanda de mai jos execută cele opt cazuri sintetice și afișează fiecare caz trecut și un mesaj final de confirmare.

```bash
node test/validate-cnp.test.js
```

Dacă un test eșuează, mesajul de aserțiune arată descrierea cazului și ajută echipa să găsească regula afectată. Cazurile negative sunt construite astfel încât fiecare exemplu să încalce în principal o singură regulă. Această izolare face diagnosticul rapid și suita mai ușor de întreținut. Atunci când adaugi cazuri noi, păstrează același obicei și scrie o descriere scurtă în limba română pentru regula verificată.

Echipele care folosesc un cadru de testare existent pot muta cazurile în suita lor obișnuită și pot adăuga teste pentru contractul API și pentru mesajele de eroare și pentru accesibilitate. Valorile sintetice fixe trebuie rulate împotriva interfeței și a serverului ori de câte ori stiva permite. Ele devin un contract comun între echipe și reduc diferențele dintre validarea din browser și validarea de pe server.

## Regex CNP și limitele validării doar cu expresii regulate

Un regex CNP este util ca prim filtru pentru forma de bază. El poate respinge rapid literele și spațiile interne și lungimile greșite și multe greșeli evidente. Într-un API, respingerea timpurie economisește procesare și produce un răspuns clar. Într-un formular, aceeași verificare poate ghida utilizatorul înainte de trimitere. Problema începe atunci când echipa numește acest filtru validare completă și uită straturile cu semnificație calendaristică și matematică și de produs.

Un regex mai lung poate încerca să codifice luni și zile și coduri de județ. Rezultatul devine greu de citit și greu de testat și greu de actualizat. Chiar și atunci, expresia nu poate calcula suma ponderată pentru cifra de control. Nu poate înțelege anii bisecți cu secolul dedus din prima cifră. Nu poate exprima clar deciziile de produs pentru rezidenți sau pentru codul 70. Complexitatea mutată într-un regex nu dispare. Ea devine ascunsă și mai periculoasă pentru mentenanță și pentru revizuirea de securitate.

Regula practică este simplă și este urmată în acest depozit. Folosește regexul pentru forma de bază și folosește cod obișnuit pentru reguli cu semnificație. Codul obișnuit poate fi citit de colegi și poate fi testat pe grupuri de reguli și poate produce mesaje de eroare precise. Această separare este esențială pentru API-uri românești care trebuie să rămână stabile ani de zile și pentru formulare care trebuie să ajute utilizatorul fără promisiuni exagerate.

## Data calendaristică și anii bisecți în validarea CNP

Data inclusă în structura CNP trebuie verificată ca dată reală și nu ca intervale separate pentru lună și zi. Luna între 01 și 12 și ziua între 01 și 31 nu sunt suficiente. Validatorul trebuie să construiască anul complet pentru cazurile obișnuite și să verifice dacă ziua există în luna respectivă. Testele trebuie să includă 29 februarie într-un an bisect și 29 februarie într-un an obișnuit. Perechea de teste arată dacă validatorul înțelege calendarul sau doar intervalele numerice.

În JavaScript, obiectul Date trebuie folosit cu atenție. Construirea unei date invalide poate muta automat ziua în luna următoare. De aceea codul din acest depozit compară anul și luna și ziua rezultate cu valorile inițiale. În alte limbaje, funcțiile de calendar ale bibliotecii standard trebuie folosite în același spirit. Nu reinventa calendarul cu liste manuale dacă platforma oferă o verificare sigură și bine testată.

Pentru valorile de rezident cu prima cifră 7 sau 8, acest exemplu face o verificare de bază pentru lună și zi și lasă regulile mai stricte în responsabilitatea produsului. Decizia este vizibilă în cod și trebuie documentată și testată de echipa care adoptă exemplul. O echipă care are nevoie de reguli diferite trebuie să le scrie explicit și să adauge cazuri de test pentru ele, nu să le ascundă într-un regex mai lung sau într-un comentariu vag.

## Codul de județ și codul 70 și sectoarele Bucureștiului

Codul JJ este o listă de valori acceptate și nu un interval numeric simplu. Nu orice număr între 01 și 70 este automat valid pentru produs. Lista trebuie păstrată într-un singur loc și revizuită atunci când regulile se schimbă. Într-un sistem cu mai multe servicii, lista nu trebuie copiată în fiecare serviciu fără un mecanism de sincronizare și fără teste comune. Deriva dintre servicii produce respingeri contradictorii și tichete de suport care par erori ale utilizatorului.

Codul 70 este un bun exemplu de regulă care poate lipsi din exemplele vechi. Dacă produsul trebuie să îl accepte, testul pozitiv pentru codul 70 trebuie să existe permanent în suita de regresie. Dacă produsul nu îl acceptă dintr-un motiv de afaceri, decizia trebuie documentată și mesajul trebuie să fie precis. Tăcerea nu este o regulă. Același principiu se aplică sectoarelor Bucureștiului și oricărei decizii despre cazurile de rezident.

Atunci când actualizezi lista de coduri, adaugă mai întâi un caz sintetic de test care arată comportamentul dorit. Apoi modifică lista și rulează toată suita. Apoi actualizează documentația API și textele de ajutor din formulare dacă mesajul pentru utilizatori se schimbă. Această ordine mică previne diferențele dintre cod și documentație și ajută echipa de suport să răspundă corect atunci când un utilizator întreabă de ce o valoare a fost respinsă.

## Cifra de control CNP și cheia 279146358279

Cifra de control este stratul matematic al validării. Primele douăsprezece cifre se înmulțesc cu cheia 279146358279 și produsele se adună. Suma se împarte la 11. Restul se compară cu ultima cifră, cu regula specială că restul 10 înseamnă cifră de control 1. Această regulă trebuie testată separat și permanent. Multe implementări copiate o omit și resping valori sintetice corecte ca format, ceea ce creează confuzie în testare și în suport.

Exemplele sintetice din suita de teste ajută la verificarea calculului. Primele douăsprezece cifre 185031512345 dau suma ponderată 236 și restul 5, deci valoarea completă este 1850315123455. Primele douăsprezece cifre 275110801987 dau suma ponderată 272 și restul 8, deci valoarea completă este 2751108019878. Primele douăsprezece cifre 185031512002 dau suma ponderată 175 și restul 10, deci cifra de control este 1 și valoarea completă este 1850315120021. Aceste exemple sunt create pentru testare și nu trebuie să aparțină unei persoane reale.

O cifră de control corectă arată o relație matematică între cifre. Ea nu dovedește identitatea și nu dovedește emiterea oficială și nu dovedește vârsta sau eligibilitatea. Produsul și suportul și conținutul educațional trebuie să respecte această limită în fiecare text public. Limbajul precis protejează utilizatorii și atrage publicul potrivit pentru conținut despre validare și date sintetice și testare software.

## Validare pe server și mesaje clare în formulare românești

Validarea trebuie aplicată pe server la fiecare punct de intrare. Un formular web și o aplicație mobilă și un client API extern trebuie să treacă prin aceleași reguli de bază. Verificarea din browser îmbunătățește experiența, dar nu protejează sistemul. Oricine poate ocoli interfața și poate trimite date direct către API. Serverul este sursa de adevăr pentru reguli și pentru răspunsurile stabile de eroare.

Într-un formular românesc, mesajul de eroare trebuie scris în limba română corectă și cu diacritice atunci când publicul este român. Mesajul trebuie să spună că formatul trebuie verificat și trebuie să păstreze celelalte date completate, astfel încât utilizatorul să poată corecta câmpul fără să reia tot formularul. Nu spune că identitatea a fost confirmată doar pentru că formatul este corect. Nu promite că un cod generat pentru testare poate fi folosit oficial.

Accesibilitatea face parte din validare. Eroarea trebuie legată programatic de câmp pentru cititoarele de ecran. Câmpul trebuie să aibă o etichetă vizibilă și persistentă. Culoarea singură nu trebuie să indice problema. Focalizarea trebuie să ajungă la prima eroare sau la un rezumat clar după trimitere. Validarea în timp real trebuie să fie calmă și să nu anunțe erori înainte ca utilizatorul să termine de scris. Aceste detalii contează la fel de mult ca regula matematică atunci când produsul este folosit de oameni reali.

## Confidențialitate și date sintetice pentru testare sigură

Datele sintetice rezolvă problema exemplelor de test, dar sistemul din jurul formularului poate scurge valori reale. Jurnalele aplicației nu trebuie să conțină codul complet. Instrumentele de monitorizare a erorilor trebuie configurate pentru mascarea câmpurilor sensibile. Evenimentele de analiză nu trebuie să includă valoarea câmpului. Exporturile pentru suport trebuie limitate și mascate atunci când valoarea completă nu este necesară pentru rezolvarea problemei.

Mediile de staging trebuie să folosească persoane fictive coerente și marcate clar ca date de test. Numele și adresele și telefoanele și codurile trebuie inventate împreună pentru testare. Amestecarea unui cod sintetic cu date reale de contact creează confuzie și poate expune informații reale prin asociere. Copiile bazei de date de producție într-un mediu cu acces mai slab sunt un risc și nu o scurtătură de testare. Capturile de ecran și tichetele și documentația urmează aceeași regulă și trebuie să folosească exemple sintetice fixe din suita de regresie.

Echipa trebuie să verifice periodic paginile interne și tichetele vechi pentru valori reale strecurate din obișnuință. Obiceiul bun se construiește prin revizuire și prin exemple sigure ușor de găsit. Un depozit mic de validare cu teste sintetice ajută la formarea acestui obicei, deoarece oferă exemple gata de folosit atunci când un dezvoltator are nevoie rapid de o valoare validă ca format pentru un test sau pentru o demonstrație.

## Listă practică de verificare înainte de lansare

Înainte de lansarea unui formular sau a unui API cu validare CNP, echipa poate parcurge o listă scurtă de verificare. Exemplele sintetice pozitive trebuie să treacă în interfață și pe server. Regexul trebuie să verifice doar forma de bază și nu trebuie prezentat ca validare completă. Data de 29 februarie trebuie testată în an bisect și în an obișnuit. Codul JJ 70 și codurile de sector trebuie tratate conform regulilor documentate. Regula restului 10 la cifra de control trebuie să aibă un test permanent.

Cazurile negative trebuie să respingă lungimea greșită și literele și datele imposibile și codul JJ necunoscut și cifra de control greșită. Mesajele de eroare trebuie să fie clare și în limba română cu diacritice corecte. Accesibilitatea trebuie verificată cu tastatura și cu cititor de ecran și cu zoom mare. Jurnalele și rapoartele de erori și evenimentele de analiză nu trebuie să conțină valori complete. Datele de staging și demonstrație trebuie să fie sintetice și marcate clar ca date de test. Documentația API trebuie să explice normalizarea și erorile stabile și limitele validării formatului.

Această listă nu înlocuiește revizuirea juridică sau revizuirea de securitate pentru un produs care prelucrează date personale reale. Ea ajută echipa să evite greșelile tehnice frecvente și să păstreze limbajul public onest. Atunci când produsul are cerințe speciale pentru rezidenți sau pentru coduri noi sau pentru mesaje de eroare detaliate, regulile trebuie scrise explicit și testate și documentate înainte de lansare.

## Transparență despre proiect și concluzie pentru dezvoltatori

Am construit Generator CNP ca proiect propriu pentru valori sintetice și educație despre structura CNP. Sunt transparent cu privire la această legătură. Motivul pentru care menționez proiectul într-un depozit despre validare este practic. Echipele care construiesc API-uri și formulare românești au nevoie de exemple sigure pentru testare și demonstrații și învățare. Conținutul educațional despre limitele regexului și despre cifra de control ajută dezvoltatorii să înțeleagă de ce o valoare generată este doar validă ca format și niciodată oficială.

Folosește acest cod ca punct de pornire pentru învățare și pentru teste sintetice și adaptează regulile la produsul tău cu decizii documentate. Păstrează regexul mic și regulile cu semnificație în cod lizibil. Validează data ca dată reală și codul JJ dintr-o listă întreținută și cifra de control cu cheia 279146358279 și regula restului 10. Aplică regulile pe server și oglindește-le calm în interfață. Protejează jurnalele și datele de staging. Testează pe grupuri de reguli cu exemple sintetice fixe și cu explorare atentă înainte de lansare.

Această abordare produce formulare românești și API-uri mai sigure și mai ușor de întreținut. Ea respectă structura CNP și limitele matematicii și confidențialitatea utilizatorilor. Mai ales, ea înlocuiește promisiunea falsă a unei singure linii de regex cu un sistem de validare clar și testabil și onest pentru dezvoltatori și testeri QA din România.
