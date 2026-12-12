import { Product } from '../types';
import polarizedMiel from '../images/palarizado-madera.jpg';
import polarizedCarey from '../images/polarizado-cafe.jpg';
import polarizedBlackBold from '../images/polarizado-negro.jpg';
import polarizedBlackPins from '../images/polarizado-negromate.jpg';
import polarizedGreen from '../images/polarizado-verde.jpg';
import acetateHoneyModel from '../images/Acetatto polarizado 2.jpg';
import acetateBlackPinsModel from '../images/Acetatto polarizados 3.jpg';
import acetateBlackGreenModel from '../images/Acetato polarizado 4.jpg';
import acetateTortoiseModel from '../images/Acetato polarizado 5.jpg';
import aviatorPolarizedBrown from '../images/aviador-polarizado-2.png';
import aviatorPolarizedGreen from '../images/aviador-polarizado-3.png';
import aviatorPolarizedBlue from '../images/aviador-polarizado-4.png';
import aviatorPolarizedGray from '../images/aviador-polarizado-5.png';
import catEyeBlackPolarized from '../images/cat-eye-negro-polarizado.jpeg';
import catEyeTortoisePolarized from '../images/cat-eye-carey-polarizado.jpeg';

export const IMAGES = {
    aviator_brown: aviatorPolarizedBrown,
    aviator_green: aviatorPolarizedGreen,
    aviator_blue: aviatorPolarizedBlue,
    aviator_gray: aviatorPolarizedGray,
    cat_eye_black: catEyeBlackPolarized,
    cat_eye_tortoise: catEyeTortoisePolarized,
    polarized_miel: polarizedMiel,
    polarized_carey: polarizedCarey,
    polarized_black_bold: polarizedBlackBold,
    polarized_black_pins: polarizedBlackPins,
    polarized_green: polarizedGreen
};

export const products: Product[] = [
    {
        id: 1,
        name: "Aviator Premium",
        price: 1399,
        material: "Metal",
        image: IMAGES.aviator_brown,
        category: "Polarizado",
        shape: "Aviador",
        description: "El clásico que nunca muere. Diseñado originalmente para pilotos estadounidenses, el diseño Aviator se ha convertido en un ícono de estilo y calidad. Marco ligero de metal con doble puente.",
        frameColors: ['Dorado', 'Plateado'],
        lensColors: ['Negro', 'Café', 'Verde'],
        variants: [
            { frame: 'Dorado', lens: 'Negro', image: IMAGES.aviator_gray },
            { frame: 'Dorado', lens: 'Café', image: IMAGES.aviator_brown },
            { frame: 'Dorado', lens: 'Verde', image: IMAGES.aviator_green },
            { frame: 'Plateado', lens: 'Negro', image: IMAGES.aviator_gray },
            { frame: 'Plateado', lens: 'Café', image: IMAGES.aviator_brown },
            { frame: 'Plateado', lens: 'Verde', image: IMAGES.aviator_blue },
        ]
    },
    {
        id: 4,
        name: "Cat Eye Bella",
        price: 1399,
        material: "Inyectado",
        image: IMAGES.cat_eye_black,
        hoverImage: IMAGES.cat_eye_tortoise,
        imageScale: 1.18,
        category: "Polarizado",
        shape: "Cat Eye",
        description: "Feminidad y audacia en un solo diseño. La forma Cat Eye levanta la mirada y añade un toque de glamour instantáneo a cualquier outfit.",
        frameColors: ['Negro', 'Leopardo', 'Rojo'],
        lensColors: ['Negro Degradado', 'Café']
    },
    {
        id: 7,
        name: "Aviador Brown",
        price: 1399,
        material: "Acetato",
        image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?q=80&w=600&auto=format&fit=crop",
        category: "Polarizado",
        shape: "Cuadrado",
        description: "Acetato de alta densidad pulido a mano. Un marco grueso que impone presencia y ofrece máxima durabilidad.",
        frameColors: ['Havana', 'Negro', 'Azul Marino'],
        lensColors: ['Gris']
    },
    {
        id: 10,
        name: "Aviator Black",
        price: 1399,
        material: "Metal",
        image: IMAGES.aviator_gray,
        category: "Polarizado",
        shape: "Aviador",
        description: "La elegancia del negro total. Marco metálico negro mate con lentes oscuros para un look misterioso y sofisticado.",
        frameColors: ['Negro Mate'],
        lensColors: ['Negro Total']
    },
    {
        id: 15,
        name: "Aviador Titanum",
        price: 1399,
        material: "Titanio",
        image: IMAGES.aviator_green,
        category: "Polarizado",
        shape: "Cuadrado",
        description: "Ingeniería de precisión en forma cuadrada. Ideal para rostros redondos u ovalados que buscan estructura y ligereza.",
        frameColors: ['Negro Satinado', 'Gunmetal'],
        lensColors: ['Gris Polarizado']
    },
    {
        id: 17,
        name: "Aviador Light",
        price: 1399,
        material: "Madera",
        image: "https://images.unsplash.com/photo-1570215778372-2a9b36d0800b?q=80&w=600&auto=format&fit=crop",
        category: "Polarizado",
        shape: "Redondo",
        description: "Madera de bambú clara, perfecta para el verano y la playa. Flotan en el agua gracias a la ligereza del material.",
        frameColors: ['Bambú Natural'],
        lensColors: ['Ámbar']
    },
    {
        id: 18,
        name: "Cat eye Carey",
        price: 1399,
        material: "Inyectado",
        image: IMAGES.cat_eye_tortoise,
        imageScale: 1.18,
        category: "Polarizado",
        shape: "Cat Eye",
        description: "Aerodinámicos y ligeros. Diseñados para corredores y ciclistas que necesitan protección sin peso extra.",
        frameColors: ['Rojo/Negro', 'Azul/Negro'],
        lensColors: ['Rojo Multilayer']
    },
    {
        id: 21,
        name: "Titanium Flex",
        price: 1399,
        material: "Titanio",
        image: IMAGES.aviator_blue,
        category: "Polarizado",
        shape: "Aviador",
        description: "Varillas de memoria flexible que pueden doblarse sin romperse. La tecnología más avanzada en metalurgia óptica.",
        frameColors: ['Plata Mate'],
        lensColors: ['Azul Zafiro']
    },
    {
        id: 25,
        name: "Acetato Miel Redondeado",
        price: 1399,
        material: "Acetato",
        image: IMAGES.polarized_miel,
        hoverImage: acetateHoneyModel,
        imageScale: 1.20,
        category: "Polarizado",
        shape: "Cuadrado",
        description: "Armazón cuadrado de esquinas suaves en acetato translúcido color miel, con lentes verde oscuro.",
        frameColors: ["Miel translúcido"],
        lensColors: ["Verde oscuro"]
    },
    {
        id: 26,
        name: "Acetato Carey Habana",
        price: 1399,
        material: "Acetato",
        image: IMAGES.polarized_carey,
        hoverImage: acetateTortoiseModel,
        imageScale: 1.20,
        category: "Polarizado",
        shape: "Cuadrado",
        description: "Armazón cuadrado de acetato con patrón carey habana y lentes color café.",
        frameColors: ["Carey habana"],
        lensColors: ["Café"]
    },
    {
        id: 27,
        name: "Acetato Negro Bold",
        price: 1399,
        material: "Acetato",
        image: IMAGES.polarized_black_bold,
        hoverImage: acetateBlackGreenModel,
        imageScale: 1.20,
        category: "Polarizado",
        shape: "Cuadrado",
        description: "Armazón negro grueso de líneas rectangulares suaves con lentes oscuros degradados.",
        frameColors: ["Negro brillante"],
        lensColors: ["Gris degradado"]
    },
    {
        id: 28,
        name: "Acetato Negro con Remaches",
        price: 1399,
        material: "Acetato",
        image: IMAGES.polarized_black_pins,
        hoverImage: acetateBlackPinsModel,
        imageScale: 1.20,
        category: "Polarizado",
        shape: "Cuadrado",
        description: "Armazón negro geométrico con detalles metálicos en las varillas y lentes ahumados.",
        frameColors: ["Negro brillante"],
        lensColors: ["Gris ahumado"]
    },
    {
        id: 29,
        name: "Acetato Negro Mica Verde",
        price: 1399,
        material: "Acetato",
        image: IMAGES.polarized_green,
        hoverImage: acetateBlackGreenModel,
        imageScale: 0.78,
        category: "Polarizado",
        shape: "Cuadrado",
        description: "Armazón cuadrado de acetato negro con micas verde claro.",
        frameColors: ["Negro brillante"],
        lensColors: ["Verde"]
    }
];
