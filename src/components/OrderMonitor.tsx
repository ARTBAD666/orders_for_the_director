import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Order, OrderType } from '../types/Order';
import OrderCard from '../components/OrderCard';
import { generateMockOrders, sortOrdersByAge } from '../utils/mockData';

const OrderMonitor: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filterType, setFilterType] = useState<OrderType>('Все');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Загрузка и обновление данных каждые 10 секунд
  useEffect(() => {
    const updateOrders = () => {
      const mockOrders = generateMockOrders();
      setOrders(sortOrdersByAge(mockOrders));
      setLastUpdate(new Date());
    };

    updateOrders();
    const interval = setInterval(updateOrders, 10000);

    return () => clearInterval(interval);
  }, []);

  // Обновление времени каждую секунду для корректного отображения статистики
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Фильтрация заказов
  const filteredOrders = orders.filter(order => 
    filterType === 'Все' || order.type === filterType
  );

  // Вычисление времени самого долгого заказа
  const getLongestOrderTime = () => {
    if (filteredOrders.length === 0) return '00:00';
    
    const longestOrder = filteredOrders.reduce((longest, current) => {
      const longestTime = new Date(longest.createdAt).getTime();
      const currentOrderTime = new Date(current.createdAt).getTime();
      return currentOrderTime < longestTime ? current : longest;
    });
    
    const elapsed = Math.floor((currentTime.getTime() - new Date(longestOrder.createdAt).getTime()) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

    const orderTypes: OrderType[] = ['Все', 'Доставка', 'Касса', 'Киоск', 'Зал', 'Авто'];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-montserrat font-semibold text-primary mb-2">
              Order Monitor
            </h1>
            <p className="text-secondary text-sm md:text-base">
              Последнее обновление: {lastUpdate.toLocaleTimeString('ru-RU')}
            </p>
          </div>
          
          {/* Фильтры */}
          <div className="mt-4 md:mt-0">
            <div className="flex flex-wrap gap-2">
              {orderTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    filterType === type
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Легенда цветов */}
            {/* Color Legend */}
      <div className="mb-6 bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-montserrat font-semibold text-primary mb-3">
          Цветовая легенда:
        </h3>
        
        {/* Типы заказов */}
        <div className="mb-3">
          <h4 className="text-xs font-medium text-gray-600 mb-2">Типы заказов (цветная линия + бледный фон):</h4>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-6 bg-green-50 border-l-4 border-green-500 rounded-sm"></div>
              <span className="text-secondary">Доставка</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-6 bg-yellow-50 border-l-4 border-yellow-500 rounded-sm"></div>
              <span className="text-secondary">Касса, Киоск</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-6 bg-gray-50 border-l-4 border-gray-300 rounded-sm"></div>
              <span className="text-secondary">Зал</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-6 bg-blue-50 border-l-4 border-blue-500 rounded-sm"></div>
              <span className="text-secondary">Авто</span>
            </div>
          </div>
        </div>
        
        {/* Способы подачи */}
        <div className="mb-2">
          <h4 className="text-xs font-medium text-gray-600 mb-2">Способы подачи:</h4>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">В пакете</span>
              <span className="text-secondary">- упаковка с собой</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">На подносе</span>
              <span className="text-secondary">- подача на месте</span>
            </div>
          </div>
        </div>
        
        <div className="text-xs text-secondary">
          * Красная/желтая обводка появляется при превышении времени приготовления<br/>
          * Заказы старше 14 минут медленно вибрируют для привлечения внимания
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <div className="bg-cardBg rounded-lg p-4 text-center">
          <div className="text-2xl font-montserrat font-semibold text-primary">
            {filteredOrders.length}
          </div>
          <div className="text-sm text-secondary">Всего заказов</div>
        </div>
        
        <div className="bg-red-100 rounded-lg p-4 text-center border-2 border-red-300">
          <div className="text-2xl font-montserrat font-semibold text-red-700">
            {filteredOrders.filter(order => {
              const elapsed = (new Date().getTime() - new Date(order.createdAt).getTime()) / (1000 * 60);
              return elapsed >= 14;
            }).length}
          </div>
          <div className="text-sm text-red-700">Критично! (&gt;14 мин)</div>
        </div>
        
        <div className="bg-red-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-montserrat font-semibold text-red-600">
            {filteredOrders.filter(order => {
              const elapsed = (new Date().getTime() - new Date(order.createdAt).getTime()) / (1000 * 60);
              return elapsed >= 7 && elapsed < 14;
            }).length}
          </div>
          <div className="text-sm text-red-600">Опасно (7-14 мин)</div>
        </div>
        
        <div className="bg-yellow-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-montserrat font-semibold text-yellow-700">
            {filteredOrders.filter(order => {
              const elapsed = (new Date().getTime() - new Date(order.createdAt).getTime()) / (1000 * 60);
              return elapsed >= 4 && elapsed < 7;
            }).length}
          </div>
          <div className="text-sm text-yellow-700">Внимание (4-7 мин)</div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-montserrat font-semibold text-green-600">
            {filteredOrders.filter(order => {
              const elapsed = (new Date().getTime() - new Date(order.createdAt).getTime()) / (1000 * 60);
              return elapsed < 4;
            }).length}
          </div>
          <div className="text-sm text-green-600">В норме (&lt;4 мин)</div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-montserrat font-semibold text-purple-600">
            {getLongestOrderTime()}
          </div>
          <div className="text-sm text-purple-600">Самый долгий</div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 items-start">
        <AnimatePresence>
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-12"
            >
              <div className="text-4xl mb-4">📦</div>
              <p className="text-secondary text-lg">
                Нет заказов для отображения
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OrderMonitor;