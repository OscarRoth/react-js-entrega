
import { initializeApp } from "firebase/app";
import {
    getFirestore,
    doc,
    writeBatch,
    terminate,
} from "firebase/firestore";
import { readFileSync } from "node:fs";

const firebaseConfig = {
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
};

if (firebaseConfig.projectId !== "react-entrega-final-b5bc0") {
    throw new Error("El proyecto Firebase no es el correcto.");
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

try {
    const products = JSON.parse(
        readFileSync("./public/data/products.json", "utf8")
            .replace(/^\uFEFF/, "")
    );

    const batch = writeBatch(db);

    for (const { id, ...product } of products) {
        const productRef = doc(db, "products", String(id));
        batch.set(productRef, product);
    }

    await batch.commit();

    console.log(`${products.length} productos importados correctamente.`);
} catch (error) {
    console.error("Error al importar:", error);
    process.exitCode = 1;
} finally {
    await terminate(db);
}
