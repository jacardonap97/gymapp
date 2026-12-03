import { getMembers, createMember, deleteMember } from "./api.js";

const listaSocios = document.getElementById("listaSocios");
const mensajeEstado = document.getElementById("mensajeEstado");

const formSocio = document.getElementById("formSocio");
const btnRegistrar = document.getElementById("btnRegistrar");

const inputNombre = document.getElementById("nombre");
const inputDocumento = document.getElementById("documento");
const inputFechaNacimiento = document.getElementById("fechaNacimiento");
const inputPlan = document.getElementById("plan");

async function mostrarSocios() {

    mensajeEstado.textContent = "Cargando socios...";
    listaSocios.innerHTML = "";

    try {
        const socios = await getMembers();

        if (socios.length === 0) {
            mensajeEstado.textContent = "No hay socios registrados";
            return;
        }

        mensajeEstado.textContent = "";

        socios.forEach(socio => {

            const tarjeta = document.createElement("div");

            const nombre = document.createElement("h3");
            nombre.textContent = socio.name;

            const documento = document.createElement("p");
            documento.textContent = `Documento: ${socio.document}`;

            const plan = document.createElement("p");
            plan.textContent = `Plan: ${socio.plan}`;

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.type = "button";

            btnEliminar.addEventListener("click", async () => {
                try {
                    await deleteMember(socio.id);
                    await mostrarSocios();

                } catch (error) {
                    mensajeEstado.textContent = "No se pudo eliminar el socio";
                }
            });

            tarjeta.appendChild(nombre);
            tarjeta.appendChild(documento);
            tarjeta.appendChild(plan);
            tarjeta.appendChild(btnEliminar);

            listaSocios.appendChild(tarjeta);
        });

    } catch (error) {
        mensajeEstado.textContent = "No pudimos conectar con el servidor";
    }
}

formSocio.addEventListener("submit", async (event) => {

    event.preventDefault();
    
    btnRegistrar.disabled = true;

    try {
        const nuevoSocio = {
            name: inputNombre.value,
            document: inputDocumento.value,
            birthDate: inputFechaNacimiento.value,
            plan: inputPlan.value
        };

        await createMember(nuevoSocio);

        formSocio.reset();

        await mostrarSocios();

    } catch (error) {
        mensajeEstado.textContent = "No pudimos registrar el socio";

    } finally {
        btnRegistrar.disabled = false;
    }

});

mostrarSocios();

