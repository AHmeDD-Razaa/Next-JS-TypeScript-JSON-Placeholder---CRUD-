import post from '@/app/api/post'
import PatchPost from '@/app/Components/PatchPost'
import React from 'react'

export default async function page({params}:{params: Promise<{ id: number }>}) {
const { id } = await params
  const patchpost = await post(id)
  return (
    <div className="bg-yellow-100 container bg- mx-auto p-10">
    <PatchPost post={patchpost} />
    </div>
  )
}
