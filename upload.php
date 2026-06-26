<?php

header("Content-Type: application/json");

// Hanya menerima metode POST
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    echo json_encode([
        "status" => "error",
        "pesan" => "Metode request tidak diizinkan."
    ]);
    exit;
}

// Cek apakah file foto dikirim
if (!isset($_FILES["foto"])) {
    echo json_encode([
        "status" => "error",
        "pesan" => "File foto tidak ditemukan."
    ]);
    exit;
}

// Folder penyimpanan
$folder = "images/";

// Jika folder belum ada
if (!is_dir($folder)) {
    mkdir($folder, 0777, true);
}

$file = $_FILES["foto"];

// Cek error upload
if ($file["error"] !== UPLOAD_ERR_OK) {
    echo json_encode([
        "status" => "error",
        "pesan" => "Terjadi kesalahan saat upload file."
    ]);
    exit;
}

// Ambil informasi file
$namaAsli = $file["name"];
$tmp = $file["tmp_name"];
$ukuran = $file["size"];

$ext = strtolower(pathinfo($namaAsli, PATHINFO_EXTENSION));

// Validasi ekstensi
$izin = ["jpg", "jpeg", "png"];

if (!in_array($ext, $izin)) {

    echo json_encode([
        "status" => "error",
        "pesan" => "Format file harus JPG, JPEG atau PNG."
    ]);
    exit;
}

// Maksimal 2 MB
if ($ukuran > 2 * 1024 * 1024) {

    echo json_encode([
        "status" => "error",
        "pesan" => "Ukuran file maksimal 2 MB."
    ]);
    exit;
}

// Nama file baru agar tidak sama
$namaBaru = time() . "_" . uniqid() . "." . $ext;

$tujuan = $folder . $namaBaru;

// Simpan file
if (move_uploaded_file($tmp, $tujuan)) {

    echo json_encode([
        "status" => "success",
        "pesan" => "Upload berhasil",
        "foto" => $tujuan
    ]);

} else {

    echo json_encode([
        "status" => "error",
        "pesan" => "Upload gagal disimpan."
    ]);

}

?>