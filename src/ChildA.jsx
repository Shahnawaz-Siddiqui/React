import React from "react"
import ChildA from "./ChildA"
import ChildB from "./ChildB"



class ChildA extends React.Component
{   
    state = {counter: 100, counterB: 10}
    constructor(props)
    {
        super(props)
    }

    render()
    {
        return(
            <div>
                <h1>Child a</h1>
                <p>This is child component</p>
            <div>

            <label>
                outcome incoming
                <br/>
                <ChildA counter ={this.props.counterA}/>
                
            </label>
            </div>
        </div>   
        )
    }

}

export default ChildA;