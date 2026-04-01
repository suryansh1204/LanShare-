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
function downloadAndDecrypt(fileName) {
    return __awaiter(this, void 0, void 0, function* () {
        const passwordInput = document.getElementById('decryptPass');
        const password = passwordInput.value;
        if (!password) {
            alert("Enter the secret key to unlock this file.");
            return;
        }
        // 1. Fetch the encrypted file from the server
        const response = yield fetch(`uploads/${fileName}`);
        const encryptedData = yield response.text();
        try {
            // 2. Decrypt the data
            const bytes = CryptoJS.AES.decrypt(encryptedData, password);
            const originalData = bytes.toString(CryptoJS.enc.Utf8);
            if (!originalData)
                throw new Error("Wrong password");
            // 3. Trigger a download of the restored file
            const link = document.createElement('a');
            link.href = originalData; // The original DataURL
            link.download = fileName.replace('.enc', ''); // Remove the .enc tag
            link.click();
            alert("File decrypted and downloaded successfully!");
        }
        catch (e) {
            alert("Decryption failed. Incorrect secret key?");
        }
    });
}
window.downloadAndDecrypt = downloadAndDecrypt;
