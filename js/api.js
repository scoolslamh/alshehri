const API_URL = "https://script.google.com/macros/s/AKfycbyJVjyVegbV3cn6yzWd0lwBDRy22-e7FyjEfLHvznSmeENr3aeHl4ldymOGCdo5Abx7/exec";

// إرسال طلب تسجيل الدخول والتحقق من الصلاحيات
async function login(username, password) {
  const response = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "getSchools",
      username,
      password
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await response.json();
}

// إضافة مدرسة
async function addSchool(username, password, school) {
  const response = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "addSchool",
      username,
      password,
      school
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await response.json();
}

// تعديل مدرسة
async function updateSchool(username, password, school) {
  const response = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "updateSchool",
      username,
      password,
      school
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await response.json();
}

// حذف مدرسة
async function deleteSchool(username, password, id) {
  const response = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "deleteSchool",
      username,
      password,
      id
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await response.json();
}
