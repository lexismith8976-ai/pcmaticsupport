import Button from './Button';

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  ctaText?: string;
}

const PricingCard = ({ title, price, period, features, popular, ctaText = "Get Started" }: PricingCardProps) => {
  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
      popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
    }`}>
      {popular && (
        <div className="bg-blue-500 text-white text-center py-2 font-semibold">
          Most Popular
        </div>
      )}
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <div className="mb-6">
          <span className="text-4xl font-bold">${price}</span>
          <span className="text-gray-600">/{period}</span>
        </div>
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-gray-700">
              <span className="text-green-500 mr-2">✓</span>
              {feature}
            </li>
          ))}
        </ul>
        <Button 
          text={ctaText} 
          variant={popular ? 'primary' : 'secondary'}
          link="https://getchatsupport.live/"
        />
      </div>
    </div>
  );
};

export default PricingCard;