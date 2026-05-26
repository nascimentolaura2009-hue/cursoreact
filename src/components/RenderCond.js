const RenderCond = (props) => {

    return (
    <div>
        {props.x > 5 && <p>x é maior 5</p>}
        {props.x > 5 ? <p>x é um numero alto</p> : <p>x é um numero baixo</p>}
        </div>
   );  
};

export default RenderCond;