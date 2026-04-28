// ===== ACCOUNT PAGE LOGIC =====
document.addEventListener("DOMContentLoaded", function () {

  console.log("ACCOUNT JS LOADED 🚀");

  // Get user
  const user = JSON.parse(localStorage.getItem("lioraUser"));

  const popup = document.getElementById("login-popup");
  const btn = document.getElementById("go-login-btn");

  // ================= PROTECTION =================
  if (!user) {
    if (popup) {
      popup.style.display = "flex";

      if (btn) {
        btn.addEventListener("click", () => {
          window.location.href = "login-register.html";
        });
      }
    }

    // STOP everything else
    return;
  }

  // ================= SHOW USER DATA =================
  const dashboardTitle = document.querySelector("#dashboard .tab__header");

  if (dashboardTitle) {
    dashboardTitle.textContent = "Hello " + user.username + " 🌸";
  }

  // ================= TAB SWITCHING =================
  const tabs = document.querySelectorAll(".account__tab");
  const contents = document.querySelectorAll(".tab__content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      tabs.forEach(t => t.classList.remove("active-tab"));
      contents.forEach(c => c.classList.remove("active-tab"));

      tab.classList.add("active-tab");

      const target = tab.getAttribute("data-target");

      if (target) {
        const section = document.querySelector(target);
        if (section) section.classList.add("active-tab");
      }
    });
  });

  // ================= LOGOUT =================
  const logoutBtn = Array.from(tabs).find(tab =>
    tab.textContent.toLowerCase().includes("logout")
  );

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("lioraUser");
      alert("👋 Logged out successfully!");
      window.location.href = "login-register.html";
    });
  }

  // ================= UPDATE PROFILE =================
  const profileForm = document.querySelector("#update-profile form");

  if (profileForm) {
    profileForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = profileForm.querySelector('input[placeholder="Username"]').value;
      const email = profileForm.querySelector('input[type="email"]').value;

      if (!username || !email) {
        alert("⚠️ Fill all fields");
        return;
      }

      const updatedUser = { username, email };
      localStorage.setItem("lioraUser", JSON.stringify(updatedUser));

      alert("✅ Profile updated!");

      const title = document.querySelector("#dashboard .tab__header");
      if (title) {
        title.textContent = "Hello " + username + " 🌸";
      }
    });
  }

  // ================= CHANGE PASSWORD =================
  const passwordForm = document.querySelector("#change-password form");

  if (passwordForm) {
    passwordForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const passwords = passwordForm.querySelectorAll('input[type="password"]');
      const newPass = passwords[1].value;
      const confirmPass = passwords[2].value;

      if (newPass.length < 6) {
        alert("🔒 Password too short!");
        return;
      }

      if (newPass !== confirmPass) {
        alert("❌ Passwords do not match!");
        return;
      }

      alert("🔐 Password updated (demo only)");
    });
  }

});
