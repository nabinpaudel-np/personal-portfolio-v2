async function generateQRCode() {
    const url = document.getElementById("urlInput").value;
    const width = parseInt(document.getElementById("widthInput").value);
    const height = parseInt(document.getElementById("heightInput").value);
    const format = document.getElementById("formatInput").value;
    const canvas = document.getElementById("qrCanvas");

    if (!url) {
        alert("Please enter a URL.");
        return;
    }

    // Clear any previous QR code on the canvas
    canvas.width = 256;  // Fixed width for preview
    canvas.height = 256; // Fixed height for preview

    const ctx = canvas.getContext("2d");

    // Generate QR code and render it on the fixed preview canvas
    await QRCode.toCanvas(canvas, url, { width: 256, height: 256 });  // Always use fixed size for preview

    const downloadLink = document.getElementById("downloadLink");

    // Handle different formats for download
    if (format === "pdf") {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF();
        const imgData = canvas.toDataURL("image/png");
        pdf.addImage(imgData, "PNG", 10, 10, width / 10, height / 10);  // Use user-defined size for PDF
        const pdfBlob = pdf.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        downloadLink.href = pdfUrl;
        downloadLink.download = "qr_code.pdf";
    } else if (format === "svg") {
        const svg = await QRCode.toString(url, { type: 'svg', width, height });
        const svgBlob = new Blob([svg], { type: 'image/svg+xml' });
        const svgUrl = URL.createObjectURL(svgBlob);
        downloadLink.href = svgUrl;
        downloadLink.download = "qr_code.svg";
    } else {
        const mimeType = format === "jpg" ? "image/jpeg" : `image/${format}`;
        const imgUrl = canvas.toDataURL(mimeType);
        downloadLink.href = imgUrl;
        downloadLink.download = `qr_code.${format}`;
    }

    // Show the download button, named for the chosen format
    downloadLink.querySelector("span").textContent = `Download ${format.toUpperCase()}`;
    downloadLink.style.display = "inline-flex";
}

// Generate sample QR code on page load
document.addEventListener("DOMContentLoaded", function() {
    const sampleUrl = "https://paudelnabin.com.np/apps/qrcode-generator/getqrcode.html";
    const canvas = document.getElementById("qrCanvas");
    QRCode.toCanvas(canvas, sampleUrl, { width: 256, height: 256 });
});


// Update the year dynamically in the copyright section
document.getElementById('currentYear').textContent = new Date().getFullYear();
