AOS.init();
window.onload = () => {
  gsap.to("#loader", {opacity:0,duration:1,delay:1,onComplete:()=>document.getElementById("loader").style.display="none"});
  loadDesigns();
};

function loadDesigns(){
  const designs = JSON.parse(localStorage.getItem("designs"))||[];
  const featuredGrid = document.getElementById("featuredGrid");
  const designGrid = document.getElementById("designGrid");

  featuredGrid.innerHTML = "";
  designGrid.innerHTML = "";

  designs.slice(0,3).forEach(d=>featuredGrid.appendChild(createCard(d)));
  designs.forEach(d=>designGrid.appendChild(createCard(d)));
}

function createCard(d){
  const div=document.createElement("div");
  div.className="design-card";
  div.innerHTML=`<img src="${d.img}" alt="">
                 <h4>${d.title}</h4>
                 <p>${d.category}</p>`;
  div.onclick=()=>openPreview(d);
  return div;
}

/* Preview Modal */
function openPreview(d){
  const m=document.getElementById("previewModal");
  document.getElementById("previewImg").src=d.img;
  document.getElementById("previewTitle").innerText=d.title;
  document.getElementById("previewDesc").innerText=d.desc;
  m.style.display="flex";
}
function closePreview(){document.getElementById("previewModal").style.display="none";}

/* Search */
document.getElementById("searchBox").addEventListener("input",e=>{
  const val=e.target.value.toLowerCase();
  const designs=JSON.parse(localStorage.getItem("designs"))||[];
  const grid=document.getElementById("designGrid");
  grid.innerHTML="";
  designs.filter(d=>d.title.toLowerCase().includes(val))
         .forEach(d=>grid.appendChild(createCard(d)));
});

/* Screenshot prevention */
document.addEventListener('keydown',e=>{
  if(e.key==='PrintScreen'){alert("Screenshot disabled!");e.preventDefault();}
});
document.addEventListener('contextmenu',e=>e.preventDefault());
