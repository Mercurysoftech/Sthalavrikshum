import React, { useEffect } from 'react';

const RefundPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="policy-page bg-light">
      <div className="container">
        <div className="policy-container">
          <div className="policy-header">
            <h1 className="section-title" style={{ marginBottom: '1rem' }}>Refund & Returns Policy</h1>
            <p className="text-muted">Last Updated: {new Date().toLocaleDateString()}</p>
          </div>
          
          <div className="policy-content">
            <p>At <strong>Sthala Vrikshum</strong>, customer satisfaction is important to us. If you experience any issues with your order, we will make every effort to resolve them fairly and promptly.</p>
            
            <h3>Refund Eligibility</h3>
            <p>You may be eligible for a refund or replacement if:</p>
            <ul>
              <li>You received a damaged or defective product.</li>
              <li>You received the wrong product.</li>
              <li>Your order could not be delivered due to our error.</li>
              <li>Your cancellation request is approved before the order has been dispatched.</li>
            </ul>
            <p>To be eligible, please contact us within <strong>48 hours</strong> of receiving your order.</p>

            <h3>Non-Refundable Items</h3>
            <p>Refunds or returns will not be accepted for:</p>
            <ul>
              <li>Products that have been used or damaged after delivery.</li>
              <li>Products returned without their original packaging (where applicable).</li>
              <li>Requests made after the eligible return period.</li>
              <li>Customized or special-order products (unless they are damaged or incorrect).</li>
            </ul>

            <h3>How to Request a Refund or Return</h3>
            <p>To request a refund or replacement, please contact us with:</p>
            <ul>
              <li>Your Name</li>
              <li>Order Number (if available)</li>
              <li>Mobile Number</li>
              <li>Reason for the request</li>
              <li>Photos of the product (if damaged or incorrect)</li>
            </ul>
            <p>Our team will review your request and respond as soon as possible.</p>

            <h3>Refund Process</h3>
            <ul>
              <li>The refund will be processed to your original payment method.</li>
              <li>Refunds are generally completed within <strong>5–7 business days</strong>, depending on your bank or payment provider.</li>
            </ul>

            <h3>Replacement Policy</h3>
            <p>If the product received is damaged, defective, or incorrect, we will arrange a replacement at no additional cost after verification.</p>

            <h3>Order Cancellation</h3>
            <p>Orders may be cancelled before they are shipped.</p>
            <p>Once an order has been dispatched, cancellation requests may not be accepted.</p>

            <h3>Contact Us</h3>
            <p>For refund, return, or cancellation requests, please contact us:</p>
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

export default RefundPolicy;
