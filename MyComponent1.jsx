
import React, {useState} from 'react';

function MyComponent1(){

    const [name, setName] = useState("Guest");
    const[age, setAge] = useState(0);
    const[isEmployed, setEmployed] = useState(false);

    const updateName = () => {
        setName("SpongeBob");
    }

    const incrementAge = () => {
        setAge(age+1);
    }

    const toggleEmployedStatus = () => {
        setEmployed(!isEmployed);
    }

    return(
        <div>
            <p>Name: {name}</p>
            <button onClick = {updateName}>set Name</button>

            <p>Age: {age}</p>
            <button onClick = {incrementAge}>Increment Age</button>

            <p>Is Employed: {isEmployed ? "Yes" : "No"}</p>
            <button onClick = {toggleEmployedStatus}>Toggle Status</button>
        
        </div>
    );
}

export default MyComponent1;