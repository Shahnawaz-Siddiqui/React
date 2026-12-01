// 


import React from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

class Parent extends React.Component {
    state = { counterA: 100, counterB: 10 };

    incrementA = () =>
    {

        this.setState({
                                counterB: this.state.counterB + 1
                            });
    }

    render() {
        return (
            <div>
                <h1>Parent</h1>
                <p>This is parent component</p>

                <div>
                    <label>
                        Child incoming
                        <br />

                        <ChildA counter={this.state.counterA}/>
                        <br />

                        <button onClick={() => {
                            this.setState({
                                counterA: this.state.counterA + 1
                            });
                        }}>
                            Increment
                        </button>

                        <ChildB counter={this.state.counterB} />
                        <br />

                        <button onClick={() => {
                            this.setState({
                                counterB: this.state.counterB + 1
                            });
                        }}>
                            Increment
                        </button>
                    </label>
                </div>
            </div>
        );
    }
}

export default Parent;
