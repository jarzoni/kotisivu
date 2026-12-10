export const icons = {
  equations: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 4v6m10-6v6M5 16h6m5-3v6m-3-3h6"/></svg>',
  numbers: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="13" width="7" height="7" rx="1"/><path d="M7 15v5m-2.5-2.5L7 20l2.5-2.5M17 4v5l2-2"/></svg>',
  sets: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="7"/><circle cx="15" cy="12" r="7"/></svg>',
  logic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h7v6H4zM13 13h7v6h-7zM11 8h3a3 3 0 0 1 3 3v2M7.5 11v5a2 2 0 0 0 2 2H13"/></svg>',
  statistics: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V11h4v9m4 0V4h4v16m4 0v-6h-4M2 20h20"/></svg>'
};

export const topics = [
  {
    id: 'equations',
    name: 'Yhtälönratkaisu',
    shortName: 'Yhtälöt',
    color: '#2f6fed',
    soft: '#eaf0ff',
    description: 'Ratkaise 1. ja 2. asteen yhtälöitä sekä muodosta yhtälöitä sanallisista ongelmista.',
    lessons: 4,
    duration: '35 min',
    lead: 'Yhtälö kertoo, että kaksi lauseketta ovat yhtä suuria. Ratkaiseminen tarkoittaa niiden muuttujan arvojen etsimistä, joilla yhtäsuuruus todella toteutuu.',
    concepts: [
      { title: 'Tasapainoperiaate', text: 'Tee aina sama sallittu laskutoimitus yhtälön molemmille puolille. Näin yhtäsuuruus säilyy.' },
      { title: '1. asteen yhtälö', text: 'Muoto ax + b = c, jossa a ≠ 0. Tavoite on eristää x: siirrä vakiot ja jaa x:n kertoimella.', math: 'ax + b = c  ⇒  x = (c − b) / a' },
      { title: '2. asteen yhtälö', text: 'Muoto ax² + bx + c = 0, jossa a ≠ 0. Ratkaisut löytyvät esimerkiksi tekijöihin jaolla tai ratkaisukaavalla.', math: 'x = (−b ± √(b² − 4ac)) / 2a' },
      { title: 'Ratkaisun tarkistus', text: 'Sijoita saamasi x alkuperäiseen yhtälöön. Jos vasen ja oikea puoli ovat samat, ratkaisu kelpaa.' }
    ],
    examples: [
      {
        question: 'Ratkaise 4x − 7 = 13.',
        steps: ['Lisää molemmille puolille 7: 4x = 20.', 'Jaa molemmat puolet neljällä: x = 5.', 'Tarkista: 4 · 5 − 7 = 20 − 7 = 13.'],
        answer: 'Vastaus: x = 5'
      },
      {
        question: 'Ratkaise x² − 5x + 6 = 0.',
        steps: ['Etsi luvut, joiden tulo on 6 ja summa −5: −2 ja −3.', 'Jaa tekijöihin: (x − 2)(x − 3) = 0.', 'Tulon nollasäännön mukaan x − 2 = 0 tai x − 3 = 0.'],
        answer: 'Vastaus: x = 2 tai x = 3'
      },
      {
        question: 'Kolme samanlaista muistikirjaa ja 4 € kynä maksavat 25 €. Mitä yksi muistikirja maksaa?',
        steps: ['Merkitse muistikirjan hintaa x:llä.', 'Muodosta yhtälö 3x + 4 = 25.', 'Vähennä 4 ja jaa kolmella: 3x = 21 ⇒ x = 7.'],
        answer: 'Vastaus: yksi muistikirja maksaa 7 €'
      }
    ],
    tool: 'equations'
  },
  {
    id: 'numbers',
    name: 'Lukujoukot ja -järjestelmät',
    shortName: 'Lukujärjestelmät',
    color: '#e76f51',
    soft: '#fceae5',
    description: 'Hallitse binääri-, oktaali- ja heksaluvut, kokonaislukujen bittiesitykset sekä IEEE 754 -liukuluvut.',
    lessons: 8,
    duration: '70 min',
    lead: 'Tietokone tallentaa kaiken tiedon bitteinä. Lukujärjestelmä määrää paikkojen painot, bittimäärä rajaa mahdolliset arvot ja valittu esitystapa ratkaisee, miten etumerkki, tarkkuus ja erikoisarvot tulkitaan.',
    concepts: [
      { title: 'Paikkajärjestelmä', text: 'Kannan b kokonaisosan painot ovat oikealta b⁰, b¹, b²… ja pilkun jälkeiset painot vasemmalta b⁻¹, b⁻², b⁻³…', math: '100110,011₂ = 32 + 4 + 2 + 0,25 + 0,125 = 38,375₁₀' },
      { title: 'Binäärijärjestelmä', text: 'Kanta 2 käyttää numeroita 0 ja 1. Esimerkiksi 1011₂ = 1·2³ + 0·2² + 1·2¹ + 1·2⁰.', math: '1011₂ = 8 + 0 + 2 + 1 = 11₁₀' },
      { title: 'Kokonais- ja murto-osan muunnos', text: 'Kokonaisosa muunnetaan toistuvilla jakolaskuilla ja jakojäännökset luetaan lopusta alkuun. Murto-osaa kerrotaan kannalla ja tulosten kokonaisosat luetaan laskujärjestyksessä.' },
      { title: 'Oktaali ja heksadesimaali', text: 'Koska 8 = 2³ ja 16 = 2⁴, binääriluku muunnetaan oktaaliksi kolmen ja heksaksi neljän bitin ryhmissä. Heksan numerot A–F tarkoittavat arvoja 10–15.', math: '1111 1111₂ = FF₁₆ = 377₈' },
      { title: 'Bitti, tavu ja lukualue', text: 'Bitti on 0 tai 1 ja tavu sisältää 8 bittiä. k-bittisellä etumerkittömällä kokonaisluvulla voidaan esittää arvot 0…2ᵏ−1.', math: '8 bittiä: 0…255 · 16 bittiä: 0…65 535' },
      { title: 'Etumerkilliset kokonaisluvut', text: 'Etumerkki-itseisarvossa ylin bitti kertoo merkin. Yhden komplementissa negatiivisen luvun kaikki bitit käännetään. Molemmissa nollalla on kaksi esitystä.' },
      { title: 'Kahden komplementti', text: 'Negatiivinen luku saadaan kääntämällä positiivisen luvun bitit ja lisäämällä 1. Tämä on yleisin kokonaislukujen esitystapa, ja 8 bitin arvoalue on −128…127.', math: '+45 = 0010 1101₂ ⇒ −45 = 1101 0011₂' },
      { title: 'IEEE 754 -liukuluku', text: '32-bittinen liukuluku sisältää 1 merkkibitin, 8 eksponenttibittiä (bias 127) ja 23 tallennettua mantissabittiä. Erikoisarvoja ovat ±0, ±∞ ja NaN. Moni desimaaliluku tallentuu vain likiarvona.' }
    ],
    examples: [
      {
        question: 'Muunna binääriluku 100110,011₂ desimaaliluvuksi.',
        steps: ['Kokonaisosa: 1·2⁵ + 1·2² + 1·2¹ = 32 + 4 + 2 = 38.', 'Murto-osa: 0·2⁻¹ + 1·2⁻² + 1·2⁻³ = 0,25 + 0,125 = 0,375.', 'Yhdistä osat: 38 + 0,375 = 38,375.'],
        answer: 'Vastaus: 100110,011₂ = 38,375₁₀'
      },
      {
        question: 'Muunna 41,6875₁₀ binääriluvuksi.',
        steps: ['Kokonaisosa 41 = 32 + 8 + 1, joten 41₁₀ = 101001₂.', 'Murto-osaa kertomalla kahdella saadaan kokonaisosat 1, 0, 1, 1.', 'Yhdistä osat binääripilkulla.'],
        answer: 'Vastaus: 41,6875₁₀ = 101001,1011₂'
      },
      {
        question: 'Muunna 1 1101,110101₂ oktaali- ja heksadesimaaliluvuksi.',
        steps: ['Oktaalia varten ryhmittele kolmen bitin ryhmiin: 011 101,110 101.', 'Heksaa varten ryhmittele neljän bitin ryhmiin: 0001 1101,1101 0100.', 'Muunna jokainen ryhmä yhdeksi numeroksi. Vajaat ryhmät täydennetään nollilla ulkoreunoilta.'],
        answer: 'Vastaus: 35,65₈ ja 1D,D4₁₆'
      },
      {
        question: 'Esitä +45 ja −45 kahdeksan bitin kahden komplementissa.',
        steps: ['+45 = 0010 1101₂.', 'Muodosta −45: käännä bitit → 1101 0010.', 'Lisää 1 → 1101 0011.'],
        answer: '+45 = 0010 1101₂ ja −45 = 1101 0011₂'
      },
      {
        question: 'Tulkitaan 8-bittinen kahden komplementtiluku 1100 1111₂.',
        steps: ['Ylin bitti on 1, joten luku on negatiivinen.', 'Käännä bitit: 0011 0000. Lisää 1: 0011 0001₂ = 49₁₀.', 'Palauta miinusmerkki.'],
        answer: 'Vastaus: 1100 1111₂ = −49₁₀'
      },
      {
        question: 'Miten +1,5 tallentuu IEEE 754:n 32-bittiseen muotoon?',
        steps: ['1,5₁₀ = 1,1₂ × 2⁰, joten merkkibitti on 0.', 'Eksponentti tallennetaan biasoituna: 0 + 127 = 0111 1111₂.', 'Piilobitti jätetään pois, joten mantissa alkaa bitillä 1 ja jatkuu nollina.'],
        answer: '0 | 0111 1111 | 100 0000 0000 0000 0000 0000'
      },
      {
        question: 'Miksi 0,1 + 0,2 voi olla 0,30000000000000004?',
        steps: ['0,1 ja 0,2 ovat binäärissä päättymättömiä jaksollisia murtolukuja.', 'IEEE 754 pyöristää ne lähimpiin rajallisiin bittijonoihin.', 'Laskennan tulos on korkeintaan lähtötietojen tarkkuinen ja usein hieman epätarkempi.'],
        answer: 'Kyse on esityksen ja pyöristyksen epätarkkuudesta, ei laskusäännön rikkoutumisesta.'
      }
    ],
    tool: 'numbers'
  },
  {
    id: 'sets',
    name: 'Joukko-oppi',
    shortName: 'Joukot',
    color: '#0f8b8d',
    soft: '#e2f4f1',
    description: 'Käsittele alkioita, joukkoja, kardinaliteettia ja operaatioita Venn-diagrammien avulla.',
    lessons: 4,
    duration: '25 min',
    lead: 'Joukko on yksikäsitteisesti määritelty kokoelma alkioita. Joukko-oppi tarjoaa täsmällisen kielen ryhmien, ehtojen ja tietokantakyselyiden kuvaamiseen.',
    concepts: [
      { title: 'Alkio ja joukko', text: 'Merkintä x ∈ A tarkoittaa, että x kuuluu joukkoon A. Merkintä x ∉ A tarkoittaa, ettei se kuulu. Sama alkio luetellaan joukossa vain kerran.' },
      { title: 'Yhdiste A ∪ B', text: 'Kaikki alkiot, jotka kuuluvat A:han tai B:hen tai molempiin.', math: 'A ∪ B = {x | x ∈ A tai x ∈ B}' },
      { title: 'Leikkaus A ∩ B', text: 'Vain alkiot, jotka kuuluvat samanaikaisesti sekä A:han että B:hen.', math: 'A ∩ B = {x | x ∈ A ja x ∈ B}' },
      { title: 'Erotus A ∖ B', text: 'Alkiot, jotka kuuluvat A:han mutta eivät B:hen. Järjestys vaikuttaa: yleensä A ∖ B ≠ B ∖ A.' }
    ],
    examples: [
      {
        question: 'A = {1, 2, 3, 4} ja B = {3, 4, 5}. Laske perusoperaatiot.',
        steps: ['Yhdisteeseen kerätään kaikki eri alkiot: A ∪ B = {1, 2, 3, 4, 5}.', 'Leikkaukseen otetaan yhteiset: A ∩ B = {3, 4}.', 'Erotukseen A ∖ B jäävät vain A:n omat: {1, 2}.'],
        answer: 'A ∪ B = {1,2,3,4,5}, A ∩ B = {3,4}, A ∖ B = {1,2}'
      },
      {
        question: '24 opiskelijasta 15 opiskelee Pythonia, 11 JavaScriptiä ja 6 molempia. Kuinka moni opiskelee ainakin toista?',
        steps: ['Käytä yhdisteen kardinaliteetin kaavaa.', '|P ∪ J| = |P| + |J| − |P ∩ J|.', 'Sijoita luvut: 15 + 11 − 6 = 20.'],
        answer: 'Vastaus: 20 opiskelijaa'
      }
    ],
    tool: 'sets'
  },
  {
    id: 'logic',
    name: 'Logiikka',
    shortName: 'Logiikka',
    color: '#7557d3',
    soft: '#f0ecff',
    description: 'Tutki Boolen operaatioita, totuusarvoja, päättelyä ja predikaattien kvanttoreita.',
    lessons: 5,
    duration: '40 min',
    lead: 'Logiikka tutkii väitteiden totuutta ja päättelyn rakennetta. Oikea johtopäätös ei riipu siitä, kuulostaako väite uskottavalta, vaan siitä, seuraako se annetuista premisseistä.',
    concepts: [
      { title: 'Propositio', text: 'Väitelause, jolla on täsmälleen yksi totuusarvo: tosi (T) tai epätosi (E). Kysymys tai käsky ei ole propositio.' },
      { title: 'JA, TAI ja EI', text: 'Konjunktio p ∧ q vaatii molemmat tosiksi. Disjunktio p ∨ q vaatii vähintään toisen. Negaatio ¬p vaihtaa totuusarvon.', math: '¬(p ∧ q) ≡ ¬p ∨ ¬q' },
      { title: 'Implikaatio p → q', text: '“Jos p, niin q” on epätosi vain, kun p on tosi mutta q epätosi. Käänteinen väite q → p ei ole automaattisesti sama asia.' },
      { title: 'Predikaatit ja kvanttorit', text: 'Predikaatti P(x) muuttuu väitteeksi, kun x saa arvon. ∀ tarkoittaa “kaikilla” ja ∃ “on olemassa”.' },
      { title: 'Päättelyn pätevyys', text: 'Modus ponens: p → q ja p, joten q. Modus tollens: p → q ja ¬q, joten ¬p. Johtopäätöksen pitää seurata rakenteesta.' }
    ],
    examples: [
      {
        question: 'p: “Sataa.” q: “Otan sateenvarjon.” Milloin p → q on epätosi?',
        steps: ['Implikaatio lupaa q:n aina, kun ehto p toteutuu.', 'Lupaus rikkoutuu vain, jos sataa (p on tosi) mutta sateenvarjoa ei oteta (q on epätosi).'],
        answer: 'Vastaus: p = tosi ja q = epätosi'
      },
      {
        question: 'Negatoi väite: “Kaikki opiskelijat palauttivat tehtävän.”',
        steps: ['Alkuperäinen väite käyttää kaikkikvanttoria ∀.', 'Sen negaatio vaihtaa kvanttorin: ¬∀x P(x) ≡ ∃x ¬P(x).'],
        answer: 'Vastaus: On olemassa vähintään yksi opiskelija, joka ei palauttanut tehtävää.'
      },
      {
        question: 'Jos ohjelma kääntyy, testit käynnistyvät. Ohjelma kääntyy. Mitä seuraa?',
        steps: ['Rakenne on p → q.', 'Toinen premissi vahvistaa p:n.', 'Modus ponensin nojalla q seuraa.'],
        answer: 'Johtopäätös: testit käynnistyvät. Päättely on pätevä.'
      }
    ],
    tool: 'logic'
  },
  {
    id: 'statistics',
    name: 'Tilastonlukutaito',
    shortName: 'Tilastot',
    color: '#d99a18',
    soft: '#fff7d6',
    description: 'Tunnista aineiston rakenne, laske tunnuslukuja ja arvioi tilastojen luotettavuutta kriittisesti.',
    lessons: 6,
    duration: '45 min',
    lead: 'Tilasto tiivistää havaintoja, mutta ei puhu puolestaan. Luotettava tulkinta vaatii tiedon siitä, ketä mitattiin, miten otos valittiin, mitä muuttuja todella mittaa ja millä tavalla tulos esitettiin.',
    concepts: [
      { title: 'Perusjoukko ja otos', text: 'Perusjoukko on koko kiinnostuksen kohde. Otos on siitä tutkittu osa. Edustava otos muistuttaa olennaisilta piirteiltään perusjoukkoa.' },
      { title: 'Otantamenetelmät', text: 'Yksinkertaisessa satunnaisotannassa kaikilla on sama valintamahdollisuus. Systemaattisessa valitaan joka k:s, ositetussa jokaisesta ositteesta ja ryväsotannassa kokonaisia ryhmiä.' },
      { title: 'Muuttujan tyyppi', text: 'Numeerinen muuttuja voi olla jatkuva tai diskreetti. Ei-numeerinen voi olla nominaalinen (ei järjestystä), ordinaalinen (järjestys) tai dikotominen (kaksi luokkaa).' },
      { title: 'Keskiluvut', text: 'Keskiarvo käyttää kaikkia arvoja mutta reagoi poikkeaviin arvoihin. Mediaani on järjestetyn aineiston keskimmäinen. Moodi on yleisin arvo.' },
      { title: 'Kuvaajan valinta', text: 'Pylväs- ja sektorikaavio sopivat luokille; hajontakaavio kahden numeerisen muuttujan yhteyden tarkasteluun.' },
      { title: 'Kriittinen lukutaito', text: 'Tarkista lähde, otanta, kysymyksenasettelu, mitta-asteikko, puuttuvat havainnot ja kuvaajan asteikko. Korrelaatio ei yksin osoita syy-yhteyttä.' }
    ],
    examples: [
      {
        question: 'Aineisto on 2, 3, 3, 6, 11. Laske keskiarvo, mediaani ja moodi.',
        steps: ['Keskiarvo: (2 + 3 + 3 + 6 + 11) / 5 = 5.', 'Järjestetyn aineiston keskimmäinen arvo on 3, joten mediaani = 3.', 'Useimmin esiintyvä arvo on 3, joten moodi = 3.'],
        answer: 'Keskiarvo 5, mediaani 3, moodi 3'
      },
      {
        question: 'Kysely opiskeluruoan laadusta julkaistaan vain ravintolan faniryhmässä. Mikä on ongelma?',
        steps: ['Vastaajat valikoituvat ryhmän jäsenistä ja vielä itse vastaamaan.', 'Otos voi painottua ravintolaan myönteisesti suhtautuviin.', 'Tulosta ei voi huoletta yleistää kaikkiin opiskelijoihin.'],
        answer: 'Otos on itsevalikoitunut eikä todennäköisesti edusta perusjoukkoa.'
      },
      {
        question: 'Tutkitaan opiskelutuntien ja tenttipisteiden yhteyttä. Mikä kuvaaja?',
        steps: ['Molemmat muuttujat ovat numeerisia.', 'Tavoite on nähdä kahden muuttujan välinen yhteys.', 'Hajontakaavio näyttää jokaisen opiskelijan arvoparin pisteenä.'],
        answer: 'Vastaus: hajontakaavio'
      }
    ],
    tool: 'statistics'
  }
];

const task = (id, topic, difficulty, prompt, type, correct, hint, solution, extra = {}) => ({
  id, topic, difficulty, prompt, type, correct, hint, solution, ...extra
});

export function buildTaskBank() {
  return [
    task('eq-1', 'equations', 'perusteet', 'Ratkaise yhtälö 3x + 5 = 20. Mikä on x?', 'numeric', 5,
      'Vähennä ensin 5 molemmilta puolilta.', '3x = 15, joten x = 5.'),
    task('eq-2', 'equations', 'perusteet', 'Ratkaise yhtälö −4x + 7 = 19.', 'numeric', -3,
      'Vähennä ensin 7. Muista etumerkki, kun jaat −4:llä.', '−4x = 12, joten x = −3.'),
    task('eq-3', 'equations', 'soveltava', 'Elokuvalippu maksaa kaikille yhtä paljon. Kolme lippua ja 6 € varausmaksu maksavat yhteensä 42 €. Mikä on yhden lipun hinta euroina?', 'numeric', 12,
      'Muodosta yhtälö 3x + 6 = 42.', '3x = 36, joten yhden lipun hinta x = 12 €.'),
    task('eq-4', 'equations', 'perusteet', 'Ratkaise x² − 7x + 12 = 0. Kirjoita ratkaisujoukko.', 'set', ['3', '4'],
      'Etsi kaksi lukua, joiden tulo on 12 ja summa −7 tekijöiden etumerkit huomioiden.', '(x − 3)(x − 4) = 0, joten x = 3 tai x = 4.', { placeholder: 'esim. {1, 2}' }),
    task('eq-5', 'equations', 'perusteet', 'Mikä on yhtälön 2x² + 3x − 2 = 0 diskriminantti D = b² − 4ac?', 'numeric', 25,
      'Tässä a = 2, b = 3 ja c = −2.', 'D = 3² − 4 · 2 · (−2) = 9 + 16 = 25.'),
    task('eq-6', 'equations', 'perusteet', 'Yhtälöllä x² + 6x + 9 = 0 on yksi kaksinkertainen juuri. Mikä se on?', 'numeric', -3,
      'Huomaa neliömuoto x² + 2·3x + 3².', 'x² + 6x + 9 = (x + 3)², joten x = −3.'),
    task('eq-7', 'equations', 'soveltava', 'Suorakulmion pituus on 3 m leveyttä suurempi ja pinta-ala on 40 m². Mikä on leveys metreinä?', 'numeric', 5,
      'Merkitse leveyttä x:llä. Pituus on x + 3, joten x(x + 3) = 40.', 'x² + 3x − 40 = 0 = (x + 8)(x − 5). Pituus ei voi olla negatiivinen, joten leveys on 5 m.'),
    task('eq-8', 'equations', 'soveltava', 'Mikä menetelmä on järkevin yhtälölle x² = 49?', 'mc', 'square-root',
      'Yhtälössä ei ole x-termiä, ja neliö on jo eristetty.', 'Ota neliöjuuri molemmilta puolilta ja muista kaksi merkkiä: x = ±7.', { choices: [
        ['formula', 'Aina ratkaisukaava'], ['square-root', 'Neliöjuuren ottaminen'], ['linear', '1. asteen yhtälön kaava'], ['guess', 'Pelkkä kokeileminen']
      ] }),

    task('num-1', 'numbers', 'perusteet', 'Muunna binääriluku 101101₂ desimaaliluvuksi.', 'numeric', 45,
      'Laske 32 + 8 + 4 + 1.', '101101₂ = 1·32 + 0·16 + 1·8 + 1·4 + 0·2 + 1 = 45₁₀.'),
    task('num-2', 'numbers', 'perusteet', 'Muunna desimaaliluku 37₁₀ binääriluvuksi. Kirjoita vain bitit.', 'text', '100101',
      '37 = 32 + 4 + 1.', 'Painoille 32, 16, 8, 4, 2, 1 saadaan bitit 1 0 0 1 0 1, eli 100101₂.'),
    task('num-3', 'numbers', 'perusteet', 'Muunna heksadesimaaliluku 2F₁₆ desimaaliluvuksi.', 'numeric', 47,
      'Heksadesimaalissa F = 15.', '2F₁₆ = 2·16 + 15 = 47₁₀.'),
    task('num-4', 'numbers', 'soveltava', 'Muunna binääriluku 110101₂ heksadesimaaliksi. Kirjoita ilman kantaluvun merkintää.', 'text', '35',
      'Ryhmittele oikealta neljän bitin ryhmiin: 0011 0101.', '0011₂ = 3 ja 0101₂ = 5, joten 110101₂ = 35₁₆.'),
    task('num-5', 'numbers', 'soveltava', 'Laske binäärilukujen summa: 1011₂ + 110₂. Kirjoita tulos binäärinä.', 'text', '10001',
      'Voit tarkistaa desimaaleina: 1011₂ = 11 ja 110₂ = 6.', '11 + 6 = 17, ja 17₁₀ = 10001₂.'),
    task('num-6', 'numbers', 'perusteet', 'Miksi 0,1 + 0,2 ei ole monissa ohjelmointikielissä täsmälleen 0,3?', 'mc', 'representation',
      'Pohdi, voidaanko kaikki kymmenjärjestelmän murtoluvut esittää äärellisinä binäärilukuina.', 'Luvut 0,1 ja 0,2 eivät saa äärellistä binääriesitystä, joten ne tallennetaan pyöristettyinä liukulukuina.', { choices: [
        ['cpu', 'Prosessori laskee yhteenlaskun väärin'], ['representation', 'Lukujen binääriesitys pyöristyy'], ['decimal', 'Desimaalijärjestelmä ei salli murtolukuja'], ['random', 'Tulos on satunnainen']
      ] }),
    task('num-7', 'numbers', 'perusteet', 'Mikä tietotyyppi sopii parhaiten varaston kappalemäärälle, joka ei voi olla negatiivinen eikä sisältää murto-osia?', 'mc', 'unsigned-int',
      'Kappalemäärä on diskreetti kokonaisluku.', 'Ei-negatiivinen kokonaislukutyyppi (unsigned integer) kuvaa arvoaluetta täsmällisesti.', { choices: [
        ['float', 'Liukuluku'], ['string', 'Merkkijono'], ['unsigned-int', 'Ei-negatiivinen kokonaisluku'], ['boolean', 'Totuusarvo']
      ] }),
    task('num-8', 'numbers', 'soveltava', 'Miten liukulukuja a ja b kannattaa yleensä verrata laskennan jälkeen?', 'mc', 'tolerance',
      'Täsmällinen yhtäsuuruus voi rikkoutua hyvin pienen pyöristysvirheen vuoksi.', 'Vertaa erotuksen itseisarvoa valittuun toleranssiin: |a − b| < ε.', { choices: [
        ['exact', 'Aina ehdolla a === b'], ['round-one', 'Pyöristä aina kokonaisluvuksi'], ['tolerance', 'Käytä sopivaa toleranssia ε'], ['text', 'Muunna ensin merkkijonoksi']
      ] }),
    task('num-9', 'numbers', 'perusteet', 'Muunna binääriluku 100110,011₂ desimaaliluvuksi.', 'numeric', 38.375,
      'Käytä myös pilkun jälkeisiä painoja 2⁻¹, 2⁻² ja 2⁻³.', '100110,011₂ = 32 + 4 + 2 + 0,25 + 0,125 = 38,375₁₀.'),
    task('num-10', 'numbers', 'soveltava', 'Muunna 41,6875₁₀ binääriluvuksi. Kirjoita vastaus binääripilkulla tai pisteellä.', 'text', ['101001,1011', '101001.1011'],
      'Muunna kokonaisosa jakamalla kahdella ja murto-osa kertomalla toistuvasti kahdella.', '41₁₀ = 101001₂ ja 0,6875₁₀ = 0,1011₂, joten tulos on 101001,1011₂.'),
    task('num-11', 'numbers', 'perusteet', 'Muunna 1111 1111 1111 1111₂ oktaaliluvuksi. Kirjoita vain numerot.', 'text', '177777',
      'Ryhmittele bitit oikealta kolmen bitin ryhmiin ja täydennä vasen ryhmä nollilla.', '001 111 111 111 111 111₂ = 177777₈.'),
    task('num-12', 'numbers', 'perusteet', 'Muunna 1111 1111 1111 1111₂ heksadesimaaliluvuksi.', 'text', 'FFFF',
      'Jokainen neljän bitin ryhmä 1111 vastaa heksanumeroa F.', '1111 1111 1111 1111₂ = FFFF₁₆.'),
    task('num-13', 'numbers', 'soveltava', 'Muunna heksadesimaaliluku B65F₁₆ desimaaliluvuksi.', 'numeric', 46687,
      'Käytä painoja 16³, 16², 16¹ ja 16⁰. Muista B = 11 ja F = 15.', 'B65F₁₆ = 11·4096 + 6·256 + 5·16 + 15 = 46 687₁₀.'),
    task('num-14', 'numbers', 'soveltava', 'Muunna 1 1101,110101₂ oktaaliluvuksi. Kirjoita binääripilkku pilkkuna tai pisteenä.', 'text', ['35,65', '35.65'],
      'Ryhmittele pilkusta ulospäin kolmen bitin ryhmiin: 011 101,110 101.', '011₂ = 3, 101₂ = 5, 110₂ = 6 ja 101₂ = 5, joten tulos on 35,65₈.'),
    task('num-15', 'numbers', 'soveltava', 'Muunna 1 1101,110101₂ heksadesimaaliluvuksi. Kirjoita pilkku pilkkuna tai pisteenä.', 'text', ['1D,D4', '1D.D4'],
      'Ryhmittele neljän bitin ryhmiin ja täydennä ulkoreunat nollilla: 0001 1101,1101 0100.', '0001₂ = 1, 1101₂ = D ja 0100₂ = 4, joten tulos on 1D,D4₁₆.'),
    task('num-16', 'numbers', 'perusteet', 'Mikä on suurin 8-bittisen etumerkittömän kokonaisluvun arvo?', 'numeric', 255,
      'k bitillä suurin etumerkitön arvo on 2ᵏ − 1.', '2⁸ − 1 = 255. Bittiesitys on 1111 1111₂.'),
    task('num-17', 'numbers', 'perusteet', 'Mikä on luvun −45₁₀ 8-bittinen etumerkki-itseisarvoesitys? Kirjoita vain bitit.', 'text', '10101101',
      'Kirjoita 45 seitsemällä bitillä ja aseta etumerkkibitiksi 1.', '45₁₀ = 0101101₂. Negatiivisen luvun etumerkkibitti on 1, joten −45 = 1010 1101₂.'),
    task('num-18', 'numbers', 'perusteet', 'Mikä on luvun −45₁₀ 8-bittinen yhden komplementti? Kirjoita vain bitit.', 'text', '11010010',
      'Aloita positiivisen luvun muodosta 0010 1101 ja vaihda jokainen 0 ykköseksi ja 1 nollaksi.', '0010 1101 → 1101 0010, joten −45:n yhden komplementti on 11010010₂.'),
    task('num-19', 'numbers', 'perusteet', 'Mikä on luvun −45₁₀ 8-bittinen kahden komplementti? Kirjoita vain bitit.', 'text', '11010011',
      'Muodosta ensin yhden komplementti ja lisää siihen 1.', '0010 1101 → 1101 0010 → +1 = 1101 0011₂.'),
    task('num-20', 'numbers', 'soveltava', 'Tulkitaan 8-bittinen kahden komplementtiluku 1100 1111₂. Mikä on sen desimaaliarvo?', 'numeric', -49,
      'Ylin bitti kertoo negatiivisuudesta. Käännä bitit ja lisää 1 saadaksesi itseisarvon.', '1100 1111 → bitit kääntäen 0011 0000 → +1 = 0011 0001₂ = 49, joten arvo on −49.'),
    task('num-21', 'numbers', 'perusteet', 'Mikä on 8-bittisen kahden komplementtiluvun arvoalue?', 'mc', 'signed-range',
      'Yksi bitti vaikuttaa etumerkkiin; negatiivisia arvoja on yksi enemmän kuin positiivisia.', '8-bittisen kahden komplementin arvoalue on −2⁷…2⁷−1 eli −128…127.', { choices: [
        ['unsigned-range', '0…255'], ['symmetric', '−127…127'], ['signed-range', '−128…127'], ['wide', '−255…255']
      ] }),
    task('num-22', 'numbers', 'soveltava', 'Voidaanko +128₁₀ esittää 8-bittisenä kahden komplementtilukuna?', 'mc', 'not-representable',
      'Vertaa lukua 8-bittisen kahden komplementin arvoalueeseen.', '+128 ei kuulu arvoalueeseen −128…127. Bittijono 1000 0000 tarkoittaa tässä esityksessä −128:aa.', { choices: [
        ['yes-128', 'Kyllä: 1000 0000'], ['yes-ff', 'Kyllä: 1111 1111'], ['not-representable', 'Ei, +128 ei mahdu 8 bittiin'], ['zero', 'Ei, koska se tulkitaan nollaksi']
      ] }),
    task('num-23', 'numbers', 'soveltava', 'Mitkä ovat IEEE 754:n 32-bittisen normaalin liukuluvun kentät? Valitse kaikki oikeat.', 'multi', ['sign', 'exponent', 'mantissa'],
      'Bittipaikat jaetaan kolmeen kenttään: 1 + 8 + 23 = 32.', 'Kentät ovat 1 merkkibitti, 8 eksponenttibittiä ja 23 tallennettua mantissabittiä.', { choices: [
        ['sign', 'Merkkibitti · 1 bitti'], ['exponent', 'Eksponentti · 8 bittiä'], ['mantissa', 'Mantissa · 23 bittiä'], ['base', 'Kantaluku · 4 bittiä']
      ] }),
    task('num-24', 'numbers', 'perusteet', 'Millä luvulla IEEE 754:n 32-bittisen normaalin liukuluvun eksponenttia biasoidaan?', 'numeric', 127,
      'Materiaalissa eksponentti tallennetaan alkuperäiseen eksponenttiin lisätyllä vakiolla.', '32-bittisen IEEE 754 -luvun eksponentin bias on 127.'),
    task('num-25', 'numbers', 'soveltava', 'Miten ±∞ esitetään IEEE 754 -liukuluvussa?', 'mc', 'infinity-fields',
      'Erikoisarvoissa eksponenttikenttä on täynnä ykkösiä. Mantissa erottaa äärettömän NaN-arvosta.', 'Äärettömyydessä eksponenttikentän kaikki bitit ovat 1 ja mantissa on 0. Merkkibitti määrää etumerkin.', { choices: [
        ['all-zero', 'Eksponentti 0 ja mantissa 0'], ['infinity-fields', 'Eksponentti täynnä ykkösiä ja mantissa 0'], ['nan-fields', 'Eksponentti täynnä ykkösiä ja mantissa ≠ 0'], ['mantissa-only', 'Vain mantissan kaikki bitit ovat 1']
      ] }),
    task('num-26', 'numbers', 'soveltava', 'Mikä erottaa NaN-arvon äärettömyydestä IEEE 754 -esityksessä?', 'mc', 'nonzero-mantissa',
      'Molemmissa eksponenttikenttä on 0xFF.', 'NaN-arvolla mantissa on nollasta poikkeava. Äärettömyydellä mantissa on nolla.', { choices: [
        ['sign-bit', 'NaN:n merkkibitti on aina 1'], ['zero-exponent', 'NaN:n eksponentti on aina 0'], ['nonzero-mantissa', 'NaN:n mantissa on nollasta poikkeava'], ['no-difference', 'Niillä ei ole bittitasolla eroa']
      ] }),

    task('set-1', 'sets', 'perusteet', 'Kun A = {2, 4, 6}, mikä väite on tosi?', 'mc', 'member',
      'Merkki ∈ tarkoittaa “kuuluu joukkoon”.', 'Luku 4 on lueteltu joukon A alkiona, joten 4 ∈ A.', { choices: [
        ['member', '4 ∈ A'], ['not-member', '6 ∉ A'], ['subset', '8 ∈ A'], ['size', '|A| = 4']
      ] }),
    task('set-2', 'sets', 'perusteet', 'Mikä on joukon A = {a, b, a, c} kardinaliteetti |A|?', 'numeric', 3,
      'Samaa alkiota ei lasketa joukossa kahdesti.', 'A = {a, b, c}, joten joukossa on kolme eri alkiota ja |A| = 3.'),
    task('set-3', 'sets', 'perusteet', 'A = {1, 2, 3} ja B = {3, 4, 5}. Laske A ∪ B.', 'set', ['1', '2', '3', '4', '5'],
      'Yhdisteeseen tulee kaikki alkiot ilman toistoa.', 'A ∪ B = {1, 2, 3, 4, 5}.', { placeholder: 'esim. {1, 2, 3}' }),
    task('set-4', 'sets', 'perusteet', 'A = {1, 2, 3, 4} ja B = {2, 4, 6}. Laske A ∩ B.', 'set', ['2', '4'],
      'Leikkaukseen tulevat vain molemmissa joukoissa olevat alkiot.', 'Joukkojen yhteiset alkiot ovat 2 ja 4, joten A ∩ B = {2, 4}.', { placeholder: 'esim. {1, 2}' }),
    task('set-5', 'sets', 'perusteet', 'A = {1, 2, 3, 4} ja B = {2, 4, 6}. Laske A ∖ B.', 'set', ['1', '3'],
      'Poista A:sta kaikki B:hen kuuluvat alkiot.', 'A:sta poistuvat 2 ja 4. Jäljelle jää A ∖ B = {1, 3}.', { placeholder: 'esim. {1, 2}' }),
    task('set-6', 'sets', 'soveltava', 'A = {1, 2, 3, 4}, B = {3, 4, 5} ja C = {4, 5, 6}. Laske (A ∪ B) ∩ C.', 'set', ['4', '5'],
      'Laske ensin sulkeiden sisällä oleva yhdiste.', 'A ∪ B = {1,2,3,4,5}. Sen ja C:n yhteiset alkiot ovat {4,5}.', { placeholder: 'esim. {1, 2}' }),
    task('set-7', 'sets', 'soveltava', '30 opiskelijasta 18 käyttää Windowsia, 14 Linuxia ja 7 molempia. Kuinka moni käyttää ainakin toista?', 'numeric', 25,
      'Käytä kaavaa |W ∪ L| = |W| + |L| − |W ∩ L|.', '|W ∪ L| = 18 + 14 − 7 = 25.'),
    task('set-8', 'sets', 'soveltava', 'Mikä lauseke kuvaa alkioita, jotka eivät kuulu A:han eivätkä B:hen?', 'mc', 'demorgan',
      '“Ei kumpaankaan” on yhdisteen komplementti.', 'De Morganin lain mukaan (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ.', { choices: [
        ['union', 'A ∪ B'], ['intersection', 'A ∩ B'], ['demorgan', '(A ∪ B)ᶜ'], ['difference', 'A ∖ B']
      ] }),

    task('logic-1', 'logic', 'perusteet', 'Olkoon p tosi ja q epätosi. Mikä on p ∧ q?', 'mc', 'false',
      'JA-operaatio on tosi vain, jos molemmat osat ovat tosia.', 'Koska q on epätosi, konjunktio p ∧ q on epätosi.', { choices: [['true', 'Tosi'], ['false', 'Epätosi']] }),
    task('logic-2', 'logic', 'perusteet', 'Olkoon p epätosi ja q epätosi. Mikä on p → q?', 'mc', 'true',
      'Implikaatio on epätosi vain tapauksessa tosi → epätosi.', 'Ehto p ei toteudu, joten implikaatio p → q on tosi.', { choices: [['true', 'Tosi'], ['false', 'Epätosi']] }),
    task('logic-3', 'logic', 'perusteet', 'Mikä on väitteen “Sataa ja tuulee” oikea negaatio?', 'mc', 'not-both',
      'Käytä De Morganin lakia ¬(p ∧ q) ≡ ¬p ∨ ¬q.', 'Negaatio on “Ei sada tai ei tuule” eli vähintään toinen alkuperäisistä väitteistä ei toteudu.', { choices: [
        ['neither', 'Ei sada ja ei tuule'], ['not-both', 'Ei sada tai ei tuule'], ['or', 'Sataa tai tuulee'], ['same', 'Sataa ja tuulee']
      ] }),
    task('logic-4', 'logic', 'perusteet', 'Jos palvelin vastaa, verkkoyhteys toimii. Palvelin vastaa. Mikä johtopäätös seuraa?', 'mc', 'network',
      'Tunnista rakenne p → q ja p.', 'Modus ponens: p → q ja p, siis q. Verkkoyhteys toimii.', { choices: [
        ['network', 'Verkkoyhteys toimii'], ['not-network', 'Verkkoyhteys ei toimi'], ['server', 'Palvelin ei vastaa'], ['none', 'Mitään ei voi päätellä']
      ] }),
    task('logic-5', 'logic', 'soveltava', 'Jos luku on jaollinen neljällä, se on parillinen. Luku on parillinen. Voidaanko päätellä, että se on jaollinen neljällä?', 'mc', 'no-converse',
      'Johtopäätöksen vahvistaminen ei yleensä ole pätevä päättely.', 'Ei voida. Esimerkiksi 6 on parillinen mutta ei jaollinen neljällä. Käänteinen implikaatio ei seuraa alkuperäisestä.', { choices: [
        ['yes', 'Kyllä, aina'], ['no-converse', 'Ei, kyse olisi käänteisestä väitteestä'], ['only-zero', 'Vain luvulle 0'], ['unknown-even', 'Parillisuutta ei voida tietää']
      ] }),
    task('logic-6', 'logic', 'perusteet', 'Mitä väite ∃x ∈ ℤ: x² = 9 tarkoittaa?', 'mc', 'exists-integer',
      '∃ tarkoittaa “on olemassa vähintään yksi”.', 'On olemassa kokonaisluku, jonka neliö on 9. Esimerkiksi x = 3 ja x = −3 toteuttavat ehdon.', { choices: [
        ['all', 'Kaikkien kokonaislukujen neliö on 9'], ['exists-integer', 'On olemassa kokonaisluku, jonka neliö on 9'], ['none', 'Minkään kokonaisluvun neliö ei ole 9'], ['one', 'Täsmälleen yksi kokonaisluku toteuttaa ehdon']
      ] }),
    task('logic-7', 'logic', 'soveltava', 'Negatoi väite “Kaikki ryhmän opiskelijat läpäisivät tentin.”', 'mc', 'someone-failed',
      'Kaikkikvanttorin negaatio on olemassaolokvanttori ja predikaatin negaatio.', '¬∀x P(x) ≡ ∃x ¬P(x): ainakin yksi ryhmän opiskelija ei läpäissyt tenttiä.', { choices: [
        ['none-passed', 'Kukaan ei läpäissyt tenttiä'], ['someone-failed', 'Ainakin yksi opiskelija ei läpäissyt tenttiä'], ['someone-passed', 'Ainakin yksi opiskelija läpäisi tentin'], ['all-failed', 'Kaikki reputtivat tentin']
      ] }),
    task('logic-8', 'logic', 'soveltava', 'Mitkä rivit tekevät implikaation p → q todeksi? Valitse kaikki oikeat.', 'multi', ['tt', 'ff', 'ft'],
      'Implikaatio on epätosi ainoastaan, kun p on tosi ja q epätosi.', 'Tosia ovat T→T, E→T ja E→E. Vain T→E on epätosi.', { choices: [
        ['tt', 'p=T, q=T'], ['tf', 'p=T, q=E'], ['ft', 'p=E, q=T'], ['ff', 'p=E, q=E']
      ] }),

    task('stat-1', 'statistics', 'perusteet', 'Tutkimuksessa halutaan tietää kaikkien Suomen AMK-opiskelijoiden viikoittainen opiskeluaika. Kyselyyn vastaa 1 000 satunnaisesti valittua opiskelijaa. Mikä on perusjoukko?', 'mc', 'all-students',
      'Perusjoukko on koko ryhmä, josta halutaan tehdä päätelmiä.', 'Perusjoukko on kaikki Suomen AMK-opiskelijat. Tuhat vastaajaa muodostavat otoksen.', { choices: [
        ['respondents', 'Kyselyyn vastanneet 1 000 opiskelijaa'], ['all-students', 'Kaikki Suomen AMK-opiskelijat'], ['schools', 'Suomen ammattikorkeakoulut'], ['hours', 'Viikoittaiset opiskelutunnit']
      ] }),
    task('stat-2', 'statistics', 'perusteet', 'Opiskelijarekisteristä valitaan satunnaisen aloituskohdan jälkeen joka 20. nimi. Mikä otantamenetelmä?', 'mc', 'systematic',
      'Menetelmässä valitaan joka k:s havaintoyksikkö.', 'Kyseessä on systemaattinen otanta.', { choices: [
        ['simple', 'Yksinkertainen satunnaisotanta'], ['systematic', 'Systemaattinen otanta'], ['stratified', 'Ositettu otanta'], ['cluster', 'Ryväsotanta']
      ] }),
    task('stat-3', 'statistics', 'perusteet', 'Minkä tyyppinen muuttuja on “suoritettujen opintopisteiden määrä”?', 'mc', 'discrete',
      'Arvot ovat laskettavia lukumääriä, tavallisesti kokonaislukuja.', 'Kyseessä on numeerinen diskreetti muuttuja.', { choices: [
        ['continuous', 'Numeerinen jatkuva'], ['discrete', 'Numeerinen diskreetti'], ['nominal', 'Ei-numeerinen nominaalinen'], ['dichotomous', 'Dikotominen']
      ] }),
    task('stat-4', 'statistics', 'perusteet', 'Asteikolla “erittäin tyytymätön, tyytymätön, neutraali, tyytyväinen, erittäin tyytyväinen” mitattu muuttuja on…', 'mc', 'ordinal',
      'Luokilla on luonnollinen järjestys, mutta niiden väliset etäisyydet eivät ole varmasti yhtä suuria.', 'Muuttuja on ordinaaliasteikollinen eli järjestysasteikollinen.', { choices: [
        ['nominal', 'Nominaaliasteikollinen'], ['ordinal', 'Ordinaaliasteikollinen'], ['continuous', 'Jatkuva suhdeasteikollinen'], ['dichotomous', 'Dikotominen']
      ] }),
    task('stat-5', 'statistics', 'perusteet', 'Laske aineiston 4, 6, 6, 8, 11 keskiarvo.', 'numeric', 7,
      'Laske havaintojen summa ja jaa havaintojen lukumäärällä.', '(4 + 6 + 6 + 8 + 11) / 5 = 35 / 5 = 7.'),
    task('stat-6', 'statistics', 'perusteet', 'Mikä on aineiston 2, 3, 7, 8, 100 mediaani?', 'numeric', 7,
      'Aineisto on jo järjestyksessä. Valitse keskimmäinen arvo.', 'Viidestä järjestetystä arvosta kolmas on keskimmäinen, joten mediaani = 7.'),
    task('stat-7', 'statistics', 'soveltava', 'Millä kuvaajalla tutkisit parhaiten opiskelijoiden viikoittaisten opiskelutuntien ja tenttipisteiden välistä yhteyttä?', 'mc', 'scatter',
      'Tarkasteltavana on kahden numeerisen muuttujan yhteys.', 'Hajontakaaviossa jokainen havaintoyksikkö näkyy kahden numeerisen arvon muodostamana pisteenä.', { choices: [
        ['pie', 'Sektorikaavio'], ['bar', 'Pylväskaavio'], ['scatter', 'Hajontakaavio'], ['table', 'Pelkkä frekvenssitaulukko']
      ] }),
    task('stat-8', 'statistics', 'soveltava', 'Verkkolehden avoin kysely väittää: “92 % suomalaisista haluaa uudistuksen.” Kyselyyn sai vastata kuka tahansa artikkelin lukija. Mikä on tärkein luotettavuusongelma?', 'mc', 'self-selection',
      'Mieti, miten vastaajat päätyivät mukaan ja edustavatko he kaikkia suomalaisia.', 'Avoin kysely tuottaa itsevalikoituneen otoksen. Voimakkaasti aiheeseen suhtautuvat osallistuvat herkemmin, joten tulosta ei voi yleistää kaikkiin suomalaisiin.', { choices: [
        ['too-many', 'Vastaajia on todennäköisesti liikaa'], ['self-selection', 'Otos on itsevalikoitunut eikä välttämättä edustava'], ['percent', 'Prosentteja ei voi käyttää kyselyissä'], ['online', 'Verkossa ei voi koskaan tehdä tutkimusta']
      ] })
  ];
}
