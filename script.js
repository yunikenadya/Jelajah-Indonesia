// Mengatur tanggal minimal pemesanan
const tanggalInput = document.getElementById("tanggal");
const hariIni = new Date();
const tahun = hariIni.getFullYear();
const bulan = String(hariIni.getMonth() + 1).padStart(2, "0");
const tanggal = String(hariIni.getDate()).padStart(2, "0");
tanggalInput.min = `${tahun}-${bulan}-${tanggal}`;

// Proses transaksi
document.getElementById("bookingForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const ambil = (id) => document.getElementById(id);
    const tampil = (id, isi) => { ambil(id).innerHTML = isi; };

    // Mengambil data dari formulir
    const nama = ambil("nama").value;
    const email = ambil("email").value;
    const telepon = ambil("telepon").value;
    const wisataSelect = ambil("wisataSelect");
    const hotelSelect = ambil("hotelSelect");
    const hargaWisata = Number(wisataSelect.value);
    const hargaHotel = Number(hotelSelect.value);
    const namaWisata = wisataSelect.options[wisataSelect.selectedIndex].text;
    const namaHotel = hotelSelect.options[hotelSelect.selectedIndex].text;
    const tanggalKunjungan = ambil("tanggal").value;
    const jumlah = Number(ambil("jumlah").value);
    const malam = Number(ambil("malam").value);

    // Validasi
    if (!nama || !email || !telepon || !hargaWisata || !hargaHotel ||
        !tanggalKunjungan || jumlah < 1 || malam < 1) {
        alert("Mohon lengkapi semua data pemesanan!");
        return;
    }

    // Perhitungan transaksi
    const totalWisata = hargaWisata * jumlah;
    const totalHotel = hargaHotel * malam;
    const totalPembayaran = totalWisata + totalHotel;

    // Menampilkan ringkasan transaksi
    tampil("detailNama", "<b>Nama:</b> " + nama);
    tampil("detailEmail", "<b>Email:</b> " + email);
    tampil("detailTelepon", "<b>Telepon:</b> " + telepon);
    tampil("detailWisata", "<b>Destinasi:</b> " + namaWisata);
    tampil("detailHotel", "<b>Hotel:</b> " + namaHotel);
    tampil("detailTanggal", "<b>Tanggal Kunjungan:</b> " + tanggalKunjungan);
    tampil("detailJumlah", "<b>Jumlah Pengunjung:</b> " + jumlah + " orang");
    tampil("detailMalam", "<b>Lama Menginap:</b> " + malam + " malam");
    tampil("detailHargaWisata", "Biaya Wisata: Rp" + totalWisata.toLocaleString("id-ID"));
    tampil("detailHargaHotel", "Biaya Hotel: Rp" + totalHotel.toLocaleString("id-ID"));
    tampil("total", "TOTAL PEMBAYARAN: Rp" + totalPembayaran.toLocaleString("id-ID"));

    const hasil = ambil("hasil");
    hasil.style.display = "block";
    hasil.scrollIntoView({ behavior: "smooth", block: "center" });
});
