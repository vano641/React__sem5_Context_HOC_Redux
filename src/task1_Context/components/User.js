import { useContext } from 'react';
import { UserContext } from '../context/UserContext.js';

function User() {
    const username = useContext(UserContext);
    return ( 
        <>
            <h2>Имя пользователя: {username}</h2>
        </>
        
     );
}

export default User;