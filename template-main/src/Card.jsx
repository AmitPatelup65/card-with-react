import React from 'react';

function Card({ data, setData }) {
  const handleclick = (id) => {
    const update = data.map((item) =>
      item.id === id ? { ...item, isfriend: !item.isfriend } : item
    );
    setData(update);
  };

  return (
    <div className="flex flex-wrap gap-10 bg-blue-950 min-h-screen justify-center items-center p-10">
      {data.map((item) => (
        <div
          key={item.id}
          className="max-w-xs w-72 rounded-2xl h-auto overflow-hidden shadow-lg 
          bg-green-200 border border-gray-300 hover:shadow-2xl 
          transition-all duration-500 transform hover:-translate-y-2"
        >
          {/* Image */}
          <div className="flex justify-center mt-6">
            <img
              className="w-40 h-40 object-cover rounded-full 
              transition-transform duration-500 hover:scale-110"
              src={item.image}
              alt={item.name}
            />
          </div>

          {/* Content */}
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900">{item.name}</h2>
            <p className="text-yellow-600 mt-2">{item.Profession}</p>

            {/* Button */}
            <button
              onClick={() => handleclick(item.id)}
              className={`mt-6 px-6 py-2 text-white rounded-xl font-medium
              transition-all duration-500 transform hover:scale-105 
              ${item.isfriend ? "bg-yellow-500 hover:bg-yellow-600" : "bg-red-500 hover:bg-red-600"}`}
            >
              {item.isfriend ? "Friend" : "Add To Friend"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;
