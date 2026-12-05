// Coordinate dei luoghi (WGS84, lat/lon). prec: 'poi' = monumento/ingresso, 'via' = punto indicativo lungo la via (±100 m)
const PLACES={
termini:{n:'Stazione Termini',lat:41.9010,lon:12.5014,prec:'poi'},
colosseo:{n:'Colosseo',lat:41.8902,lon:12.4922,prec:'poi'},
fori:{n:'Via dei Fori Imperiali',lat:41.8932,lon:12.4888,prec:'via'},
venezia:{n:'Piazza Venezia / Vittoriano',lat:41.8946,lon:12.4831,prec:'poi'},
campidoglio:{n:'Piazza del Campidoglio',lat:41.8932,lon:12.4828,prec:'poi'},
trevi:{n:'Fontana di Trevi',lat:41.9009,lon:12.4833,prec:'poi'},
spagna:{n:'Piazza di Spagna',lat:41.9059,lon:12.4828,prec:'poi'},
monti:{n:'Rione Monti (Piazza della Madonna dei Monti)',lat:41.8953,lon:12.4900,prec:'via'},
madonnamonti:{n:'Piazza della Madonna dei Monti',lat:41.8953,lon:12.4900,prec:'poi'},
urbana:{n:'Via Urbana',lat:41.8965,lon:12.4930,prec:'via'},
boschetto:{n:'Via del Boschetto',lat:41.8957,lon:12.4914,prec:'via'},
vincoli:{n:'San Pietro in Vincoli',lat:41.8938,lon:12.4928,prec:'poi'},
flaminio:{n:'Piazzale Flaminio / Metro Flaminio',lat:41.9117,lon:12.4765,prec:'poi'},
popolo:{n:'Santa Maria del Popolo',lat:41.9111,lon:12.4764,prec:'poi'},
agostino:{n:'Basilica di Sant’Agostino',lat:41.9023,lon:12.4739,prec:'poi'},
luigi:{n:'San Luigi dei Francesi',lat:41.8997,lon:12.4756,prec:'poi'},
minerva:{n:'Santa Maria sopra Minerva',lat:41.8978,lon:12.4789,prec:'poi'},
minervapz:{n:'Piazza della Minerva',lat:41.8978,lon:12.4788,prec:'poi'},
pantheon:{n:'Pantheon',lat:41.8986,lon:12.4769,prec:'poi'},
sordi:{n:'Galleria Alberto Sordi',lat:41.9007,lon:12.4806,prec:'poi'},
navona:{n:'Piazza Navona',lat:41.8989,lon:12.4731,prec:'poi'},
pzsanpietro:{n:'Piazza San Pietro',lat:41.9022,lon:12.4573,prec:'poi'},
sanpietro:{n:'Basilica di San Pietro',lat:41.9022,lon:12.4539,prec:'poi'},
olimpico:{n:'Stadio Olimpico',lat:41.9339,lon:12.4547,prec:'poi'}
};
// Indirizzo del programma approvato (4° campo di ogni tappa) -> luogo. Il programma non viene toccato.
const STOP_PLACE={
'Piazza dei Cinquecento, Roma':'termini','Roma Termini, Roma':'termini','Colosseo, Roma':'colosseo',
'Via dei Fori Imperiali, Roma':'fori','Piazza Venezia, Roma':'venezia','Piazza del Campidoglio, Roma':'campidoglio',
'Fontana di Trevi, Roma':'trevi','Piazza di Spagna, Roma':'spagna','Rione Monti, Roma':'monti',
'Piazza di San Pietro in Vincoli 4/a, 00184 Roma, Italia':'vincoli','Piazzale Flaminio, Roma':'flaminio',
'Basilica Santa Maria del Popolo, Roma':'popolo','Basilica di Sant’Agostino, Roma':'agostino',
'San Luigi dei Francesi, Roma':'luigi','Basilica Santa Maria sopra Minerva, Roma':'minerva',
'Piazza della Minerva, Roma':'minervapz','Galleria Alberto Sordi, Roma':'sordi','Piazza Navona, Roma':'navona',
'Via Urbana, Roma':'urbana','Via del Boschetto, Roma':'boschetto','Piazza della Madonna dei Monti, Roma':'madonnamonti',
'Piazza San Pietro, Città del Vaticano':'pzsanpietro','Basilica di San Pietro, Città del Vaticano':'sanpietro',
'Stadio Olimpico, Roma':'olimpico'};
const GUIDE_PLACE={colosseo:'colosseo',fori:'fori',vittoriano:'venezia',campidoglio:'campidoglio',trevi:'trevi',spagna:'spagna',vincoli:'vincoli',popolo:'popolo',agostino:'agostino',luigi:'luigi',minerva:'minerva',pantheon:'pantheon',navona:'navona',sanpietro:'sanpietro',olimpico:'olimpico'};
