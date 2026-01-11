let selectedTone = 'Fun';

window.selectTone = (tone, event) => {
    selectedTone = tone;
    document.querySelectorAll('.tone-btn').forEach(btn => btn.classList.remove('border-purple-500'));
    event.target.classList.add('border-purple-500');
};

window.generateAnswers = async () => {
    const input = document.getElementById('inputMsg').value;
    const resultsDiv = document.getElementById('results');
    const btn = document.getElementById('generateBtn');

    if(!input) return alert("Écris un message !");

    btn.innerText = "IA en réflexion...";
    btn.disabled = true;

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: `Donne moi 3 réponses courtes et ${selectedTone} pour ce message de dating : "${input}"`
            })
        });

        const data = await response.json();
        resultsDiv.classList.remove('hidden');
        resultsDiv.innerHTML = `<div class="glass p-4 rounded-xl text-sm">${data.text}</div>`;
    } catch (e) {
        alert("Erreur : " + e.message);
    } finally {
        btn.innerText = "Générer 3 réponses";
        btn.disabled = false;
    }
};