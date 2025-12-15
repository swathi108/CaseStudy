let leads = [];
let editId = null;
let chartVisible = false;
let chart;

function logout() {
  localStorage.removeItem("login");
  window.location.href = "login.html";
}

function addLead() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const status = document.getElementById("status").value;

  if (!name || !email) return;

  leads.push({
    id: Date.now(),
    name,
    email,
    status
  });

  renderLeads();
  updateStats();
  if (chartVisible) updateChart();
}

function renderLeads(filtered = leads) {
  const list = document.getElementById("leadList");
  list.innerHTML = "";

  filtered.forEach(l => {
    const div = document.createElement("div");
    div.className = "lead";
    div.innerHTML = `
      <input value="${l.name}" disabled>
      <input value="${l.email}" disabled>
      <span class="badge ${l.status}">${l.status}</span>
      <button onclick="openModal(${l.id})">Edit</button>
      <button onclick="deleteLead(${l.id})">Delete</button>
    `;
    list.appendChild(div);
  });
}

function deleteLead(id) {
  leads = leads.filter(l => l.id !== id);
  renderLeads();
  updateStats();
  if (chartVisible) updateChart();
}

function updateStats() {
  totalLeads.innerText = leads.length;
  newCount.innerText = leads.filter(l => l.status === "new").length;
  contactedCount.innerText = leads.filter(l => l.status === "contacted").length;
  convertedCount.innerText = leads.filter(l => l.status === "converted").length;
}

function searchLeads() {
  const q = search.value.toLowerCase();
  renderLeads(leads.filter(l =>
    l.name.toLowerCase().includes(q) ||
    l.email.toLowerCase().includes(q)
  ));
}

/* ---------- BAR CHART LOGIC ---------- */

function toggleChart() {
  chartVisible = !chartVisible;
  document.getElementById("chartBox").style.display =
    chartVisible ? "block" : "none";

  if (chartVisible) updateChart();
}

function updateChart() {
  const data = [
    leads.filter(l => l.status === "new").length,
    leads.filter(l => l.status === "contacted").length,
    leads.filter(l => l.status === "converted").length
  ];

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("leadChart"), {
    type: "bar",
    data: {
      labels: ["New", "Contacted", "Converted"],
      datasets: [{
        label: "Leads Count",
        data: data
      }]
    },
    options: {
      responsive: true,
      animation: {
        duration: 800
      }
    }
  });
}

/* ---------- MODAL ---------- */

function openModal(id) {
  editId = id;
  const lead = leads.find(l => l.id === id);
  editName.value = lead.name;
  editEmail.value = lead.email;
  editStatus.value = lead.status;
  modal.style.display = "flex";
}

function saveEdit() {
  const lead = leads.find(l => l.id === editId);
  lead.name = editName.value;
  lead.email = editEmail.value;
  lead.status = editStatus.value;
  closeModal();
  renderLeads();
  updateStats();
  if (chartVisible) updateChart();
}

function closeModal() {
  modal.style.display = "none";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

