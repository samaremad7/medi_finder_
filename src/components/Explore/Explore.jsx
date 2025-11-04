import React from 'react';

const Explore = () => {
  // هنا كاتيجوريات الشكل البيضاوي
  const topCategories = [
    { name: "Analgesics & Antipyretics", size: "medium", image: "💊" },
    { name: "Respiratory / Bronchodilators", size: "large", image: "💊" },
    { name: "Antibiotics", size: "small", image: "💊" },
    { name: "Gastrointestinal", size: "small", image: "💊" },
    { name: "Non-Steroidal Anti-Inflammatory Drugs", size: "large", image: "💊" },
    { name: "Cardiovascular", size: "medium", image: "💊" }
  ];

  const getSizeClasses = (size) => {
    switch(size) {
      case 'small': return 'w-64 h-20';
      case 'medium': return 'w-80 h-20';
      case 'large': return 'w-96 h-20';
      default: return 'w-64 h-20';
    }
  };

  // هنا 7 كاتيجوريات للأدوية
  const medicineCategories = [
    "Analgesics & Antipyretics", 
    "Antibiotics", 
    "Respiratory / Bronchodilators", 
    "Gastrointestinal", 
    "Non-Steroidal Anti-Inflammatory Drugs", 
    "Cardiovascular", 
    "Antidiabetics"
  ];

  const sampleMedicines = [
    { name: "Panadol", rating: 4, price: "50", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Aspirin", rating: 5, price: "30", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Ibuprofen", rating: 4, price: "40", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Cetirizine", rating: 3, price: "60", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Metformin", rating: 5, price: "80", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Amoxicillin", rating: 4, price: "100", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
  ];

  // component الأدوية مع الأيقونات الكاملة
  const MedicineCard = ({ name, rating, price, image }) => (
    <div className="bg-white rounded-lg duration-300">
      <div className="relative">
        <img src={image} alt={name} className="w-full h-48 object-cover rounded-t-lg"/>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {/* أيقونة السلة */}
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
          
          {/* أيقونة القلب */}
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-800 mb-1 truncate">{name}</h3>
        <div className="flex items-center mb-1">
          {[...Array(5)].map((_, index) => (
            <svg key={index} className={`w-3 h-3 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          ))}
        </div>
        <p className="text-xs font-semilight text-gray-700">{price} EGP</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* الجزء الأول: الكاتيجوريات البيضاوية */}
        <div className="mb-16">
          <h1 className="text-4xl font-semibold text-gray-800 mb-8">Top Categories</h1>
          <div className="flex flex-wrap gap-6"> 
            {topCategories.map((category, index) => (
              <div key={index} className={`${getSizeClasses(category.size)} bg-gray-200 rounded-full flex items-center justify-between text-gray-800 cursor-pointer px-6`}>
                <h3 className="font-semibold text-sm whitespace-nowrap">{category.name}</h3>
                <div className="text-2xl">{category.image}</div>
              </div>
            ))}
          </div>
        </div>

        {/* الجزء الثاني: 7 أقسام الأدوية */}
        {medicineCategories.map((category, index) => (
          <div key={index} className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {sampleMedicines.map((medicine, medIndex) => (
                <MedicineCard key={medIndex} name={medicine.name} rating={medicine.rating} price={medicine.price} image={medicine.image}/>
              ))}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Explore;