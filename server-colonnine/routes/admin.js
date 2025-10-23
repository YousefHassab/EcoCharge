const express = require('express');
const router = express.Router();

// Dati mock per testing
let colonnine = [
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
    }
];

let utenti = [
    {
        id: 1,
        nome: "Admin",
        email: "admin@ecocharge.com",
        ruolo: "admin",
        dataRegistrazione: "2024-01-15",
        prenotazioni: 0
    },
    {
        id: 2, 
        nome: "Utente Test",
        email: "user@test.com",
        ruolo: "user",
        dataRegistrazione: "2024-01-20",
        prenotazioni: 3
    }
];

// Middleware per verificare admin
const requireAdmin = (req, res, next) => {
    if (req.session && req.session.user && req.session.user.ruolo === 'admin') {
        return next();
    }
    res.status(403).send('Accesso negato - Solo admin');
};

// === DASHBOARD ===
router.get('/dashboard', requireAdmin, (req, res) => {
    res.render('admin/dashboard', {
        title: 'Dashboard Admin',
        user: req.session.user
    });
});

// === GESTIONE COLONNINE ===

// Lista colonnine
router.get('/colonnine', requireAdmin, (req, res) => {
    res.render('admin/colonnine', {
        title: 'Gestione Colonnine',
        user: req.session.user,
        colonnine: colonnine,
        success: req.query.success
    });
});

// Aggiungi colonnina (POST)
router.post('/colonnine', requireAdmin, (req, res) => {
    const nuovaColonnina = {
        id: colonnine.length + 1,
        nome: req.body.nome,
        indirizzo: req.body.indirizzo,
        quartiere: req.body.quartiere,
        coordinate: {
            lat: parseFloat(req.body.lat),
            lng: parseFloat(req.body.lng)
        },
        stato: "libera",
        potenza: parseInt(req.body.potenza),
        tipo: req.body.tipo
    };
    
    colonnine.push(nuovaColonnina);
    res.redirect('/admin/colonnine?success=Colonnina aggiunta con successo');
});

// Modifica colonnina (GET form)
router.get('/colonnine/:id/edit', requireAdmin, (req, res) => {
    const colonnina = colonnine.find(c => c.id === parseInt(req.params.id));
    if (!colonnina) {
        return res.status(404).send('Colonnina non trovata');
    }
    
    res.render('admin/colonnina-edit', {
        title: 'Modifica Colonnina',
        user: req.session.user,
        colonnina: colonnina
    });
});

// Modifica colonnina (POST)
router.post('/colonnine/:id/edit', requireAdmin, (req, res) => {
    const colonninaIndex = colonnine.findIndex(c => c.id === parseInt(req.params.id));
    if (colonninaIndex === -1) {
        return res.status(404).send('Colonnina non trovata');
    }
    
    colonnine[colonninaIndex] = {
        ...colonnine[colonninaIndex],
        nome: req.body.nome,
        indirizzo: req.body.indirizzo,
        quartiere: req.body.quartiere,
        coordinate: {
            lat: parseFloat(req.body.lat),
            lng: parseFloat(req.body.lng)
        },
        potenza: parseInt(req.body.potenza),
        tipo: req.body.tipo
    };
    
    res.redirect('/admin/colonnine?success=Colonnina modificata con successo');
});

// Elimina colonnina
router.post('/colonnine/:id/delete', requireAdmin, (req, res) => {
    colonnine = colonnine.filter(c => c.id !== parseInt(req.params.id));
    res.redirect('/admin/colonnine?success=Colonnina eliminata con successo');
});

// === GESTIONE UTENTI ===

// Lista utenti
router.get('/utenti', requireAdmin, (req, res) => {
    res.render('admin/utenti', {
        title: 'Gestione Utenti',
        user: req.session.user,
        utenti: utenti,
        success: req.query.success
    });
});

// Dettaglio utente
router.get('/utenti/:id', requireAdmin, (req, res) => {
    const utente = utenti.find(u => u.id === parseInt(req.params.id));
    if (!utente) {
        return res.status(404).send('Utente non trovato');
    }
    
    res.render('admin/utente-dettaglio', {
        title: 'Dettaglio Utente',
        user: req.session.user,
        utente: utente
    });
});

// Modifica utente (GET form)
router.get('/utenti/:id/edit', requireAdmin, (req, res) => {
    const utente = utenti.find(u => u.id === parseInt(req.params.id));
    if (!utente) {
        return res.status(404).send('Utente non trovato');
    }
    
    res.render('admin/utente-edit', {
        title: 'Modifica Utente',
        user: req.session.user,
        utente: utente
    });
});

// Modifica utente (POST)
router.post('/utenti/:id/edit', requireAdmin, (req, res) => {
    const utenteIndex = utenti.findIndex(u => u.id === parseInt(req.params.id));
    if (utenteIndex === -1) {
        return res.status(404).send('Utente non trovato');
    }
    
    utenti[utenteIndex] = {
        ...utenti[utenteIndex],
        nome: req.body.nome,
        email: req.body.email,
        ruolo: req.body.ruolo
    };
    
    res.redirect('/admin/utenti?success=Utente modificato con successo');
});

// Elimina utente
router.post('/utenti/:id/delete', requireAdmin, (req, res) => {
    utenti = utenti.filter(u => u.id !== parseInt(req.params.id));
    res.redirect('/admin/utenti?success=Utente eliminato con successo');
});

// === STATISTICHE ===
router.get('/statistiche', requireAdmin, (req, res) => {
    res.render('admin/statistiche', {
        title: 'Statistiche',
        user: req.session.user
    });
});

module.exports = router;
