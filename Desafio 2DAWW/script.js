// para q mostremos el mes 
const tituloMes = document.getElementById("tituloMes");
const fecha = new Date();
const opcionesMes = { month: "long", year: "numeric" };
tituloMes.textContent = `Presupuesto de ${fecha.toLocaleDateString("es-ES", opcionesMes)}`;

// las variables globlales
let ingresos = [];
let egresos = [];

//elememntos del dom
const totalPresupuesto = document.getElementById("totalPresupuesto");
const totalIngresos = document.getElementById("totalIngresos");
const totalEgresos = document.getElementById("totalEgresos");
const porcentajeGastos = document.getElementById("porcentajeGastos");
const listaIngresos = document.getElementById("listaIngresos");
const listaEgresos = document.getElementById("listaEgresos");
const agregarBtn = document.getElementById("agregar");

//eventos para una transaccion
agregarBtn.addEventListener("click", () => {
    const tipo = document.getElementById("tipo").value;
    const descripcion = document.getElementById("descripcion").value.trim();
    const monto = parseFloat(document.getElementById("monto").value);

    if (!descripcion || isNaN(monto) || monto <= 0) {
        alert("Por favor ingrese una descripción y un monto válido.");
        return;
    }

    if (tipo === "ingreso") {
        ingresos.push({ descripcion, monto });
    } else {
        egresos.push({ descripcion, monto });
    }

    document.getElementById("descripcion").value = "";
    document.getElementById("monto").value = "";

    actualizarTodo();
});

//calculos
function calcularTotales() {
    const totalIng = ingresos.reduce((sum, i) => sum + i.monto, 0);
    const totalEgr = egresos.reduce((sum, e) => sum + e.monto, 0);
    const presupuesto = totalIng - totalEgr;
    const porcentaje = totalIng > 0 ? ((totalEgr * 100) / totalIng).toFixed(2) : 0;

    totalIngresos.textContent = `+${totalIng.toFixed(2)}`;
    totalEgresos.textContent = `-${totalEgr.toFixed(2)}`;
    totalPresupuesto.textContent = `${presupuesto >= 0 ? "+" : "-"}${Math.abs(presupuesto).toFixed(2)}`;
    porcentajeGastos.textContent = `${porcentaje}%`;
}

//mostrar listas
function actualizarListas() {
    listaIngresos.innerHTML = "";
    listaEgresos.innerHTML = "";

    //Ingresos
    ingresos.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("list-item");
        div.innerHTML = `
            <span class="texto-descripcion">${item.descripcion}</span>
            <span class="monto text-success">+ ${item.monto.toFixed(2)}</span>`;
        listaIngresos.appendChild(div);
    });

    //egresos
    const totalIng = ingresos.reduce((sum, i) => sum + i.monto, 0);
    egresos.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("list-item");
        const porcentaje = totalIng > 0 ? ((item.monto * 100) / totalIng).toFixed(2) : 0;
        div.innerHTML = `
            <span class="texto-descripcion">${item.descripcion}</span>
            <div>
                <span class="monto text-danger">- ${item.monto.toFixed(2)}</span>
                <span class="badge-porcentaje ms-2">${porcentaje}%</span>
            </div>`;
        listaEgresos.appendChild(div);
    });
}

//para actualizar todo o interfaz
function actualizarTodo() {
    calcularTotales();
    actualizarListas();
}
