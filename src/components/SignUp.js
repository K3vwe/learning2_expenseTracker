import React, { useState } from "react";
import * as Auth from '@aws-amplify/auth';

const SignUp = () => {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const signUp = async () => {
        try {
            const { user } = await Auth.signUp({
                username: email,
                password,
                options: {
                    userAttributes: {
                        email
                    },
                }
            });
            console.log(user);
        } catch (error) {
            console.log('Error signing up: ', error);
        }
    };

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
            <button onClick={signUp}>Sign Up</button>
        </div>
    );

};

export default SignUp;