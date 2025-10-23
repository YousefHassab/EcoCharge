const express = require('express');
const router = express.Router();

// Middleware per verificare autenticazione
const requireAuth = (req, res, next) => {
    if (req.session && req.session.user) {
        return next();
    }
    res.redirect('/auth/login');
};

// Dashboard utente
router.get('/dashboard', requireAuth, (req, res) => {
    res.render('users/dashboard', {
        title: 'Dashboard Utente',
        user: req.session.user
    });
});

// Prenotazioni utente
router.get('/prenotazioni', requireAuth, (req, res) => {
    res.send('Le tue prenotazioni - da implementare');
});

module.exports = router;
