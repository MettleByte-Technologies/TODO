import React, { useRef } from 'react'
import './styles.css';

interface props{
    todo:string;
    settodo: React.Dispatch<React.SetStateAction<string>>;
    handleAdd:(e:React.FormEvent)=> void;
}

const InputFeild = ({todo,settodo,handleAdd}:props) => {
    const inputRef = useRef<HTMLInputElement>(null);
  return (
    <form className='input' onSubmit={(e)=>{handleAdd(e); inputRef.current?.blur();}}>
        <input ref={inputRef} type="input" placeholder="Enter a task" className="input__box" value={todo} onChange={(e)=>settodo(e.target.value)}></input>
        <button type="submit" className='input__submit'>Go</button>
    </form>
  )
}

export default InputFeild
