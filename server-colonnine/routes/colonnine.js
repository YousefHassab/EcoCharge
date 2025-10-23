const express = require('express');
const router = express.Router();

// Lista colonnine (API JSON)
router.get('/', (req, res) => {
    const colonnine = [
        {
            id: 1,
            nome: "Colonnina Centro",
            indirizzo: "Piazza Duomo 1",
            quartiere: "Centro",
            coordinate: { lat: 45.4642, lng: 9.1900 },
            stato: "libera",
            potenza: 22,
            tipo: "AC"
        },
        {
            id: 2,
            nome: "Colonnina Stazione",
            indirizzo: "Via Giovanni Battista 15",
            quartiere: "Stazione",
            coordinate: { lat: 45.4860, lng: 9.2040 },
            stato: "occupata",
            potenza: 50,
            tipo: "DC"
        },
        {
            id: 3,
            nome: "Colonnina Navigli",
            indirizzo: "Alzaia Naviglio Grande 44",
            quartiere: "Navigli",
            coordinate: { lat: 45.4520, lng: 9.1720 },
            stato: "libera",
            potenza: 11,
            tipo: "AC"
        }
    ];
    res.json(colonnine);
});

// Mappa colonnine
router.get('/mappa', (req, res) => {
    res.render('colonnine/mappa', {
        title: 'Mappa Colonnine',
        user: req.session.user
    });
});

// Dettaglio colonnina
router.get('/:id', (req, res) => {
    res.json({
        id: req.params.id,
        message: 'Dettaglio colonnina - da implementare'
    });
});

// Prenota colonnina
router.post('/:id/prenota', (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({ error: 'Devi essere loggato' });
    }
    res.json({
        message: 'Prenotazione effettuata - da implementare',
        colonninaId: req.params.id,
        userId: req.session.user.id
    });
});

module.exports = router;
