// تحميل الهيدر والفوتر تلقائيًا
window.addEventListener("DOMContentLoaded", () => {
  fetch("../components/header.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("header-placeholder").innerHTML = data;
      // تفعيل زر تسجيل الخروج إذا وجد
      const logout = document.getElementById("logoutBtn");
      if (logout) {
        logout.addEventListener("click", () => {
          window.location.href = "../index.html";
        });
      }
    });

  fetch("../components/footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer-placeholder").innerHTML = data;
    });
});
