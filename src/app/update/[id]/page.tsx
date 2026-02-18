import post from "@/app/api/post";
import PostCard from "@/app/Components/PostCard";
import UpdatePost from "@/app/Components/UpdatePost";

export default async function page({ params }: {
  params: Promise<{ id: number }>
}) {
  const { id } = await params
  const userpost = await post(id)
  return (
    <div className="bg-yellow-100 container bg- mx-auto p-10">
    <UpdatePost post={userpost} />
    </div>
  )
}