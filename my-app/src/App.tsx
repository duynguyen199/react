import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import type { Clothing, Computer } from './types/productType';

function App() {

  const student = {
    name: 'Le Viet Dung',
    age: 20,
    address: 'Ha Noi',
    school: 'FPT University',
    hobbies: ['code', 'sleep'],
  };


  const tShirt :Clothing = {
    id:190,
    name:"T-shirt",
    description:"Ao thun",
    caterogy: "Ao ngan",
    price: 99,
    color: "White",
    size: "S",
    typeClothes:"t-shirt"
  }

  const myMac : Computer ={
    id:8888,
    name: "Macbook Pro",
    description:" ABC",
    caterogy: "Laptop",
    price:2100,
    color: "Gray",
    screen: 20,
    operatingType:"MacOS"
  }
  return (
    <>
        <div>
            <h1>Name: {tShirt.name}</h1>
            <p> id: {tShirt.id}</p>
            <p>description: {tShirt.description}</p>
            <p>School: {student.school}</p>
            <p> Hobbies: {student.hobbies.join(",")}</p>
        </div>
    </>
  )
}

export default App
