import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FAQPage.css';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  // Process
  {
    category: 'Process',
    question: 'How long does the installation process take?',
    answer: 'Most installations are completed in 1-2 days. The total project timeline, including site assessment, permits, and equipment ordering, typically ranges from 3-10 weeks depending on the complexity of the project and the type of system being installed.',
  },
  {
    category: 'Process',
    question: 'Do I need to be home during installation?',
    answer: 'Yes, we recommend that an adult (18+) be present during the installation. This allows us to walk you through the system operation and answer any questions. Most installations take 4-8 hours.',
  },
  {
    category: 'Process',
    question: 'Will you handle the permits?',
    answer: 'Yes! We handle all permitting and inspections as part of our service. Permit requirements vary by municipality, but we\'re familiar with requirements throughout Massachusetts.',
  },
  // Rebates
  {
    category: 'Rebates',
    question: 'How do Mass Save rebates work?',
    answer: 'Mass Save rebates are applied after installation. We submit the rebate application on your behalf, and the rebate check is typically mailed to you within 4-8 weeks. The rebate amount depends on the equipment efficiency and whether you\'re switching from fossil fuels.',
  },
  {
    category: 'Rebates',
    question: 'Can I combine Mass Save rebates with the federal tax credit?',
    answer: 'Yes! Mass Save rebates and federal tax credits can be combined. The federal tax credit is claimed on your tax return and provides up to 30% of installation costs (maximum $2,000 per year) for qualifying heat pump systems.',
  },
  {
    category: 'Rebates',
    question: 'What is the fuel switching bonus?',
    answer: 'If you\'re converting from oil, propane, or natural gas to an electric heat pump, you may qualify for an additional rebate of $1,000-$2,000. This is on top of the standard equipment rebate.',
  },
  // Equipment
  {
    category: 'Equipment',
    question: 'What brands do you install?',
    answer: 'We install a variety of brands including Daikin, Bosch, Goodman, Gree, and TCL. We offer options across budget, mid-range, and premium tiers to fit different needs and budgets.',
  },
  {
    category: 'Equipment',
    question: 'What\'s the difference between a mini-split and central system?',
    answer: 'Mini-splits are ductless systems with individual units in each zone, offering maximum efficiency and zone control. Central systems use existing ductwork to distribute conditioned air throughout the home. We can help you decide which is best for your situation.',
  },
  {
    category: 'Equipment',
    question: 'How long do heat pumps last?',
    answer: 'With proper maintenance, heat pumps typically last 15-20 years. We offer systems with warranties ranging from 5-12 years depending on the brand and model.',
  },
  // Costs
  {
    category: 'Costs',
    question: 'How much does a new system cost?',
    answer: 'Costs vary based on home size, system type, and brand. A typical single-zone mini-split might cost $4,000-$8,000, while a whole-home heat pump system could range from $12,000-$25,000. After rebates, your out-of-pocket cost could be significantly lower.',
  },
  {
    category: 'Costs',
    question: 'Do you offer financing?',
    answer: 'Yes! Through Mass Save\'s HEAT Loan program, qualified customers can get 0% interest financing for up to 7 years on energy efficiency improvements, including heat pump installations.',
  },
  {
    category: 'Costs',
    question: 'Is there a fee for estimates?',
    answer: 'No! Site assessments and detailed quotes are completely free with no obligation.',
  },
  // Privacy
  {
    category: 'Privacy',
    question: 'What do you do with my information?',
    answer: 'Your information is only collected when you choose to proceed with a quote or booking. We never sell or share your data with third parties. Your information is used solely to process your request and provide service.',
  },
  {
    category: 'Privacy',
    question: 'Can I browse without providing my information?',
    answer: 'Absolutely! You can use our wizard to explore options, see pricing estimates, and calculate rebates without providing any personal information. We only ask for contact details if you decide to proceed.',
  },
];

const categories = ['All', 'Process', 'Rebates', 'Equipment', 'Costs', 'Privacy'];

const FAQPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFaqs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <div className="faq-page__container">
        {/* Hero */}
        <section className="faq-hero">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about our services, rebates, and process.</p>
        </section>

        {/* Categories */}
        <div className="faq-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`faq-categories__btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="faq-list">
          {filteredFaqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
            >
              <button 
                className="faq-item__question"
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.question}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className="faq-item__answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <section className="faq-cta">
          <h2>Still Have Questions?</h2>
          <p>Can't find what you're looking for? Start our guided wizard to get personalized information, or contact us directly.</p>
          <div className="faq-cta__buttons">
            <Link to="/wizard" className="faq-cta__btn faq-cta__btn--primary">
              Start Your Project
            </Link>
            <a href="tel:+1234567890" className="faq-cta__btn faq-cta__btn--secondary">
              Call (123) 456-7890
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default FAQPage;

