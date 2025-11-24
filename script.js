const menu = ["Про гурт", "Концерти", "Галерея", "Контакти"];

const liMenu = document.getElementById("MenuList");

if (liMenu) {
  menu.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    liMenu.appendChild(li);
  });
}

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const openPopupButtons = document.querySelectorAll(".openPopup");

// Додаємо обробник подій для кожної кнопки
openPopupButtons.forEach((button) => {
  button.addEventListener("click", () => {
    popup.style.display = "flex"; // Відкриваємо попап тільки при натисканні кнопки
  });
});

// Закриття попапу при натисканні на кнопку "Закрити"
if (closePopup) {
  closePopup.addEventListener("click", () => {
    popup.style.display = "none"; // Ховаємо попап
  });
}

// Закриття попапу при кліку на фон
window.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none"; // Ховаємо попап
  }
});

// --- Валідація форми ---
document.getElementById("ticketForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const ticket = document.getElementById("ticketType").value;

  if (!name || !email || !ticket) {
    alert("Будь ласка, заповніть усі поля.");
    return;
  }

  alert("Квиток успішно замовлено!");
  popup.style.display = "none";
});

// --- ВАЛІДАЦІЯ ФОРМИ ---
document.getElementById("mainForm").addEventListener("submit", function (e) {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    e.preventDefault();
    alert("Будь ласка, заповніть всі поля!");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  popup.style.display = "none"; // Переконайтеся, що попап прихований при завантаженні
});
