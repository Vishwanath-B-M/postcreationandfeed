
import axios from "axios"
import { useNavigate } from "react-router-dom"
export default function CreatePost(){
    const Navigate=useNavigate()


    async function HanddleSub(e) {
        e.preventDefault()
       const formData=new FormData(e.target)
        axios.post("http://localhost:3000/create-post",formData)
        .then((res)=>{
            alert("created")
            console.log(res)
            Navigate("/feed")
            e.target.reset()
        })
        .catch((err)=>{
            alert("error")
            console.error(err);
            
        })
    }
    return(<>
    <section>
        <form onSubmit={HanddleSub}>
            <input type="file" name="image" accept="image/*" />
            <input type="text" name="caption" placeholder="enter the caption" required/>
            <button type="submit">submit</button>
        </form>
    </section>

    </>
    )
}