// --- LOGIKA REGISTRASI ---
const register = document.getElementById("register-button");

if (register) {
  register.addEventListener("click", function () {
    const username = document.getElementById("reg-username").value;
    const password = document.getElementById("reg-password").value;

    if (username === "" || password === "") {
      alert("Username dan password wajib diisi!");
      return;
    }

    if (localStorage.getItem(username)) {
      alert("Username sudah terdaftar!");
      return;
    }

    localStorage.setItem(username, password);
    localStorage.setItem("isLogin", "true");
    localStorage.setItem("loginUser", username);
    window.location.href = "../../index.html";
  });
}

// --- LOGIKA LOGIN ---
const login = document.getElementById("login-btn");

if (login) {
  login.addEventListener("click", function () {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    const storedPassword = localStorage.getItem(username);

    if (!storedPassword) {
      alert("Username tidak ditemukan");
      return;
    }

    if (storedPassword !== password) {
      alert("Password salah");
      return;
    }

    localStorage.setItem("isLogin", "true");
    localStorage.setItem("loginUser", username);
    window.location.href = "../../index.html";
  });
}