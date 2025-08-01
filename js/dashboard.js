// رابط السكربت الخاص بك
const API_URL = "https://script.google.com/macros/s/AKfycbyJVjyVegbV3cn6yzWd0lwBDRy22-e7FyjEfLHvznSmeENr3aeHl4ldymOGCdo5Abx7/exec";

const modal = document.getElementById("schoolModal");
const form = document.getElementById("schoolForm");
const tableBody = document.getElementById("schoolTableBody");
const addBtn = document.getElementById("addSchoolBtn");
const cancelBtn = document.getElementById("cancelModal");
const resetBtn = document.getElementById("resetForm");

let editingCode = null;
let originalValues = {};

// تحميل البيانات من Google Sheets
async function loadSchoolData() {
  try {
    const response = await fetch(API_URL + "?action=getSchools");
    const data = await response.json();
    tableBody.innerHTML = "";

    data.schools.forEach((school) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${school.code}</td>
        <td>${school.name}</td>
        <td>${school.principal}</td>
        <td>${school.coordinator}</td>
        <td>${school.guardName}</td>
        <td>${school.studentCount}</td>
        <td>${school.staffCount}</td>
        <td>${school.notes}</td>
        <td>
          <button class="editBtn">✏️ تعديل</button>
          <button class="deleteBtn">🗑 حذف</button>
        </td>
      `;

      row.querySelector(".editBtn").addEventListener("click", () => openEditForm(school));
      row.querySelector(".deleteBtn").addEventListener("click", () => deleteSchool(school.code, row));

      tableBody.appendChild(row);
    });
  } catch (err) {
    console.error("فشل تحميل البيانات:", err);
  }
}

// فتح نموذج الإضافة
addBtn.addEventListener("click", () => {
  editingCode = null;
  form.reset();
  originalValues = {};
  document.getElementById("modalTitle").textContent = "إضافة مدرسة";
  modal.classList.remove("hidden");
});

// إغلاق النموذج
cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// استعادة القيم القديمة عند التعديل
resetBtn.addEventListener("click", () => {
  for (const key in originalValues) {
    document.getElementById(key).value = originalValues[key] || "";
  }
});

// عند حفظ النموذج
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const school = {
    code: document.getElementById("schoolCode").value.trim(),
    name: document.getElementById("schoolName").value.trim(),
    principal: document.getElementById("principal").value.trim(),
    coordinator: document.getElementById("coordinator").value.trim(),
    guardName: document.getElementById("guardName").value.trim(),
    studentCount: document.getElementById("studentCount").value.trim(),
    staffCount: document.getElementById("staffCount").value.trim(),
    notes: document.getElementById("notes").value.trim()
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "saveSchool",
        school,
      }),
    });

    const result = await response.json();
    if (result.success) {
      modal.classList.add("hidden");
      loadSchoolData();
    } else {
      alert("فشل الحفظ: " + result.message);
    }
  } catch (error) {
    alert("خطأ في الاتصال بالخادم: " + error.message);
  }
});

// حذف مدرسة
async function deleteSchool(code, row) {
  if (!confirm("هل أنت متأكد من حذف هذه المدرسة؟")) return;
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "deleteSchool",
        code,
      }),
    });

    const result = await response.json();
    if (result.success) {
      row.remove();
    } else {
      alert("فشل الحذف: " + result.message);
    }
  } catch (error) {
    alert("خطأ أثناء الحذف: " + error.message);
  }
}

// فتح النموذج للتعديل
function openEditForm(school) {
  editingCode = school.code;
  originalValues = {
    schoolCode: school.code,
    schoolName: school.name,
    principal: school.principal,
    coordinator: school.coordinator,
    guardName: school.guardName,
    studentCount: school.studentCount,
    staffCount: school.staffCount,
    notes: school.notes
  };

  for (const key in originalValues) {
    document.getElementById(key).value = originalValues[key] || "";
  }

  document.getElementById("modalTitle").textC
