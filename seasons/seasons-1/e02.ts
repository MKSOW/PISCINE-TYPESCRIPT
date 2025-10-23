interface Adresse {
    rue: string
    ville: string
} 

interface Personne {
    readonly id: number
    nom: string
    age: number
    adresse?: Adresse
}

//fonction affichage avancée 
function affichagePersonneAvance(personne:Personne): void {
    if(personne.adresse) {
        console.log(`Bonjour je m'appelle ${personne.nom} (ID: $'personne.id), ` + 
            `j'ai ${personne.age} ans et j'habite et à ${personne.adresse.rue}, ${personne.adresse.ville}`
        )
    } else {
        console.log(
            `Bonjour je m'appelle ${personne.nom} et j'ai ${personne.age} ans. `
        )
    }
} 

const personneAvancee1: Personne = {
    id: 1,
    nom: "mamadou",
    age: 28,
    adresse: {
        rue: "11 rue de chemein vert",
        ville: "paris"
    }
}

const personneAvancee2: Personne = {
    id: 2,
    nom: "khaly",
    age: 33
} 

//call Fonctions 
affichagePersonneAvance(personneAvancee1)
affichagePersonneAvance(personneAvancee2)