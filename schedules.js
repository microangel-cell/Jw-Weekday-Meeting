/* =====================================================================
   SCHEDULES.JS  —  ang bugtong file nga imong usbon matag workbook.
   =====================================================================

   UNSAON PAGDUGANG UG BAG-ONG WORKBOOK
   1. Kopyaha ang usa ka addWorkbook(` ... `); block sa ubos.
   2. I-paste sa pinakaubos ug ilisi ang sulod.
   3. I-save. I-refresh ang website. Mao ra.

   FORMAT (sulod sa addWorkbook):
     WORKBOOK: ENERO-PEBRERO 2027        <- ang tuig gikuha diri
     WEEK: ENERO 4-10 | EZEQUIEL 11-12   <- sugod sa bag-ong semana
     Awit 83 ug Pag-ampo                 <- 1st Awit = pangbukas
     BAHANDI                             <- seksiyon (BAHANDI / MINISTERYO / KRISTOHANONG)
     1. Titulo sa Bahin (10 min.) deskripsiyon...
     ...
     KRISTOHANONG
     Awit 2                              <- 2nd Awit = tunga
     7. Lokal nga mga Panginahanglan (15 min.)
     Awit 164 ug Pag-ampo                <- 3rd Awit = pangsira

   - Puwede ra i-paste direkta ang text gikan sa PDF; ang linya nga
     dili sugod sa numero mosumpay sa miaging bahin.
   - Ang mga oras automatic nga makwenta.
   - Ang tig-asayn automatic: Pagbasa = Estudyante, Ministeryo =
     Estudyante/Asistant (Pakigpulong = Estudyante ra), CBS =
     Tigdumala/Tigbasa. Para usbon, ibutang sa katapusan sa linya:
       {Estudyante}   {Estudyante/Asistant}   {Tigdumala}   {-}
   - NOTE: Asembleya — walay tigom     <- pahibalo sa semana
   - Ayaw gamita ang backtick ( ` ) sulod sa text.
   ===================================================================== */

setConfig({
  congregation: "KAPALONG PROPER CONGREGATION",
  startTime: "5:30",
  openingMinutes: 8,
  songMinutes: 5,
  hallLabel: "Main Hall",
  formCode: "S-140-CV 11/23",   // printed at the bottom of every page
  // Enrolled members (suggested while typing). gender: m = lalaki, f = babaye
  names: [
    "Anita Capisnon",
    "Christopher Morata Sr.",
    "Claire Amancio",
    "Claire Capisnon",
    "Danny Lastra",
    "Dionesio Amancio Jr.",
    "Domingo Tumarong",
    "Everlyn Grace Morata",
    "Fhoebe Sumali",
    "Flora Azucena",
    "Gerald Saad",
    "Grazel Morata",
    "Hanna Jean Amancio",
    "Jaymark Procurato",
    "Jeah Casonite",
    "Jenalyn Saad",
    "Jendel Ruiz",
    "Jeson Ruiz Jr.",
    "Jessel Diendo",
    "Jienifer Iyana",
    "Jolisa Lastra",
    "Jovein Eborda",
    "Joyce Celestial",
    "Juanna Ruiz",
    "Justine Rasalan",
    "Justiniano Cubar",
    "Kaye Escario",
    "Lloyd Celestial",
    "Lowel Hoybia",
    "Ma. Zoey Sumali",
    "Marie Capisnon",
    "Marimar Amancio",
    "Marisol Capisnon",
    "Mary Jane Hoybia",
    "Michael Angeles Jr.",
    "Michael Angeles Sr.",
    "Micko Angeles",
    "Miguel Sumali",
    "Moncelyn Wenceslao",
    "Narciso Capisnon",
    "Norma Capisnon",
    "Norma Lipranum",
    "Raquel Angeles",
    "Reming Capisnon",
    "Romnick Procurato",
    "Rosario Procurato",
    "Rubilyn Saad",
    "Ryan Amancio",
    "Sarah Cubar",
    "Sharezmie Hoybia",
    "Vevencia Tumarong",
    "Wenefredo Escario Jr."
  ],
  gender: {
    "anita capisnon": "f",
    "christopher morata sr.": "m",
    "claire amancio": "f",
    "claire capisnon": "f",
    "danny lastra": "m",
    "dionesio amancio jr.": "m",
    "domingo tumarong": "m",
    "everlyn grace morata": "f",
    "fhoebe sumali": "f",
    "flora azucena": "f",
    "gerald saad": "m",
    "grazel morata": "f",
    "hanna jean amancio": "f",
    "jaymark procurato": "m",
    "jeah casonite": "f",
    "jenalyn saad": "f",
    "jendel ruiz": "f",
    "jeson ruiz jr.": "m",
    "jessel diendo": "f",
    "jienifer iyana": "f",
    "jolisa lastra": "f",
    "jovein eborda": "m",
    "joyce celestial": "f",
    "juanna ruiz": "f",
    "justine rasalan": "f",
    "justiniano cubar": "m",
    "kaye escario": "f",
    "lloyd celestial": "m",
    "lowel hoybia": "m",
    "ma. zoey sumali": "f",
    "marie capisnon": "f",
    "marimar amancio": "f",
    "marisol capisnon": "f",
    "mary jane hoybia": "f",
    "michael angeles jr.": "m",
    "michael angeles sr.": "m",
    "micko angeles": "m",
    "miguel sumali": "m",
    "moncelyn wenceslao": "f",
    "narciso capisnon": "m",
    "norma capisnon": "f",
    "norma lipranum": "f",
    "raquel angeles": "f",
    "reming capisnon": "f",
    "romnick procurato": "m",
    "rosario procurato": "f",
    "rubilyn saad": "f",
    "ryan amancio": "m",
    "sarah cubar": "f",
    "sharezmie hoybia": "f",
    "vevencia tumarong": "f",
    "wenefredo escario jr.": "m"
  },
  // Assignments already decided (from the printed schedules). Names typed on the page take priority.
  assignments: {
    "2026-11-30": {
      "chair": "Jaymark Procurato",
      "prayOpen": "Wenefredo Escario Jr.",
      "p1": "Justiniano Cubar",
      "p2": "Jovein Eborda",
      "p3": "Lowel Hoybia",
      "p4_0": "Anita Capisnon",
      "p4_1": "Flora Azucena",
      "p5_0": "Rubilyn Saad",
      "p5_1": "Juanna Ruiz",
      "p6": "Micko Angeles",
      "p7": "Michael Angeles Sr.",
      "p8_0": "Dionesio Amancio Jr.",
      "prayClose": "Christopher Morata Sr."
    },
    "2026-12-07": {
      "chair": "Christopher Morata Sr.",
      "prayOpen": "Lloyd Celestial",
      "p1": "Jovein Eborda",
      "p2": "Michael Angeles Sr.",
      "p3": "Domingo Tumarong",
      "p4_0": "Everlyn Grace Morata",
      "p4_1": "Fhoebe Sumali",
      "p5_0": "Hanna Jean Amancio",
      "p5_1": "Grazel Morata",
      "p6_0": "Claire Amancio",
      "p6_1": "Sharezmie Hoybia",
      "p7": "Dionesio Amancio Jr.",
      "p8_0": "Jaymark Procurato",
      "prayClose": "Justiniano Cubar"
    },
    "2026-12-14": {
      "chair": "Wenefredo Escario Jr.",
      "prayOpen": "Justiniano Cubar",
      "p1": "Jovein Eborda",
      "p2": "Lloyd Celestial",
      "p3": "Ryan Amancio",
      "p4_0": "Moncelyn Wenceslao",
      "p4_1": "Jessel Diendo",
      "p5_0": "Claire Amancio",
      "p5_1": "Marisol Capisnon",
      "p6": "Dionesio Amancio Jr.",
      "p7": "Jaymark Procurato",
      "p8": "Joy Kionisala",
      "prayClose": "Michael Angeles Sr."
    },
    "2026-12-21": {
      "chair": "Michael Angeles Sr.",
      "prayOpen": "Christopher Morata Sr.",
      "p1": "Lloyd Celestial",
      "p2": "Jaymark Procurato",
      "p3": "Gerald Saad",
      "p4_0": "Jeah Casonite",
      "p4_1": "Claire Capisnon",
      "p5_0": "Joyce Celestial",
      "p5_1": "Norma Capisnon",
      "p6_0": "Marimar Amancio",
      "p6_1": "Kaye Escario",
      "p7": "Wenefredo Escario Jr.",
      "p8_0": "Justiniano Cubar",
      "prayClose": "Jovein Eborda"
    },
    "2026-12-28": {
      "chair": "Lloyd Celestial",
      "prayOpen": "Dionesio Amancio Jr.",
      "p1": "Christopher Morata Sr.",
      "p2": "Wenefredo Escario Jr.",
      "p3": "Jeson Ruiz Jr.",
      "p4_0": "Jenalyn Saad",
      "p4_1": "Raquel Angeles",
      "p5_0": "Marisol Capisnon",
      "p5_1": "Jienifer Iyana",
      "p6_0": "Sarah Cubar",
      "p6_1": "Justine Rasalan",
      "p7": "Jaymark Procurato",
      "p8_0": "Michael Angeles Sr.",
      "prayClose": "Jovein Eborda"
    },
    "2027-01-04": {
      "chair": "Wenefredo Escario Jr.",
      "prayOpen": "Lloyd Celestial",
      "p1": "Justiniano Cubar",
      "p2": "Christopher Morata Sr.",
      "p3": "Miguel Sumali",
      "p4_0": "Juanna Ruiz",
      "p4_1": "Fhoebe Sumali",
      "p5_0": "Ma. Zoey Sumali",
      "p5_1": "Rosario Procurato",
      "p6": "Jovein Eborda",
      "p7": "Michael Angeles Sr.",
      "p8_0": "Jaymark Procurato",
      "p8_1": "Micko Angeles",
      "prayClose": "Dionesio Amancio Jr."
    },
    "2027-01-11": {
      "chair": "Justiniano Cubar",
      "prayOpen": "Wenefredo Escario Jr.",
      "p1": "Jaymark Procurato",
      "p2": "Michael Angeles Sr.",
      "p3": "Domingo Tumarong",
      "p4_0": "Micko Angeles",
      "p4_1": "Lowel Hoybia",
      "p5_0": "Flora Azucena",
      "p5_1": "Mary Jane Hoybia",
      "p6_0": "Hanna Jean Amancio",
      "p6_1": "Claire Amancio",
      "p7": "Jovein Eborda",
      "p8_0": "Lloyd Celestial",
      "p8_1": "Ryan Amancio",
      "prayClose": "Christopher Morata Sr."
    },
    "2027-01-18": {
      "chair": "Jaymark Procurato",
      "prayOpen": "Michael Angeles Sr.",
      "p1": "Lloyd Celestial",
      "p2": "Jovein Eborda",
      "p3": "Lowel Hoybia",
      "p4_0": "Jienifer Iyana",
      "p4_1": "Everlyn Grace Morata",
      "p5_0": "Grazel Morata",
      "p5_1": "Moncelyn Wenceslao",
      "p6": "Michael Angeles Jr.",
      "p7": "Dionesio Amancio Jr.",
      "p8_0": "Christopher Morata Sr.",
      "p8_1": "Lowel Hoybia",
      "prayClose": "Wenefredo Escario Jr."
    },
    "2027-01-25": {
      "chair": "Dionesio Amancio Jr.",
      "prayOpen": "Christopher Morata Sr.",
      "p1": "Wenefredo Escario Jr.",
      "p2": "Justiniano Cubar",
      "p3": "Michael Angeles Jr.",
      "p4": "Dionesio Amancio Jr.",
      "p5_0": "Claire Amancio",
      "p5_1": "Sharezmie Hoybia",
      "p6_0": "Kaye Escario",
      "p6_1": "Jeah Casonite",
      "p7_0": "Sarah Cubar",
      "p7_1": "Jendel Ruiz",
      "p8": "Jovein Eborda",
      "p9_0": "Jaymark Procurato",
      "p9_1": "Micko Angeles",
      "prayClose": "Justiniano Cubar"
    }
  }
});

/* ------------------------- NOBYEMBRE-DISYEMBRE 2026 ------------------------- */
addWorkbook(`
WORKBOOK: NOBYEMBRE-DISYEMBRE 2026

WEEK: NOBYEMBRE 2-8 | JEREMIAS 49-50
Awit 1 ug Pag-ampo
BAHANDI
1. Tabangi ang Uban nga Makabenepisyo sa Kaluoy ni Jehova (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Jer 50:24-40 (th tun-anan 11)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Paghisgot ug usa ka kamatuoran, sama anang makita sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 1 punto 5)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Ang tagbalay ganahang makig-estorya bahin sa topiko nga lahi sa inyong nasabotan. (lmd leksiyon 9 punto 3)
6. Dihang Maghimog Tinun-an (5 min.) lff leksiyon 20 punto 4 (lmd leksiyon 11 punto 4)
KRISTOHANONG
Awit 44
7. Ayawg Kalimti ang Gihinumdoman ni Jehova (15 min.) Pakighisgot. I-play ang VIDEO.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 15
Awit 33 ug Pag-ampo

WEEK: NOBYEMBRE 9-15 | JEREMIAS 51-52
Awit 98 ug Pag-ampo
BAHANDI
1. Ayawg Sundoga ang Dili Maayong Ehemplo ni Zedekias (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Jer 52:6-20 (th tun-anan 5)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Gamita ang direktang paagi sa pagtanyag ug pagtuon sa Bibliya. (lmd leksiyon 3 punto 3)
5. Dihang Magsugod ug Panag-estorya (4 min.) PAGPAMALAYBALAY. Ang tagbalay dili mouyon sa atong gituohan nga si Jesus Anak sa Diyos. (lmd leksiyon 3 punto 4)
6. Pakigpulong (5 min.) lmd apendise A punto 21—Tema: Ang Gingharian sa Diyos Maoy Tinuod nga Gobyerno sa Langit. (th tun-anan 7)
KRISTOHANONG
Awit 10
7. Ang Atong mga Donasyon Makahatag ug Kadayeganan sa Ngalan sa Diyos (15 min.) Pakighisgot nga dumalahon sa ansiyano. I-play ang VIDEO nga Ang Atong Pagkamahinatagon Makahimaya Kang Jehova.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 16
Awit 150 ug Pag-ampo

WEEK: NOBYEMBRE 16-22 | LAMENTACIONES 1-2
Awit 28 ug Pag-ampo
BAHANDI
1. Ang Kasakit nga Atong Bation kon Dunay Mobiya Kang Jehova (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Lam 1:8-18 (th tun-anan 10)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) IMPORMAL NGA PAGSANGYAW. Pagsugod ug mahigalaong panag-estorya pero mahuman ni nga wala ka makasangyaw. (lmd leksiyon 2 punto 4)
5. Dihang Makig-estorya Pag-usab (4 min.) PUBLIKONG PAGSANGYAW. Paghisgot ug usa ka video gikan sa Teaching Toolbox, ug pagtanyag ug pagtuon sa Bibliya. (lmd leksiyon 9 punto 4)
6. Unsay Imong Isulti? (5 min.) Pakighisgot. PAGPAMALAYBALAY. Hisgoti kadiyot ang lmd leksiyon 1 punto 4b.
KRISTOHANONG
Awit 90
7. Ayawg Kalimti ang mga Igsoon nga Dili Aktibo (15 min.) Pakighisgot. I-play ang VIDEO nga Dasiga ang mga Di-aktibo.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 17
Awit 75 ug Pag-ampo

WEEK: NOBYEMBRE 23-29 | LAMENTACIONES 3-5
Awit 158 ug Pag-ampo
BAHANDI
1. Lahutay Bisan sa Lisod nga mga Kahimtang (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Lam 3:19-42 (th tun-anan 12)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Paghisgot ug usa ka kamatuoran, sama anang makita sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 5 punto 4)
5. Dihang Magsugod ug Panag-estorya (4 min.) IMPORMAL NGA PAGSANGYAW. Pagtanyag ug tract. (lmd leksiyon 4 punto 3)
6. Pakigpulong (5 min.) w25.12 26-30—Tema: Mga Tigulang—Panalangin Kaayo Mo sa Kongregasyon. (th tun-anan 16)
KRISTOHANONG
Awit 109
7. Tabangi ang mga Tig-atiman Aron Dili Sila Maluya (15 min.) Pakighisgot. I-play ang VIDEO nga Paghupay Para sa mga Nag-atiman ug Masakiton.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 18
Awit 74 ug Pag-ampo

WEEK: NOBYEMBRE 30–DISYEMBRE 6 | EZEQUIEL 1-2
Awit 65 ug Pag-ampo
BAHANDI
1. Abante Uban sa Langitnong Karo ni Jehova (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 2:1-10 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Pagtanyag ug pagtuon sa Bibliya. (lmd leksiyon 3 punto 3)
5. Dihang Maghimog Tinun-an (5 min.) Dasiga ang Bible study nga gisupak sa iyang pamilya. (lmd leksiyon 11 punto 5)
6. Pakigpulong (4 min.) lmd apendise A punto 22—Tema: Pulihan sa Gingharian sa Diyos ang mga Gobyerno sa Tawo. (th tun-anan 6)
KRISTOHANONG
Awit 63
7. Lokal nga mga Panginahanglan (15 min.)
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 19
Awit 134 ug Pag-ampo

WEEK: DISYEMBRE 7-13 | EZEQUIEL 3-4
Awit 71 ug Pag-ampo
BAHANDI
1. Kon Nganong Dili Ta Mahadlok Mosangyaw (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 3:16-27 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Paghisgot ug usa ka kamatuoran, sama anang makita sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 1 punto 5)
5. Dihang Magsugod ug Panag-estorya (4 min.) PUBLIKONG PAGSANGYAW. Ang imong kaestorya nakadungog nga kulto daw ang mga Saksi ni Jehova. (lmd leksiyon 4 punto 4)
6. Dihang Maghimog Tinun-an (5 min.) Estoryahi ang imong Bible study bahin sa kahinlo. (lmd leksiyon 12 punto 4)
KRISTOHANONG
Awit 161
7. Lokal nga mga Panginahanglan (15 min.)
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 20
Awit 7 ug Pag-ampo

WEEK: DISYEMBRE 14-20 | EZEQUIEL 5-6
Awit 49 ug Pag-ampo
BAHANDI
1. Nasakitan si Jehova Dihang ang Iyang Katawhan Misimbag mga Idolo (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 6:1-10 (th tun-anan 5)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PUBLIKONG PAGSANGYAW. Ang imong kaestorya gustong makiglalis. (lmd leksiyon 4 punto 5)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Pagtanyag ug magasin bahin sa topiko nga inyong gihisgotan sa miagi. (lmd leksiyon 9 punto 4)
6. Unsay Imong Isulti? (5 min.) Pakighisgot. PAGPAMALAYBALAY. Hisgoti kadiyot ang lmd leksiyon 1 punto 4b.
KRISTOHANONG
Awit 153
7. Nganong Dili Ta Moapil sa Nasyonalistikong mga Seremonya? (15 min.) Pakighisgot. I-play ang VIDEO nga Pabiling Neyutral sa Publikong mga Okasyon.
8. Unang Pakigpulong sa Tigdumala sa Serkito (30 min.)
Awit 133 ug Pag-ampo

WEEK: DISYEMBRE 21-27 | EZEQUIEL 7-8
Awit 128 ug Pag-ampo
BAHANDI
1. Ang Adlaw ni Jehova Moabot Gyod sa Iyang Gitakdang Panahon (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 8:7-18 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. (lmd leksiyon 1 punto 4)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Wala ang imong nakaestorya sa miagi, maong nakig-estorya ka sa laing membro sa iyang pamilya. (lmd leksiyon 9 punto 3)
6. Dihang Maghimog Tinun-an (5 min.) Tabangi ang imong study nga mangandam aron masangyawan niya ang iyang paryente. (lmd leksiyon 12 punto 3)
KRISTOHANONG
Awit 139
7. Hunahunaa ang Resulta (15 min.) Pakighisgot. I-play ang VIDEO nga Handurawa—Paraiso Na!
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg intro sa seksiyon 2, timeline, ug kap. 22
Awit 154 ug Pag-ampo

WEEK: DISYEMBRE 28–ENERO 3 | EZEQUIEL 9-10
Awit 119 ug Pag-ampo
BAHANDI
1. Tabangi ang Uban nga Maluwas sa Armagedon (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 9:1-11 (th tun-anan 5)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Paghisgot ug usa ka video gikan sa Teaching Toolbox. (lmd leksiyon 3 punto 5)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Paggamit ug video ug hisgoti ni aron matubag ang pangutana sa tagbalay. (lmd leksiyon 9 punto 5)
6. Pagpatin-aw sa Imong Tinuohan (5 min.) Pasundayag. Paggamit ug video gikan sa serye nga Gidisenyo ba Kini? aron tabangan ang imong paryente nga masabtan kon nganong nagtuo ka nga gilalang sa Diyos ang tanang butang. (th tun-anan 2)
KRISTOHANONG
Awit 60
7. Maluwas Nimo ang Imong Kaugalingon ug Kadtong Maminaw Nimo (15 min.) Pakighisgot. I-play ang VIDEO nga Kasaysayan ug Pag-uswag sa Atong Organisasyon—Pagpanudlo Pinaagig mga Salida ug Video.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 23
Awit 135 ug Pag-ampo
`);

/* --------------------------- ENERO-PEBRERO 2027 --------------------------- */
addWorkbook(`
WORKBOOK: ENERO-PEBRERO 2027

WEEK: ENERO 4-10 | EZEQUIEL 11-12
Awit 83 ug Pag-ampo
BAHANDI
1. "Basin pag Makamatikod Sila" (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 12:17-28 (th tun-anan 11)
MINISTERYO
4. Dihang Makig-estorya Pag-usab (3 min.) PAGPAMALAYBALAY. Paghisgot ug kamatuoran gikan sa apendise A sa brosyur nga Higugmaa ang mga Tawo. Taposa ang panag-estorya kon ang tagbalay moingon nga busy siya. (lmd leksiyon 7 punto 4)
5. Dihang Makig-estorya Pag-usab (4 min.) IMPORMAL NGA PAGSANGYAW. Baliki ang tawo nga miingon sa miagi nga busy siya, ug paghisgot ug kamatuoran gikan sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 8 punto 3)
6. Unsay Imong Isulti? (5 min.) Pakighisgot. IMPORMAL NGA PAGSANGYAW. Repasoha kadiyot ang leksiyon 1 punto 5 sa brosyur nga Higugmaa ang mga Tawo.
KRISTOHANONG
Awit 2
7. Lokal nga mga Panginahanglan (15 min.)
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) gwt basahon 26 ¶1-6, kahon 26-A
Awit 164 ug Pag-ampo

WEEK: ENERO 11-17 | EZEQUIEL 13-14
Awit 39 ug Pag-ampo
BAHANDI
1. Gipabilhan ni Jehova ang Imong Paningkamot nga Buhaton kon Unsay Husto (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 14:12-23 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) IMPORMAL NGA PAGSANGYAW. Paghisgot ug kamatuoran sa Bibliya sa usa ka tawo panahon sa imong adlaw-adlawng kalihokan. (lmd leksiyon 1 punto 3)
5. Dihang Makig-estorya Pag-usab (4 min.) IMPORMAL NGA PAGSANGYAW. Tubaga ang gipangutana sa imong kaestorya sa miagi ninyong panaghisgot. (lmd leksiyon 9 punto 5)
6. Pagpatin-aw sa Imong Tinuohan (5 min.) Pasundayag. ijwfq artikulo 66—Tema: Unsaon Pagtratar sa mga Saksi ni Jehova Kadtong Dili na Bahin sa Ilang Relihiyon? (th tun-anan 4)
KRISTOHANONG
Awit 56
7. Palig-ona ang Imong Pagtuo Samtang Bata pa Ka (15 min.) Pakighisgot. I-play ang VIDEO nga Kinabuhi sa Tin-edyer—Nganong Kombinsido Ko?
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) gwt basahon 26 ¶7-11, kahon 26-B ug 26-C
Awit 98 ug Pag-ampo

WEEK: ENERO 18-24 | EZEQUIEL 15-16
Awit 130 ug Pag-ampo
BAHANDI
1. 'Dili na Ko Masuko' (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 16:53-63 (th tun-anan 5)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) IMPORMAL NGA PAGSANGYAW. Paghisgot sa imong silingan ug kamatuoran gikan sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 2 punto 5)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Pagtanyag ug pagtuon sa Bibliya. (lmd leksiyon 8 punto 4)
6. Pagpatin-aw sa Imong Tinuohan (5 min.) Pakigpulong. ijwbq artikulo 195—Tema: Unsay Kahulogan sa 'Paghigugma sa Imong mga Kaaway'? (th tun-anan 3)
KRISTOHANONG
Awit 58
7. Ayawg Kalimot sa Pagbalik (15 min.) Pakighisgot. I-play ang VIDEO nga Magmaandam sa Pagpaambit "sa Maayong Balita sa Pakigdait"—Ugmara ang Interes.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) gwt basahon 26 ¶12-24, kahon 26-D
Awit 159 ug Pag-ampo

WEEK: ENERO 25-31 | EZEQUIEL 17-18
Awit 30 ug Pag-ampo
BAHANDI
1. Manubag Ta Kang Jehova sa Atong mga Binuhatan (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 18:1-13 (th tun-anan 10)
MINISTERYO
4. Dihang Maghimog Tinun-an (2 min.) Pakigpulong sa tsirman. Repasoha kadiyot ang leksiyon 11 punto 3 sa brosyur nga Higugmaa ang mga Tawo.
5. Dihang Maghimog Tinun-an (3 min.) lff leksiyon 20 intro ug punto 1. Paghatag ug pasundayag diin wala mapadapat ang leksiyon 11 punto 3 sa brosyur nga Higugmaa ang mga Tawo.
6. Dihang Maghimog Tinun-an (3 min.) lff leksiyon 20 punto 2-3 (lmd leksiyon 11 punto 3)
7. Dihang Maghimog Tinun-an (4 min.) lff leksiyon 20 punto 4 (lmd leksiyon 11 punto 3)
KRISTOHANONG
Awit 3
8. Padayon sa Pagsalig Kang Jehova Bisag Grabe ang Imong Sakit (15 min.) Pakighisgot. I-play ang VIDEO nga 'Si Jehova Magpalig-on Nimo Dihang Ikaw Masakit.'
9. Pagtuon sa Kongregasyon sa Bibliya (30 min.) gwt basahon 26 "Mga Leksiyon sa Basahon sa Ezequiel"
Awit 94 ug Pag-ampo

WEEK: PEBRERO 1-7 | EZEQUIEL 19-20
Awit 11 ug Pag-ampo
BAHANDI
1. "Milihok Ko Alang sa Akong Ngalan" (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 20:1-10 (th tun-anan 11)
MINISTERYO
4. Unsay Imong Isulti? (5 min.) Pakighisgot. PAGPAMALAYBALAY. Repasoha kadiyot ang leksiyon 2 punto 3 sa brosyur nga Higugmaa ang mga Tawo.
5. Dihang Makig-estorya Pag-usab (2 min.) PAGPAMALAYBALAY. Imbitaha sa tigom ang imong kaestorya. (lmd leksiyon 9 punto 5)
6. Pakigpulong (5 min.) lmd apendise A punto 23—Tema: Ang Gingharian sa Diyos mao ang Bugtong Solusyon sa Problema sa mga Tawo. (th tun-anan 18)
KRISTOHANONG
Awit 76
7. Kon Unsaon nga Magpabilin ang Atong Kadasig sa Ministeryo (15 min.) Pakighisgot. I-play ang VIDEO nga Kalipayi ang Ministeryo—Isipa Ingong Responsibilidad.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 24
Awit 128 ug Pag-ampo

WEEK: PEBRERO 8-14 | EZEQUIEL 21-22
Awit 122 ug Pag-ampo
BAHANDI
1. Magpabiling Hinlo Niining Imoral nga Kalibotan (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 22:1-12 (th tun-anan 5)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PUBLIKONG PAGSANGYAW. (lmd leksiyon 4 punto 5)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. (lmd leksiyon 8 punto 3)
6. Pagpatin-aw sa Imong Tinuohan (5 min.) Pasundayag. ijwhf artikulo 34—Tema: Angay ba Ming Mag-ipon ug Puyo sa Dili pa Magpakasal? (th tun-anan 12)
KRISTOHANONG
Awit 104
7. Bisag Dili Ta Hingpit, Makaalagad Ta Kang Jehova Uban ang Hinlong Konsensiya (15 min.) Pakighisgot. I-play ang VIDEO nga Gamita ang Maayong Balita Aron Madaog ang Daotang Balita—Nahasol nga Konsensiya.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 25
Awit 114 ug Pag-ampo

WEEK: PEBRERO 15-21 | EZEQUIEL 23-24
Awit 49 ug Pag-ampo
BAHANDI
1. Ang Atong Makat-onan sa Estorya Bahin Kang Ohola ug Oholiba (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 23:36-45 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Paggamit ug tract aron makasugod ug panag-estorya. (lmd leksiyon 1 punto 5)
5. Dihang Makig-estorya Pag-usab (4 min.) IMPORMAL NGA PAGSANGYAW. Sa miagi, giingnan ka sa imong kaestorya nga nawad-an siyag trabaho. (lmd leksiyon 9 punto 5)
6. Pakigpulong (5 min.) mrt artikulo 49—Tema: Unsay Giingon sa Bibliya Bahin sa Pagsimbag mga Imahen? (th tun-anan 9)
KRISTOHANONG
Awit 73
7. Tinuig nga Report sa Pag-alagad (15 min.) Pakighisgot.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 26
Awit 124 ug Pag-ampo

WEEK: PEBRERO 22-28 | EZEQUIEL 25-26
Awit 107 ug Pag-ampo
BAHANDI
1. Mga Leksiyon kon Giunsa Pagtratar sa mga Israelinhon ang Ubang Nasod (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 25:1-11 (th tun-anan 5)
MINISTERYO
4. Dihang Maghimog Tinun-an (2 min.) Pakigpulong sa tsirman. Repasoha kadiyot ang lmd leksiyon 11 punto 4.
5. Dihang Maghimog Tinun-an (3 min.) lff leksiyon 30 intro. Ipakita ang dili maayong pananglitan sa pagpadapat sa lmd leksiyon 11 punto 4.
6. Dihang Maghimog Tinun-an (3 min.) lff leksiyon 30 intro (lmd leksiyon 11 punto 4)
7. Dihang Maghimog Tinun-an (4 min.) lff leksiyon 19 intro (lmd leksiyon 11 punto 4)
KRISTOHANONG
Awit 64
8. Lokal nga mga Panginahanglan (10 min.)
9. Kampanya sa Memoryal nga Magsugod sa Sabado, Pebrero 27 (5 min.) Pakigpulong sa tigdumala sa pag-alagad.
10. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 27
Awit 35 ug Pag-ampo
`);

/* ----------------------------- MARSO-ABRIL 2027 ----------------------------- */
addWorkbook(`
WORKBOOK: MARSO-ABRIL 2027

WEEK: MARSO 1-7 | EZEQUIEL 27-28
Awit 123 ug Pag-ampo
BAHANDI
1. Pag-amping nga ang Imong Kasingkasing Dili Mahimong Mapahitas-on (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 28:11-19 (th tun-anan 5)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (1 min.) PAGPAMALAYBALAY. Pagtanyag ug imbitasyon sa Memoryal, ug dayon pagtanyag ug pagtuon sa Bibliya. (lmd leksiyon 3 punto 4)
5. Dihang Magsugod ug Panag-estorya (3 min.) IMPORMAL NGA PAGSANGYAW. Imbitaha ang imong kaila sa pagtambong sa Memoryal ug tanyagi siyag pagtuon sa Bibliya. (lmd leksiyon 4 punto 3)
6. Dihang Magsugod ug Panag-estorya (3 min.) PUBLIKONG PAGSANGYAW. Ipatin-aw sa imong kaestorya nga dili Kristiyano ang bahin sa Memoryal ug sa atong ginatanyag nga libreng pagtuon sa Bibliya. (lmd leksiyon 5 punto 3)
7. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Tanyagi ug pagtuon sa Bibliya kadtong midawat sa miagi ug imbitasyon sa Memoryal. (lmd leksiyon 9 punto 3)
KRISTOHANONG
Awit 114
8. Ipakita ang Pailob Imbes nga Magmapahitas-on (15 min.) Pakighisgot. I-play ang VIDEO nga "Mas Maayong Magpailob kay sa Magmapahitas-on."
9. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 28
Awit 8 ug Pag-ampo

WEEK: MARSO 8-14 | EZEQUIEL 29-30
Awit 8 ug Pag-ampo
BAHANDI
1. Dili Kalimtan ni Jehova ang Atong mga Gihimo Para Niya (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 30:1-12 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Hisgoti ang video nga Paghinumdom sa Kamatayon ni Jesus ngadto sa tagbalay nga midawat ug imbitasyon sa Memoryal ug nagpakitag interes. Taposa ang panag-estorya pinaagig pagtanyag ug pagtuon sa Bibliya. (lmd leksiyon 2 punto 3)
5. Dihang Magsugod ug Panag-estorya (4 min.) IMPORMAL NGA PAGSANGYAW. Imbitaha sa Memoryal ang imong paryente, ug gamita ang jw.org aron mangitag lokasyon sa Memoryal nga puwede niyang tambongan. (lmd leksiyon 4 punto 3)
6. Pagpatin-aw sa Imong Tinuohan (5 min.) Pasundayag. ijwfq artikulo 45—Tema: Nganong Lahig Paagi ang mga Saksi ni Jehova sa Pagsaulog sa Panihapon sa Ginoo kay sa Ubang Relihiyon? (th tun-anan 7)
KRISTOHANONG
Awit 151
7. Hinumdomi si Jehova Samtang Batan-on pa Ka (7 min.) Pakighisgot. I-play ang VIDEO nga Sundoga ang mga Tubag ni Jesus sa Maninental!—Si Jehova Lang ang Simbaha.
8. 2027 nga Update sa Local Design/Construction Program (8 min.) Pakigpulong. I-play ang VIDEO.
9. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 29
Awit 2 ug Pag-ampo

WEEK: MARSO 15-21 | EZEQUIEL 31-32
Awit 150 ug Pag-ampo
BAHANDI
1. Ang Gamhanang mga Magmamando Wala Gyoy Dag-anan Kang Jehova! (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 32:1-10 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) IMPORMAL NGA PAGSANGYAW. Pananghid sa imong amo nga mo-absent ka sa trabaho aron motambong sa Memoryal. (lmd leksiyon 6 punto 4)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Ang imong kaestorya nga midawat sa miagi ug imbitasyon sa Memoryal nangutana kon unsay iyang madahom didto. (lmd leksiyon 9 punto 3)
6. Dihang Makig-estorya Pag-usab (5 min.) IMPORMAL NGA PAGSANGYAW. Human sa programa sa Memoryal, tubaga ang mga pangutana sa usa ka tawo nga mitambong. Tanyagi siyag pagtuon sa Bibliya. (lmd leksiyon 7 punto 4)
KRISTOHANONG
Awit 18
7. Unsaon Nimo Pagpangandam? (5 min.) Pakighisgot.
8. Mga Nalampos sa Organisasyon Para sa Marso (10 min.) Pakighisgot. I-play ang VIDEO.
9. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 30
Awit 21 ug Pag-ampo

WEEK: MARSO 29–ABRIL 4 | EZEQUIEL 33
Awit 1 ug Pag-ampo
BAHANDI
1. Ang Tanang Ginahimo ni Jehova Subay Gyod sa Hustisya (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 33:1-9 (th tun-anan 5)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) IMPORMAL NGA PAGSANGYAW. Sultihi ang imong katrabaho bahin sa Memoryal. (lmd leksiyon 4 punto 4)
5. Dihang Makig-estorya Pag-usab (4 min.) PAGPAMALAYBALAY. Imbitaha sa sunod nga tigom ang tagbalay nga mitambong sa Memoryal. (lmd leksiyon 8 punto 3)
6. Dihang Makig-estorya Pag-usab (5 min.) PAGPAMALAYBALAY. Ipakita sa tagbalay nga mitambong sa Memoryal kon sa unsang paagi ginahimo ang pagtuon sa Bibliya. (lmd leksiyon 9 punto 5)
KRISTOHANONG
Awit 32
7. Lokal nga mga Panginahanglan (15 min.)
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 31
Awit 135 ug Pag-ampo

WEEK: ABRIL 5-11 | EZEQUIEL 34
Awit 4 ug Pag-ampo
BAHANDI
1. Giatiman ni Jehova ang Iyang mga Karnero (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 34:1-10 (th tun-anan 5)
MINISTERYO
4. Dihang Maghimog Tinun-an (2 min.) Pakigpulong sa tsirman. Repasoha kadiyot ang leksiyon 11 punto 5 sa brosyur nga Higugmaa ang mga Tawo.
5. Dihang Maghimog Tinun-an (4 min.) lff leksiyon 46 punto 1 ug 2. Paghatag ug pasundayag diin wala mapadapat ang leksiyon 11 punto 5 sa brosyur nga Higugmaa ang mga Tawo.
6. Dihang Maghimog Tinun-an (3 min.) lff leksiyon 46 punto 1 ug 2 (lmd leksiyon 11 punto 5)
7. Dihang Maghimog Tinun-an (3 min.) lff leksiyon 41 intro ug punto 1 (lmd leksiyon 11 punto 5)
KRISTOHANONG
Awit 99
8. Lokal nga mga Panginahanglan (15 min.)
9. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 32
Awit 153 ug Pag-ampo

WEEK: ABRIL 12-18 | EZEQUIEL 35-36
Awit 148 ug Pag-ampo
BAHANDI
1. Iya Ning Gihimo Aron Mabalaan ang Iyang Ngalan (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 36:1-11 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (3 min.) IMPORMAL NGA PAGSANGYAW. Pagsugod ug mahigalaong panag-estorya pero mahuman ni nga wala ka makasangyaw. (lmd leksiyon 2 punto 4)
5. Unsay Imong Isulti? (5 min.) Pakighisgot. PAGPAMALAYBALAY. Repasoha kadiyot ang leksiyon 1 punto 4 sa brosyur nga Higugmaa ang mga Tawo.
6. Pakigpulong (5 min.) lmd apendise A punto 24—Tema: Ang Diyos Dili mao ang Hinungdan sa Atong Pag-antos. (th tun-anan 20)
KRISTOHANONG
Awit 10
7. Atong Gihimaya ang Ngalan sa Diyos (15 min.) Pakighisgot. I-play ang VIDEO nga Gihimaya sa Katawhan sa Diyos ang Iyang Ngalan (1Pe 2:10).
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 33
Awit 30 ug Pag-ampo

WEEK: ABRIL 19-25 | EZEQUIEL 37
Awit 113 ug Pag-ampo
BAHANDI
1. Ang Duha ka Estik Mahimong Usa (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 37:1-10 (th tun-anan 2)
MINISTERYO
4. Dihang Magsugod ug Panag-estorya (4 min.) PAGPAMALAYBALAY. Tanyagi ug pagtuon sa Bibliya ang tagbalay nga nagpakitag interes. (lmd leksiyon 1 punto 3)
5. Dihang Magsugod ug Panag-estorya (3 min.) PAGPAMALAYBALAY. Paghisgot ug usa ka kamatuoran, sama anang makita sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 2 punto 5)
6. Pagpatin-aw sa Imong Tinuohan (5 min.) Pakigpulong. ijwbv artikulo 32—Tema: Unsay Kahulogan sa Juan 15:13? (th tun-anan 13)
KRISTOHANONG
Awit 157
7. Ang Nagamandong Lawas Nanalipod sa Panaghiusa—Bahin 2 (15 min.) Pakighisgot. I-play ang VIDEO.
8. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 34
Awit 165 ug Pag-ampo

WEEK: ABRIL 26–MAYO 2 | EZEQUIEL 38-39
Awit 12 ug Pag-ampo
BAHANDI
1. Ang Himoon ni Jehova Dihang Moatake si Gog (10 min.)
2. Espirituwal nga mga Bahandi (10 min.)
3. Pagbasa sa Bibliya (4 min.) Eze 38:1-12 (th tun-anan 5)
MINISTERYO
4. Dihang Maghimog Tinun-an (2 min.) Pakigpulong sa tsirman. Repasoha kadiyot ang leksiyon 12 punto 3 sa brosyur nga Higugmaa ang mga Tawo.
5. Dihang Maghimog Tinun-an (2 min.) lff leksiyon 22 sumaryo, review, ug sulayi kini. Paghatag ug pasundayag diin wala mapadapat ang leksiyon 12 punto 3 sa brosyur nga Higugmaa ang mga Tawo.
6. Dihang Maghimog Tinun-an (4 min.) lff leksiyon 22 sumaryo, review, ug sulayi kini (lmd leksiyon 12 punto 3)
7. Dihang Maghimog Tinun-an (4 min.) lff leksiyon 24 sumaryo, review, ug sulayi kini (lmd leksiyon 12 punto 3)
KRISTOHANONG
Awit 53
8. Nakita ba Nimo ang Tabang sa mga Anghel Diha sa Pagsangyaw? (15 min.) Pakighisgot. I-play ang VIDEO nga 'Mahinamon sa Pagsangyaw sa Maayong Balita'—Excerpt.
9. Pagtuon sa Kongregasyon sa Bibliya (30 min.) wcg kap. 35
Awit 133 ug Pag-ampo
`);
