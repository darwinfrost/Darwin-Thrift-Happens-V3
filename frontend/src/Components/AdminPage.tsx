import NavBar from "./NavBar"
import ItemsContainer from "./ItemsContainer"
import FormComponent from "./FormComponent"
import useInventory from "../hooks/useInventory"


export default function AdminPage(){

const {products, clothesArticle, responseMessage, handleOnChange, handleOnSubmit, handleDeleteClothesItem, handleEditClothesItem} = useInventory();

    return <div>
            <h1>Inventory Management</h1>
            <div className="MainAppBody">
                <ItemsContainer products={products} mode="admin" 
                handleDeleteClothesItem={handleDeleteClothesItem} handleEditClothesItem={handleEditClothesItem}/>
            </div>
    </div>
}