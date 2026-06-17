$(document).ready(function () {

    // Regex nom
    const patternNom = /^[a-zA-ZÀ-ÿ-]+(?:\s+[a-zA-ZÀ-ÿ-]+)+$/;
    // Regex mail
    const patternMail = /^[a-z0-9\-_.]+@(gmail|yahoo|outlook|hotmail)\.com$/i;
    // Regec MDP
    const patternMdp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_.\-])[A-Za-z\d@$!%*?&_.\-]{8,}$/;
    // Regex code
    const patternCode = /^[A-Z]{3}-[0-9]{3}-[A-Z]{3}$/;

    let $nom = $("#nom"),
        $email = $("#email"),
        $mdp = $("#mdp"),
        $code = $("#code"),
        $box = $("#box");


    // Cacher les erreurs de saisies au démarrage
    $(".erreur").hide();

    // GESTION SOUMISSION FORMULAIRE
    $("#envoyer").on("click", function (e) {
        e.preventDefault(); // Empêche le formulaire de recharger la page

        let valide = true;

        // VERIFICATION : FORMAT NOM COMPLET (si non vide)
        if ($nom.val().trim() === "") {
            $nom.nextAll(".erreur").first().text("Champ vide").show();
            valide = false;
        } else if (!patternNom.test($nom.val().trim())) {
            $nom.nextAll(".erreur").first().text("Le nom doit comporter au moins 2 mots.").show();
            valide = false;
        } else {
            $nom.nextAll(".erreur").first().hide();
        }


        // VERIFICATION : FORMAT MAIL (seulement si le champ n'est pas vide)
        if ($email.val().trim() === "") {
            $email.nextAll(".erreur").first().text("Champ vide").show();
            valide = false;
        } else if (!patternMail.test($email.val().trim())) {
            $email.nextAll(".erreur").first().text("Email non valide (ex: gmail, yahoo, outlook et hotmail en .com)").show();
            valide = false;
        } else {
            $email.nextAll(".erreur").first().hide();
        }


        // VALIDATION DU MOT DE PASSE (Uniquement vide)
        if ($mdp.val().trim() === "") {
            $mdp.nextAll(".erreur").first().text("Champ vide").show();
            valide = false;
        } else if (!patternMdp.test($mdp.val())) {
            $mdp.nextAll(".erreur").first()
                .text("Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.")
                .show();
            valide = false;
        } else {
            $mdp.nextAll(".erreur").first().hide();
        }


        // VERIFICATION : FORMAT CODE DE SECURITE (si non vide)
        if ($code.val().trim() === "") {
            $code.nextAll(".erreur").first().text("Champ vide").show();
            valide = false;
        } else if (!patternCode.test($code.val().trim())) {
            $code.nextAll(".erreur").first().text("Format du code incorrect (ABC-123-XYZ).").show();
            valide = false;
        } else {
            $code.nextAll(".erreur").first().hide();
        }

        // VALIDATION : CONDITIONS D'UTILISATION
        if (!$box.is(":checked")) {
            $box.parent().nextAll(".erreur").first()
                .text("Vous devez accepter les conditions d'utilisation")
                .show();
            valide = false;
        } else {
            $box.parent().nextAll(".erreur").first().hide();
        }

        // VERIFICATION FINALE
        if (valide) {
            alert("Compte créé avec succès !");
        } else {
            // L'alerte ne bloquera plus l'affichage des lignes rouges
            alert("Le formulaire contient des erreurs.");
        }
    });
});