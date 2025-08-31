import React, {useState} from "react";
import * as Auth from '@aws-amplify/auth';

const SignIn = () => {
    // Create a local state to store user entered username and password
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Create a function to handle authentication of username and password
    const signIn = async () => {
        // Use a try/catch block to hadle success and error event
        try {
            let username = email;
            const user = await Auth.signIn({username, password});
            console.log(user)
        } catch (error) {
            console.log("Error signing in", error);
        }
    }          

    return(
        <div>
            <input 
                placeholder="Email"
                onChange={ (e) => setEmail(e.target.value)}
            />
            <input
                placeholder="Password"
                type="password"
                onChange={ (e) => setPassword(e.target.value)} 
            />
            <button onClick={signIn}>Log In</button>
        </div>
    );
}


export default SignIn;