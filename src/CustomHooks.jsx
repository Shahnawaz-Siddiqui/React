import { useEffect, useState } from "react"

const CustomHooks = () =>
{

    // const[data , setData] = useState(null)
    // useEffect (() =>
    // {
    //     fetch("https://jsonplaceholder.typicode.com/todos")
    //     .then((res)=> res.json())
    //     .them((data)=> setData(data))
    // },{})
const [data]= useFetch("https://jsonplaceholder.typicode.com/todos")
    return(
        <>
        {
            data &&
            data.map((item) => {
                return <p key ={item.id}>{item.title}</p>
})
        }
        </>
    )
    }
export default CustomHooks;