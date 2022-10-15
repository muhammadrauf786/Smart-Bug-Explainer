async function explainBug() {
    const errorMsg = document.getElementById('errorMsg').value;
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = 'Loading...';
    try {
        const res = await fetch('/api/bug', {
            method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({errorMsg})
        });
        const data = await res.json();
        resultDiv.innerHTML = data.explanation.replace(/\n/g, '<br>');
    } catch(e) {
        resultDiv.innerHTML = 'Error';
    }
}
