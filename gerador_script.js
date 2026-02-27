function generateKey(dias) {
    const agora = new Date();
    let expiracao;

    // Define a data de validade
    if (dias === 'perm') {
        expiracao = "9999999999999";
    } else {
        expiracao = agora.getTime() + (dias * 24 * 60 * 60 * 1000);
    }

    // Gera um código aleatório de 8 dígitos para a chave ser única
    const randomID = Math.random().toString(36).substr(2, 8).toUpperCase();
    
    // Formato: ZS - EXPIRAÇÃO - CÓDIGO
    const finalKey = `ZS-${expiracao}-${randomID}`;
    
    document.getElementById('keyDisplay').innerText = finalKey;
    document.getElementById('msg').style.display = 'block';
    document.getElementById('msg').innerText = "✅ Key Pronta! Copie e envie para o cliente.";
}

function copiarKey() {
    const texto = document.getElementById('keyDisplay').innerText;
    if(texto.includes("ZS-")) {
        navigator.clipboard.writeText(texto);
        alert("Copiada para a área de transferência!");
    }
}
