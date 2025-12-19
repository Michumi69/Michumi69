function procesarDatos() {

    const nombre = document.getElementById('nombre').value;
    const fecha = document.getElementById('fechaNacimiento').value;
    const sexo = document.getElementById('sexo').value;
    const sangre = document.getElementById('sangre').value;
    const alturaPulgadas = parseFloat(document.getElementById('altura').value);
    const pesoKg = parseFloat(document.getElementById('peso').value);

    
    const hoy = new Date();
    const cumple = new Date(fecha);
    let edad = hoy.getFullYear() - cumple.getFullYear();
    const m = hoy.getMonth() - cumple.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < cumple.getDate())) {
        edad--;
    }


    const alturaCm = (alturaPulgadas * 2.54).toFixed(2);
    const pesoLibras = (pesoKg * 2.20462).toFixed(2);
    const icono = (sexo === "Masculino") ? "♂" : "♀";

    
    const divResultado = document.getElementById('resultado');
    divResultado.innerHTML = `
        <span class="icono">${icono}</span>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Edad:</strong> ${edad} años</p>
        <p><strong>Tipo de Sangre:</strong> ${sangre}</p>
        <p><strong>Altura:</strong> ${alturaCm} cm</p>
        <p><strong>Peso:</strong> ${pesoLibras} lbs</p>
    `;
}