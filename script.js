// 1. Data stored in an array of objects
let products = [
  { id: 1, name: "Straw Hat Keychain", price: 3.5, category: "Keychain" },
  { id: 2, name: "Gojo Satoru Figure", price: 29.99, category: "Figure" },
  { id: 3, name: "Demon Slayer Poster", price: 7.0, category: "Poster" }
];

let editIndex = -1; // -1 means we are not editing

const $ = id => document.getElementById(id);

// 1. LOAD: show the array in the table
function loadTable() {
  const body = $("tableBody");
  body.innerHTML = "";
  if (products.length === 0) {
    body.innerHTML = '<tr><td colspan="5" class="empty">No products yet. Add one above.</td></tr>';
    return;
  }
  products.forEach((p, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + p.id + "</td><td></td><td>$" + p.price.toFixed(2) + "</td><td>" + p.category + "</td>" +
      '<td class="act"><button onclick="editProduct(' + i + ')">Edit</button>' +
      '<button class="del" onclick="deleteProduct(' + i + ')">Delete</button></td>';
    tr.children[1].textContent = p.name;
    body.appendChild(tr);
  });
}

// Read and check the form
function readForm() {
  const id = parseInt($("productId").value);
  const name = $("name").value.trim();
  const price = parseFloat($("price").value);
  const category = $("category").value;
  if (!id || !name || !(price > 0) || !category) {
    $("error").textContent = "Please fill in every field (price must be more than 0).";
    return null;
  }
  const duplicate = products.some((p, i) => p.id === id && i !== editIndex);
  if (duplicate) {
    $("error").textContent = "Product ID " + id + " already exists.";
    return null;
  }
  $("error").textContent = "";
  return { id, name, price, category };
}

// 2. ADD
function addProduct() {
  const product = readForm();
  if (!product) return;
  products.push(product);
  resetForm();
  loadTable();
}

// 3. EDIT: copy the row into the form
function editProduct(index) {
  const p = products[index];
  editIndex = index;
  $("productId").value = p.id;
  $("name").value = p.name;
  $("price").value = p.price;
  $("category").value = p.category;
  $("addBtn").style.display = "none";
  $("updateBtn").style.display = "inline-block";
  $("cancelBtn").style.display = "inline-block";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 4. UPDATE (asks before saving)
function updateProduct() {
  const product = readForm();
  if (!product) return;
  if (confirm("Are you sure you want to update?")) {
    products[editIndex] = product;
    resetForm();
    loadTable();
  }
}

// 5. DELETE
function deleteProduct(index) {
  products.splice(index, 1);
  if (editIndex === index) resetForm();
  loadTable();
}

function resetForm() {
  editIndex = -1;
  ["productId", "name", "price", "category"].forEach(id => $(id).value = "");
  $("error").textContent = "";
  $("addBtn").style.display = "inline-block";
  $("updateBtn").style.display = "none";
  $("cancelBtn").style.display = "none";
}

loadTable();
