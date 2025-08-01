document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
      loginError.textContent = "⚠️ يرجى إدخال اسم المستخدم وكلمة المرور";
      loginError.style.display = "block";
      return;
    }

    try {
      const response = await fetch("https://script.google.com/macros/s/AKfycbyJVjyVegbV3cn6yzWd0lwBDRy22-e7FyjEfLHvznSmeENr3aeHl4ldymOGCdo5Abx7/exec", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "getSchools"
        }),
      });

      const data = await response.json();

      const found = data.schools.find(
        (s) => s["اسم المستخدم"] === username && s["كلمة المرور"] === password
      );

      if (!found) {
        loginError.textContent = "❌ اسم المستخدم أو كلمة المرور غير صحيحة";
        loginError.style.display = "block";
        return;
      }

      // ✅ تسجيل الدخول بنجاح
      sessionStorage.setItem("username", username);
      sessionStorage.setItem("schoolCode", found["الرقم الإحصائي"]);
      sessionStorage.setItem("schoolName", found["اسم المدرسة"]);
      sessionStorage.setItem("role", found["الدور"] || "viewer");

      window.location.href = "pages/dashboard.html";
    } catch (error) {
      console.error("Login Error:", error);
      loginError.textContent = "⚠️ حدث خطأ أثناء الاتصال بالخادم. حاول لاحقًا.";
      loginError.style.display = "block";
    }
  });
});
