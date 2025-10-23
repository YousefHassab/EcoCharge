const express = require('express');
const router = express.Router();

// Pagina login
router.get('/login', (req, res) => {
    res.render('auth/login', { 
        title: 'Login',
        error: null 
    });
});

// Processo login
router.post('/login', (req, res) => {
    // Logica login semplice per test
    const { email, password } = req.body;
    
    if (email === 'admin@ecocharge.com' && password === 'admin') {
        req.session.user = {
            id: 1,
            nome: 'Admin',
            email: email,
            ruolo: 'admin'
        };
        return res.redirect('/');
    }
    
    if (email === 'user@test.com' && password === 'user') {
        req.session.user = {
            id: 2,
            nome: 'Utente Test',
            email: email,
            ruolo: 'user'
        };
        return res.redirect('/');
    }
    
    res.render('auth/login', { 
        title: 'Login',
        error: 'Credenziali non valide' 
    });
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

module.exports = router;
