const isAuthenticated = (req, res, next) => {
    if (req.session && req.session.user) {
        return next();
    }
    res.redirect('/auth/login');
};

const isAdmin = (req, res, next) => {
    if (req.session && req.session.user && req.session.user.ruolo === 'admin') {
        return next();
    }
    res.status(403).send('Accesso negato');
};

module.exports = { isAuthenticated, isAdmin };