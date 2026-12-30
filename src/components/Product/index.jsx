import Carousel from "./Carousel";
import {useParams} from "react-router-dom";
import {useEffect,useState} from "react";
import {Typography,Spinner} from "neetoui";
import {isNotNil,append} from "ramda";
import productsApi from "../../apis/products";
import { PageNotFound,Header } from "../commons";

const Product = () => {
  
  const {slug} = useParams();
  const [isLoading,setIsLoading]=useState(true);
  const [product,setProduct]=useState(null);
  const [error,setError]=useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const product = await productsApi.show(slug);
        setProduct(product);
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };
    if(error) return <PageNotFound />;
    fetchProduct();
  }, []);

if(isLoading){
  return(
    <div className="flex h-screen w-full items-center justify-center"><Spinner /></div>
  );
}
if(!product){
  return <Typography className="p-6">Could not load product.</Typography>;
}

const {name,description,mrp,offerPrice,imageUrls,imageUrl} = product;
const totalDiscount = mrp-offerPrice;
const discountPercentage = ((totalDiscount/mrp)*100).toFixed(2);

  return (
    <div className="px-6 pb-6">
      <Header title={name} />
      
      <div className="flex gap-4 mt-6">
        <div className="w-2/5">
          <div className="flex justify-center gap-16">
            {isNotNil(imageUrls)?
            (<Carousel title={name} imageUrls={append(imageUrl, imageUrls)} />):(<img alt={name} className="w-48" src={imageUrl}/>
            )}
          </div>
        </div>
      
        <div className="w-3/5 space-y-4">
          <Typography>{description}</Typography>
          <Typography>MRP: ${mrp.toFixed(2)}</Typography>
          <Typography className="font-semibold">Offer price: ${offerPrice.toFixed(2)}</Typography>
          <Typography className="font-semibold text-green-600">{discountPercentage}% off</Typography>
        </div>
      </div>
    </div>
  );
}
  


export default Product;