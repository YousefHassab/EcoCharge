const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret-temporaneo',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

// Template Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// File statici
app.use(express.static(path.join(__dirname, 'public')));

// Importa routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const colonnineRoutes = require('./routes/colonnine');
const adminRoutes = require('./routes/admin');

// Usa le routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/colonnine', colonnineRoutes);
app.use('/admin', adminRoutes);

// Home page
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'EcoCharge',
        user: req.session.user 
    });
});


// Route di test per verificare l'URL
app.get('/test', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Server funzionante correttamente',
        timestamp: new Date(),
        baseUrl: req.baseUrl,
        originalUrl: req.originalUrl,
        hostname: req.hostname
    });
});

module.exports = app;