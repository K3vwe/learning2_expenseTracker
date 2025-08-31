import React from "react";
import * as Auth from '@aws-amplify/auth';

const SignOut = () => {
    const signOut = async () => {
        try {
            await Auth.signOut();
            console.log('successfull')
        } catch (error) {
            console.log("Error signing out ", error)
        }
    };

    return(
        <div>
            <button onClick={signOut}>Sign Out</button>
        </div>
    );
};

export default SignOut;