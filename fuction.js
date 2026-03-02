function agregarExperiencia() {
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="text" placeholder="Empresa">
        <input type="text" placeholder="Cargo">
        <input type="text" placeholder="Año">
        <hr>
    `;
    document.getElementById("experiencias").appendChild(div);
}

function agregarEducacion() {
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="text" placeholder="Institución">
        <input type="text" placeholder="Título">
        <input type="text" placeholder="Año">
        <hr>
    `;
    document.getElementById("educacion").appendChild(div);
}

function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let y = 10;

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const telefono = document.getElementById("telefono").value;
    const perfil = document.getElementById("perfil").value;

    doc.setFontSize(18);
    doc.text(nombre, 10, y);
    y += 10;

    doc.setFontSize(12);
    doc.text(`Email: ${email}`, 10, y);
    y += 7;
    doc.text(`Teléfono: ${telefono}`, 10, y);
    y += 10;

    doc.text("Perfil Profesional:", 10, y);
    y += 7;
    doc.text(perfil, 10, y);
    y += 10;

    doc.text("Experiencia:", 10, y);
    y += 7;

    const experiencias = document.querySelectorAll("#experiencias div");
    experiencias.forEach(exp => {
        const inputs = exp.querySelectorAll("input");
        doc.text(`${inputs[0].value} - ${inputs[1].value} (${inputs[2].value})`, 10, y);
        y += 7;
    });

    y += 5;
    doc.text("Educación:", 10, y);
    y += 7;

    const educacion = document.querySelectorAll("#educacion div");
    educacion.forEach(edu => {
        const inputs = edu.querySelectorAll("input");
        doc.text(`${inputs[0].value} - ${inputs[1].value} (${inputs[2].value})`, 10, y);
        y += 7;
    });

    doc.save("Curriculum.pdf");
}