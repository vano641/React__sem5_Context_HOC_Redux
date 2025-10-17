import { useState } from "react";

function withLoadingIndicator(WrappedComponent) {
    // копонент Loaded приходит со своим пропсом message (не теряем его)
    return (props) => {

    // через 3 секунды состояние отображение поменятеся
        const [display, setDisplay] = useState(true)
        setTimeout(() => {
            if (display) {
                setDisplay(false)
            }
        }, 3000)
    // создаем новые props для компонента Loaded (новый display и старый message)
        const newProps = {
            display,
            ...props,
        };

        return <WrappedComponent {...newProps} />
    }
}

export default withLoadingIndicator;