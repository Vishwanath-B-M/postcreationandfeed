import {BrowserRouter,Routes,Route} from 'react-router-dom'
import  CreatePost  from "./pages/createpost";
import Feed from "./pages/feed"

export default function App(){
    return(<>
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<CreatePost/>}/>
            <Route path="/Feed" element={<Feed/>}/>
        </Routes>
    </BrowserRouter>
    </>)
}