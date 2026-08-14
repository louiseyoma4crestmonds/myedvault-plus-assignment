import axios from "axios";
import { endpointUrl } from "../../../services/connection";

export async function getAllTenantCategories(token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/tenant-categories/all`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getUserVideo(email: string, videoId: any, token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/${email}/${videoId}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function getRecommendedVideos(token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/recommended/videos`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function countFilterVideos() {
  const response = await axios
    .get(`${endpointUrl}/video-library/filter-videos/count`)
    .then((res) => res);

  return response;
}

export async function getFilterParameters(token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/get-filter/parameters`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function getUsersVideos(email: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/video-list/${email}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getUsersWatchHistory(email: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/history/${email}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function getContinueWatchingVideos(email: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/incomplete/videos/${email}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function getFavourites(email: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/favourited/video/list/${email}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function updateUserVideoList(email: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/populate/${email}/video-list`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getCourseVideos(
  email: string,
  courseId: any,
  token: string
) {
  const response = await axios
    .get(
      `${endpointUrl}/video-library/video-list/${email}/category/${courseId}`,
      {
        headers: { Authorization: `Token ${token}` },
      }
    )
    .then((res) => res);

  return response;
}

export async function updateVideoViews(videoId: any, token: string) {
  const data = {
    video_id: videoId,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/update-video-views`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function markAsFavourite(
  videoId: any,
  email: string,
  token: string
) {
  const data = {
    video_id: videoId,
    email,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/favourite-video`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function unfavouriteVideos(videoId: any, token: string) {
  const data = {
    user_video_id: videoId,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/favourite/videos/remove`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateStatus(
  id: any,
  email: string,
  new_status: string,
  token: string
) {
  const data = {
    id,
    email,
    new_status,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/video/status/update`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateCompletedVideoCount(email: any, token: string) {
  const data = {
    email: email,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/count-completed-videos`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getVideoBySource(
  email: string,
  token: string,
  source: string
) {
  const data = {
    email,
    source,
  };
  const response = await axios
    .post(`${endpointUrl}/video-library/video/src`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function sortUsersVideos(
  token: string,
  sortValue: string,
  category: string
) {
  const response = await axios
    .get(
      `${endpointUrl}/video-library/video-list/sort/${category}/${sortValue}`,
      {
        headers: { Authorization: `Token ${token}` },
      }
    )
    .then((res) => res);

  return response;
}

export async function filterVideos(
  email: string,
  token: string,
  filterParams: any
) {
  const response = await axios
    .post(`${endpointUrl}/video-library/video-filter`, filterParams, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function searchTenantsVideos(token: string, searchTerm: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/search/${searchTerm}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}

export async function updateVideoDuration(
  video: number,
  duration: number,
  token: string
) {
  const response = await axios
    .post(
      `${endpointUrl}/video-library/video/set/duration`,
      { video, duration },
      {
        headers: { Authorization: `Token ${token}` },
      }
    )
    .then((res) => res);

  return response;
}

export async function setVideoWatchProgress(
  video: number,
  watchProgress: number,
  token: string
) {
  const response = await axios
    .post(
      `${endpointUrl}/video-library/video/set/progress`,
      { video, watchProgress },
      {
        headers: { Authorization: `Token ${token}` },
      }
    )
    .then((res) => res);

  return response;
}

export async function getVideoById(video: any, token: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/user/video/${video}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}
