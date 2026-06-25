import React, { useEffect } from 'react';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="policy-page bg-light">
      <div className="container">
        <div className="policy-container">
          <div className="policy-header">
            <h1 className="section-title" style={{ marginBottom: '1rem' }}>Terms & Conditions</h1>
            <p className="text-muted">Last Updated: {new Date().toLocaleDateString()}</p>
          </div>
          
          <div className="policy-content">
            <p>Welcome to <strong>Sthalavrikshum</strong>. These Terms of Service govern your use of our website (<a href="https://sthalavrikshum.vercel.app/" target="_blank" rel="noopener noreferrer">https://sthalavrikshum.vercel.app/</a>) and our products and services offered through our website and WhatsApp Business.</p>
            <p>By accessing our website, contacting us through WhatsApp, or purchasing our products or services, you agree to comply with these Terms of Service.</p>

            <h3>1. Business Services</h3>
            <p>Sthalavrikshum provides products and services through WhatsApp Business and our website.</p>
            <p>All orders, enquiries, and customer support are handled through our official communication channels.</p>

            <h3>2. Eligibility</h3>
            <p>By using our website or placing an order, you confirm that you are legally capable of entering into a binding agreement under the laws of India.</p>

            <h3>3. Product Information</h3>
            <p>We strive to provide accurate descriptions, images, pricing, and availability of our products.</p>
            <p>However, minor variations in colour, appearance, packaging, or specifications may occur.</p>

            <h3>4. Pricing</h3>
            <p>All prices displayed are in Indian Rupees (INR).</p>
            <p>Prices may change without prior notice.</p>
            <p>Applicable taxes and delivery charges, if any, will be communicated before confirming your order.</p>

            <h3>5. Orders</h3>
            <p>Orders are confirmed only after successful payment or order confirmation by our team.</p>
            <p>We reserve the right to accept, reject, or cancel any order due to product availability, pricing errors, or any other legitimate reason.</p>

            <h3>6. Payments</h3>
            <p>Payments are securely processed through Razorpay and other approved payment methods.</p>
            <p>Sthalavrikshum does not store your debit card, credit card, UPI PIN, net banking password, or other sensitive payment information.</p>

            <h3>7. Shipping & Delivery</h3>
            <p>Delivery timelines may vary depending on the customer's location and product availability.</p>
            <p>Customers are requested to provide accurate delivery details to avoid delays.</p>

            <h3>8. Refunds & Cancellations</h3>
            <p>Refunds and cancellations are governed by our Refund & Cancellation Policy.</p>
            <p>Customers are advised to read that policy before placing an order.</p>

            <h3>9. User Responsibilities</h3>
            <p>You agree not to:</p>
            <ul>
              <li>Provide false or misleading information.</li>
              <li>Misuse our website or services.</li>
              <li>Attempt unauthorized access to our systems.</li>
              <li>Use our services for any unlawful purpose.</li>
            </ul>

            <h3>10. Intellectual Property</h3>
            <p>All website content, including logos, text, graphics, images, and branding, is the property of Sthalavrikshum unless otherwise stated.</p>
            <p>No content may be copied or reproduced without prior written permission.</p>

            <h3>11. Limitation of Liability</h3>
            <p>While we make every effort to provide accurate information and quality products, Sthalavrikshum shall not be liable for indirect, incidental, or consequential damages arising from the use of our website or services.</p>

            <h3>12. Changes to These Terms</h3>
            <p>We reserve the right to modify these Terms of Service at any time.</p>
            <p>Any updates will be published on this page and become effective immediately after publication.</p>

            <h3>13. Governing Law</h3>
            <p>These Terms of Service shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of the competent courts in India.</p>

            <h3>14. Contact Information</h3>
            <p>For any questions regarding these Terms of Service, please contact us:</p>
            <ul>
              <li><strong>Business Name:</strong> Sthalavrikshum</li>
              <li><strong>Website:</strong> <a href="https://sthalavrikshum.vercel.app/" target="_blank" rel="noopener noreferrer">https://sthalavrikshum.vercel.app/</a></li>
              <li><strong>WhatsApp:</strong> +91-9789024466</li>
              <li><strong>Email:</strong> <a href="mailto:sakthipallavi@gmail.com">sakthipallavi@gmail.com</a></li>
              <li><strong>Address:</strong> Villa 154, VGN Platina, Ambigai Nagar, Thiruverkadu Main Road, Ayapaakam, Chennai 600077.</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Terms;
