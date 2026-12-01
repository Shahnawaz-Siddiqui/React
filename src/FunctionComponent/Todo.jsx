// const Todos = ({todos, addTodo}) => {
//     console.log("child render");
//     return(
//         <>
//         <h2>My todos</h2>
//         {todos.map((todo , index)=>
//         {
//             return <p key={index}>{todo}</p>;
//         })};
//         <br/>
//         <button onClick ={addTodo}>Add todo</button>
//         </>
//     );
// }; 
// export default Todos;




const Todos = ({todos, addTodo}) => {
    console.log("child render");
    return(
        <>
        <h2>My todos</h2>
        {todos.map((todo , index)=>
        {
            return <p key={index}>{todo}</p>;
        })};
        <br/>
        <button onClick ={addTodo}>Add todo</button>
        </>
    );
}; 
export default Todos;
