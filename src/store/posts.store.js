import { create } from "zustand";
import toast from "react-hot-toast";

import {
  getPostListApi,
  createPostsApi,
  deletePostApi,
  updatePostsApi,
} from "../api/posts.api";

const usePostStore = create((set) => ({
  posts: [],
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  },
  loading: false,
  getPosts: async ({page=1,limit=12,search=""}) => {
    try {
      set({ loading: true });
      const res = await getPostListApi({page,limit,search});
      set({
        posts: res?.data?.data,
        pagination: {
          page: res?.data?.page,
          limit: res?.data?.limit,
          total: res?.data?.total,
          totalPages: res?.data?.totalPages,
        },
      });
      toast.success("Posts fetched successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to fetch posts");
    } finally {
      set({ loading: false });
    }
  },
  createPosts: async (data) => {
    try {
      set({ loading: true });
      await createPostsApi(data);
      toast.success("Post created successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create post");
    } finally {
      set({ loading: false });
    }
  },
  deletePosts: async (itemId) => {
    try {
      set({ loading: true });
      await deletePostApi(itemId);
      toast.success("Post deleted successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete post");
    } finally {
      set({ loading: false });
    }
  },
  updatePosts: async (itemId, data) => {
    try {
      set({ loading: true });
      await updatePostsApi(itemId, data);
      toast.success("Post updated successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Post update to Failed");
    } finally {
      set({ loading: false });
    }
  },
}));

export default usePostStore;
