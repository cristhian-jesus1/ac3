

let filosofo = {
    titulo: 'Platón',
    descripcion: 'Filósofo griego', 
    imagen:
        'https://www.elsaltodiario.com/uploads/fotos/r2000/b4f00f31/Platon.jpg?v=63704837136% 202000w'
}; 


function createCard(filosofo){
    let card = document.createElement('div');
    card.classList = "card";

    let img = document.createElement('img');
    img.src = filosofo.imagen;

    let h2 = document.createElement('h2');
    h2.innerHTML = filosofo.titulo;

    let p = document.createElement('p');
    p.innerHTML = filosofo.descripcion;

    card.append(img,h2,p);
    // card.appendChild(h2);
    // card.appendChild(p); 


    document.getElementById('card').appendChild(card);
}
createCard(filosofo);


let filosofos = [
    {
        titulo: 'Aristóteles',
        descripcion: 'Filósofo griego',
        imagen: '"https://upload.wikimedia.org/wikipedia/commons/1/12/Aristotle_Altemps_Inv8575.jpg"'
    },
    {
        titulo: 'Sócrates',
        descripcion: 'Filósofo griego',
        imagen: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Socrate_du_Louvre.jpg'
    }, 
];

function createCards(filosofos) {
    let elementos = filosofos;
    for(elemento of elementos)
     {

    }
}