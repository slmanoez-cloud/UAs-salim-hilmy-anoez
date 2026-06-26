$(document).ready(function () {

    let fotoPreview = "";

    // ===============================
    // Preview Foto
    // ===============================
    $("#foto").change(function () {

        $("#errFoto").text("");

        let file = this.files[0];

        if (!file) return;

        let ext = file.name.split(".").pop().toLowerCase();

        if (ext != "jpg" && ext != "jpeg" && ext != "png") {
            $("#errFoto").text("Format file harus JPG, JPEG atau PNG");
            $("#preview").hide();
            $(this).val("");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            $("#errFoto").text("Ukuran maksimal 2 MB");
            $("#preview").hide();
            $(this).val("");
            return;
        }

        let reader = new FileReader();

        reader.onload = function (e) {

            fotoPreview = e.target.result;

            $("#preview")
                .attr("src", fotoPreview)
                .fadeIn();

        };

        reader.readAsDataURL(file);

    });


    // ===============================
    // Submit Form
    // ===============================
    $("#formPendaftaran").submit(function (e) {

        e.preventDefault();

        $(".error").text("");

        let valid = true;

        let nim = $("#nim").val().trim();
        let nama = $("#nama").val().trim();
        let email = $("#email").val().trim();
        let hp = $("#hp").val().trim();
        let jk = $("input[name='jk']:checked").val();
        let prodi = $("#prodi").val();
        let alamat = $("#alamat").val().trim();

        let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nim == "") {
            $("#errNim").text("NIM wajib diisi");
            valid = false;
        } else if (!$.isNumeric(nim)) {
            $("#errNim").text("NIM harus berupa angka");
            valid = false;
        } else if (nim.length < 8) {
            $("#errNim").text("Minimal 8 digit");
            valid = false;
        }

        if (nama == "") {
            $("#errNama").text("Nama wajib diisi");
            valid = false;
        } else if (nama.length < 5) {
            $("#errNama").text("Minimal 5 karakter");
            valid = false;
        }

        if (email == "") {
            $("#errEmail").text("Email wajib diisi");
            valid = false;
        } else if (!regexEmail.test(email)) {
            $("#errEmail").text("Email tidak valid");
            valid = false;
        }

        if (hp == "") {
            $("#errHp").text("Nomor HP wajib diisi");
            valid = false;
        } else if (!$.isNumeric(hp)) {
            $("#errHp").text("Nomor HP harus berupa angka");
            valid = false;
        } else if (hp.length < 10) {
            $("#errHp").text("Minimal 10 digit");
            valid = false;
        }

        if (!jk) {
            $("#errJk").text("Pilih jenis kelamin");
            valid = false;
        }

        if (prodi == "") {
            $("#errProdi").text("Pilih program studi");
            valid = false;
        }

        if (alamat == "") {
            $("#errAlamat").text("Alamat wajib diisi");
            valid = false;
        } else if (alamat.length < 10) {
            $("#errAlamat").text("Alamat minimal 10 karakter");
            valid = false;
        }

        if ($("#foto").val() == "") {
            $("#errFoto").text("Pas foto wajib diupload");
            valid = false;
        }

        if (!valid) {
            return;
        }

        // FormData untuk upload
        let formData = new FormData(this);
                $.ajax({

            url: "upload.php",
            type: "POST",
            data: formData,
            processData: false,
            contentType: false,
            dataType: "json",

            success: function (hasil) {

                if (hasil.status == "success") {

                    // Isi Card
                    $("#cNim").text(nim);
                    $("#cNama").text(nama);
                    $("#cEmail").text(email);
                    $("#cHp").text(hp);
                    $("#cJk").text(jk);
                    $("#cProdi").text(prodi);
                    $("#cAlamat").text(alamat);

                    // Foto hasil upload
                    $("#fotoCard").attr("src", hasil.foto);

                    // Animasi
                    $("#formContainer").slideUp(500, function () {

                        $("#cardData").fadeIn(500);

                    });

                } else {

                    alert(hasil.pesan);

                }

            },

            error: function (xhr, status, error) {

                console.log(xhr.responseText);

                alert("Upload gagal.\nSilakan cek Console (F12).");

            }

        });

    });

    // ===============================
// Reset Form
// ===============================
$("#formPendaftaran").on("reset", function () {

    // Hapus semua pesan error
    $(".error").text("");

    // Hilangkan preview foto
    $("#preview").hide();
    $("#preview").attr("src", "");

    // Kosongkan foto card
    $("#fotoCard").attr("src", "");

});

    // ===============================
    // Tombol Edit
    // ===============================
    $("#editBtn").click(function () {

        $("#cardData").fadeOut(300, function () {

            $("#formContainer").slideDown(300);

        });

    });

});