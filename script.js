document.getElementById("buscar").addEventListener("click", () => {
    const logradouro = document.getElementById("logradouro").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();

    if (!logradouro || !cidade || !estado) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    const endereco = `${logradouro}, ${cidade}, ${estado}, Brasil`;
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(endereco)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.length === 0) {
                document.getElementById("resultado").innerHTML = "<p>Endereço não encontrado.</p>";
                return;
            }

            const place = data[0];
            const cep = place.display_name.match(/\d{5}-\d{3}/);

            document.getElementById("resultado").innerHTML = `
                <p><strong>Endereço:</strong> ${logradouro}</p>
                <p><strong>Cidade:</strong> ${cidade}</p>
                <p><strong>Estado:</strong> ${estado}</p>
                <p><strong>CEP:</strong> ${cep ? cep[0] : "Não encontrado"}</p>
            `;
        })
        .catch(error => {
            document.getElementById("resultado").innerHTML = "<p>Erro ao buscar o CEP.</p>";
            console.error(error);
        });
});