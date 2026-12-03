# Junalähdöt sovellus

**Tekijä(t):** Eetu Pyykkö & Emil Salmenkylä

## Projektisuunnitelma

### Projektin idea

Junalähdöt sovellus projektin ideana on päivittyvä taulukko, joka hakee Digitraffic API:lla valitun juna-aseman lähtevien junien tiedot.
Projekti perustui aiempaan projekti 2, mutta tässä on muutettu DOM-skriptausta jQueryksi ja AJAX kutsut Axioksi. 

### Suunnitellut toiminnot

- jQueryllä korvattaisiin mahdollisemman paljon DOM skriptausta 
- AJAX kutsut korvataan Axioksella
- Käytetään ulkoisija kirjastoja, esim. SweetAlert2 yms.
- Häivitys lähtöjä haettaessa
- Parannettaisiin ulkoasua, jos kerkeää

### Rautalankamalli / luonnos

![Rautalankamalli](IMG/rautalankamalli.png)

## Verkkolinkit

- **Julkaistu sovellus:** [https://gtg4m3r.github.io/Projekti_3/](https://gtg4m3r.github.io/Projekti_3/)
- **GitHub-repositorio:** [https://github.com/GTG4M3R/Projekti_2](https://github.com/GTG4M3R/Projekti_3)

## Tietoja sovelluksesta

**[Junalähdöt]** on verkkosovellus, josta käyttäjä voi seurata junien tietoja. Käyttäjä voi valita neljästä asemasta: Helsinki, Pasila, Tikkurila ja Leppävaara, jonka jälkeen hän näkee Junan X lähtö kellonajan, raiteen ja määränpään.

## Teknologiat

### HTML – sivun rakenne
HTML muodostaa sivun rakenteen: aseman valinnan, hakupainikkeen ja lähtötaulukon. Taulukossa näytetään junan lähtöaika, tunnus, määränpää ja raide.

### CSS – ulkoasu ja asettelu
CSS määrittää sivun värit, fontit, välit ja taulukon ulkoasun. Responsiivinen asettelu mukauttaa näkymää puhelimelle ja suuremmalle inforuudulle.

### JavaScript – toiminnallisuus ja DOM-skriptaus, joita nyt korvattu jQueryllä
JavaScript hakee valitun aseman junatiedot Digitrafficin REST API:sta ja järjestää lähdöt aikajärjestykseen. Tiedot lisätään taulukkoon DOM-skriptauksen avulla. JavaScript hoitaa myös automaattipäivityksen minuutin välein, päivitysajan näyttämisen ja hakujen virheilmoitukset. 

DOM skriptausta pyritty korvaamaan jQueryllä. jQuery lukee nyt siis asemavalinnan, kuuntelee painikkeen klikkaukset ja lisää jokaiselle lähdölle rivin taulukkoon. Myös AJAX on korvattu tässä uudessa versiossa Axioksella, joka hakee tiedot Digitraffic API:sta. SweetAlert2 saatu projektiin Lähtötaulu ohje painikkeella, jota painamalla avautuu SweetAlert2 ohje sovelluksen käytöstä.

## Sovelluksen käyttö

1. Avaa julkaistu sovellus yllä olevasta linkistä.
2. Valitse alasveto valikosta haluttu juna-asema.
3. Paina "Näytä lähdöt" -painiketta.
4. Sivulla tulisi nyt olla valitun juna-aseman tiedot. Sivu päivittyy automaattisesti minuutin välein.
5. Ohjeita löytyy lähtötaulukon ohje -napista.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaukset

![Kuvakaappaus sovelluksesta](IMG/Sovellus.png)

## Tunnetut virheet / puutteet

**Ongelmat pienemmillä laitteilla, responsiivisuus**

## Työn jakautuminen

Työn jakautuminen ja yhteistyö. Pohjana projekti 2, nyt lisätty projekti 3 juttuja päälle.

- Tekijä 1: Eetu Pyykkö
  - jQuery ja Axios lisäys alussa index.html
  - SweetAlert2 sovellus ohje painike
  - jQuery latausviesti, hakutulos, asemavalinta ja hakupainikkeen klikkauksen kuuntelu.
  - Lisätty tyyliä ja responsiivisuutta.
  - Rautalankamallin suunnittelu
  - JavaSript: kello, "Näytä lähdöt" napin toiminnallisuus, juna tunnusten ja lähtöaikojen haku Digitrafic API:sta
  - README.md pitkälti
  - Käytetty aika tunteina n.16h (+10h projekti 3)

- Tekijä 2: Emil Salmenkylä
  - Axios haut asemille ja junien lähdöille
  - Taulukon rivien rakennus jQueryllä
  - Index html ja CSS aloitus rautalankamallin perusteella
  - Määränpäät ja raiteiden haku Digitrafic API:sta
  - Automaattinen sivun päivitys minuutin välein
  - Käytetty aika tunteina n.13h

Yhteistyö sujui ongelmitta. Sovittiin, kuka tekee mitäkin. Olimme kokoajan yhteydessä toisiin Discordin välityksellä, vaikka sovimme työnjaon. Kysyimme toisen apua ja mielipidettä lähes aina ennen commit. Kommunikointi auttoi myös siinä, etteivät molemmat olleet muokkaamassa samaa tiedostoa samaan aikaan.

## Oma arvio ja oppimisen reflektointi

- **Missä onnistuin?** Saatiin DOM scriptaus ja Ajax kutsut muunneltua aika pitkälti.
- **Mikä oli haastavaa?** Ongelmaa tuotti erilaiset virheet, jotka rikkoi sovelluksen toimivuutta.
- **Mitä parantaisin?** Lisäisin ehkä kuvakkeita esim. käyttäen Boostrapin Icons
- **Mitä opin?** jQuery ja Ajax aika pitkälti, kaikki edellinen suhteellisen tuttua.
- **Mistä haluaisin oppia lisää?** API-hakujen ajoituksesta ja virheenkäsittelystä. Jonkinlainen automaatio voisi olla mielenkiintoinen.
- **Oma arvio projektista: 8/10 pistettä.**

## Lähteet ja kiitokset

## Lähteet

### Ulkoiset kirjastot ja rajapinnat
- [jQuery – API-dokumentaatio](https://api.jquery.com/)
  - [jQuery: Tapahtumankäsittely – .on()](https://api.jquery.com/on/)
  - [jQuery: Häivitysefekti – .fadeIn()](https://api.jquery.com/fadeIn/)
  - [jQuery: Animaation pysäytys – .stop()](https://api.jquery.com/stop/)
  - [jQuery: Elementtien lisääminen ja tyhjennys – .append()](https://api.jquery.com/append/) & [.empty()](https://api.jquery.com/empty/)
- [Axios – Dokumentaatio (HTTP-pyynnöt)](https://axios-http.com/docs/intro)
- [SweetAlert2 – Dokumentaatio ja esimerkit](https://sweetalert2.github.io/)
- [Digitraffic – Rautatieliikenteen avoin data ja API](https://www.digitraffic.fi/en/railway-traffic/)

### JavaScript (MDN Web Docs)
- [MDN: Asynkroniset funktiot – async / await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [MDN: Virheenkäsittely – try...catch...finally](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)
- [MDN: Kellonaikojen muotoilu – toLocaleTimeString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleTimeString)
- [MDN: Ajastin – setInterval()](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval)
- [MDN: Tekstin korvaaminen – replace()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace)
- [MDN: Olion ominaisuuksien käsittely](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors)
- [MDN: OR-operaattori ja vara-arvot](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR)

### Tekoälyn käyttö
- Projektissa käytettiin ChatGPT, Gemini ja GitHub Copiloti tekoälyjä. Tekoälyjä lähinnä käytetty, miten vaikka tietty asia kannattaisi tehdä, koodin toiminnan ymmärtämiseen, validointiin ja erilaisten virheiden apuna selvitykseen. Apua pyydettiin erityisesti. 
Apua saatiin tekoälyiltä muun muassa Fade In kohtaan, kun se ei meinannut aluksi toimia odotetulla tavalla. Tekoälyltä saatiin apukeinoja juurikin haastavien virheiden korjaukseen. Tekoäly esitti myös omaa näkemystään, miten projektia voisi mahdollisesti parantaa. Tekoälyn käytössä yleisesti tavoitteena oli saada vaikeisiin kohtiin ymmärrettäviä ohjeita esimerkiski virheiden selvittelyyn ja ehdotuksia, joita lopulta pystyttiin soveltamaan projektissa.

  ## Lisenssi

Tämä projekti on lisensoitu MIT-lisenssillä.

Lisätietoa lisenssin lisäämisestä GitHub-projektiin:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository