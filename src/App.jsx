import { useState } from 'react'
import axios from "axios"
import{useSelector,useDispatch} from 'react-redux'
import { handleGetjoke } from './jokeSlice';
function App() {
  const [category, setCategory] = useState("");
  const dispatcth = useDispatch()
  const joke = useSelector(function(state){
    return state.joke.joke
  })
  function handleChange(e){
    setCategory(e.target.value);
  }
  // function handleGetjoke(){
  //   axios.get(`https://api.chucknorris.io/jokes/random?category=${category}`).then((data)=>console.log(data)))
  // }

  function getJoke(){
    dispatcth(handleGetjoke(category))
  }


  return (
    <>
      <div><input type="text" onChange={handleChange} /></div>
      <button onClick={getJoke}>Get joke</button>
      <h1>{joke}</h1>
    </>
  )
}

export default App
