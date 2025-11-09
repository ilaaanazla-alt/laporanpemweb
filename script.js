// Fungsi klik subjudul (h3)
function toggleContent(element) {
    let konten = element.nextElementSibling;
    let konfirmasi = confirm("Apakah konten ingin disembunyikan?");
    if (konfirmasi) {
        konten.style.display = (konten.style.display === "none") ? "block" : "none";
    }
}

// Fungsi ganti mode tampilan
function toggleMode() {
    document.body.classList.toggle("berantakan");
}
