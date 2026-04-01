async function encryptFile(): Promise<void> {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    const password = passwordInput.value;

    if (!fileInput.files || fileInput.files.length === 0 || !password) {
        alert("Please select files and enter an encryption key.");
        return;
    }

    // THE LOOP: Processes every file selected
    Array.from(fileInput.files).forEach(file => {
        const reader = new FileReader();
        
        reader.onload = () => {
            const fileData = reader.result as string;
            
            // Encrypt current file
            const encrypted = CryptoJS.AES.encrypt(fileData, password).toString();

            console.log("Encryption Complete for:", file.name);
            uploadEncryptedData(encrypted, file.name);
        };

        reader.readAsDataURL(file);
    });
}

// RESTORED: This function was missing, causing your error
function uploadEncryptedData(encryptedData: string, fileName: string) {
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