export interface Product{
    id:number,
    name:string,
    description:string,
    caterogy: string,
    price:number,
    color: string
}

type ClothingSize = "S" | "M" | "L" | "XL"
type ComputerScreenSize = 14 | 16 | 20 | 22
type ComputerOperator = "MacOS" | "Window"
export interface Clothing extends Product{
    size: ClothingSize,
    typeClothes: string,
}


export interface Computer extends Product{
    screen: ComputerScreenSize,
    operatingType: ComputerOperator,
}

