require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

console.log('🎯 Configurazione Server:');
console.log('PORT:', PORT);
console.log('HOST:', HOST);

app.listen(PORT, HOST, (err) => {
    if (err) {
        console.error('❌ ERRORE Avvio Server:', err.message);
        console.log('💡 Prova a cambiare porta nel file .env');
        return;
    }
    
    console.log(`\n✅ SERVER AVVIATO CON SUCCESSO!`);
    console.log(`📍 Porta: ${PORT}`);
    console.log(`🔗 Accesso Locale: http://localhost:${PORT}`);
    console.log(`🌐 Accesso Pubblico: https://${process.env.CODESPACE_NAME}-${PORT}.app.github.dev`);
    console.log(`\n📋 URL da testare:`);
    console.log(`   • https://${process.env.CODESPACE_NAME}-${PORT}.app.github.dev/`);
    console.log(`   • https://${process.env.CODESPACE_NAME}-${PORT}.app.github.dev/test`);
    console.log(`   • https://${process.env.CODESPACE_NAME}-${PORT}.app.github.dev/colonnine/mappa`);
    console.log(`\n🚀 Il server è pronto!`);
});
