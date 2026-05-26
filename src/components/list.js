const List = () => {
  const itens = [
    {
    id: 1,
    name: "laurao",
  }, 
  {
    id: 2,
    name: "yasmin",
  }, 
  {
    id: 3,
    name: "ancelotti",
  },
];
  return (
  <div>
    {itens.map((item) => (
        <p key={item.id}>
            {item.id} - {item.name}
        </p>
       ))}
  </div>
  );
};

export default List;