
// Mengambil elemen tombol menu
const menuBtn = document.getElementById("menuBtn");

// Mengambil daftar navigasi
const navLinks = document.querySelector(".nav-links");

// Memeriksa apakah elemen tersedia
if (menuBtn && navLinks) {

    // Ketika tombol diklik
    menuBtn.addEventListener("click", function() {

        // Menampilkan atau menyembunyikan menu
        navLinks.classList.toggle("show");

        // Mengubah ikon tombol
        if (navLinks.classList.contains("show")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }

    });

}

// Pesan di console browser
console.log("Welcome to Steve's Personal Website!");
