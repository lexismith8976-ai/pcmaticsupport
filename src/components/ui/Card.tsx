import Button from './Button'; // 👈 Link hata diya, kyunki use nahi ho raha tha

interface CardProps {
  icon: string;
  title: string;
  description: string;
  features?: string[];
  link: string;
  gradient?: string;
  price?: string;
  popular?: boolean;
}

const Card = ({ 
  icon, 
  title, 
  description, 
  features, 
  link, 
  gradient = "from-blue-600 to-purple-600",
  price,
  popular 
}: CardProps) => {
  return (
    <div className={`group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
      popular ? 'ring-2 ring-blue-500' : ''
    }`}>
      {popular && (
        <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Popular
        </div>
      )}
      
      {/* Top Gradient Bar */}
      <div className={`h-2 bg-gradient-to-r ${gradient}`}></div>
      
      <div className="p-8">
        {/* Icon */}
        <div className={`text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold mb-3">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 mb-4">{description}</p>

        {/* Price if available */}
        {price && (
          <div className="mb-4">
            <span className="text-3xl font-bold">{price}</span>
            <span className="text-gray-600">/mo</span>
          </div>
        )}

        {/* Features List */}
        {features && features.length > 0 && (
          <ul className="space-y-2 mb-6">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Action Button */}
        <Button 
          text="Learn More" 
          variant="outline"
          link={link}
          icon="→"
          iconPosition="right"
        />
      </div>

      {/* Hover Effect Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-300`}></div>
    </div>
  );
};

export default Card;