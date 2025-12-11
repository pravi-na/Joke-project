import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import axios from 'axios' 

const initialState={
    joke:"No joke"
}
const handleGetjoke =  createAsyncThunk("joke/jokecategory", async function (category){
  return axios.get(`https://api.chucknorris.io/jokes/random?category=${category}`)
  .then(function(result){
     console.log(result.data.value)
     return result.data.value
  })
  })
const jokeSlice = createSlice({
    name: "joke",
    initialState,
    reducers:{

    },
    extraReducers:(build)=>{
        build.addCase(handleGetjoke.pending,function(){
            console.log("Loading")
        }).addCase(handleGetjoke.fulfilled,function(state,action){
            state.joke = action.payload;
            console.log(action)
        })
    }
})

export default jokeSlice;
export {handleGetjoke}