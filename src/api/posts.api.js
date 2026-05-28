import API from "./axios";

export const getPostListApi = async ({ page = 1, limit = 12, search = "" }) => {
  return API.get("/post/get-all-post", {
    params: {
      page,
      limit,
      search
    },
  });
};

export const createPostsApi = async (data) => {
  return API.post("/post/create-post", data);
};

export const deletePostApi = async (itemId) => {
  return API.delete(`/post/delete-post/${itemId}`);
};

export const updatePostsApi = async (itemId, data) => {
  return API.put(`/post/update-post/${itemId}`, data);
};
