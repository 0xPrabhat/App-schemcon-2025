import type { Attendee, ScheduleEvent, MapPoint } from './types';

export const MOCK_ATTENDEES: Attendee[] = [
  {
    "id": "53620",
    "abstractId": "CSE-02A",
    "name": "LAKSHMI.S.",
    "email": "lakshmi.s.53620@example.com",
    "college": "B.M.S College",
    "avatarUrl": "https://i.pravatar.cc/150?u=53620",
    "foodCouponUsed": false
  },
  {
    "id": "53838",
    "abstractId": "NAN-09A",
    "name": "ARJEET PATANAYAK",
    "email": "arjeet.patanayak.53838@example.com",
    "college": "Vellore Institute of Technology",
    "avatarUrl": "https://i.pravatar.cc/150?u=53838",
    "foodCouponUsed": false
  },
  {
    "id": "53915",
    "abstractId": "CSE-08P",
    "name": "ALLEN LIJU",
    "email": "allen.liju.53915@example.com",
    "college": "VITV",
    "avatarUrl": "https://i.pravatar.cc/150?u=53915",
    "foodCouponUsed": false
  },
  {
    "id": "54090",
    "abstractId": "MP-12",
    "name": "VENKATESH T",
    "email": "venkatesh.t.54090@example.com",
    "college": "CSIR NIIST",
    "avatarUrl": "https://i.pravatar.cc/150?u=54090",
    "foodCouponUsed": false
  },
  {
    "id": "54206",
    "abstractId": "ESD-09A",
    "name": "SHRUTHI S B",
    "email": "shruthi.sb.54206@example.com",
    "college": "B.M.S.",
    "avatarUrl": "https://i.pravatar.cc/150?u=54206",
    "foodCouponUsed": false
  },
  {
    "id": "54204",
    "abstractId": "CSE-16A",
    "name": "MAHENDRA VARMAN T",
    "email": "mahendra.varman.t.54204@example.com",
    "college": "RAJALAKSHMI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54204",
    "foodCouponUsed": false
  },
  {
    "id": "54327",
    "abstractId": "CSE-16A",
    "name": "MRIDULA U",
    "email": "mridula.u.54327@example.com",
    "college": "RAJALAKSHMI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54327",
    "foodCouponUsed": false
  },
  {
    "id": "54375",
    "abstractId": "CSE-16A",
    "name": "JANANI SHREE K",
    "email": "janani.shree.k.54375@example.com",
    "college": "RAJALAKSHMI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54375",
    "foodCouponUsed": false
  },
  {
    "id": "54390",
    "abstractId": "ECE-01A",
    "name": "SWATHY SAJEEV",
    "email": "swathy.sajeev.54390@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54390",
    "foodCouponUsed": false
  },
  {
    "id": "54418",
    "abstractId": "ESD-09A",
    "name": "MUBASHIRA NAZ.S",
    "email": "mubashira.naz.s.54418@example.com",
    "college": "RAJALAKSHMI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54418",
    "foodCouponUsed": false
  },
  {
    "id": "54480",
    "abstractId": "MPE-03A",
    "name": "SADASHIVASWAMI HIREMATH",
    "email": "sadashivaswami.hiremath.54480@example.com",
    "college": "M S RAMAIAH",
    "avatarUrl": "https://i.pravatar.cc/150?u=54480",
    "foodCouponUsed": false
  },
  {
    "id": "54419",
    "abstractId": "ESD-09A",
    "name": "MOHAMMED AARIFULLAH A",
    "email": "mohammed.aarifullah.a.54419@example.com",
    "college": "RAJALAKSHMI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54419",
    "foodCouponUsed": false
  },
  {
    "id": "54481",
    "abstractId": "MPE-03A",
    "name": "ABHINAV S",
    "email": "abhinav.s.54481@example.com",
    "college": "M S RAMAIAH",
    "avatarUrl": "https://i.pravatar.cc/150?u=54481",
    "foodCouponUsed": false
  },
  {
    "id": "54485",
    "abstractId": "MPE-03A",
    "name": "YASHASWINI PAWAR DESAI",
    "email": "yashaswini.pawar.desai.54485@example.com",
    "college": "M S RAMAIAH",
    "avatarUrl": "https://i.pravatar.cc/150?u=54485",
    "foodCouponUsed": false
  },
  {
    "id": "54536",
    "abstractId": "N/A",
    "name": "POUNAMBAL M",
    "email": "pounambal.m.54536@example.com",
    "college": "VELLORE INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=54536",
    "foodCouponUsed": false
  },
  {
    "id": "54543",
    "abstractId": "ESD-26P",
    "name": "GOUTHAM KRISHNA GOPALAKRISH",
    "email": "goutham.krishna.gopalakrish.54543@example.com",
    "college": "BIRLA INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=54543",
    "foodCouponUsed": false
  },
  {
    "id": "54733",
    "abstractId": "MPE-01A,AES-01P",
    "name": "KULADEEP D",
    "email": "kuladeep.d.54733@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54733",
    "foodCouponUsed": false
  },
  {
    "id": "54732",
    "abstractId": "AES-01P,AMC-01A",
    "name": "LIKITHA G",
    "email": "likitha.g.54732@example.com",
    "college": "B M S College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54732",
    "foodCouponUsed": false
  },
  {
    "id": "54744",
    "abstractId": "MPE-01A,AES-01P",
    "name": "GURU SAI PAVAN",
    "email": "guru.sai.pavan.54744@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54744",
    "foodCouponUsed": false
  },
  {
    "id": "54734",
    "abstractId": "N/A",
    "name": "K R YADAVA PRIYAN",
    "email": "k.r.yadava.priyan.54734@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54734",
    "foodCouponUsed": false
  },
  {
    "id": "54775",
    "abstractId": "ESD-04A",
    "name": "NISHAN KUMAR P",
    "email": "nishan.kumar.p.54775@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54775",
    "foodCouponUsed": false
  },
  {
    "id": "54776",
    "abstractId": "ESD-04A",
    "name": "MIDHUSH MADHUSUDHAN",
    "email": "midhush.madhusudhan.54776@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54776",
    "foodCouponUsed": false
  },
  {
    "id": "54785",
    "abstractId": "GCH-02P",
    "name": "S MONISH BHARADWAJ",
    "email": "s.monish.bharadwaj.54785@example.com",
    "college": "DAYANANDA SAGAR",
    "avatarUrl": "https://i.pravatar.cc/150?u=54785",
    "foodCouponUsed": false
  },
  {
    "id": "54791",
    "abstractId": "GCH-02P",
    "name": "DHANUSHREE K",
    "email": "dhanushree.k.54791@example.com",
    "college": "DAYANANDA SAGAR",
    "avatarUrl": "https://i.pravatar.cc/150?u=54791",
    "foodCouponUsed": false
  },
  {
    "id": "54814",
    "abstractId": "GCH-01P",
    "name": "HRISHIKESH KUMAR DAS",
    "email": "hrishikesh.kumar.das.54814@example.com",
    "college": "BITS PILANI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54814",
    "foodCouponUsed": false
  },
  {
    "id": "54815",
    "abstractId": "ESD-04A",
    "name": "I MOHAMMED FARHAN",
    "email": "i.mohammed.farhan.54815@example.com",
    "college": "B M S College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54815",
    "foodCouponUsed": false
  },
  {
    "id": "54840",
    "abstractId": "ECE-01P",
    "name": "ANWESSA KASHYAP",
    "email": "anwessa.kashyap.54840@example.com",
    "college": "BITS PILANI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54840",
    "foodCouponUsed": false
  },
  {
    "id": "54811",
    "abstractId": "MPE-02P",
    "name": "SHASWAT GOYAL",
    "email": "shaswat.goyal.54811@example.com",
    "college": "MANIPAL",
    "avatarUrl": "https://i.pravatar.cc/150?u=54811",
    "foodCouponUsed": false
  },
  {
    "id": "53542",
    "abstractId": "ESD-01P",
    "name": "YESHA GOR",
    "email": "yesha.gor.53542@example.com",
    "college": "PANDIT DEENDAYAL",
    "avatarUrl": "https://i.pravatar.cc/150?u=53542",
    "foodCouponUsed": false
  },
  {
    "id": "54914",
    "abstractId": "CSE-08A",
    "name": "MOHAMED AASIM M",
    "email": "mohamed.aasim.m.54914@example.com",
    "college": "KAMARAJ COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=54914",
    "foodCouponUsed": false
  },
  {
    "id": "54916",
    "abstractId": "AES-03A,GCH-04A",
    "name": "JAYASHANKAR J",
    "email": "jayashankar.j.54916@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54916",
    "foodCouponUsed": false
  },
  {
    "id": "54937",
    "abstractId": "ESD-10P",
    "name": "AARYA AVINASH DOIPHODE",
    "email": "aarya.avinash.doiphode.54937@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=54937",
    "foodCouponUsed": false
  },
  {
    "id": "54941",
    "abstractId": "GCH-03A",
    "name": "SANJITH SANTHOSH",
    "email": "sanjith.santhosh.54941@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54941",
    "foodCouponUsed": false
  },
  {
    "id": "54942",
    "abstractId": "GCH-03A",
    "name": "SARAN S",
    "email": "saran.s.54942@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54942",
    "foodCouponUsed": false
  },
  {
    "id": "54950",
    "abstractId": "N/A",
    "name": "B NEELAA",
    "email": "b.neelaa.54950@example.com",
    "college": "M S RAMAIAH",
    "avatarUrl": "https://i.pravatar.cc/150?u=54950",
    "foodCouponUsed": false
  },
  {
    "id": "54951",
    "abstractId": "GCH-04P",
    "name": "DIGVIJAY SANJAY BHARATIYA",
    "email": "digvijay.sanjay.bharatiya.54951@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=54951",
    "foodCouponUsed": false
  },
  {
    "id": "54952",
    "abstractId": "ESD-06P",
    "name": "ABHINAV MAITI",
    "email": "abhinav.maiti.54952@example.com",
    "college": "HALDIA INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=54952",
    "foodCouponUsed": false
  },
  {
    "id": "54843",
    "abstractId": "ESD-06P",
    "name": "KOUSANI BANERJEE",
    "email": "kousani.banerjee.54843@example.com",
    "college": "HALDIA INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=54843",
    "foodCouponUsed": false
  },
  {
    "id": "54956",
    "abstractId": "GCH-04P",
    "name": "SANDESH SANTOSH CHAVAN",
    "email": "sandesh.santosh.chavan.54956@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=54956",
    "foodCouponUsed": false
  },
  {
    "id": "54960",
    "abstractId": "ESD-06P",
    "name": "MANAVI KUMARI",
    "email": "manavi.kumari.54960@example.com",
    "college": "HALDIA INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=54960",
    "foodCouponUsed": false
  },
  {
    "id": "54959",
    "abstractId": "ESD-22A",
    "name": "JAI SANTHOSH VANKATESH",
    "email": "jai.santhosh.vankatesh.54959@example.com",
    "college": "SRI SIVASUBRAMANIYA NADAR",
    "avatarUrl": "https://i.pravatar.cc/150?u=54959",
    "foodCouponUsed": false
  },
  {
    "id": "54962",
    "abstractId": "GCH-11A",
    "name": "SIVARANJANEE R",
    "email": "sivaranjanee.r.54962@example.com",
    "college": "DR SIVANTHI ADITANAR",
    "avatarUrl": "https://i.pravatar.cc/150?u=54962",
    "foodCouponUsed": false
  },
  {
    "id": "54844",
    "abstractId": "ESD-35P",
    "name": "DHARANEESH B M",
    "email": "dharaneesh.b.m.54844@example.com",
    "college": "ANNAMALAI UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=54844",
    "foodCouponUsed": false
  },
  {
    "id": "54975",
    "abstractId": "AES-03A",
    "name": "VANDANA M",
    "email": "vandana.m.54975@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54975",
    "foodCouponUsed": false
  },
  {
    "id": "55056",
    "abstractId": "GCH-047A",
    "name": "CHINMAI NITIN CHAUDHARI",
    "email": "chinmai.nitin.chaudhari.55056@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=55056",
    "foodCouponUsed": false
  },
  {
    "id": "55137",
    "abstractId": "ESD-10A",
    "name": "ANUSHIKA S",
    "email": "anushika.s.55137@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55137",
    "foodCouponUsed": false
  },
  {
    "id": "55333",
    "abstractId": "N/A",
    "name": "KRISHNA PRADEEP",
    "email": "krishna.pradeep.55333@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55333",
    "foodCouponUsed": false
  },
  {
    "id": "54825",
    "abstractId": "N/A",
    "name": "PRAPANCHASREE P",
    "email": "prapanchasree.p.54825@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54825",
    "foodCouponUsed": false
  },
  {
    "id": "54824",
    "abstractId": "N/A",
    "name": "SREELAKSHMI S",
    "email": "sreelakshmi.s.54824@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54824",
    "foodCouponUsed": false
  },
  {
    "id": "55381",
    "abstractId": "AES-03A",
    "name": "ROOPA KRISHNA S",
    "email": "roopa.krishna.s.55381@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55381",
    "foodCouponUsed": false
  },
  {
    "id": "55384",
    "abstractId": "ESD-10A",
    "name": "JOSNA JOSE",
    "email": "josna.jose.55384@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55384",
    "foodCouponUsed": false
  },
  {
    "id": "55382",
    "abstractId": "ESD-11P",
    "name": "BHADHRA M RAJ",
    "email": "bhadhra.m.raj.55382@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55382",
    "foodCouponUsed": false
  },
  {
    "id": "55387",
    "abstractId": "ESD-11P",
    "name": "SNEHA S",
    "email": "sneha.s.55387@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55387",
    "foodCouponUsed": false
  },
  {
    "id": "55023",
    "abstractId": "ESD-10A",
    "name": "AADITH A",
    "email": "aadith.a.55023@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55023",
    "foodCouponUsed": false
  },
  {
    "id": "55389",
    "abstractId": "ESD-11P",
    "name": "AMAL PRAMOD",
    "email": "amal.pramod.55389@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55389",
    "foodCouponUsed": false
  },
  {
    "id": "54473",
    "abstractId": "CSE-02A",
    "name": "HARISANKAR A",
    "email": "harisankar.a.54473@example.com",
    "college": "TKMCE",
    "avatarUrl": "https://i.pravatar.cc/150?u=54473",
    "foodCouponUsed": false
  },
  {
    "id": "55424",
    "abstractId": "ESD-11P",
    "name": "SARAH S",
    "email": "sarah.s.55424@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55424",
    "foodCouponUsed": false
  },
  {
    "id": "55590",
    "abstractId": "ESD-13A",
    "name": "KAVYA B",
    "email": "kavya.b.55590@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55590",
    "foodCouponUsed": false
  },
  {
    "id": "55596",
    "abstractId": "GCH-03A",
    "name": "SANJAY KRISHNA",
    "email": "sanjay.krishna.55596@example.com",
    "college": "TKMCE",
    "avatarUrl": "https://i.pravatar.cc/150?u=55596",
    "foodCouponUsed": false
  },
  {
    "id": "55597",
    "abstractId": "GCH-03A",
    "name": "NANDU MOHAN K",
    "email": "nandu.mohan.k.55597@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55597",
    "foodCouponUsed": false
  },
  {
    "id": "55284",
    "abstractId": "AES-03A",
    "name": "SINOJ MANOJ",
    "email": "sinoj.manoj.55284@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55284",
    "foodCouponUsed": false
  },
  {
    "id": "55617",
    "abstractId": "N/A",
    "name": "SAINA C V",
    "email": "saina.c.v.55617@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55617",
    "foodCouponUsed": false
  },
  {
    "id": "55654",
    "abstractId": "GCH-09A",
    "name": "MANIKANDAN V",
    "email": "manikandan.v.55654@example.com",
    "college": "ANNAMALAI UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=55654",
    "foodCouponUsed": false
  },
  {
    "id": "53543",
    "abstractId": "ESD-01P",
    "name": "ARYA PATEL",
    "email": "arya.patel.53543@example.com",
    "college": "PANDIT DEENDAYAL",
    "avatarUrl": "https://i.pravatar.cc/150?u=53543",
    "foodCouponUsed": false
  },
  {
    "id": "55681",
    "abstractId": "GCH-09A",
    "name": "SUNILKUMAR.K",
    "email": "sunilkumar.k.55681@example.com",
    "college": "ANNAMALAI UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=55681",
    "foodCouponUsed": false
  },
  {
    "id": "55682",
    "abstractId": "N/A",
    "name": "MOHAMMED ABDULLAH",
    "email": "mohammed.abdullah.55682@example.com",
    "college": "ANNAMALAI UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=55682",
    "foodCouponUsed": false
  },
  {
    "id": "55729",
    "abstractId": "ESD-13A",
    "name": "MOHAMMED HIJILAL BABU",
    "email": "mohammed.hijilal.babu.55729@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55729",
    "foodCouponUsed": false
  },
  {
    "id": "55733",
    "abstractId": "CSE-02A",
    "name": "LAKSHMI S",
    "email": "lakshmi.s.55733@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55733",
    "foodCouponUsed": false
  },
  {
    "id": "55813",
    "abstractId": "PPP-02P,ESD-08",
    "name": "NAHLA FATHIMA",
    "email": "nahla.fathima.55813@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55813",
    "foodCouponUsed": false
  },
  {
    "id": "55816",
    "abstractId": "ESD-08P,PPP-02P",
    "name": "MUHAMMED FAZAL S",
    "email": "muhammed.fazal.s.55816@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55816",
    "foodCouponUsed": false
  },
  {
    "id": "55829",
    "abstractId": "PPP-02P,ESD-08P",
    "name": "ANAAN SV",
    "email": "anaan.sv.55829@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55829",
    "foodCouponUsed": false
  },
  {
    "id": "55830",
    "abstractId": "ESD-08P,PPP-02P",
    "name": "RENAH RIYAS A P",
    "email": "renah.riyas.a.p.55830@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=55830",
    "foodCouponUsed": false
  },
  {
    "id": "56052",
    "abstractId": "N/A",
    "name": "GIRI SHANKAR P",
    "email": "giri.shankar.p.56052@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56052",
    "foodCouponUsed": false
  },
  {
    "id": "56056",
    "abstractId": "ESD-19A",
    "name": "CHAITHRA B NAIR",
    "email": "chaithra.b.nair.56056@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56056",
    "foodCouponUsed": false
  },
  {
    "id": "56071",
    "abstractId": "ESD-19A",
    "name": "ANANYA NEENU ANIL",
    "email": "ananya.neenu.anil.56071@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56071",
    "foodCouponUsed": false
  },
  {
    "id": "56083",
    "abstractId": "ESD-16P",
    "name": "AMAN MOHAMED P M",
    "email": "aman.mohamed.p.m.56083@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56083",
    "foodCouponUsed": false
  },
  {
    "id": "56084",
    "abstractId": "ESD-16P",
    "name": "NEERAJ G S",
    "email": "neeraj.g.s.56084@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56084",
    "foodCouponUsed": false
  },
  {
    "id": "56093",
    "abstractId": "ESD-13A",
    "name": "CHANDANA S KRISHNA",
    "email": "chandana.s.krishna.56093@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56093",
    "foodCouponUsed": false
  },
  {
    "id": "56094",
    "abstractId": "ESD-13A",
    "name": "MUNAVVAR HASHIM V",
    "email": "munavvar.hashim.v.56094@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56094",
    "foodCouponUsed": false
  },
  {
    "id": "56096",
    "abstractId": "ESD-13A",
    "name": "SALMAN ALI P S",
    "email": "salman.ali.p.s.56096@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56096",
    "foodCouponUsed": false
  },
  {
    "id": "56091",
    "abstractId": "ESD-13A",
    "name": "ASHLIN E",
    "email": "ashlin.e.56091@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56091",
    "foodCouponUsed": false
  },
  {
    "id": "56117",
    "abstractId": "N/A",
    "name": "JAYSANKAR MENON",
    "email": "jaysankar.menon.56117@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56117",
    "foodCouponUsed": false
  },
  {
    "id": "56121",
    "abstractId": "ESD-19A",
    "name": "MUZAMMIL P BASHEER",
    "email": "muzammil.p.basheer.56121@example.com",
    "college": "TKMCE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56121",
    "foodCouponUsed": false
  },
  {
    "id": "56137",
    "abstractId": "ESD-19A",
    "name": "UMAA MAHESWARI M G",
    "email": "umaa.maheswari.m.g.56137@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56137",
    "foodCouponUsed": false
  },
  {
    "id": "56140",
    "abstractId": "NAN-02A,GCH-17A",
    "name": "PUNAM CHAKRABORTY",
    "email": "punam.chakraborty.56140@example.com",
    "college": "ANDHRA UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56140",
    "foodCouponUsed": false
  },
  {
    "id": "56168",
    "abstractId": "GCH-17A",
    "name": "KANIJ FATEMA ELA",
    "email": "kanij.fatema.ela.56168@example.com",
    "college": "ANDHRA UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56168",
    "foodCouponUsed": false
  },
  {
    "id": "55117",
    "abstractId": "ESD-16A",
    "name": "ROMIL BHAJIPALE",
    "email": "romil.bhajipale.55117@example.com",
    "college": "VISVESVARAYA NATIONAL INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=55117",
    "foodCouponUsed": false
  },
  {
    "id": "56194",
    "abstractId": "N/A",
    "name": "SAKYI PATRICK",
    "email": "sakyi.patrick.56194@example.com",
    "college": "ANDHRA UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56194",
    "foodCouponUsed": false
  },
  {
    "id": "56232",
    "abstractId": "BCE-04A,BCE-05A",
    "name": "GREESHMA NAIR",
    "email": "greeshma.nair.56232@example.com",
    "college": "GUJARAT TECHNOLOGICAL UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56232",
    "foodCouponUsed": false
  },
  {
    "id": "56234",
    "abstractId": "ECE-02A,MP-17",
    "name": "DR. BHAVNA SONI",
    "email": "dr.bhavna.soni.56234@example.com",
    "college": "SAL COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56234",
    "foodCouponUsed": false
  },
  {
    "id": "56236",
    "abstractId": "MP-17,ECE-02A",
    "name": "LOUIS AUGUSTO MUTOMENE PELE",
    "email": "louis.augusto.mutomene.pele.56236@example.com",
    "college": "SAL COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56236",
    "foodCouponUsed": false
  },
  {
    "id": "56242",
    "abstractId": "N/A",
    "name": "P S SUMANA",
    "email": "p.s.sumana.56242@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56242",
    "foodCouponUsed": false
  },
  {
    "id": "54821",
    "abstractId": "N/A",
    "name": "PATNAM LEKHA",
    "email": "patnam.lekha.54821@example.com",
    "college": "B.M.S College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54821",
    "foodCouponUsed": false
  },
  {
    "id": "56274",
    "abstractId": "CSE-02A",
    "name": "MUHAMMED SAAD",
    "email": "muhammed.saad.56274@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56274",
    "foodCouponUsed": false
  },
  {
    "id": "56408",
    "abstractId": "ESD-16P",
    "name": "MUHAMMED AMEEN K M",
    "email": "muhammed.ameen.k.m.56408@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56408",
    "foodCouponUsed": false
  },
  {
    "id": "55016",
    "abstractId": "ECE-02P",
    "name": "JALANIKA SHANMUGAM",
    "email": "jalanika.shanmugam.55016@example.com",
    "college": "RAJALAKSHMI",
    "avatarUrl": "https://i.pravatar.cc/150?u=55016",
    "foodCouponUsed": false
  },
  {
    "id": "56414",
    "abstractId": "N/A",
    "name": "MURUGAN B",
    "email": "murugan.b.56414@example.com",
    "college": "SRI VEI",
    "avatarUrl": "https://i.pravatar.cc/150?u=56414",
    "foodCouponUsed": false
  },
  {
    "id": "56418",
    "abstractId": "AMC-01A",
    "name": "R HARSHITHA",
    "email": "r.harshitha.56418@example.com",
    "college": "BMSCE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56418",
    "foodCouponUsed": false
  },
  {
    "id": "56443",
    "abstractId": "N/A",
    "name": "SANTHOSH P",
    "email": "santhosh.p.56443@example.com",
    "college": "SRI VEI",
    "avatarUrl": "https://i.pravatar.cc/150?u=56443",
    "foodCouponUsed": false
  },
  {
    "id": "56144",
    "abstractId": "MP-01",
    "name": "ENDRICK DIVYAKANT CONTRACTOR",
    "email": "endrick.divyakant.contractor.56144@example.com",
    "college": "G H PATEL",
    "avatarUrl": "https://i.pravatar.cc/150?u=56144",
    "foodCouponUsed": false
  },
  {
    "id": "56495",
    "abstractId": "N/A",
    "name": "AVISHKAR DATTATRAY MULE",
    "email": "avishkar.dattatray.mule.56495@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56495",
    "foodCouponUsed": false
  },
  {
    "id": "56502",
    "abstractId": "N/A",
    "name": "KUNAL SANDIP SHINDE",
    "email": "kunal.sandip.shinde.56502@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56502",
    "foodCouponUsed": false
  },
  {
    "id": "56509",
    "abstractId": "N/A",
    "name": "RIYASH KAMALE",
    "email": "riyash.kamale.56509@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56509",
    "foodCouponUsed": false
  },
  {
    "id": "56521",
    "abstractId": "N/A",
    "name": "SREE VARSHA G",
    "email": "sree.varsha.g.56521@example.com",
    "college": "SRI VENKATESWARA",
    "avatarUrl": "https://i.pravatar.cc/150?u=56521",
    "foodCouponUsed": false
  },
  {
    "id": "56113",
    "abstractId": "N/A",
    "name": "PREETHI. V",
    "email": "preethi.v.56113@example.com",
    "college": "RAJALAKSHMI",
    "avatarUrl": "https://i.pravatar.cc/150?u=56113",
    "foodCouponUsed": false
  },
  {
    "id": "56500",
    "abstractId": "N/A",
    "name": "ANAND THITE",
    "email": "anand.thite.56500@example.com",
    "college": "MIT ACADEMY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56500",
    "foodCouponUsed": false
  },
  {
    "id": "56145",
    "abstractId": "MP-04",
    "name": "SAZZADUR RAHMAN",
    "email": "sazzadur.rahman.56145@example.com",
    "college": "N/A",
    "avatarUrl": "https://i.pravatar.cc/150?u=56145",
    "foodCouponUsed": false
  },
  {
    "id": "56424",
    "abstractId": "PTE-01P",
    "name": "GALEM RAKESH",
    "email": "galem.rakesh.56424@example.com",
    "college": "UNIVERSITY COLLEGE OF TECHNOLOGY",
    "avatarUrl": "https://i.pravatar.cc/150?u=56424",
    "foodCouponUsed": false
  },
  {
    "id": "56714",
    "abstractId": "PPP-03A",
    "name": "MELVIN PRAJWAL",
    "email": "melvin.prajwal.56714@example.com",
    "college": "MSRIT",
    "avatarUrl": "https://i.pravatar.cc/150?u=56714",
    "foodCouponUsed": false
  },
  {
    "id": "56440",
    "abstractId": "N/A",
    "name": "NOORA MUJEEB RAHMAN",
    "email": "noora.mujeeb.rahman.56440@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56440",
    "foodCouponUsed": false
  },
  {
    "id": "55407",
    "abstractId": "N/A",
    "name": "LIKHITHA S NAYAK",
    "email": "likhitha.s.nayak.55407@example.com",
    "college": "RAMAIAH INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=55407",
    "foodCouponUsed": false
  },
  {
    "id": "56735",
    "abstractId": "GCH-10A",
    "name": "K.YAMUNA",
    "email": "k.yamuna.56735@example.com",
    "college": "KAMARAJ COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56735",
    "foodCouponUsed": false
  },
  {
    "id": "54812",
    "abstractId": "CSE-04P",
    "name": "ALLAN CHAKACHAKA",
    "email": "allan.chakachaka.54812@example.com",
    "college": "VIGNAN UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=54812",
    "foodCouponUsed": false
  },
  {
    "id": "56759",
    "abstractId": "N/A",
    "name": "L MITHRA",
    "email": "l.mithra.56759@example.com",
    "college": "ST JOSEPH",
    "avatarUrl": "https://i.pravatar.cc/150?u=56759",
    "foodCouponUsed": false
  },
  {
    "id": "56767",
    "abstractId": "AMC-10A",
    "name": "SHRAVANI BHAT A S",
    "email": "shravani.bhat.a.s.56767@example.com",
    "college": "B.M.S College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56767",
    "foodCouponUsed": false
  },
  {
    "id": "56768",
    "abstractId": "AMC-10A",
    "name": "HEMANTH SUNKARA",
    "email": "hemanth.sunkara.56768@example.com",
    "college": "B.M.S. College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56768",
    "foodCouponUsed": false
  },
  {
    "id": "56796",
    "abstractId": "ESD-41A",
    "name": "NIKILESH L",
    "email": "nikilesh.l.56796@example.com",
    "college": "SRI SIVASUBRAMANIYA NADAR",
    "avatarUrl": "https://i.pravatar.cc/150?u=56796",
    "foodCouponUsed": false
  },
  {
    "id": "56797",
    "abstractId": "ESD-41A",
    "name": "TARUNI SATHYANARAYANAN NALIN",
    "email": "taruni.sathyanarayanan.nalin.56797@example.com",
    "college": "SSN COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56797",
    "foodCouponUsed": false
  },
  {
    "id": "56868",
    "abstractId": "N/A",
    "name": "M.KAVIYASREE",
    "email": "m.kaviyasree.56868@example.com",
    "college": "KAMARAJ COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56868",
    "foodCouponUsed": false
  },
  {
    "id": "56883",
    "abstractId": "N/A",
    "name": "SRINITHI V",
    "email": "srinithi.v.56883@example.com",
    "college": "SSN COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56883",
    "foodCouponUsed": false
  },
  {
    "id": "56908",
    "abstractId": "AMC-10A",
    "name": "NAMITHA R",
    "email": "namitha.r.56908@example.com",
    "college": "B.M.S. College",
    "avatarUrl": "https://i.pravatar.cc/150?u=56908",
    "foodCouponUsed": false
  },
  {
    "id": "57011",
    "abstractId": "ESD-43A",
    "name": "HIBA ISMAIL",
    "email": "hiba.ismail.57011@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57011",
    "foodCouponUsed": false
  },
  {
    "id": "57065",
    "abstractId": "AES-04A",
    "name": "AYUSH KUMAR PANDEY",
    "email": "ayush.kumar.pandey.57065@example.com",
    "college": "MADAN MOHAN MALAVIYA",
    "avatarUrl": "https://i.pravatar.cc/150?u=57065",
    "foodCouponUsed": false
  },
  {
    "id": "57100",
    "abstractId": "N/A",
    "name": "POORVIKA G SAVALAGI",
    "email": "poorvika.g.savalagi.57100@example.com",
    "college": "B.M.S College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57100",
    "foodCouponUsed": false
  },
  {
    "id": "57101",
    "abstractId": "N/A",
    "name": "SIVAPRASATH S",
    "email": "sivaprasath.s.57101@example.com",
    "college": "ANNAMALAI UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=57101",
    "foodCouponUsed": false
  },
  {
    "id": "57114",
    "abstractId": "N/A",
    "name": "PRERANA HANUR",
    "email": "prerana.hanur.57114@example.com",
    "college": "B.M.S College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57114",
    "foodCouponUsed": false
  },
  {
    "id": "57116",
    "abstractId": "AMC-05P,AMC-13A",
    "name": "AVIJIT GIRI",
    "email": "avijit.giri.57116@example.com",
    "college": "NATIONAL INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57116",
    "foodCouponUsed": false
  },
  {
    "id": "57118",
    "abstractId": "AMC-13A,AMC-05P",
    "name": "ARCHIT HUTAIT",
    "email": "archit.hutait.57118@example.com",
    "college": "NATIONAL INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57118",
    "foodCouponUsed": false
  },
  {
    "id": "57138",
    "abstractId": "ESD-42A,ESD-33A,BCE-03P",
    "name": "AKSHAYA ASHOK",
    "email": "akshaya.ashok.57138@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57138",
    "foodCouponUsed": false
  },
  {
    "id": "55686",
    "abstractId": "N/A",
    "name": "ARJUN SHIVAKUMAR",
    "email": "arjun.shivakumar.55686@example.com",
    "college": "BITS PILANI",
    "avatarUrl": "https://i.pravatar.cc/150?u=55686",
    "foodCouponUsed": false
  },
  {
    "id": "57191",
    "abstractId": "GCH-09A",
    "name": "KALYANI DEKATE",
    "email": "kalyani.dekate.57191@example.com",
    "college": "PRIYADARSHINI",
    "avatarUrl": "https://i.pravatar.cc/150?u=57191",
    "foodCouponUsed": false
  },
  {
    "id": "57190",
    "abstractId": "GCH-09A",
    "name": "ISHA GHUTKE",
    "email": "isha.ghutke.57190@example.com",
    "college": "PRIYADARSHINI",
    "avatarUrl": "https://i.pravatar.cc/150?u=57190",
    "foodCouponUsed": false
  },
  {
    "id": "57196",
    "abstractId": "GCH-09A",
    "name": "JANHVI ATALKAR",
    "email": "janhvi.atalkar.57196@example.com",
    "college": "PRIYADARSHINI",
    "avatarUrl": "https://i.pravatar.cc/150?u=57196",
    "foodCouponUsed": false
  },
  {
    "id": "57209",
    "abstractId": "CSE-10A",
    "name": "ANAGHA CHANDRAN",
    "email": "anagha.chandran.57209@example.com",
    "college": "SAINTGITS",
    "avatarUrl": "https://i.pravatar.cc/150?u=57209",
    "foodCouponUsed": false
  },
  {
    "id": "57273",
    "abstractId": "AES-06A,AES-05",
    "name": "HELOISE JOSE",
    "email": "heloise.jose.57273@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57273",
    "foodCouponUsed": false
  },
  {
    "id": "57311",
    "abstractId": "ESD-65A",
    "name": "JAY SUBHASH DHANDE",
    "email": "jay.subhash.dhande.57311@example.com",
    "college": "D Y PATIL",
    "avatarUrl": "https://i.pravatar.cc/150?u=57311",
    "foodCouponUsed": false
  },
  {
    "id": "57316",
    "abstractId": "BCE-14A",
    "name": "SOUMYA CHAUDHARI",
    "email": "soumya.chaudhari.57316@example.com",
    "college": "D Y PATIL",
    "avatarUrl": "https://i.pravatar.cc/150?u=57316",
    "foodCouponUsed": false
  },
  {
    "id": "57317",
    "abstractId": "SPI-1P",
    "name": "RAMMYA PANDE",
    "email": "rammya.pande.57317@example.com",
    "college": "D.Y. PATIL",
    "avatarUrl": "https://i.pravatar.cc/150?u=57317",
    "foodCouponUsed": false
  },
  {
    "id": "57318",
    "abstractId": "ESD-33A,ESD-42A,BCE-03P",
    "name": "FEBNA K",
    "email": "febna.k.57318@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57318",
    "foodCouponUsed": false
  },
  {
    "id": "54477",
    "abstractId": "GCH-12A",
    "name": "BANUPRIYA G N",
    "email": "banupriya.g.n.54477@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54477",
    "foodCouponUsed": false
  },
  {
    "id": "57344",
    "abstractId": "GCH-12A",
    "name": "LIKHITHA K",
    "email": "likhitha.k.57344@example.com",
    "college": "BMS College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57344",
    "foodCouponUsed": false
  },
  {
    "id": "56522",
    "abstractId": "NAN-08A",
    "name": "SHRADDHA VIRKAR",
    "email": "shraddha.virkar.56522@example.com",
    "college": "BITS PILANI",
    "avatarUrl": "https://i.pravatar.cc/150?u=56522",
    "foodCouponUsed": false
  },
  {
    "id": "57362",
    "abstractId": "PPP-03P",
    "name": "DEBRAJ DAS",
    "email": "debraj.das.57362@example.com",
    "college": "HALDIA INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57362",
    "foodCouponUsed": false
  },
  {
    "id": "57380",
    "abstractId": "GCH-05A",
    "name": "VIMALA",
    "email": "vimala.57380@example.com",
    "college": "KAMARAJ COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57380",
    "foodCouponUsed": false
  },
  {
    "id": "57392",
    "abstractId": "N/A",
    "name": "NITHYASRI V",
    "email": "nithyasri.v.57392@example.com",
    "college": "ANNAMALAI UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=57392",
    "foodCouponUsed": false
  },
  {
    "id": "57396",
    "abstractId": "ESD-32P,ESD-29P",
    "name": "NIDHI SURESH",
    "email": "nidhi.suresh.57396@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57396",
    "foodCouponUsed": false
  },
  {
    "id": "57398",
    "abstractId": "N/A",
    "name": "ANJALI R",
    "email": "anjali.r.57398@example.com",
    "college": "BMSCE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57398",
    "foodCouponUsed": false
  },
  {
    "id": "57302",
    "abstractId": "CSE-09P",
    "name": "JOSHIKA MADHESHWARAN",
    "email": "joshika.madheshwaran.57302@example.com",
    "college": "ANNAMALAI UNIVERSITY",
    "avatarUrl": "https://i.pravatar.cc/150?u=57302",
    "foodCouponUsed": false
  },
  {
    "id": "57442",
    "abstractId": "N/A",
    "name": "GAURI PARAMESWARAN",
    "email": "gauri.parameswaran.57442@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57442",
    "foodCouponUsed": false
  },
  {
    "id": "57475",
    "abstractId": "BCE-09A",
    "name": "VISHWAPRIYA V",
    "email": "vishwapriya.v.57475@example.com",
    "college": "KAMARAJ COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57475",
    "foodCouponUsed": false
  },
  {
    "id": "57472",
    "abstractId": "BCE-10A",
    "name": "K.P.RATHI",
    "email": "k.p.rathi.57472@example.com",
    "college": "KAMARAJ COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57472",
    "foodCouponUsed": false
  },
  {
    "id": "57483",
    "abstractId": "ESD-37A",
    "name": "SHAIK ZUBAIR AHMED",
    "email": "shaik.zubair.ahmed.57483@example.com",
    "college": "B V RAJU",
    "avatarUrl": "https://i.pravatar.cc/150?u=57483",
    "foodCouponUsed": false
  },
  {
    "id": "57492",
    "abstractId": "ESD-16P",
    "name": "ADWAITH P V",
    "email": "adwaith.p.v.57492@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57492",
    "foodCouponUsed": false
  },
  {
    "id": "57499",
    "abstractId": "ESD-13A",
    "name": "ANANDHU V SHIBU",
    "email": "anandhu.v.shibu.57499@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57499",
    "foodCouponUsed": false
  },
  {
    "id": "57517",
    "abstractId": "AES-06A,AES-05A",
    "name": "VRINDHA RAVI",
    "email": "vrindha.ravi.57517@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=57517",
    "foodCouponUsed": false
  },
  {
    "id": "57581",
    "abstractId": "N/A",
    "name": "KAUSHIK KRISHNA",
    "email": "kaushik.krishna.57581@example.com",
    "college": "SSN COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57581",
    "foodCouponUsed": false
  },
  {
    "id": "57603",
    "abstractId": "MP-16",
    "name": "HARSHAD JEGANATH",
    "email": "harshad.jeganath.57603@example.com",
    "college": "SSN COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57603",
    "foodCouponUsed": false
  },
  {
    "id": "54539",
    "abstractId": "AES-05A,AES-06A",
    "name": "ARDRA SANKAR",
    "email": "ardra.sankar.54539@example.com",
    "college": "TKM College",
    "avatarUrl": "https://i.pravatar.cc/150?u=54539",
    "foodCouponUsed": false
  },
  {
    "id": "56253",
    "abstractId": "ECE-01P,BCE-01",
    "name": "SOHINI DAS",
    "email": "sohini.das.56253@example.com",
    "college": "BIRLA INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=56253",
    "foodCouponUsed": false
  },
  {
    "id": "57703",
    "abstractId": "ESD-23A",
    "name": "BRINDHA RAJAM",
    "email": "brindha.rajam.57703@example.com",
    "college": "KAMARAJ COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57703",
    "foodCouponUsed": false
  },
  {
    "id": "55633",
    "abstractId": "ESD-27P,ESD-26P",
    "name": "WASEELA FATHIMA K S",
    "email": "waseela.fathima.k.s.55633@example.com",
    "college": "ST. JOSEPH'S",
    "avatarUrl": "https://i.pravatar.cc/150?u=55633",
    "foodCouponUsed": false
  },
  {
    "id": "54537",
    "abstractId": "N/A",
    "name": "KESHAVARDHAN U",
    "email": "keshavardhan.u.54537@example.com",
    "college": "BITS PILANI",
    "avatarUrl": "https://i.pravatar.cc/150?u=54537",
    "foodCouponUsed": false
  },
  {
    "id": "57746",
    "abstractId": "MP-16",
    "name": "BARATHRAJ MUTHUKUMAR",
    "email": "barathraj.muthukumar.57746@example.com",
    "college": "SSN COLLEGE",
    "avatarUrl": "https://i.pravatar.cc/150?u=57746",
    "foodCouponUsed": false
  },
  {
    "id": "57773",
    "abstractId": "N/A",
    "name": "MAITHILI KHAMKAR",
    "email": "maithili.khamkar.57773@example.com",
    "college": "THADOMAL SHAHANI",
    "avatarUrl": "https://i.pravatar.cc/150?u=57773",
    "foodCouponUsed": false
  },
  {
    "id": "58060",
    "abstractId": "CSE-10A",
    "name": "SARA SHIBY",
    "email": "sara.shiby.58060@example.com",
    "college": "SAINTGITS",
    "avatarUrl": "https://i.pravatar.cc/150?u=58060",
    "foodCouponUsed": false
  },
  {
    "id": "58103",
    "abstractId": "ESD-11A",
    "name": "SHREST KUMAR",
    "email": "shrest.kumar.58103@example.com",
    "college": "HALDIA INSTITUTE",
    "avatarUrl": "https://i.pravatar.cc/150?u=58103",
    "foodCouponUsed": false
  },
  {
    "id": "58117",
    "abstractId": "AES--02P",
    "name": "MD SALMAN IQBAL ANSARI",
    "email": "md.salman.iqbal.ansari.58117@example.com",
    "college": "ARULMIGU MEENAKSHI AMMAN",
    "avatarUrl": "https://i.pravatar.cc/150?u=58117",
    "foodCouponUsed": false
  }
];


export const SCHEDULE_DATA: ScheduleEvent[] = [
  // Day 1: 3rd October 2025, Friday
  {
    id: 'd1-1',
    title: 'Registration',
    speaker: '',
    location: 'Registration Desk',
    startTime: '07:30',
    endTime: '09:45',
    day: 1,
    description: 'Collect your conference kit and badge.',
    type: 'break',
  },
  {
    id: 'd1-2',
    title: 'Inaugural Ceremony',
    speaker: '',
    location: 'Channa Reddy Auditorium',
    startTime: '10:00',
    endTime: '11:15',
    day: 1,
    description: 'The official opening of SCHEMCON-2025.',
    type: 'keynote',
  },
  {
    id: 'd1-3',
    title: 'Inaugural Tea',
    speaker: '',
    location: 'Foyer Area',
    startTime: '11:15',
    endTime: '11:30',
    day: 1,
    description: 'A short tea break after the inaugural ceremony.',
    type: 'break',
  },
  {
    id: 'd1-4',
    title: 'Keynote Talk',
    speaker: 'Dr. Mylswamy Annadurai',
    location: 'Channa Reddy Auditorium',
    startTime: '11:30',
    endTime: '12:00',
    day: 1,
    description: 'An inspiring keynote address from a distinguished speaker.',
    type: 'keynote',
  },
    {
    id: 'd1-5',
    title: 'Keynote Talk',
    speaker: 'Ms. Tara Parthasarathy, Managing Director, Ultramarine and Pigments Ltd.',
    location: 'Channa Reddy Auditorium',
    startTime: '12:30',
    endTime: '13:00',
    day: 1,
    description: 'An insightful talk from a leader in the industry.',
    type: 'keynote',
  },
  {
    id: 'd1-6',
    title: 'Lunch Break',
    speaker: '',
    location: 'Designated Lunch Area',
    startTime: '13:00',
    endTime: '14:00',
    day: 1,
    description: 'Enjoy lunch and network with fellow attendees.',
    type: 'break',
  },
    {
    id: 'd1-7',
    title: 'Paper Presentation 1',
    speaker: 'Talk by Dr. Reddy from Epsilon',
    location: 'Shakespeare Gallery',
    startTime: '15:10',
    endTime: '16:45',
    day: 1,
    description: 'Featuring presentations for Abstract IDs: NAN-01A to NAN-07A and PPP-01A to PPP-03A.',
    type: 'competition',
  },
  {
    id: 'd1-8',
    title: 'Paper Presentation 2',
    speaker: 'Talk by Dr. Sivasubramaniam',
    location: 'Ambedkar Auditorium',
    startTime: '15:10',
    endTime: '16:45',
    day: 1,
    description: 'Featuring presentations for Abstract IDs: ESD-01A to ESD-10A.',
    type: 'competition',
  },
    {
    id: 'd1-9',
    title: 'Paper Presentation 3',
    speaker: 'Talk by Dr. Ganesh Paramasivan (ISRO)',
    location: 'TT VOC Gallery',
    startTime: '15:10',
    endTime: '16:45',
    day: 1,
    description: 'Featuring presentations for Abstract IDs: GCH-01A to GCH-10A.',
    type: 'competition',
  },
  {
    id: 'd1-10',
    title: 'Poster Presentation',
    speaker: 'Talk by Prof. Dr. G. Pugazhenthi, IIT Guwahati',
    location: 'CS Hall',
    startTime: '15:10',
    endTime: '16:45',
    day: 1,
    description: 'Poster presentations for Abstract IDs: ESD-01P to ESD-33P, NAN-01P & NAN-02P, PPP-01P to PPP-03P, and PTE-01P to PTE-03P.',
    type: 'competition',
  },
  {
    id: 'd1-11',
    title: 'Tea Break',
    speaker: '',
    location: 'Foyer Area',
    startTime: '16:45',
    endTime: '17:00',
    day: 1,
    description: 'A short tea break.',
    type: 'break',
  },
  {
    id: 'd1-12',
    title: 'Paper Presentation Session 1',
    speaker: 'Multiple Presenters',
    location: 'Shakespeare Gallery',
    startTime: '17:00',
    endTime: '18:30',
    day: 1,
    description: 'Presentations for Abstract IDs: MPE-01A to MPE-03A, PTE-01A & PTE-02A, 150-01A, and AMC-11A to AMC-13A.',
    type: 'competition',
  },
  {
    id: 'd1-13',
    title: 'Paper Presentation Session 2',
    speaker: 'Multiple Presenters',
    location: 'Ambedkar Auditorium',
    startTime: '18:00',
    endTime: '19:00',
    day: 1,
    description: 'Presentations for Abstract IDs: ESD-11A to ESD-20A.',
    type: 'competition',
  },
  {
    id: 'd1-14',
    title: 'Paper Presentation Session 3',
    speaker: 'Multiple Presenters',
    location: 'TT VOC Gallery',
    startTime: '18:00',
    endTime: '19:00',
    day: 1,
    description: 'Presentations for Abstract IDs: AES-01A to AES-06A and ECE-01A to ECE-04A.',
    type: 'competition',
  },
  {
    id: 'd1-15',
    title: 'IIChe Council Meeting',
    speaker: 'Council Members',
    location: 'Board Room',
    startTime: '18:30',
    endTime: '19:30',
    day: 1,
    description: 'A closed meeting for the IIChe council.',
    type: 'workshop',
  },
  {
    id: 'd1-16',
    title: 'Cultural Program & Gala Dinner',
    speaker: '',
    location: 'Channa Reddy Auditorium',
    startTime: '19:30',
    endTime: '21:00',
    day: 1,
    description: 'Enjoy an evening of cultural performances and the official conference dinner.',
    type: 'break',
  },
  
  // Day 2: 4th October 2025, Saturday
  {
    id: 'd2-1',
    title: 'Keynote Talk',
    speaker: 'Dr. Byron Smith, Lead Scientist, SABIC',
    location: 'Channa Reddy Auditorium',
    startTime: '09:00',
    endTime: '09:45',
    day: 2,
    description: 'Includes a 10-minute Q&A session.',
    type: 'keynote',
  },
  {
    id: 'd2-2',
    title: 'Paper Presentation Session 1',
    speaker: 'Multiple Presenters',
    location: 'Shakespeare Gallery',
    startTime: '10:00',
    endTime: '11:30',
    day: 2,
    description: 'Presentations for Abstract IDs: BCE-01A to BCE-11A.',
    type: 'competition',
  },
  {
    id: 'd2-3',
    title: 'Paper Presentation Session 2',
    speaker: 'Multiple Presenters',
    location: 'Ambedkar Auditorium',
    startTime: '10:00',
    endTime: '11:30',
    day: 2,
    description: 'Presentations for Abstract IDs: ESD-21A to ESD-30A.',
    type: 'competition',
  },
  {
    id: 'd2-4',
    title: 'Paper Presentation Session 3',
    speaker: 'Multiple Presenters',
    location: 'TT VOC Gallery',
    startTime: '10:00',
    endTime: '11:30',
    day: 2,
    description: 'Presentations for Abstract IDs: CSE-01A to CSE-13A.',
    type: 'competition',
  },
  {
    id: 'd2-5',
    title: 'Paper Presentation for MP Chary',
    speaker: 'Multiple Presenters',
    location: 'SMV110',
    startTime: '10:00',
    endTime: '11:30',
    day: 2,
    description: 'Presentations for Abstract IDs: MP-01 to MP-10.',
    type: 'competition',
  },
  {
    id: 'd2-6',
    title: 'Poster Presentation',
    speaker: 'Multiple Presenters',
    location: 'CS Hall',
    startTime: '10:00',
    endTime: '11:30',
    day: 2,
    description: 'Poster presentations for various Abstract IDs including AES, AMC, BCE, CSE, ECE, GCH, 150, and MPE series.',
    type: 'competition',
  },
  {
    id: 'd2-7',
    title: 'Tea Break',
    speaker: '',
    location: 'Foyer Area',
    startTime: '11:30',
    endTime: '11:45',
    day: 2,
    description: 'A short tea break.',
    type: 'break',
  },
  {
    id: 'd2-8',
    title: 'Paper Presentation Session 1',
    speaker: 'Multiple Presenters',
    location: 'Shakespeare Gallery',
    startTime: '11:45',
    endTime: '13:00',
    day: 2,
    description: 'Presentations for Abstract IDs: AMC-01A to AMC-10A.',
    type: 'competition',
  },
  {
    id: 'd2-9',
    title: 'Paper Presentation Session 2',
    speaker: 'Multiple Presenters',
    location: 'Ambedkar Auditorium',
    startTime: '11:45',
    endTime: '13:00',
    day: 2,
    description: 'Presentations for Abstract IDs: ESD-31A to ESD-40A.',
    type: 'competition',
  },
  {
    id: 'd2-10',
    title: 'Paper Presentation Session 3',
    speaker: 'Multiple Presenters',
    location: 'TT VOC Gallery',
    startTime: '11:45',
    endTime: '13:00',
    day: 2,
    description: 'Presentations for Abstract IDs: ESD-41A to ESD-50A.',
    type: 'competition',
  },
  {
    id: 'd2-11',
    title: 'Lunch Break',
    speaker: '',
    location: 'Dining Hall',
    startTime: '13:00',
    endTime: '14:00',
    day: 2,
    description: 'Enjoy lunch.',
    type: 'break',
  },
  {
    id: 'd2-12',
    title: 'Talk by Dr. G.P. Rangaiah',
    speaker: 'Emeritus Professor, Chemical and Biochemical Engineering, NUS',
    location: 'Main Auditorium',
    startTime: '14:00',
    endTime: '15:00',
    day: 2,
    description: 'An expert talk from an Emeritus Professor.',
    type: 'keynote',
  },
  {
    id: 'd2-13',
    title: 'Valedictory & Award Ceremony',
    speaker: '',
    location: 'Channa Reddy Auditorium',
    startTime: '15:30',
    endTime: '17:00',
    day: 2,
    description: 'Concluding ceremony and prize distribution for the winners.',
    type: 'keynote',
  }
];

export const MAP_POINTS: MapPoint[] = [
    { id: 'mp1', name: 'Channa Reddy Auditorium', type: 'auditorium', x: 50, y: 35, description: 'Main inaugural and valedictory ceremonies, plus keynotes.' },
    { id: 'mp2', name: 'Ambedkar Auditorium', type: 'auditorium', x: 25, y: 55, description: 'Parallel paper presentation sessions are held here.' },
    { id: 'mp3', name: 'Shakespeare Gallery', type: 'auditorium', x: 75, y: 55, description: 'Parallel paper presentation sessions are held here.' },
    { id: 'mp4', name: 'TT VOC Gallery', type: 'auditorium', x: 65, y: 75, description: 'Venue for technical paper presentations.' },
    { id: 'mp5', name: 'SMV Block (SMV 110)', type: 'lab', x: 30, y: 20, description: 'Paper presentations for MP Chary award nominees.' },
    { id: 'mp6', name: 'Kamaraj Auditorium', type: 'auditorium', x: 70, y: 15, description: 'A secondary hall for various events.' },
    { id: 'mp7', name: 'Basketball Court', type: 'sports', x: 15, y: 80, description: 'Recreational area for attendees.' },
    { id: 'mp8', name: 'Food Stalls & Dining', type: 'food', x: 85, y: 85, description: 'Redeem your food coupon and enjoy lunch here.' },
    { id: 'mp9', name: 'Info & Registration Desk', type: 'info', x: 50, y: 90, description: 'Your first stop! For kits, badges, and any questions.' },
    { id: 'mp10', name: 'CS Hall (Poster Presentations)', type: 'lab', x: 45, y: 60, description: 'All poster presentation sessions are held here.' },
    { id: 'mp11', name: 'Restrooms', type: 'restroom', x: 15, y: 15, description: 'Restrooms are available near the academic blocks.' },
];