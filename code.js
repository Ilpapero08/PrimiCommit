let luoghiFirenze = [
  {
    nome: "Duomo di Firenze",
    latitudine: 43.7731,
    longitudine: 11.2560
  },
  {
    nome: "Ponte Vecchio",
    latitudine: 43.7680,
    longitudine: 11.2531
  },
  {
    nome: "Piazza della Signoria",
    latitudine: 43.7696,
    longitudine: 11.2558
  },
  {
    nome: "Palazzo Pitti",
    latitudine: 43.7636,
    longitudine: 11.2495
  },
  {
    nome: "Giardino di Boboli",
    latitudine: 43.7629,
    longitudine: 11.2486
  }
];

let map = L.map('map').setView([43.770722, 11.257595], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);


let container = document.getElementById("container");

for(let i=0; i<luoghiFirenze.length; i++){

    let divParte = document.createElement("div");
    divParte.classList.add("card");

    let h1 = document.createElement("h1");
    h1.innerText = luoghiFirenze[i].nome;

    let p2 = document.createElement("p");
    p2.innerText = luoghiFirenze[i].latitudine;

    let p3 = document.createElement("p");
    p3.innerText = luoghiFirenze[i].longitudine;

    divParte.appendChild(h1);
    divParte.appendChild(p2);
    divParte.appendChild(p3);

    container.appendChild(divParte);
}




