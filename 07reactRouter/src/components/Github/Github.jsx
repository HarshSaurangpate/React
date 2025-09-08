import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
  const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch('https://api.github.com/users/harshsaurangpate')
    //     .then(response => response.json())
    //     .then(data => {
    //         console.log(data);
    //         setData(data)
    //     })
    // }, [])

  if(!data) {
    return (
      <div className="text-center m-4 bg-gray-600z text-white p-4 text-3xl">
        Loading GitHub data...
      </div>
    )
  }

  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
      Github followers: {data.followers ?? "N/A"}
      <img src={data?.avatar_url} alt="Git picture" width={300}/>
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
  try {
      const response = await fetch('https://api.github.com/users/harshsaurangpate'
      );

      if(!response.ok) {
        throw new Error("Failed to fetch Github data");
      }

     return response.json();
  } catch (error) {
    console.error("Loader error:", error);
    return null;
  }
};