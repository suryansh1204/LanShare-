
async function downloadAndDecrypt(fileName: string): Promise<void> {
    const passwordInput = document.getElementById('decryptPass') as HTMLInputElement;
    const password = passwordInput.value;

    if (!password) {
        alert("Enter the secret key to unlock this file.");
        return;
    }

    // 1. Fetch the encrypted file from the server
    const response = await fetch(`uploads/${fileName}`);
    const encryptedData = await response.text();

    try {
        // 2. Decrypt the data
        const bytes = CryptoJS.AES.decrypt(encryptedData, password);
        const originalData = bytes.toString(CryptoJS.enc.Utf8);

        if (!originalData) throw new Error("Wrong password");

        // 3. Trigger a download of the restored file
        const link = document.createElement('a');
        link.href = originalData; // The original DataURL
        link.download = fileName.replace('.enc', ''); // Remove the .enc tag
        link.click();

        alert("File decrypted and downloaded successfully!");
    } catch (e) {
        alert("Decryption failed. Incorrect secret key?");
    }
}
(window as any).downloadAndDecrypt = downloadAndDecrypt;