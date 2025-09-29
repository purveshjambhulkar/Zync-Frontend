const cloudName = "duje7fwwg";
const uploadPreset = "socialapp";

export const uploadtoCloudinary = async (file, fileType) => {
  if (!file || !fileType) return null;

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", uploadPreset);

  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/${fileType}/upload`,
      {
        method: "POST",
        body: data,
      }
    );

    const fileData = await res.json();
    console.log("Cloudinary upload result:", fileData);
    return fileData.secure_url; // this is the URL of uploaded file
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    return null;
  }
};
