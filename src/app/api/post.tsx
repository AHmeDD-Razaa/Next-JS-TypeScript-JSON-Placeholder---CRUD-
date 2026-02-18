import React from 'react'

export default async function post(id:number) {
   const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      return await response.json()
}
