function handleChooseImage(image) {
    const maxSize = 2 * 1024 * 1024;

    if (image && (image.type === "image/png" || image.type === "image/jpeg")) {
      if (image.size > maxSize) {
        alert("Image is too large! Please upload a image smaller than 2 MB.");
      } else {
       return image;
      }
    } else {
      alert("Invalid image type! Please upload a PNG or JPEG image.");
    }
   
}

export default handleChooseImage;