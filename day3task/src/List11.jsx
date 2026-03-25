import React from 'react'
import './App.css'

export default function List11() {
    const users = [
        { id: 1, name: "Naveen", email: "naveen@gmail.com", city: "Salem", age: 20, phone: "9876783210" },
        { id: 2, name: "Kumar", email: "kumar@gmail.com", city: "Chennai", age: 22, phone: "9124567780" },
        { id: 3, name: "Sathis", email: "sathis@gmail.com", city: "Coimbatore", age: 25, phone: "4448776655" },
        { id: 4, name: "Deva", email: "deva@gmail.com", city: "Madurai", age: 34, phone: "9090905550" },
        { id: 5, name: "Kathir", email: "kathir@gmail.com", city: "Trichy", age: 44, phone: "987129997" },
        { id: 6, name: "jeeva", email: "jeeva@gmail.com", city: "kanniyakumari", age: 49, phone: "9788567800" }
      ];
  return (
    <div>
        
      <ul className='backside'>
        {users.map((userdetails) => (
          <li key={userdetails.id}><div>
            <p className='back1'><strong>Name : </strong>{userdetails.name}</p>
            <p className='back'><strong>Email : </strong>{userdetails.email}</p>
            <p className='back'><strong>City : </strong>{userdetails.city}</p>
            <p className='back'><strong>Age : </strong>{userdetails.age}</p>
            <p className='back'><strong>Phone : </strong>{userdetails.phone}</p>
          </div></li>
        ))}
      </ul>
    </div>
  )
}
