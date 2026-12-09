
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

// Registra os dados de uma foto de evolução
async function saveProgressPhoto(photo) {
    const user = auth.currentUser;

    if (!user) {
        throw new Error("Usuário não autenticado.");
    }

    if (!photo.imageUrl || !photo.imageUrl.trim()) {
        throw new Error("O endereço da foto não foi informado.");
    }

    const photoData = {
        imageUrl: photo.imageUrl.trim(),
        description: photo.description?.trim() || "",
        recordedAt: serverTimestamp()
    };

    const photosRef = collection(
        db,
        "users",
        user.uid,
        "progressPhotos"
    );

    const document = await addDoc(photosRef, photoData);

    return document.id;
}

// Consulta as fotos de evolução do usuário
async function getProgressPhotos() {
    const user = auth.currentUser;

    if (!user) {
        throw new Error("Usuário não autenticado.");
    }

    const photosRef = collection(
        db,
        "users",
        user.uid,
        "progressPhotos"
    );

    const photosQuery = query(
        photosRef,
        orderBy("recordedAt", "desc")
    );

    const snapshot = await getDocs(photosQuery);

    return snapshot.docs.map(document => ({
        id: document.id,
        ...document.data()
    }));
}

export {
    saveProgressPhoto,
    getProgressPhotos
};
