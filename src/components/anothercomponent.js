const AnotherComponent = () => {
    const handleClick = () => {
       console.log("clickou no botão!")
    };
    return (
        <div>
            <p>segundo componente</p>
            <button onClick={handleClick}>Evento de click</button>
            <hr />
            <button onClick={() => console.log("teste")}>evento no elemento</button>
        </div>
    );
};
    export default AnotherComponent;