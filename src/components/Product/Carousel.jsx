import {Left,Right} from "neetoicons";
import {Button} from "neetoui";
import {useState,useRef,useEffect} from "react";
const Carousel = ({imageUrls,title}) => {
    const [currentIndex,setCurrentIndex]=useState(0);
    const timerRef = useRef(null);
    const handleNext =()=>{
        const nextIndex = (currentIndex+1)%imageUrls.length;
        setCurrentIndex(nextIndex);
    };
    const handlePrev=()=>{
        const prevIndex = (currentIndex-1)%imageUrls.length;
        resetTimer();
        setCurrentIndex(prevIndex);
    }
    const resetTimer = () =>{
        clearInterval(timerRef.current);
        timerRef.current = setInterval(handleNext,3000);
    }
    useEffect(()=>{
        timerRef.current = setInterval(handleNext,3000);
        return () => clearInterval(timerRef.current);
    },[]);
    return (
        <div className="flex flex-col items-center">
            <div className="flex flex-row items-center">
                <Button className="shrink-0 focus-within:ring-0 hover:bg-transparent" 
                icon = {Left}
                style="text"
                onClick={handlePrev}
                />
                <img src={imageUrls[currentIndex]} alt={title} className="max-w-56 w-56 max-h-56 h-56"/>
                <Button className="shrink-0 focus-within:ring-0 hover:bg-transparent"
                icon = {Right}
                style="text"
                onClick={()=>{resetTimer(); handleNext();}}
                />
            </div>
            <div className="flex flex-row space-x-1">
                {imageUrls.map((_,index) => {
                    const defaultClass = "neeto-ui-border-white neeto-ui-rounded-full h-3 w-3 cursor-pointer border";
                    const dotclassName = index===currentIndex ? defaultClass.concat("neeto-ui-bg-white") : defaultClass;
                    return (
                        <span 
                        className ={dotclassName}
                        key={index}
                        onClick={()=>{setCurrentIndex(index); resetTimer();}}
                        />
                    )
                })}
            </div>
        </div>
    );
}
    
export default Carousel;