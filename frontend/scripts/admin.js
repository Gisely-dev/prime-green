
import { auth, db } from "./firebase.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

// Verifica se existe um usuário autenticado
async function getCurrentUser() {
    const user = auth.currentUser;

    if (!user) {
        throw new Error("Usuário não autenticado.");
    }

    return user;
}

// Consulta o perfil e identifica a função cadastrada
async function getUserRole() {
    const user = await getCurrentUser();

    const userRef = doc(db, "users", user.uid);
    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
        throw new Error("Perfil do usuário não encontrado.");
    }

    const userData = userSnapshot.data();

    return userData.role || "aluno";
}

// Verifica se o usuário possui perfil administrativo
async function isAdmin() {
    try {
        const role = await getUserRole();

        return role === "admin";

    } catch (error) {
        console.error("Erro ao verificar permissões:", error);

        return false;
    }
}

export {
    getCurrentUser,
    getUserRole,
    isAdmin
};
