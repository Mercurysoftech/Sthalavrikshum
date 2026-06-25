import React, { useEffect } from 'react';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="policy-page bg-light">
      <div className="container">
        <div className="policy-container">
          <div className="policy-header">
            <h1 className="section-title" style={{ marginBottom: '1rem' }}>Privacy Policy</h1>
            <p className="text-muted">Last Updated: {new Date().toLocaleDateString()}</p>
          </div>
          
          <div className="policy-content">
            <p>Welcome to <strong>Sthalavrikshum</strong>. This Privacy Policy explains how we collect, use, maintain, and protect the personal information of visitors and customers who interact with our website and WhatsApp Business services.</p>
            <p>By using our website (<a href="https://sthalavrikshum.vercel.app/" target="_blank" rel="noopener noreferrer">https://sthalavrikshum.vercel.app/</a>) or communicating with us through WhatsApp, you agree to the collection and use of information in accordance with this Privacy Policy.</p>

            <h3>Information We Collect</h3>
            <p>We may collect the following information when you contact us or place an order:</p>
            <ul>
              <li>Full Name</li>
              <li>Mobile Number</li>
              <li>Email Address (if provided)</li>
              <li>Delivery Address (if applicable)</li>
              <li>Payment Information (processed securely through Razorpay)</li>
              <li>Any other information voluntarily shared by you through WhatsApp or our website.</li>
            </ul>

            <h3>How We Use Your Information</h3>
            <p>The information collected is used to:</p>
            <ul>
              <li>Process and confirm your orders.</li>
              <li>Deliver products or services.</li>
              <li>Respond to customer enquiries.</li>
              <li>Provide customer support.</li>
              <li>Improve our products and services.</li>
              <li>Send order updates and important notifications.</li>
              <li>Comply with legal and regulatory requirements.</li>
            </ul>

            <h3>Data Sharing and Disclosure</h3>
            <p>We respect your privacy and do not sell or rent your personal information.</p>
            <p>Your information may be shared only with trusted service providers such as payment gateways, delivery partners, or government authorities where required by law.</p>

            <h3>Payment Security</h3>
            <p>Online payments are processed securely through <strong>Razorpay</strong>. We do not store your debit card, credit card, UPI PIN, net banking password, or other sensitive payment information on our website.</p>

            <h3>User Rights</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of your personal data, subject to applicable legal obligations.</li>
              <li>Contact us regarding any privacy-related concerns.</li>
            </ul>

            <h3>Data Security</h3>
            <p>We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction.</p>
            <p>While we strive to protect your information, no method of internet transmission or electronic storage is completely secure.</p>

            <h3>Policy Updates</h3>
            <p>We may update this Privacy Policy from time to time. Any changes will be published on this page, and the updated policy will become effective immediately upon posting.</p>

            <h3>Contact Us</h3>
            <p>If you have any questions regarding this Privacy Policy, please contact us:</p>
            <ul>
              <li><strong>Business Name:</strong> Sthalavrikshum</li>
              <li><strong>Website:</strong> <a href="https://sthalavrikshum.vercel.app/" target="_blank" rel="noopener noreferrer">https://sthalavrikshum.vercel.app/</a></li>
              <li><strong>Phone:</strong> +91-9789024466</li>
              <li><strong>Email:</strong> <a href="mailto:sakthipallavi@gmail.com">sakthipallavi@gmail.com</a></li>
              <li><strong>Address:</strong> Villa 154, VGN Platina, Ambigai Nagar, Thiruverkadu Main Road, Ayapaakam, Chennai 600077.</li>
            </ul>

            <h3>Governing Law</h3>
            <p>This Privacy Policy shall be governed by and interpreted in accordance with the laws of India. Any disputes arising under this policy shall be subject to the jurisdiction of the competent courts in India.</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
