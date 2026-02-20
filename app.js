const map = L.map('map').setView([-19,29],6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
  maxZoom:19
}).addTo(map);

let markers=[];

function addMarker(ev){
  const m=L.marker([ev.lat,ev.lng])
    .addTo(map)
    .bindPopup(`<b>${ev.title}</b><br>${ev.location}`);
  markers.push(m);
}

function render(events){
  const box=document.getElementById("events");
  box.innerHTML="";
  events.forEach(ev=>{
    const d=document.createElement("div");
    d.className="event";
    d.innerHTML=`<h3>${ev.title}</h3>
                 <p>${ev.date}</p>
                 <p>${ev.location}</p>`;
    d.onclick=()=>map.setView([ev.lat,ev.lng],14);
    box.appendChild(d);
    addMarker(ev);
  });
}

fetch("events.json")
  .then(r=>r.json())
  .then(render);
