import React from 'react';
import { motion } from 'framer-motion';
import { OrderCardProps } from '../types/Order';
import { useElapsedTime } from '../hooks/useElapsedTime';

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  const { timeString, timeStatus } = useElapsedTime(order.createdAt);



  const getLeftBorderColor = () => {
    switch (order.type) {
      case 'Доставка':
        return 'border-l-green-500';
      case 'Касса':
      case 'Киоск':
        return 'border-l-yellow-500';
      case 'Зал':
        return 'border-l-gray-400';
      case 'Авто':
        return 'border-l-blue-500';
      default:
        return 'border-l-gray-300';
    }
  };

  const getCardBackgroundColor = () => {
    switch (order.type) {
      case 'Доставка':
        return 'bg-green-50';
      case 'Касса':
      case 'Киоск':
        return 'bg-yellow-50';
      case 'Зал':
        return 'bg-gray-50';
      case 'Авто':
        return 'bg-blue-50';
      default:
        return 'bg-gray-50';
    }
  };

  const getCardStyles = () => {
    switch (timeStatus) {
      case 'critical':
        return 'border-2 border-red-500 shadow-lg shadow-red-200';
      case 'danger':
        return 'border-2 border-red-500';
      case 'warning':
        return 'border-2 border-yellow-500';
      default:
        return 'border border-gray-200';
    }
  };

  const getTimeStyles = () => {
    switch (timeStatus) {
      case 'critical':
        return 'text-red-700 bg-red-200 border-2 border-red-400';
      case 'danger':
        return 'text-red-600 bg-red-100';
      case 'warning':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };



  const getTypeStyles = () => {
    switch (order.type) {
      case 'Доставка':
        return 'bg-green-600 text-white'; // Темно-зеленый бейдж
      case 'Касса':
      case 'Киоск':
        return 'bg-yellow-100 text-yellow-800';
      case 'Зал':
        return 'bg-gray-600 text-white'; // Серый бейдж для зала
      case 'Авто':
        return 'bg-blue-600 text-white'; // Синий бейдж для авто
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        x: timeStatus === 'critical' ? [0, -2, 2, -2, 2, 0] : 0,
        scale: timeStatus === 'critical' ? [1, 1.02, 1, 1.02, 1] : 1
      }}
      transition={{ 
        duration: 0.3,
        x: timeStatus === 'critical' ? {
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        } : {},
        scale: timeStatus === 'critical' ? {
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        } : {}
      }}
            className={`rounded-2xl shadow-md transition-all duration-300 border-l-8 ${getLeftBorderColor()} ${getCardStyles()} ${getCardBackgroundColor()} ${timeStatus === 'critical' ? 'shadow-lg shadow-red-200' : ''}`}
    >
      <div className="p-4 flex flex-col">
        {/* Header with Order Number and Type */}
        <div className="flex items-center justify-between mb-2">
                  <div className="font-montserrat font-semibold text-xl text-primary">
          №{order.id}
        </div>
          <div className="flex flex-col items-end gap-1">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeStyles()}`}>
              {order.type}
            </span>
            <span className="text-xs text-secondary bg-gray-100 px-2 py-1 rounded-full">
              {order.serving}
            </span>
          </div>
        </div>
        
        {/* Timer */}
        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded font-montserrat font-semibold text-lg mb-3 w-fit ${getTimeStyles()}`}>
          ⏱ {timeString}
        </div>
        
        {/* Order Items - растягивается на оставшееся место */}
                {/* Order Items */}
        <div className="flex-1">
          <p className="text-secondary text-sm font-montserrat">
            {order.items.join(', ')}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default OrderCard;