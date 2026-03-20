import {useState} from "react";
import {data} from "./data";
import Buttons from "./Buttons";
import Clothes from "./Clothes";


function Home() {

const [clothes, setClothes] = useState(data);
  const chosenClothes = (searchTerm) => {
    // фильтруем и указываем searchTerm как параметр из data.jsx по которому хотим фильтровать товары
    const newClothes = data.filter(
      (element) => element.searchTerm === searchTerm,
    );
    setClothes(newClothes);
  };

  return (
    <div>
      <div className="cont">
        <h2 className="back">Free Standard Shipping</h2>
      </div>
      <Buttons filteredClothes={chosenClothes} />
      <Clothes anyWordYouWant={clothes} />
    </div> //написали в prop чтобы связать этот документ с документами Buttons и Clothes
  );
}
export default Home;