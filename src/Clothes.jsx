function Clothes({ anyWordYouWant }) {
  return (
    <div className="products">
      {anyWordYouWant.map((element) => {
        //связываем App.jsx и этот файл между собой с помощью слова anyWordYouWant и с помощью метода map показываем элементы по одному
        const { id, name, price, image } = element; //пречисляем что хотим отобразить из файла data.js
        return (
          <div className="product-card" key={id}>
            <img src={image} alt="clothes" width="400px" height="500px" />
            <div className="product-info">
              <h3>{name}</h3>
              <h4p>€ {price}</h4p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default Clothes;
