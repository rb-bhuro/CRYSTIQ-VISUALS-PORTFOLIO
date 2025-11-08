let categories = JSON.parse(localStorage.getItem("categories")) || ["Logo", "Banner", "Thumbnail"];
let designs = JSON.parse(localStorage.getItem("designs")) || [];
let editIndex = null, editCategoryIndex = null;

function login() {
  const pass = document.getElementById("adminPassword").value;
  if (pass === "admin123") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").classList.remove("hidden");
    renderAll();
    gsap.from(".sidebar", {x: -200, opacity: 0, duration: 1});
  } else alert("Wrong password!");
}

function logout() { location.reload(); }

function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".sidebar li").forEach(l => l.classList.remove("active"));
  event.target.classList.add("active");
}

/* RENDER FUNCTIONS */
function renderAll() {
  renderCategories();
  renderDesigns();
}

function renderCategories() {
  const container = document.getElementById("categoryList");
  container.innerHTML = "";
  categories.forEach((cat, i) => {
    const div = document.createElement("div");
    div.className = "category-item";
    div.innerHTML = `
      <span>${cat}</span>
      <div>
        <button class="edit" onclick="editCategory(${i})">Edit</button>
        <button class="delete" onclick="deleteCategory(${i})">Delete</button>
      </div>`;
    container.appendChild(div);
  });
  populateCategorySelect();
}

function renderDesigns() {
  const grid = document.getElementById("designGrid");
  grid.innerHTML = "";
  designs.forEach((d, i) => {
    const div = document.createElement("div");
    div.className = "design-card";
    div.innerHTML = `
      <img src="${d.img}" alt="">
      <h4>${d.title}</h4>
      <p>${d.category}</p>
      <button class="edit" onclick="editDesign(${i})">Edit</button>
      <button class="delete" onclick="deleteDesign(${i})">Delete</button>`;
    grid.appendChild(div);
  });
}

/* CATEGORY FUNCTIONS */
function openCategoryModal() {
  editCategoryIndex = null;
  document.getElementById("categoryModalTitle").innerText = "Add Category";
  document.getElementById("categoryName").value = "";
  document.getElementById("categoryModal").style.display = "flex";
}
function saveCategory() {
  const name = document.getElementById("categoryName").value.trim();
  if (!name) return alert("Enter category name!");
  if (editCategoryIndex !== null) categories[editCategoryIndex] = name;
  else categories.push(name);
  saveData();
  closeModal("categoryModal");
  renderCategories();
}
function editCategory(i) {
  editCategoryIndex = i;
  document.getElementById("categoryName").value = categories[i];
  document.getElementById("categoryModalTitle").innerText = "Edit Category";
  document.getElementById("categoryModal").style.display = "flex";
}
function deleteCategory(i) {
  if (confirm("Delete this category?")) {
    categories.splice(i,1);
    saveData();
    renderCategories();
  }
}

/* DESIGN FUNCTIONS */
function openDesignModal() {
  editIndex = null;
  document.getElementById("designModalTitle").innerText = "Add Design";
  document.getElementById("designTitle").value = "";
  document.getElementById("designDesc").value = "";
  document.getElementById("designImageURL").value = "";
  document.getElementById("designModal").style.display = "flex";
}
function editDesign(i) {
  editIndex = i;
  const d = designs[i];
  document.getElementById("designModalTitle").innerText = "Edit Design";
  document.getElementById("designTitle").value = d.title;
  document.getElementById("designDesc").value = d.desc;
  document.getElementById("designImageURL").value = d.img;
  document.getElementById("designModal").style.display = "flex";
}
function saveDesign() {
  const title = document.getElementById("designTitle").value.trim();
  const desc = document.getElementById("designDesc").value.trim();
  const cat = document.getElementById("designCategory").value;
  const url = document.getElementById("designImageURL").value.trim();
  const file = document.getElementById("designFile").files[0];

  if (!title || !desc) return alert("Please fill all fields");

  if (file) {
    const reader = new FileReader();
    reader.onload = e => saveDesignData(title, desc, cat, e.target.result);
    reader.readAsDataURL(file);
  } else saveDesignData(title, desc, cat, url);
}

function saveDesignData(title, desc, cat, img) {
  if (editIndex !== null) designs[editIndex] = { title, desc, category: cat, img };
  else designs.push({ title, desc, category: cat, img });
  saveData();
  closeModal("designModal");
  renderDesigns();
}

function deleteDesign(i) {
  if (confirm("Delete this design?")) {
    designs.splice(i, 1);
    saveData();
    renderDesigns();
  }
}

/* HELPERS */
function populateCategorySelect() {
  const sel = document.getElementById("designCategory");
  sel.innerHTML = "";
  categories.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    sel.appendChild(opt);
  });
}
function closeModal(id) { document.getElementById(id).style.display = "none"; }
function saveData() {
  localStorage.setItem("categories", JSON.stringify(categories));
  localStorage.setItem("designs", JSON.stringify(designs));
}
