
import React, { useState } from "react";
import {  Card, Container, Form } from "react-bootstrap";



export function Box(){

    const[titles ,setTitles]= useState([]);

    const [newTitleValue, setNewTitleValue] = useState('');


    function handleAddTitle(e) {
        e.preventDefault();

        if (newTitleValue.trim() !== '') {
            setTitles(t => [...t, newTitleValue]);
            setNewTitleValue('');
        }
    }

    function handleRemoveTitle(index) {
        setTitles(titles.filter((_, i)=> i !== index))
    }

    
    return( 
        <div >
        <h1>List of Titles</h1>
        <ul>
            {titles.map((title, index)=>
            <li key={index} onClick={() =>handleRemoveTitle(index)}>
                {title}
            </li>)}
        </ul>

       <Container className="d-flex justify-content-center  vh-100">
        
        <Card  style={{width:'300px',height:'300px'}}>
          <p>Type a title</p>
         <Form  onSubmit={handleAddTitle}>    
          <Form.Control type="text" placeholder="Type a title" value={newTitleValue} onChange={(e) => setNewTitleValue(e.target.value)}/>
          <button type="submit" >Add Title</button>
         </Form>
        </Card>
       
       </Container>
       </div>
        
    )
}