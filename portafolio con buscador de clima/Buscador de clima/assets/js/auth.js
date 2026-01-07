function registerUser() {
  const username = document.getElementById("user").value;
  const password = document.getElementById("pass").value;

  if (localStorage.getItem(username)) {
    alert("Usuario ya existe");
    return;
  }
  localStorage.setItem(username, password);
  alert("Registro exitoso");
}

function loginUser() {
  const username = document.getElementById("userLogin").value;
  const password = document.getElementById("passLogin").value;

  const storedPassword = localStorage.getItem(username);
  if (storedPassword === password) {
    alert("Ingreso exitoso");
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}