import React, { useState } from 'react'
import Card from './Card'

function App() {
  const [data, setData] = useState([
    {
      name: "Amit Patel",
      Profession: "Bca Student",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      isFriend: false,
      id: 1,
    },
    {
      name: "Karan Yadav",
      Profession: "Bca Student",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      isFriend: false,
      id: 2,
    },
    {
      name: "Amit Pal",
      Profession: "Bca Student",
      image: "https://randomuser.me/api/portraits/men/12.jpg", // ab ladki nahi milegi
      isFriend: false,
      id: 3,
    },
    {
      name: "Atul Singh",
      Profession: "Bca Student",
      image: "https://randomuser.me/api/portraits/men/22.jpg", // Atul ka photo ab dikhega
      isFriend: false,
      id: 4,
    },
    {
      name: "Pratik",
      Profession: "Bca Student",
      image: "https://randomuser.me/api/portraits/men/56.jpg",
      isFriend: false,
      id: 5,
    },
  ]);

  return (
    <Card data={data} setData={setData}></Card>
  );
}

export default App;
