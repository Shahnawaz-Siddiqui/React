
// import { useState } from "react";
// import Todos from "./Todo";

// const Memoization = () => {
//     const [count, setCount] = useState(0);

//     const [todos, setTodos] = useState([
//         "Todo 1",
//         "Todo 2"
//     ]);

//     const increment = () => {
//         setCount((c) => c + 1);
//     };

//     const addTodo = () => 
//     {
//         setTodo((t) => [...t, "New Todo"]);
//     }

//     return (
//         <>
//             <Todos todos={todos} addTodo ={addTodo} />

//             <hr />

//             <div>
//                 Count: {count}
//                 <br />
//                 <button onClick={increment}>+</button>
//             </div>
//         </>
//     );
// };

// export default Memoization;





// import { useCallback, useState } from "react";
// import Todos from "./Todo";

// const Memoization = () => {
//     const [count, setCount] = useState(0);

//     const [todos, setTodos] = useState([
//         "Todo 1",
//         "Todo 2"
//     ]);

//     const increment = () => {
//         setCount((c) => c + 1);
//     };

//     const addTodo = useCallback(() => {
//         setTodos((t) => [...t, "New Todo"]);
//     }, []);

//     return (
//         <>
//             <Todos todos={todos} addTodo={addTodo} />

//             <hr />

//             <div>
//                 Count: {count}
//                 <br />
//                 <button onClick={increment}>+</button>
//             </div>
//         </>
//     );
// };

// export default Memoization;

import { useCallback, useState } from "react";
import Todos from "./Todo";

const Memoization = () => {
    const [count, setCount] = useState(0);

    const [todos, setTodos] = useState([
        "Todo 1",
        "Todo 2"
    ]);

    const calculation = useMemo {() => expenseiveCalculation(count),{count};
}
    const increment = () => {
        setCount((c) => c + 1);
    };

    const addTodo = useCallback(() => {
        setTodos((t) => [...t, "New Todo"]);
    }, []);

    return (
        <>
            <Todos todos={todos} addTodo={addTodo} />

            <hr />

            <div>
                Count: {count}
                <br />
                <button onClick={increment}>+</button>
            </div>
            <h2>Expensive calculation</h2>
            {calculation}
        </>
    );
};

const expenseiveCalculation = (num)=>
{
    console.log("Calculating");
    for(let i =0;i<100000000;i++)
    {
        num +=1;
    }
    return num;
}

export default Memoization;

