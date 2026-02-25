const tasas = {
    "VISA": {
        "Contado": 4.25, "2 cuotas": 5.25, "3 cuotas": 5.75, "6 cuotas": 7.00,
        "10 cuotas": 7.25, "12 cuotas": 8.00, "15 cuotas": 10.00, "18 cuotas": 12.00,
        "24 Cuotas": 12.50, "36 Cuotas": 13.50, "48 Cuotas": 14.50
    },
    "CREDOMATIC": {
        "Contado": 4.25, "3 cuotas": 4.50, "6 cuotas": 4.50, "10 cuotas": 4.50,
        "12 cuotas": 5.00, "18 cuotas": 7.00, "24 Cuotas": 10.00, "36 Cuotas": 14.00
    }
};

const posSelect = document.getElementById('pos-type');
const cuotasSelect = document.getElementById('cuotas-type');
const ventaInput = document.getElementById('venta');

function updateCuotas() {
    const selectedPOS = posSelect.value;
    cuotasSelect.innerHTML = '';
    Object.keys(tasas[selectedPOS]).forEach(tipo => {
        let opt = document.createElement('option');
        opt.value = tasas[selectedPOS][tipo];
        opt.innerHTML = tipo;
        cuotasSelect.appendChild(opt);
    });
    calculate();
}

function calculate() {
    const venta = parseFloat(ventaInput.value) || 0;
    const porcentajeComision = parseFloat(cuotasSelect.value) / 100;

    const comision = venta * porcentajeComision;
    const retencion = (venta / 1.12) * 0.12 * 0.15;
    const liquido = venta - comision - retencion;

    // Actualizar Interfaz
    document.getElementById('display-bruto').innerText = 'Q ' + venta.toLocaleString('en-US', {minimumFractionDigits: 2});
    document.getElementById('display-percent-label').innerText = (porcentajeComision * 100).toFixed(2) + '%';
    document.getElementById('result-comision').innerText = '- Q ' + comision.toLocaleString('en-US', {minimumFractionDigits: 2});
    document.getElementById('result-retencion').innerText = '- Q ' + retencion.toLocaleString('en-US', {minimumFractionDigits: 2});
    document.getElementById('result-liquido').innerText = 'Q ' + liquido.toLocaleString('en-US', {minimumFractionDigits: 2});
}

posSelect.addEventListener('change', updateCuotas);
cuotasSelect.addEventListener('change', calculate);
ventaInput.addEventListener('input', calculate);

document.getElementById('print-btn').addEventListener('click', () => {
    const fecha = new Date().toLocaleDateString('es-GT', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' 
    });
    document.getElementById('print-date').innerHTML = `<strong>Fecha de emisión:</strong> ${fecha}`;
    window.print();
});

// Inicializar
updateCuotas();