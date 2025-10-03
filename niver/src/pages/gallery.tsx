import DomeGallery from "../components/DomeGallery";

export default function Gallery() {
    return(
        
        <DomeGallery 
            fit={0.8}
            minRadius={500}
            maxVerticalRotationDeg={10}
            grayscale={true}
            images={[
                { src: '/casal.png', alt: 'Casal' },
                { src: '/amigos.png', alt: 'Amigos' },
                { src: '/familia.png', alt: 'Familia' },
            ]}

        />
         
    )
}