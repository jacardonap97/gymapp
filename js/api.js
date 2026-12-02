import { API_URL } from "./config.js";

export async function getMembers() {
    const res = await fetch(`${API_URL}/members`);

    if (!res.ok) {
        throw new Error("No se pudieron obtener los socios");
    }

    return await res.json();
}

export async function createMember(member) {
    const res = await fetch(`${API_URL}/members`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(member)
    });

    if (!res.ok) {
        throw new Error("No se pudo registrar el socio");
    }

    return await res.json();
}

export async function deleteMember(id) {
    const res = await fetch(`${API_URL}/members/${id}`, {
        method: "DELETE"
    });

    if (!res.ok) {
        throw new Error("No se pudo eliminar el socio");
    }

    return true;
}