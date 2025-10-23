interface Employe { 
    nom:  string
    poste: string
}

interface Client {
    nom: string
    entreprise: string 
} 

type PersonnePro = Employe | Client 

export function afficherInfoProfessionnelle(p: PersonnePro): void {
    if("poste" in p) {
        console.log(`Employé: ${p.nom} travaille comme ${p.poste}.`)
    } else if ("entreprise" in p) {
        console.log(`Client: ${p.nom} est associé à a l'entreprise ${p.entreprise}`)
    } else {
        const _exhaustif: never = p as never
        throw new Error("Type non supporté: " + String(_exhaustif))
    }
} 

const employe1: Employe = {
    nom: "mamadou",
    poste: "developpeur full stack"
}

const client1: Client = {
    nom: "sow",
    entreprise: "MDS paris"
}
afficherInfoProfessionnelle(employe1);
afficherInfoProfessionnelle(client1);
