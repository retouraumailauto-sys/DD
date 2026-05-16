// 1. Capter l'élément du formulaire
const seConnecté = document.querySelector('.Se.connecté');

// 2. Écouter l'événement 'submit'
seConnecté.addEventListener('submit', function(event) {
    // 3. Récupérer les valeurs des champs
    const email = document.getElementById('E-mail').value;
    const motDePasse = document.getElementById('motDePasse').value;

    // 4. Vérifier les champs avant envoi
    if(email && motDePasse) {
        console.log("Succès veuillez patienter : ", {email: email, motDePasse: motDePasse});
    } else {
        event.preventDefault();
        alert("Erreur : Veuillez remplir tous les champs.");
    }
});