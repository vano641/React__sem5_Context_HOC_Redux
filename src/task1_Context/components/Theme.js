import { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext.js';

function Theme() {
    const theme = useContext(ThemeContext);
    const [time, setTime] = useState(new Date());

    setInterval(() => {
        setTime(new Date());
    }, 1000);

    return ( 
       <> 
            <p style={
                {
                    background: theme.background, 
                    color: theme.color
                }}>
                    Информация о пользователе
            </p>
            <p>Время: {time.toLocaleTimeString()}</p>
        </>
    );
}

export default Theme;