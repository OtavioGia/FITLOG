/* Service worker das notificações push (Firebase Cloud Messaging).
   A configuração pública do Firebase chega pelo endereço (?c=...), definida no painel ADM do app. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
var cfg = {};
try { cfg = JSON.parse(decodeURIComponent(new URL(self.location).searchParams.get('c') || '{}')); } catch (e) {}
if (cfg.apiKey) { firebase.initializeApp(cfg); firebase.messaging(); }   /* as notificações com título/texto aparecem sozinhas */
