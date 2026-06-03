import { FiUsers, FiCoffee } from 'react-icons/fi';

const FoodEstimationCard = ({ guests }) => {
  const confirmedGuests = guests
    .filter(g => g.status === 'Confirmed')
    .reduce((sum, g) => sum + g.familyMembers, 0);

  const foodPlates = confirmedGuests;

  return (
    <div className="glassmorphism rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <FiCoffee className="text-primary-500" />
        Food Estimation
      </h2>
      <div className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
          <span className="text-gray-600 dark:text-gray-300">Total Confirmed Guests</span>
          <span className="text-2xl font-bold text-primary-600">{confirmedGuests}</span>
        </div>
        <div className="flex justify-between items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
          <span className="text-gray-600 dark:text-gray-300">Required Food Plates</span>
          <span className="text-2xl font-bold text-purple-600">{foodPlates}</span>
        </div>
        <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-sm text-yellow-800 dark:text-yellow-200">
          <p>💡 Tip: Keep 10% extra plates for last-minute additions</p>
          <p className="mt-1">Recommended: {Math.ceil(foodPlates * 1.1)} plates</p>
        </div>
      </div>
    </div>
  );
};

export default FoodEstimationCard;