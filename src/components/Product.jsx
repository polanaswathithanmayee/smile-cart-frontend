import Carousel from "./Carousel";
import axios from "axios";
import {useEffect,useState} from "react";
import {Typography,Spinner} from "neetoui";
import {isNotNil,append} from "ramda";

const Product = () => {
  const [isLoading,setIsLoading]=useState(true);
  const [product,setProduct]=useState(null);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          "https://smile-cart-backend-staging.neetodeployapp.com/products/infinix-inbook-2"
        );
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product data: ", error);
      } finally {
        setIsLoading(false);
      }
    };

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
const {name,description,mrp,offer_price,image_urls,image_url} = product;
const totalDiscount = mrp-offer_price;
const discountPercentage = ((totalDiscount/mrp)*100).toFixed(2);


  return (
    <div className="px-6 pb-6">
    <div>
      <p className="py-2 text-4xl font-semibold">{name}</p>
      <hr className="border-2 border-black" />
    </div>
    <div className="flex gap-4 mt-6">
      <div className="w-2/5">
        <div className="flex justify-center gap-16">
          {isNotNil(image_urls)?
          (<Carousel title={name} imageUrls={append(image_url, image_urls)} />):(<img alt={name} className="w-48" src={image_url}/>
          )}
        </div>
      </div>
    
      <div className="w-3/5 space-y-4">
        <Typography>{description}</Typography>
        <Typography>MRP: ${mrp.toFixed(2)}</Typography>
        <Typography className="font-semibold">Offer price: ${offer_price.toFixed(2)}</Typography>
        <Typography className="font-semibold text-green-600">{discountPercentage}% off</Typography>
      </div>
    </div>
  </div>
  );
}
  


export default Product;