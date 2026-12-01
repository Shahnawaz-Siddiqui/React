import React from "react"
import { Link } from "react-router-dom"
import { Outlet } from "react-router-dom"

class Naviagtion extends React.Component{
    constructor(props)
    {
        super(props)
        console.log("home is loaded")
    }

    render()
    {
        return(
            <>
            <div>
                <ol>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                     <li>
                        <Link to="/Login">Login</Link>
                    </li>
                     <li>
                        <Link to="/Signup">Signup</Link>
                    </li>
                </ol>
            </div>
           <Outlet />
            </>
        )
        
    }
}

export default Naviagtion;