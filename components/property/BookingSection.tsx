// components/property/BookingSection.tsx
import React, { useState, useMemo } from 'react';

const calculateNights = (start: string, end: string): number => {
    if (!start || !end) return 0;
    const date1 = new Date(start);
    const date2 = new Date(end);
    // Calculate difference in time and convert to days
    const diffTime = Math.abs(date2.getTime() - date1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays > 0 ? diffDays : 0;
};

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut]);
  const totalCost = nights * price;

  return (
    <div className="sticky top-20 bg-white p-8 shadow-2xl rounded-xl border border-gray-100">
      <h3 className="text-3xl font-bold mb-6 text-gray-900">
        ${price}<span className="text-lg font-normal text-gray-600"> / night</span>
      </h3>

      <div className="grid grid-cols-2 gap-2 border border-gray-300 rounded-lg p-2">
        <div className="border-r pr-2">
          <label className="text-xs font-semibold uppercase text-gray-500">Check-in</label>
          <input 
            type="date" 
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full text-base font-medium focus:outline-none" 
          />
        </div>
        <div className="pl-2">
          <label className="text-xs font-semibold uppercase text-gray-500">Check-out</label>
          <input 
            type="date" 
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full text-base font-medium focus:outline-none" 
          />
        </div>
      </div>
      
      <div className="mt-6">
        <button 
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition duration-200 disabled:opacity-50"
          disabled={nights === 0}
        >
          {nights > 0 ? `Reserve for ${nights} nights` : 'Select Dates'}
        </button>
      </div>

      {nights > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between text-gray-700">
            <p className="font-medium">${price} x {nights} nights</p>
            <p className="font-medium">${totalCost.toFixed(2)}</p>
          </div>
          <div className="flex justify-between text-xl font-bold mt-3 pt-3 border-t-2 border-gray-900">
            <p>Total before taxes</p>
            <p>${totalCost.toFixed(2)}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSection;