// upload image in IMGBB, resolves to the public image url
export const imageUpload = async (image) => {
  const formData = new FormData();
  formData.append("image", image);
  const url = `https://api.imgbb.com/1/upload?key=${
    import.meta.env.VITE_IMGBB_KEY
  }`;
  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.data?.display_url) {
    throw new Error("The photo could not be uploaded. Please try another one.");
  }
  return data.data.display_url;
};
