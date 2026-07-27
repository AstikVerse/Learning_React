import React from 'react'

const App = () => {
  return (
    <div>
      <form className='form'>
        <input type="text" placeholder='Enter task name' />
 <input type="text" placeholder='Enter task description' />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default App






//normal form handling in react
/*import React, { useState } from 'react'

const App = () => {
  const [name, setName] = useState('')
  const consoling = (e) =>{
    e.preventDefault();
    console.log("It's working!",name);

    setName('');
  }
  return (
    <div>
      <form onSubmit = {(e)=>{
        consoling(e)
      }}>
      
       < input type="text"  placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)}/>
       <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App*/