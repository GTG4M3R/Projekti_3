// Elementtien haku
const asema = $("#station-select");
const päivitetty = $("#updated-time");
const taulukko = $("#timetable-body");

// Asemien nimet asemakoodeittain, esimerkiksi LH = Lahti
let asemat = {};

// Viimeisimmän haun tunnus
let hakuNumero = 0;

// Viimeksi haetut lähdöt
let viimeksiHaetutJunat = null;
let viimeksiValittuAsema = null;

// Haetaan asemien nimet muistiin
haeAsemat();

// jQuery Hakupainikkeen klikkauksen kuuntelija
$("#search-btn").on("click", haeLähdöt);

// Ohjepainikkeen klikkauksen kuuntelija, joka avaa SweetAlert2-ikkunan.
$("#ohje-btn").on("click", function () {
  Swal.fire({
    title: "Lähtötaulun ohje",
    text: "Valitse asema ja paina Näytä lähdöt. Taulukko päivittyy myös minuutin välein.",
    icon: "info",
    confirmButtonText: "Selvä"
  });
});

// Lähtöjen haku napista ja automaattisesti
async function haeLähdöt() {
  const valittuAsema = asema.val();
    // Uudet lähdöt viiveellä näkyviin (1000ms)
    taulukko.stop(true, true).hide().fadeIn(1000);

  // Uuden haun tunnus
  hakuNumero++;
  const tämänHaunNumero = hakuNumero;

  // Hakee Digitraffic API:sta valitun aseman junat
  const osoite =
    "https://rata.digitraffic.fi/api/v1/live-trains/station/" +
    valittuAsema +
    "?arrived_trains=0&arriving_trains=0&departed_trains=0" +
    "&departing_trains=10&include_nonstopping=false" +
    "&train_categories=Commuter,Long-distance";

  päivitetty.text("");
  $("#hakuviesti").show();
  taulukko.empty();
  viimeksiHaetutJunat = null;
  viimeksiValittuAsema = null;

  try {
    // Axios lukee JSON-vastauksen
    const vastaus = await axios.get(osoite);
    const junat = vastaus.data;

    // Vanhan haun vastauksen ohittaminen
    if (tämänHaunNumero !== hakuNumero) {
      return;
    }

    console.log("Haetut junat:", junat);

    näytäLähdöt(junat, valittuAsema);

    // Jos asemien nimet saapuvat myöhemmin
    viimeksiHaetutJunat = junat;
    viimeksiValittuAsema = valittuAsema;

    // Kellonajan päivitys
    const nyt = new Date();
    const kellonaika = nyt.toLocaleTimeString("fi-FI", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Helsinki"
    });

    päivitetty.text("Päivitetty " + kellonaika);

  } catch (virhe) {
    if (tämänHaunNumero === hakuNumero) {
      päivitetty.text("Lähtöjen haku epäonnistui. Kokeile uudelleen.");
      console.error(virhe);
    }
  } finally {
    // Viimeisin hakuviesti piilottaa latausilmoituksen
    if (tämänHaunNumero === hakuNumero) {
      $("#hakuviesti").hide();
    }
  }

}

// Haettujen junien tunnukset + lähtöajat taulukossa
function näytäLähdöt(junat, asemaKoodi) {
  taulukko.empty();

  // Järjestetään lähtöajan mukaan
  järjestäLähdöt(junat, asemaKoodi);

  for (let i = 0; i < junat.length; i++) {
    const juna = junat[i];

    // Juna lähdön etsiminen valitulta asemalta
    const lähtö = etsiLähtö(juna, asemaKoodi);

    // Näytetään juna, jos sitä ei ole peruttu ja lähtö löytyi
    if (!juna.cancelled && lähtö !== null) {
      // Muutetaan aikataulun lähtöaika Suomen kellonajaksi
      const lähtöaika = new Date(lähtö.scheduledTime).toLocaleTimeString("fi-FI", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Helsinki"
      });

      let tunnus = juna.trainType + " " + juna.trainNumber;

      if (juna.commuterLineID) {
        tunnus = juna.commuterLineID;
      }

      // Määränpään haku
      const vikaPysähdys = juna.timeTableRows[juna.timeTableRows.length - 1];
      const määränpääKoodi = vikaPysähdys.stationShortCode;
      const määränpääNimi = asemat[määränpääKoodi] || määränpääKoodi;

      const raide = lähtö.commercialTrack || "–";
      // Lähdöt viiveellä näkyviin, 600ms ja fadeIn effekti
      taulukko.stop(true, true).hide().fadeIn(600);

// Tehdään yhdelle lähdölle rivi. Jokainen tieto lisätään omaan soluunsa tekstinä.
const rivi = $("<tr>");
rivi.append($("<td>").text(lähtöaika));
rivi.append($("<td>").text(tunnus));
rivi.append($('<td class="destination">').text(määränpääNimi));
rivi.append($("<td>").text(raide));
rivi.on("click", function () {
  Swal.fire({
    title: tunnus,
    html:
      "<b>Määränpää:</b> " + määränpääNimi +
      "<br><b>Lähtöaika:</b> " + lähtöaika +
      "<br><b>Raide:</b> " + raide,
    icon: "info",
    confirmButtonText: "Sulje"
  });
});
taulukko.append(rivi);
    }
  }
}

// Seuraavan juna lähdön etsiminen valitulta asemalta
function etsiLähtö(juna, asemaKoodi) {
  for (let i = 0; i < juna.timeTableRows.length; i++) {
    const pysähdys = juna.timeTableRows[i];

    // Etsitään valitulta asemalta lähtö
    if (
      pysähdys.stationShortCode === asemaKoodi &&
      pysähdys.type === "DEPARTURE" &&
      pysähdys.commercialStop &&
      !pysähdys.actualTime &&
      !pysähdys.cancelled
    ) {
      return pysähdys;
    }
  }

  // Jos sopivaa lähtöä ei löytynyt, ei lisää riviä taulukkoon
  return null;
}

// Aseman lähtöjen järjestys lähtöajan mukaan
function järjestäLähdöt(junat, asemaKoodi) {
  for (let i = 0; i < junat.length; i++) {
    for (let j = i + 1; j < junat.length; j++) {
      const lähtö1 = etsiLähtö(junat[i], asemaKoodi);
      const lähtö2 = etsiLähtö(junat[j], asemaKoodi);

      // Lähtöaikojen vertailu jos molemmille junille löytyi lähtö
      if (lähtö1 !== null && lähtö2 !== null) {
        // Lähtöaikojen muuttaminen vertailtavaan muotoon
        const aika1 = new Date(lähtö1.scheduledTime);
        const aika2 = new Date(lähtö2.scheduledTime);

        // Junien järjestys jos toinen lähtee aikaisemmin
        if (aika1 > aika2) {
          const apu = junat[i];
          junat[i] = junat[j];
          junat[j] = apu;
        }
      }
    }
  }
}

// Haetaan asemien metatiedot API:sta nimitietojen muuntamista varten
async function haeAsemat() {
  const osoite = "https://rata.digitraffic.fi/api/v1/metadata/stations";

  try {
    const vastaus = await axios.get(osoite);
    const asemalista = vastaus.data;

    // Tallennetaan aseman nimi sen lyhytkoodilla, esimerkiksi Hki = Helsinki
    for (let i = 0; i < asemalista.length; i++) {
      const asemaObj = asemalista[i];
      const nimi = asemaObj.stationName.replace(" asema", "");
      asemat[asemaObj.stationShortCode] = nimi;
    }

    if (viimeksiHaetutJunat !== null) {
      näytäLähdöt(viimeksiHaetutJunat, viimeksiValittuAsema);
    }
  } catch (virhe) {
    console.error(virhe);
  }
}

// Haetaan lähdöt heti sivun avautuessa
haeLähdöt();

    // Uudet lähdöt viiveellä näkyviin (1000ms)
    taulukko.stop(true, true).hide().fadeIn(1000);

// Haetaan valitun aseman lähdöt uudelleen minuutin välein
// Ajastimen ohje: https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval
setInterval(haeLähdöt, 60000);