document.getElementById("loginBtn").onclick = () => {
  const u = username.value;
  const p = password.value;

  if (u === "admin" && p === "admin123") {
    localStorage.setItem("login", "true");
    window.location.href = "index.html";
  } else {
    document.getElementById("error-msg").innerText = "Invalid login";
  }
};
