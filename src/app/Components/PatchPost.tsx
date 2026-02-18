"use client";
import { useState } from "react";

export default function PatchPost({post}:any) {
  const [postId, setPostId] = useState(post?.id); // default id
  const [title, setTitle] = useState(post?.title);
  const [description, setDescription] = useState(post?.body);

  const patchPost = async (e: any) => {
    e.preventDefault();
    const updateData: any = {};
    if (title) updateData.title = title;
    if (description) updateData.body = description;

    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`,
      {
        method: "PATCH",
        body: JSON.stringify(updateData),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    console.log("Patched Data:", data);

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={patchPost} className="mt-5 mb-5">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Update Title (optional)"
        className="block w-full border-3 rounded-[10px] border-orange-500 p-3 mb-5"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Update Description (optional)"
        className="block w-full border-3 rounded-[10px] border-orange-500 p-3 mb-5"
      />
      <button
        className="px-3 py-2 flex mx-auto rounded-[10px] text-2xl font-bold border-3 border-blue-500 text-black"
        type="submit"
      >
        Patch Post
      </button>
    </form>
  );
}
