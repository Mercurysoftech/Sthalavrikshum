import React, { useEffect } from 'react';

const ShippingPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="policy-page bg-light">
      <div className="container">
        <div className="policy-container">
          <div className="policy-header">
            <h1 className="section-title" style={{ marginBottom: '1rem' }}>Shipping & Delivery Policy</h1>
            <p className="text-muted">Last Updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="policy-content">
            <h3>Shipping Coverage</h3>
            <p>Sthalavrikshum currently delivers products across India.</p>
            <p>Orders are processed after successful order confirmation and payment verification.</p>

            <h3>Order Processing</h3>
            <ul>
              <li>Orders are usually processed within <strong>1–2 business days</strong>.</li>
              <li>Orders placed on Sundays or public holidays will be processed on the next working day.</li>
            </ul>

            <h3>Delivery Timeline</h3>
            <p>Estimated delivery times are:</p>
            <ul>
              <li><strong>Within Tamil Nadu:</strong> 2–5 Business Days</li>
              <li><strong>South India:</strong> 3–6 Business Days</li>
              <li><strong>Other States in India:</strong> 4–8 Business Days</li>
            </ul>
            <p>Delivery timelines may vary depending on courier availability, weather conditions, public holidays, or unforeseen circumstances.</p>

            <h3>Shipping Charges</h3>
            <p>Shipping charges, if applicable, will be informed to the customer before order confirmation.</p>
            <p>Any free shipping offers will be communicated at the time of purchase.</p>

            <h3>Order Tracking</h3>
            <p>Once your order has been dispatched, tracking details (if available) will be shared via WhatsApp or SMS.</p>

            <h3>Delivery Address</h3>
            <p>Customers are requested to provide complete and accurate delivery details, including:</p>
            <ul>
              <li>Full Name</li>
              <li>Mobile Number</li>
              <li>Complete Address</li>
              <li>PIN Code</li>
            </ul>
            <p>Sthalavrikshum is not responsible for delays caused by incorrect or incomplete delivery information provided by the customer.</p>

            <h3>Delayed Deliveries</h3>
            <p>While we strive to deliver every order within the estimated timeframe, delivery delays may occur due to circumstances beyond our control.</p>
            <p>We appreciate your patience and understanding in such situations.</p>

            <h3>Damaged or Incorrect Products</h3>
            <p>If you receive a damaged, defective, or incorrect product, please contact us within <strong>48 hours</strong> of delivery by sharing:</p>
            <ul>
              <li>Order Details</li>
              <li>Photos of the Product</li>
              <li>Photos of the Package (if applicable)</li>
            </ul>
            <p>After verification, we will arrange a replacement or process the request according to our Refund & Cancellation Policy.</p>

            <h3>Contact Us</h3>
            <p>If you have any questions regarding shipping or delivery, please contact us:</p>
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

export default ShippingPolicy;
