interface Personne {
    nom: string
    age: number
} 

//fonction afficher personne 
function afficherPersonne(personne:Personne): void {
    console.log(`Bonjour je m'appelle ${personne.nom} et j'ai ${personne.age} ans`)
} 

const personne1: Personne = {
    nom: "Mamadou",
    age: 27
} 
afficherPersonne(personne1); 