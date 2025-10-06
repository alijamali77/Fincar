import WhoIsFinCar from "../WhoIsFinCar";
import styles from "./WhoIsFinCar.module.css"
import Image from "@/components/Common/NextImage";

function Img({src,alt}) {
    return ( 
        <Image className= {` ${styles.responsiveImage}  rounded-full` } src={src} width="500" height="500" quality={100} alt={alt}/>
     );
}

export default Img;