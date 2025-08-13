import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //  fetch('https://api.github.com/users/hiteshchoudhary')
    //  .then(response => response.json())
    //  .then(data => {
    //     console.log(data);
    //     setData(data)
    //  }) 
    // }, [])
    
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
    <img className='rounded-2xl ml-140' src ={data.avatar_url} alt="Git picture" width={300}  />
    <h2>Github followers: {data.followers}</h2>
        <h2>Github Following {data.following}</h2>
        <h2> {data.bio}</h2>
        <h2>Create Account  {data.created_at}</h2>
        <h2>Updated Account  {data.updated_at}</h2>
        <h2>Repository {data.public_repos}</h2>
        {data.location}
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/DeveloperAnurag26')
    return response.json()
}