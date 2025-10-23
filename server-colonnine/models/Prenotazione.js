const mongoose = require('mongoose');

const prenotazioneSchema = new mongoose.Schema({
    utente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    colonnina: { type: mongoose.Schema.Types.ObjectId, ref: 'Colonnina', required: true },
    dataPrenotazione: { type: Date, default: Date.now },
    dataInizio: { type: Date },
    dataFine: { type: Date },
    stato: { type: String, enum: ['attiva', 'completata', 'cancellata'], default: 'attiva' },
    energiaConsumata: { type: Number, default: 0 }
});

module.exports = mongoose.model('Prenotazione', prenotazioneSchema);