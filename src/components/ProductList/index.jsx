import productsApi from "../../apis/products";
import {Spinner} from "neetoui";
import {useEffect,useState} from "react";
import ProductListItem from "./ProductListItem";
import Header from "../commons/Header";

const ProductList = () =>{
    const [products,setProducts] = useState([]);
    const [isLoading,setIsLoading] = useState(true);

    useEffect(()=>{
        productsApi
            .fetch()
            .then(({products}) => setProducts(products))
            .catch(error => console.log("Error fetching products: ", error))
            .finally(() => setIsLoading(false));
    },[]);

    if(isLoading){
        return (
            <div className="flex h-screen w-full items-center justify-center"><Spinner /></div>
        );
    }

    return (
    <div className="flex flex-col">
        {/* <div className="m-2">
            <Typography className="mx-6 mb-2 mt-6" style="h1" weight="semibold">Smile Cart</Typography>
        </div> */}
        <Header backButton={false} title="Smile Cart" />
        <div className="grid grid-cols-2 justify-items-center gap-y-8 p-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map(product=>(
                <ProductListItem key={product.slug} {...product} />
            ))}
        </div>
    </div>
    );
};

export default ProductList;