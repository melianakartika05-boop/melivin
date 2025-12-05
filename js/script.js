/**
 * Fungsi untuk berpindah halaman (Menampilkan/Menyembunyikan Section)
 * @param {string} pageId - ID dari main tag yang ingin ditampilkan ('home' atau 'team')
 * @param {string} sectionId - (Opsional) ID section untuk di-scroll (misal 'about')
 */
function showPage(pageId, sectionId = null) {
    const homePage = document.getElementById('home-page');
    const teamPage = document.getElementById('team-page');
    
    // Cegah error jika elemen tidak ditemukan
    if (!homePage || !teamPage) return;

    // LOGIKA PINDAH HALAMAN
    if (pageId === 'home') {
        homePage.style.display = 'block'; // Munculkan Home
        teamPage.style.display = 'none';  // Sembunyikan Team
        
        // Scroll ke section tertentu jika ada (misal: features/about)
        if (sectionId) {
            setTimeout(() => {
                const section = document.getElementById(sectionId);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            // Scroll ke paling atas jika hanya klik "Beranda"
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

    } else if (pageId === 'team') {
        // Logika Tampilan Tim
        homePage.style.display = 'none';  // Sembunyikan Home
        teamPage.style.display = 'block'; // Munculkan Team
        
        // Scroll ke paling atas agar user melihat judul halaman tim
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Tutup menu hamburger otomatis (jika di tampilan HP)
    const navLinks = document.getElementById('navLinks');
    if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
}

/**
 * Fungsi untuk Membuka/Tutup Menu Hamburger di HP
 */
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}