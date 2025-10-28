// 🔹 Entrée des données utilisateur
const dateLimiteInscription = 22;
var yourInscriptionDate = parseInt(prompt("Entrez votre date d'inscription (jour du mois) :"));

// 🔹 Vérification de l'inscription
if (dateLimiteInscription >= yourInscriptionDate) {
    alert('✅ You are selected!');
    alert('📅 Next session will be on the 26th of this month.');

    // 🔹 Vérification des conditions de sélection
    var engajmo = confirm("Avez-vous déjà un engagement ailleurs ? (OK = Oui / Annuler = Non)");
    var bacPlusOui = confirm("Avez-vous un diplôme Bac+ ? (OK = Oui / Annuler = Non)");
    var residanceSous = confirm("Résidez-vous dans la région Souss Massa ? (OK = Oui / Annuler = Non)");

    if (!engajmo && bacPlusOui && residanceSous) {
        alert('🎯 You are accepted for the test step!');

        // 🔹 Phase de test
        var score = parseFloat(prompt("Entrez votre note de test (sur 100) :"));
        
        if (score >= 50) {
            if (score < 60) {
                alert("🕐 Vérifiez la liste d'attente !");
            } else {
                alert('🎉 Bienvenue à la période d’essai !');
            }
        } else {
            alert('😔 Keep in touch! Peut-être une autre fois.');
        }

    } else {
        alert('❌ You are not selected for the test.');
    }

} else {
    alert('📆 Too late! Try again next year inshallah.');
}