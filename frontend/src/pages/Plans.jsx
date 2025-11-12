import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setPlans } from '../store/slices/subscriptionSlice';
import api from '../utils/api';

const Plans = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { plans } = useSelector((state) => state.subscription);
  const [loading, setLoading] = useState(false);
  const [subscribing, setSubscribing] = useState(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const response = await api.get('/plans');
      dispatch(setPlans(response.data.data));
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (planId) => {
    setSubscribing(planId);
    try {
      await api.post(`/subscribe/${planId}`);
      alert('Subscription successful!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Subscription failed');
    } finally {
      setSubscribing(null);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading plans...</div>;
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">Choose Your Plan</h1>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            Select the perfect plan for your needs
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className="bg-white overflow-hidden shadow rounded-lg divide-y divide-gray-200 flex flex-col justify-between dark:bg-gray-800 dark:divide-gray-700"
          >
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">{plan.name}</h3>
              <div className="mt-2 flex items-baseline">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-gray-100">
                  ${plan.price}
                </span>
                <span className="ml-1 text-xl text-gray-500 dark:text-gray-400">
                  /{plan.duration} days
                </span>
              </div>
              <ul className="mt-6 space-y-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="flex-shrink-0 h-6 w-6 text-green-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="ml-3 text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-4 py-4 sm:px-6">
              <button
                onClick={() => handleSubscribe(plan._id)}
                disabled={subscribing === plan._id}
                className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 dark:bg-indigo-700 dark:hover:bg-indigo-800"
              >
                {subscribing === plan._id ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
