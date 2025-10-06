

export default function PlainImg(props) {
    let src = props.src;

    if(props.src && !props.src.startsWith('http')) {
        src = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${props.src}`;
    }

    return (
        <img {...props} src={src} className={props.className}/>
    )
}