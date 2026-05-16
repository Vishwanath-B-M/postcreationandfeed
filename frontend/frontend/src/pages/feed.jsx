
import { useEffect, useState } from "react"
import axios from 'axios'
export default function Feed(){
const[post,setpost]=useState([
  {
    id:1,
    image:"https://images.unsplash.com/photo-1506744038136-46273834b3",
    caption:"hhhh"
  }
])
useEffect(()=>{
  axios.get("http://localhost:3000/posts")
  .then((res)=>{
    setpost(res.data.posts || []);
  })

},[])

    return(<>
    <section>
      {post.length>0?
      post.map((post)=>(
        <div key={post._id}>
            <img  src={post.image} alt={post.caption}/>
            <p> {post.caption}</p>
        </div>
      )):
    <div>post is not available </div>}
    </section>
    </>)
}