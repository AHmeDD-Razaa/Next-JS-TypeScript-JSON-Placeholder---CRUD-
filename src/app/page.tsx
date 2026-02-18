import Image from "next/image";
import CreatePost from "./Components/CreatePost";
import UpdatePost from "./Components/UpdatePost";
import PatchPost from "./Components/PatchPost";
import UserPosts from "./api/UserPosts";
import PostCard from "./Components/PostCard";

export default async function Home() {
  const post = await UserPosts()
  
  return (
    <div className="container mx-auto bg-yellow-100 mt-10 p-10">
      <h2 className='text-6xl font-bold text-amber-600 text-center pt-10 pb-10'>Getting Posts</h2>
      <div className="container mx-auto grid grid-cols-12 gap-5">
        {post ? post.map((e: any) => (
          <div key={e.id} className="col-span-3 mb-3">
            <PostCard userId={e.userId} id={e.id} title={e.title} body={e.body} />
          </div>
        )) : null}
      </div>

    </div>
  );
}
