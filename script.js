document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");

  // Ví dụ: kiểm tra giả lập
  if (username === "" || password === "") {
    errorMsg.textContent = "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.";
    return;
  }

  // Giả lập đăng nhập
  if (username === "admin" && password === "123") {
    // Chuyển sang trang chính hoặc làm gì đó
    window.location.href = "home.html";
  } else {
    errorMsg.textContent = "Tên đăng nhập hoặc mật khẩu không đúng.";
  }
});
