"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function encryptFile() {
    return __awaiter(this, void 0, void 0, function* () {
        const fileInput = document.getElementById('fileInput');
        const passwordInput = document.getElementById('password');
        const password = passwordInput.value;
        if (!fileInput.files || fileInput.files.length === 0 || !password) {
            alert("Please select files and enter an encryption key.");
            return;
        }
        // THE LOOP: Processes every file selected
        Array.from(fileInput.files).forEach(file => {
            const reader = new FileReader();
            reader.onload = () => {
                const fileData = reader.result;
                // Encrypt current file
                const encrypted = CryptoJS.AES.encrypt(fileData, password).toString();
                console.log("Encryption Complete for:", file.name);
                uploadEncryptedData(encrypted, file.name);
            };
            reader.readAsDataURL(file);
        });
    });
}
// RESTORED: This function was missing, causing your error
function uploadEncryptedData(encryptedData, fileName) {
    const formData = new FormData();
    formData.append("encrypted_contents", encryptedData);
    formData.append("filename", fileName);
    fetch("upload.php", {
        method: "POST",
        body: formData
    })
        .then(response => response.text())
        .then(data => {
        console.log("Upload Success:", fileName);
    })
        .catch(error => console.error("Upload Error:", error));
}
