export default function Products() {
  const shoes = [
    { id: 1, name: "Nike Air", price: "₹5000" },
    { id: 2, name: "Adidas Run", price: "₹4000" },
    { id: 3, name: "Puma Sport", price: "₹3500" },
  ];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Our Shoes</h1>

      <div className="grid grid-cols-3 gap-6">
        {shoes.map((shoe) => (
          <div key={shoe.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{shoe.name}</h2>
            <p className="mt-2">{shoe.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}