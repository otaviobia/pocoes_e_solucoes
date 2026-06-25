function ImageCard ({ name, description, image }) 
{
    return (
        <div className="text-center flex flex-col">
            <img className="aspect-video object-cover pb-2" src={image} alt={name} />
            <h3 className="text-destaque text-xl">{name}</h3>
            <p>{description}</p>
        </div>
    );
}

export default ImageCard;