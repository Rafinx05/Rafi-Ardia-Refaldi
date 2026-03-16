// Menampilkan Tanggal Hari Ini
const dateElement = document.getElementById('date-display');
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
dateElement.innerHTML = new Date().toLocaleDateString('id-ID', options);

const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Fungsi menambah tugas
function addTask() {
    if (input.value.trim() === "") return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${input.value}</span>
        <button class="delete-btn">HAPUS</button>
    `;

    // Klik tombol hapus
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.style.opacity = '0';
        setTimeout(() => li.remove(), 300);
    });

    todoList.appendChild(li);
    input.value = "";
}

// Klik tombol tambah
addBtn.addEventListener('click', addTask);

// Tekan Enter untuk menambah
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});