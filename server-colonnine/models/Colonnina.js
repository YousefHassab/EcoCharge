const mongoose = require('mongoose');

const colonninaSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    indirizzo: { type: String, required: true },
    quartiere: { type: String, required: true },
    coordinate: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    stato: { type: String, enum: ['libera', 'occupata'], default: 'libera' },
    potenza: { type: Number, required: true },
    tipo: { type: String, enum: ['AC', 'DC'], required: true }
});

module.exports = mongoose.model('Colonnina', colonninaSchema);