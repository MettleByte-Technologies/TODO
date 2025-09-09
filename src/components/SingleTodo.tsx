import React, { useEffect, useRef, useState } from 'react'
import { todo } from '../model';
import {AiFillEdit,AiFillDelete} from "react-icons/ai"
import {MdDone} from "react-icons/md"
import { JSX } from 'react/jsx-runtime';
import './styles.css'
import TodoList from './TodoList';



interface props{
    todos:todo[];
    settodos: React.Dispatch<React.SetStateAction<todo[]>>;
    todo:todo;
}
const SingleTodo = ({todos,settodos,todo}:props) => {

    const [edit,setedit] = useState<boolean>(false);
    const [edittodo,setedittodo] = useState<string>(todo.todo);

    const handleDelete = (id:number)=>{
        settodos(todos.filter((todo)=>todo.id!== id));
    };

    const handleDone = (id:number)=>{
        settodos(todos.map((todo)=>
            todo.id === id ? {...todo,isDone:!todo.isDone}:todo))
    };
    
    const handleedit =(e:React.FormEvent,id:number)=>{
        e.preventDefault();
        settodos(todos.map((todo)=>(
            todo.id===id?{...todo,todo:edittodo}:todo
        )));
        setedit(false);
    };

    useEffect(()=>{
        inputref.current?.focus();
    },[edit]
    )

    const inputref = useRef<HTMLInputElement>(null);
  return (
    <form className='todos__single' onSubmit={(e)=>handleedit(e,todo.id)}>

        {
                    edit  ?(
                        <input ref={inputref} value={edittodo} onChange={(e)=>setedittodo(e.target.value)} className='todos__single--text'/>
                    ):( 
                            todo.isDone ? (
                                <s className="todos__single--text">{todo.todo}</s>
                            ) : (
                                <span className="todos__single--text">{todo.todo}</span>
                                
                            )
                    )
        }

       
      
        <div>
           <span className="icon" onClick={()=>{
            if(!edit && !todo.isDone){
                setedit(!edit)
            }}
           }>
            {AiFillEdit({ size: 20 }) as JSX.Element}
       
           </span>
           <span className="icon" onClick={()=>handleDelete(todo.id)}>
            {AiFillDelete({ size: 20 }) as JSX.Element}
         
           </span>
           <span className="icon" onClick={()=>handleDone(todo.id)}>
            {MdDone({ size: 20 }) as JSX.Element}
            
           </span>
        </div>

    </form>
  )
}

export default SingleTodo
