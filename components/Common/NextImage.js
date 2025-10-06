import Image from "next/image";

export default function NextImage(props) {
    let src = props.src;

    if(props.src && !props.src.startsWith('http')) {
        src = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${props.src}`;
    }

    return (
        <Image {...props} src={src}/>
    )
}