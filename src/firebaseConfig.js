import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyArhFzADTZTBTUgNaRBgToPnykIl7fKsig",
    authDomain: "mini-tienda-2b079.firebaseapp.com",
    projectId: "mini-tienda-2b079",
    storageBucket: "mini-tienda-2b079.firebasestorage.app",
    messagingSenderId: "875045160603",
    appId: "1:875045160603:web:c224c100ecbcab0f0fa83e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);