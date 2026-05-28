import React, { useEffect, useState } from "react";
import usePostStore from "../store/posts.store";

const Home = () => {
  const { getPosts, createPosts, deletePosts, updatePosts, pagination, posts } =
    usePostStore();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const fetchPostsData = async () => {
    // API call to fetch posts data from backend
    await getPosts({ page: 1, limit: 12, search: "" });
  };
  const handleSearch = async () => {
    await getPosts({
      page: 1,
      limit: 12,
      search: search,
    });
  };
  useEffect(() => {
    fetchPostsData();
  }, []);

  useEffect(() => {
    handleSearch();
  }, [search]);

  const handleSubmit = async () => {
    const data = {
      title: title,
      desc: desc,
      userId: localStorage.getItem("userId"),
    };
    if (editId) {
      await updatePosts(editId, data);
    } else {
      await createPosts(data);
    }
    await getPosts();
    setTitle("");
    setDesc("");
    setEditId(null);
  };

  const hendleDelete = async (itemId) => {
    await deletePosts(itemId);
    await getPosts();
  };
  const handleEdit = (item) => {
    setTitle(item.title);
    setDesc(item.desc);
    setEditId(item.id);
  };

  const handleNext = async () => {
    if (pagination.page < pagination.totalPages) {
      await getPosts({
        page: pagination?.page + 1,
        limit: pagination?.limit,
        search,
      });
    }
  };
  const handlePrev = async () => {
    if (pagination.page > 1) {
      await getPosts({
        page: pagination?.page - 1,
        limit: pagination.limit,
        search,
      });
    }
  };

  return (
    <div>
      <div className="sticky top-20">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts..."
          className="mt-3 border border-1 border-black focus:border-orange-500 focus:outline-none rounded-md px-4 py-2 ml-10"
        />
      </div>
      <div className="flex items-start">
        <div className="sticky top-24 flex flex-col bg-slate-200 w-auto h-auto m-6 rounded-md py-8 px-10">
          <p className="text-center text-xl font-semibold">
            {editId ? "Edit Post" : "Create Post"}
          </p>
          <div className="flex flex-col mt-4">
            <label htmlFor="" className="font-semibold">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title"
              className="mt-3 border border-1 border-black focus:border-orange-500 focus:outline-none rounded-md px-4 py-2"
            />
            <label htmlFor="" className="font-semibold mt-4">
              Description
            </label>
            <textarea
              placeholder="Enter description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="mt-3 border border-black focus:border-orange-500 focus:outline-none rounded-md px-4 py-2 w-full h-32 resize-none"
            ></textarea>

            <button
              type="submit"
              onClick={handleSubmit}
              className="bg-orange-500 font-semibold text-white mt-6 px-4 py-2 rounded-md"
            >
              {editId ? "Edit" : "Submit"}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-5 pr-10 mt-5">
          {posts.map((item) => {
            return (
              <div
                key={item.id}
                className="bg-slate-200 w-[300px] p-5 rounded-md m-5"
              >
                <p className="text-xl font-bold text-black">{item?.title}</p>
                <p className="mt-3 text-slate-900">{item?.desc}</p>
                <div className="flex items-center justify-around mt-5">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-blue-500 px-8 py-2 rounded-md text-white font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => hendleDelete(item?.id)}
                    className="bg-red-500 px-8 py-2 rounded-md text-white font-semibold cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}

          <div className="flex items-center gap-4 mt-10">
            <button
              disable={pagination.page === 1}
              onClick={handlePrev}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Prev
            </button>
            {pagination.page}/{pagination.totalPages}
            <button
              disable={pagination.page === pagination.totalPages}
              onClick={handleNext}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
