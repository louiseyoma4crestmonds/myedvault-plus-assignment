import axios from "axios";
import { endpointUrl } from "src/services/connection";

// All About Video Categories.
export async function getAllTenantCategories(token: string, all: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/tenant-categories/${all}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getCategory(token: string, id: any) {
  const response = await axios
    .get(`${endpointUrl}/video-library/tenant-category/${id}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateCategory(token: string, categoryInformation: any) {
  const response = await axios
    .post(`${endpointUrl}/video-library/update-category`, categoryInformation, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function deleteCategory(token: string, categoryToDelete: any) {
  const response = await axios
    .post(
      `${endpointUrl}/video-library/delete-category`,
      { categoryToDelete: categoryToDelete },
      {
        headers: {
          Authorization: `Token ${token}`,
        },
      }
    )
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getCategoryVideos(token: string, category_id: any) {
  const response = await axios
    .get(`${endpointUrl}/video-library/tenant/category-videos/${category_id}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function createCategory(token: string, categoryName: any) {
  const data = { categoryName: categoryName };
  const response = await axios
    .post(`${endpointUrl}/video-library/create-category`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

// All about video
export async function getAllTenantVideos(token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/tenant/all-videos`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getVideo(token: string, id: any) {
  const response = await axios
    .get(`${endpointUrl}/video-library/video/${id}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function createVideo(token: string, videoInformation: any) {
  let progressStatus = 0;
  const response = await axios
    .post(`${endpointUrl}/video-library/create-video`, videoInformation, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / (progressEvent.total || 1)
        );

        progressStatus = percentCompleted;
        console.log("pppppppssssss", progressStatus);
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateVideo(token: string, videoInformation: any) {
  const response = await axios
    .post(`${endpointUrl}/video-library/update-video`, videoInformation, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function deleteVideo(token: string, videoToDelete: any) {
  const data = {
    videoToDelete,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/delete-video`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function removeVideoFile(token: string, videoFileToDelete: any) {
  const data = {
    videoFileToDelete,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/delete-video-file`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res);

  return response;
}

export async function removeVideoThumbnailFile(
  token: string,
  videoFileToDelete: any
) {
  const data = {
    videoFileToDelete,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/delete-video-thumbnail-file`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res);

  return response;
}
