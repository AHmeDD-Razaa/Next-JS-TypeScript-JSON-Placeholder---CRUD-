"use client";
import { useState } from "react";

export default function UpdatePost({post}:any) {
  console.log(post);
  
  const [postId, setPostId] = useState(post?.id); // kaunsa post update karna hai
  const [title, setTitle] = useState(post?.title);
  const [description, setDescription] = useState(post?.body);

  const updatePost = async (e: any) => {
    e.preventDefault();

    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`,
      {
        method: "PUT",
        body: JSON.stringify({
          id: postId,
          title: title,
          body: description,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    console.log("Updated Data:", data);
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={updatePost} className="mt-5">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New Title"
        className="block w-full  border-3 rounded-[10px] border-orange-500 p-3 mb-5"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="New Description"
        className="block w-full border p-3 mb-5 border-3 rounded-[10px] border-orange-500 "
      />

      <button
        className="px-3 py-2 flex mx-auto rounded-[10px] text-2xl font-bold border-3 border-blue-500 text-black"
        type="submit"
      >
        Update Post
      </button>
    </form>
  );
}
