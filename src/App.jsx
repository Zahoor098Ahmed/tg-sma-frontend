
import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [openIndex, setOpenIndex] = useState(null);
  const [isAtTop, setIsAtTop] = useState(true);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroHeight = heroRef.current.offsetHeight;
        const scrollThreshold = heroHeight / 2;
        setIsAtTop(window.scrollY <= scrollThreshold);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const faqs = [
    { question: 'What is Alter?', answer: 'A detailed analysis document showing your biggest revenue bottleneck and step-by-step fix plan' },
    { question: 'Is Alter optimized for SEO?', answer: '5 minutes for you to complete the assessment, 48 hours for us to send your custom analysis' },
    { question: 'Do I need coding skills to use Alter?', answer: 'Yes, completely free. We\'re building case studies for our methodology and need the data' },
    { question: 'Can I customize Alter to fit my brand?', answer: 'You get your report with no pressure to buy anything. If you want help implementing it, we can talk then' },
    { question: 'Does Alter include mobile responsiveness?', answer: 'Never. We use your data only for your analysis—that\'s it' },
  ];

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <p>⚡ Limited Time: Free Sales Process Audits for Qualifying B2B Companies</p>
        </div>
      </div>

      {/* Header */}
      <div className={`header-wrapper ${isAtTop ? 'header-at-top' : ''}`}>
        <header>
          <div className="container header-container">
            <div className="logo-container">
              <a href="/">
                <img src="/src/assets/images/closimo_logo.png" alt="CLOSIMO Logo" />
              </a>
            </div>
            <nav>
              <ul className="nav-links">
                <li><a href="#hero">Home</a></li>
                <li><a href="#solutions">Solutions</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#faqs">FAQs</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>
            <a href="mailto:audit@closimo.com" className="cta-button">Start My Free Audit</a>
          </div>
        </header>
      </div>

      {/* Hero Section */}
      <section id="hero" className="hero" ref={heroRef}>
        <div className="container">
          <div className="badge">For B2B Companies with 2+ Person Sales Teams</div>
          <h1>Stop Losing Deals. <br />Find Your Biggest Sales Bottleneck <br />In 5 Minutes.</h1>
          <p>Let us show you exactly what's costing you deals—and more importantly, how to fix it. We'll send you a detailed analysis in 48 hours.</p>
          <button className="cta-button">Get My Free Sales Process Audit</button>
          <div className="trust-badges">
            <button className="badge" style={{ borderRadius: '5px', borderColor: 'var(--primary-color)' }}>✅ Free • No sales pressure • 48-hour delivery</button>
            <br />
             {/* <p className="badge">⭐⭐⭐⭐⭐</p> */}
            <br />
            <p className="badge">Loved by 100+ Entrepreneurs</p>
            <br />
            <p className="badge">67 B2B companies across SaaS, consulting, and professional services used this last quarter</p>
          </div>
          <div className="trusted-companies">
         <h3>Trusted by Industry Leaders</h3>
          <div className="company-logos">
            <div className="logos-wrapper">
            {[
            { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxgSFl8Xrk8SYZ0AMZAdTtk8s-nAwtSqJSxP_eNO5fTGg35fZ5DxhVVFhAYcLohrjBBrk&usqp=CAU', name: 'Goodwill' },
            { src: 'https://icon2.cleanpng.com/lnd/20240424/abu/transparent-food-logo-fork-spoon-knife-metal-silverware-set-with-unique-design-features6629b275a146e3.03435483.webp', name: 'FoodPoint' },
            { src: 'https://w7.pngwing.com/pngs/133/309/png-transparent-and-computer-computers-hardware-screen-time-computers-and-hardware-icon-thumbnail.png', name: 'Screentime' },
            { src: 'https://w7.pngwing.com/pngs/234/234/png-transparent-computer-icons-business-customer-e-commerce-business-service-people-employment-thumbnail.png', name: 'Segment' },
            { src: 'https://png.pngtree.com/png-clipart/20190515/original/pngtree-vector-shutter-icon-png-image_4101458.jpg', name: 'Shutterframe' },
            // First set of duplicates for seamless looping
            { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxgSFl8Xrk8SYZ0AMZAdTtk8s-nAwtSqJSxP_eNO5fTGg35fZ5DxhVVFhAYcLohrjBBrk&usqp=CAU', name: 'Goodwill' },
            { src: 'https://icon2.cleanpng.com/lnd/20240424/abu/transparent-food-logo-fork-spoon-knife-metal-silverware-set-with-unique-design-features6629b275a146e3.03435483.webp', name: 'FoodPoint' },
            { src: 'https://w7.pngwing.com/pngs/133/309/png-transparent-and-computer-computers-hardware-screen-time-computers-and-hardware-icon-thumbnail.png', name: 'Screentime' },
            { src: 'https://w7.pngwing.com/pngs/234/234/png-transparent-computer-icons-business-customer-e-commerce-business-service-people-employment-thumbnail.png', name: 'Segment' },
            { src: 'https://png.pngtree.com/png-clipart/20190515/original/pngtree-vector-shutter-icon-png-image_4101458.jpg', name: 'Shutterframe' },
            // First set of duplicates for seamless looping
            { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxgSFl8Xrk8SYZ0AMZAdTtk8s-nAwtSqJSxP_eNO5fTGg35fZ5DxhVVFhAYcLohrjBBrk&usqp=CAU', name: 'Goodwill' },
            { src: 'https://icon2.cleanpng.com/lnd/20240424/abu/transparent-food-logo-fork-spoon-knife-metal-silverware-set-with-unique-design-features6629b275a146e3.03435483.webp', name: 'FoodPoint' },
          ].map((company) => (
            <div key={`${company.name}-${Math.random()}`} className="company-logo">
              <img src={company.src} alt={`${company.name} Logo`} />
              <p>{company.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="problem-section">
        <div className="container">
          <h2>We Bet You've Been Dealing With These Same Frustrations...</h2>
          <p>Every CEO we work with mentions these exact patterns. See if this sounds familiar:</p>
          <div className="features-grid">
            {[
              { icon: '💼', title: 'Your team stays busy but deals arent closing', text: 'Lots of activity, lots of meetings, but somehow the pipeline just isn\'t converting like it should' },
              { icon: '👻', title: 'Good prospects just vanish', text: 'They seem interested, then go quiet. You follow up a few times and... nothing' },
              { icon: '🔍', title: 'You can\'t put your finger on what\'s actually broken', text: 'Something\'s not working, but you can\'t figure out exactly what it is' },
            ].map((feature) => (
              <div key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
          <p className="problem-footer">If even one of these sounds familiar, there's a reason. Most teams don't realize they're stuck here until they see the data. And we can help you fix it.</p>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section id="solutions" className="value-proposition">
        <div className="container">
          <h2>Here's What You Get (Worth $10,000)</h2>
          <div className="features-grid">
            {[
              { icon: '🔍', title: 'Pinpoint Exactly Where You\'re Losing Deals', text: 'We\'ll examine every stage of your process to find where you\'re losing deals' },
              { icon: '📈', title: 'ROI-ranked improvement list', text: 'The 3 changes that\'ll make the biggest difference to your bottom line' },
              { icon: '🎯', title: 'Your step-by-step fix-it plan', text: 'Exactly what to do, when to do it, and what results to expect' },
            ].map((value) => (
              <div key={value.title} className="feature-card">
                <div className="feature-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
          <div className="process-flow">
            {[
              { icon: '📝', text: 'Quick assessment' },
              { icon: '🔬', text: '6-hour analysis' },
              { icon: '📋', text: 'Your action plan' },
            ].map((step, index) => (
              <div key={step.text} className="process-step">
                <div className="process-icon">{step.icon}</div>
                <span>{step.text}</span>
                {index < 2 && <div className="process-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <p className="section-subtitle">Trusted by Innovators Worldwide</p>
          <h2>What Our Users Say</h2>
          <p>Hear from businesses who've transformed their workflows with our solutions</p>
          <div className="testimonials-grid">
            {[
              { quote: 'I thought I was doing everything right. Turns out I was following up 3 days too late no wonder prospects went cold. Fixed that one thing, closed 40% more deals..', author: 'Sarah Chen, SaaS CEO', role: 'owner of planko'  },
              { quote: 'We were qualifying at the wrong stage. We had no idea. Changed it based on their recommendations, and our revenue jumped $300K in 90 days..', author: 'Mike Rodriguez, Manufacturing VP', role: 'owner of saan' },
              { quote: '"Turns out our CRM was the bottleneck. We never would have figured that out ourselves. Switched systems, and team productivity went up 60%..', author: 'Jennifer Kim, Services Founder', role: 'owner of deccenac' },
            ].map((testimonial) => (
              <div key={testimonial.author} className="testimonial-card">
                <p className="quote-text">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                 <div className="avatar">
                     {testimonial.author === 'Sarah Chen, SaaS CEO' ? (
                        <img src="https://t4.ftcdn.net/jpg/02/90/27/39/360_F_290273933_ukYZjDv8nqgpOBcBUo5CQyFcxAzYlZRW.jpg" alt="Sarah Chen Avatar" />
                     ) : testimonial.author === 'Mike Rodriguez, Manufacturing VP' ? (
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMezgOaCgQzbBUVDfZz0sBeFleIdUkdw-SM9X1SJ0_koKRSX85lGaSwOqDwjOfEx9TnMQ&usqp=CAU" alt="Mike Rodriguez Avatar" />
                     ) : (
                        <img src="https://img.freepik.com/premium-photo/adult-man-serene-face-expression-studio-portrait_53876-75419.jpg?semt=ais_hybrid&w=740" alt="Jennifer Kim Avatar" />
                     )}
                 </div>
                  <div>
                    <div className="author-name">{testimonial.author}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonials-footer">
            <div className="innovators-icons">
              <span>🧑🏻‍🤝‍🧑🏼</span>
              <span>👨🏽‍🤝‍👨🏾</span>
              <span>👩🏼‍🤝‍👩🏻</span>
            </div>
            <p>Trusted by 5,000+ innovators worldwide</p>
          </div>
        </div>
      </section>

      {/* Process Comparison Section */}
      <section id="process" className="process-comparison">
        <div className="container">
          <div className="header-content">
            <h1>How Can We Help You</h1>
            <p>Our Value First Framework for Growing Ventures</p>
          </div>
          <div className="comparison-grid">
            <div className="expert-card">
              <h3>Other Experts</h3>
              <p className="card-subheader">What you pay to them upfront</p>
              <ul className="cost-list">
                {[
                  { label: 'Sales process audit:', price: '$4,500', icon: '' },
                  { label: 'Custom process mapping:', price: '$3,000', icon: '' },
                  { label: 'Step by step fix it plan:', price: '$2,500', icon: '' },
                  { label: 'Delivery:', price: '2-3 weeks', icon: '' },
                  { label: 'Revisions:', price: '2 maximum', icon: '' },
                ].map((item) => (
                  <li key={item.label}>
                    <span className="label">{item.label}</span>
                    <span className="price">{item.icon} {item.price}</span>
                  </li>
                ))}
              </ul>
              <div className="total-cost">
                <div className="label">What you pay upfront:</div>
                <div className="price">$10,000</div>
              </div>
              <button className="cta-button">Get Other's Free Sales Process Audit</button>
            </div>
            <div className="closimo-card">
              <h3>CLOSIMO</h3>
              <p className="card-subheader">When You Get Value First at $0</p>
              <ul className="cost-list">
                {[
                  { label: 'Sales process audit:', price: '$0', icon: '' },
                  { label: 'Custom process mapping:', price: '$0', icon: '' },
                  { label: 'Step by step fix it plan:', price: '$0', icon: '' },
                  { label: 'Delivery:', price: '48 hours', icon: '' },
                  { label: 'Revisions:', price: 'Unlimited', icon: '' },
                ].map((item) => (
                  <li key={item.label}>
                    <span className="label">{item.label}</span>
                    <span className="price">{item.icon} {item.price}</span>
                  </li>
                ))}
              </ul>
              <div className="total-cost">
                <div className="label">What you pay today:</div>
                <div className="price">$0</div>
              </div>
              <button className="cta-button">Get My Free Sales Process Audit</button>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="urgency-section">
        <div className="container">
          <div className="urgency-content">
            <div className="urgency-text">
              <h2>⏰ We're Only Taking Select Companies This Month</h2>
              <p>Each analysis takes our team 6 hours to do properly. We can only handle a limited number before month-end.</p>
              <div className="urgency-badge">Limited spots remaining</div>
              <br />
              <button className="cta-button">Get My Free Sales Process Audit</button>
            </div>
            <div className="urgency-image">
              <img src="https://media.istockphoto.com/id/2048363296/vector/limited-offer-super-promo-label-sale-banner-with-stopwatch-red-and-white-sticker-flat-vector.jpg?s=612x612&w=0&k=20&c=kXtKTkEZg0EkMsIPRznVlgDNPHvPYgb9AMxb8vTRTIs=" alt="Limited Time Offer" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faqs" className="new-faq-section">
        <div className="container">
          <div className="faq-main-container">
            <div className="faq-header">
              <p className="section-subtitle">• Your Queries, Simplified</p>
              <h2>Questions? Answers!</h2>
              <p>Find quick answers to the most common questions about our platform</p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item-container" onClick={() => toggleAnswer(index)}>
                  <div className="faq-question-box">
                    <h3>{faq.question}</h3>
                    <span className={`faq-toggle-icon ${openIndex === index ? 'rotated' : ''}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 10L12 15L17 10" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </div>
                  <div className={`faq-answer-text ${openIndex === index ? 'active' : ''}`}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="faq-contact-box">
              <p>Feel free to mail us for any enquiries: <a href="mailto:audit@closimo.com">audit@closimo.com</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="founder-section">
        <div className="container">
          <div className="header-content">
            <h1>Meet Our Founder</h1>
            <p>Let's Find Your Biggest Revenue Leak in Under Ten Minutes</p>
          </div>
          <div className="founder-content">
            <div className="founder-image">
              <img src="https://media.istockphoto.com/id/1949501832/photo/handsome-hispanic-senior-business-man-with-crossed-arms-smiling-at-camera-indian-or-latin.jpg?s=612x612&w=0&k=20&c=LtlsYrQxUyX7oRmYS37PnZeaV2JmoPX9hWYPOfojCgw=" alt="Founder" />
            </div>
            <div className="founder-text">
              <p>S.M. Awais, a former sales leader, found that his team was hitting their quotas but still losing money due to inconsistent revenue. After trying various solutions, he started tracking every small detail of their sales process.</p>
              <p>He discovered that seven "micro-failures," like a two-day delay in follow-up, were costing them $180,000 annually and killing 40% of their opportunities. By systematically fixing these small issues, their close rate jumped by 35% and their revenue became consistent.</p>
              <p>This experience became his methodology, and he now helps other businesses find and fix these hidden revenue leaks. He claims he can spot a company's biggest leak in under 10 minutes, potentially increasing their revenue by $40,000–$120,000 in the first month alone.</p>
              <p>To prove this, he offers a <span className="highlight">free sales process audit</span> so companies can see the problems for themselves and decide to fix them.</p>
              <div className="contact-container">
                <div style={{ display: 'flex', gap: '20px' }}>
                   <a href="mailto:audit@closimo.com" className="contact-item">✉️ audit@closimo.com</a>
                <a href="tel:+15551234567" className="contact-item">📞 +1 (555) 123-4567</a>
                </div>
               
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Find Your Revenue Bottleneck?</h2>
            <p>"Get the same analysis that's helped 67 companies add $2.1M in combined revenue"</p>
            <div className="cta-badge">Takes 5 minutes. Results in 48 hours</div>
            <br />
            <button className="cta-button">Get My Free Sales Process Audit Now</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <div className="logo-container">
                <img src="/src/assets/images/closimo_logo.png" alt="CLOSIMO Logo" />
              </div>
              <p style={{ color: 'white' }}>Helping businesses identify and fix<br /> revenue leaks in their sales process.</p>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <ul className="footer-links">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Contact</h4>
              <ul className="footer-links">
              <li><a href="mailto:audit@closimo.com">audit@closimo.com</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Closimo. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;