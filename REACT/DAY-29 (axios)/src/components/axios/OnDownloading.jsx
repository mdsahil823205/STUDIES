import axios from 'axios'
import React from 'react'

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    Authorization: "Bearer hello123",
  },
})

const App = () => {
  const getData = async () => {
    try {
      const response = await api.get("/users", {
        // onDownloadProgress ek callback function leta hai
        onDownloadProgress: (progressEvent) => {
          console.log("Progress Event:", progressEvent);
          console.log("Progress loaded:", progressEvent.loaded);

          if (progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            console.log(`Download: ${percent}%`);
          }

        },
      })
      console.log("Final Data:", response.data)
    } catch (error) {
      console.error("Error:", error)
    }
  }

  return (
    <div>
      <button onClick={getData}>fetch data</button>
    </div>
  )
}

export default App