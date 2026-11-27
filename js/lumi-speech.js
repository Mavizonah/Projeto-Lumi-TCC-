/* ==========================================
   RECURSOS DE VOZ / FALA DA LUMI
   ========================================== */
const LumiSpeech = {
    speak: function(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'pt-BR';
            window.speechSynthesis.speak(utterance);
        } else {
            console.warn('Síntese de voz não suportada neste navegador.');
        }
    }
};