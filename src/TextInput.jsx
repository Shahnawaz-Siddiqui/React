import React from "react"
class Textinput extends React.Component
{


    constructor(props)
{
    super(props)
}
render()
{
    return{
        <div>
         <label htmlFor="">
      {this.props.labelText}:
      <input type={this.props.type} placeholder={this.props.placeHolderText}/>
  </label>
  
  </div>
    }
}

}

export default TextInput;