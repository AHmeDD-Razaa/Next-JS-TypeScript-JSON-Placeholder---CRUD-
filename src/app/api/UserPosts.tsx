import React from 'react'

export default async function UserPosts() {
   const response = await fetch('https://jsonplaceholder.typicode.com/posts')
      return await response.json()
}
