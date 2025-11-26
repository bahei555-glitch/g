// ملف البيانات للمشروع

// 🟡 بيانات المدير
const adminUser = "admin";
const adminPass = "1234";

// دالة تسجيل دخول المدير
function loginAdmin(username, password) {
    if(username === adminUser && password === adminPass){
        localStorage.setItem("loggedAdmin", "yes");
        return true;
    }
    return false;
}

// دالة التحقق من وصول المدير للصفحات
function checkAdminLogin() {
    if(localStorage.getItem("loggedAdmin") !== "yes"){
        alert("يجب أن تكون مدير لتصل لهذه الصفحة");
        window.location.href = "admin-login.html";
    }
}

// 🟡 بيانات الموظفين
let employees = JSON.parse(localStorage.getItem("employees") || "[]");

// دالة إضافة موظف جديد
function addEmployee(name, username, password){
    employees.push({name, username, password});
    localStorage.setItem("employees", JSON.stringify(employees));
}

// دالة تسجيل دخول الموظف
function loginEmployee(username, password){
    const emp = employees.find(e => e.username === username && e.password === password);
    if(emp){
        localStorage.setItem("currentEmployee", username);
        return true;
    }
    return false;
}

// دالة التحقق من وصول الموظف للصفحات
function checkEmployeeLogin(){
    if(!localStorage.getItem("currentEmployee")){
        alert("يجب تسجيل الدخول للموظف");
        window.location.href = "employee-login.html";
    }
}
