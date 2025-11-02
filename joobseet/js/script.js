document.addEventListener("DOMContentLoaded", function () {
  setTimeout(() => {
    const sidebar = document.getElementById("sidebar");
    const content = document.getElementById("content");
    const toggleBtn = document.getElementById("toggleBtn");

    if (sidebar && content && toggleBtn) {
      // Force collapse sidebar
      sidebar.classList.add("collapsed");
      content.classList.add("collapsed");

      const icon = toggleBtn.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-ellipsis-v");
      }

      if (window.innerWidth > 768) {
        sidebar.classList.add("collapsed");
        content.classList.add("collapsed");
        if (icon) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-ellipsis-v");
        }
      }
    }
  }, 100);
});

document.addEventListener("DOMContentLoaded", function () {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("toggleBtn");
  const content = document.getElementById("content");
  const menuItems = document.querySelectorAll(".menu-item");
  const themeToggle = document.getElementById("themeToggle");
  const lightModeBtn = document.getElementById("lightModeBtn");
  const darkModeBtn = document.getElementById("darkModeBtn");
  const body = document.body;

  // Toggle sidebar
  toggleBtn.addEventListener("click", function () {
    sidebar.classList.toggle("collapsed");
    content.classList.toggle("collapsed");

    // Ubah ikon toggle
    const icon = toggleBtn.querySelector("i");
    if (sidebar.classList.contains("collapsed")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-ellipsis-v");
    } else {
      icon.classList.remove("fa-ellipsis-v");
      icon.classList.add("fa-bars");
    }
  });

  // Navigasi menu
  menuItems.forEach((item) => {
    item.addEventListener("click", function () {
      // Hapus kelas active dari semua item
      menuItems.forEach((i) => i.classList.remove("active"));

      // Tambahkan kelas active ke item yang diklik
      this.classList.add("active");

      // Tampilkan konten yang sesuai
      const target = this.getAttribute("data-target");
      if (target) {
        document.querySelectorAll(".content-section").forEach((section) => {
          section.style.display = "none";
        });
        document.getElementById(target).style.display = "block";
      }
    });
  });

  // Fungsi untuk mengubah tema
  function setTheme(theme) {
    if (theme === "light") {
      body.setAttribute("data-theme", "light");
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      localStorage.setItem("theme", "light");
    } else {
      body.removeAttribute("data-theme");
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      localStorage.setItem("theme", "dark");
    }
  }

  // Toggle tema
  themeToggle.addEventListener("click", function () {
    const currentTheme = body.getAttribute("data-theme");
    if (currentTheme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  });

  // Tombol light mode
  lightModeBtn.addEventListener("click", function () {
    setTheme("dark");
  });

  // Tombol dark mode
  darkModeBtn.addEventListener("click", function () {
    setTheme("light");
  });

  // Muat preferensi tema yang disimpan
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    setTheme("light");
  } else {
    setTheme("dark");
  }

  // Deteksi preferensi sistem
  if (!savedTheme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setTheme("light");
  }

  // Responsif untuk perangkat mobile
  function handleResize() {
    if (window.innerWidth <= 768) {
      sidebar.classList.add("collapsed");
      content.classList.add("collapsed");
      toggleBtn.querySelector("i").classList.remove("fa-bars");
      toggleBtn.querySelector("i").classList.add("fa-ellipsis-v");
    } else {
      sidebar.classList.remove("collapsed");
      content.classList.remove("collapsed");
      toggleBtn.querySelector("i").classList.remove("fa-ellipsis-v");
      toggleBtn.querySelector("i").classList.add("fa-bars");
    }
  }

  window.addEventListener("resize", handleResize);
  handleResize(); // Panggil saat pertama kali dimuat
});
