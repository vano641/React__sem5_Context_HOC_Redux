
// Компонент который будет обернут в HOC
function Loaded(props) {
    // выводим новые свойства(props) компанента
    return (
        <>
            <p>{props.message}</p>
            {props.display === true && <p>Ожидаем </p>}
            {props.display === false && <p>Загрузилась</p>}
        </>
        
     );
}

export default Loaded;