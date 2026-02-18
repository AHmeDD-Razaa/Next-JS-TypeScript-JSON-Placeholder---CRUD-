"use client";
import Link from 'next/link'
import React, { useState } from 'react'

export default function PostCard({ userId, id, title, body }: { userId: number, id: number, title: string, body: string }) {
    const [message, setMessage] = useState("")

    const deletePost = async (e: any) => {
        e.preventDefault();

        const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}`,
            {
                method: "DELETE",
            }
        );

        if (response.ok) {
            setMessage("Post deleted successfully")
        } else {
            setMessage("Delete failed")
        }
    };

    return (
        <div className='p-5 text-[#111928] flex flex-xol gap-y-5 text-xl font-normal flex flex-col justify-center items-center gap-2 mb-10 bg-green-200 '>
            <p>{userId}</p>
            <p>{id}</p>
            <p className='min-h-25'>{title}</p>
            <p className='min-h-50'>{body}</p>

            <Link href={`/update/${id}`} className='mb-5 mt-5 text-2xl font-semibold px-3 py-2 rounded-2xl border-3 border-blue-500'> Put </Link>
            {message ?
                message :
                <button onClick={deletePost} className='mb-5 mt-5 text-2xl font-semibold px-3 py-2 rounded-2xl border-3 border-blue-500'> Delete </button>}

            <Link href={`/patch/${id}`} className='mb-5 mt-5 text-2xl font-semibold px-3 py-2 rounded-2xl border-3 border-blue-500'> Patch </Link>

        </div>
    )
}

