const apiEndpoint = "https://rs8ocn8crb.execute-api.ap-south-1.amazonaws.com/dev/presigned-url";

async function uploadFile() {
  const status = document.getElementById("status");
  const fileInput = document.getElementById("fileInput");
  const file = fileInput.files[0];

  if (!file) {
    status.innerText = "Please select a file first.";
    return;
  }

  try {
    // Step 1: Get presigned URL
    const presignedRes = await fetch(apiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileName: file.name, fileType: file.type }),
    });

    const { uploadURL } = await presignedRes.json();

    // Step 2: Upload to S3
    const uploadRes = await fetch(uploadURL, {
      method: "PUT",
      body: file,
      headers: { "Content-Type": file.type },
    });

    if (uploadRes.ok) {
      status.innerText = "✅ File uploaded successfully!";
    } else {
      status.innerText = "❌ Upload failed.";
      console.error(await uploadRes.text());
    }
  } catch (error) {
    status.innerText = "❌ Something went wrong.";
    console.error(error);
  }
}

// Bind the upload function to the button after DOM loads
document.getElementById("uploadBtn").addEventListener("click", uploadFile);
