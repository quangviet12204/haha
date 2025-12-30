import React, { useEffect } from "react";
import "./Policy.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Policy() {
  useEffect(() => {
    const bootstrap = window.bootstrap;
    if (!bootstrap) return;

    const scrollSpy = new bootstrap.ScrollSpy(document.body, {
      target: ".policy-sidebar",
      offset: 100,
    });

    return () => scrollSpy?.dispose?.();
  }, []);

  return (
    <section className="terms-of-use">
      <div
        className="container mt-5 mb-5"
        data-bs-spy="scroll"
        data-bs-target=".policy-sidebar"
        data-bs-offset="100"
        tabIndex="0"
      >
        <div className="row">
          {/* SIDEBAR */}
          <aside className="col-12 col-md-3 col-lg-2 bg-light p-3 border-end policy-sidebar">
            <h5 className="mb-4">Policy</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#termsofuse">
                  I. Terms of Use
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#deliverypolicy">
                  II. Delivery Policy
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#returnpolicy">
                  III. Return Policy
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#personal">
                  IV. Personal Information Privacy Policy
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#warrantypolicy">
                  V. Warranty Policy
                </a>
              </li>
            </ul>
          </aside>

          {/* MAIN CONTENT */}
          <main className="col-12 col-md-9 col-lg-10 p-4">
            <h1>Policy Information</h1>
            <br />

            <section id="termsofuse" className="policy-common mb-5">
      <div className="container my-5">
        <h1 className="text-center mb-4">I. Terms of Use</h1>

        <section className="underline">
          <h2>1.1 Acceptance of Terms</h2>
          <p>
            By accessing and using MyApp's services, you agree to comply with and
            be bound by these Terms of Use. If you do not agree to these terms,
            please do not use our services.
          </p>
        </section>

        <section className="underline">
          <h2>1.2 User Responsibilities</h2>
          <p>
            Users are responsible for maintaining the confidentiality of their
            account information and for all activities that occur under their
            account. You agree to use our services only for lawful purposes and
            in accordance with these Terms of Use.
          </p>
        </section>

        <section className="underline">
          <h2>1.3 Intellectual Property</h2>
          <p>
            All content on MyApp, including text, graphics, logos, and software,
            is the property of MyApp or its licensors and is protected by
            intellectual property laws. You may not use, reproduce, or distribute
            any content from our services without prior written permission.
          </p>
        </section>

        <section className="underline">
          <h2>1.4 Limitation of Liability</h2>
          <p>
            MyApp shall not be liable for any direct, indirect, incidental,
            special, or consequential damages arising out of or in connection with
            your use of our services. This includes, but is not limited to,
            damages for loss of profits, data, or other intangible losses.
          </p>
        </section>
      </div>
    </section>

            <section id="deliverypolicy" className="policy-common mb-5">
      <div className="container my-5">
        <h1 className="text-center mb-4">II. Delivery Policy</h1>

        <section className="underline">
          <h2>2.1 Delivery Timeframes</h2>
          <p>
            We strive to process and ship all orders within 2–3 business days.
            Delivery times may vary based on your location and the shipping
            method selected at checkout. Standard delivery typically takes 5–7
            business days, while expedited options are available for faster
            service.
          </p>
        </section>

        <section className="underline">
          <h2>2.2 Shipping Costs</h2>
          <p>
            Shipping costs are calculated based on the weight of your order and
            the delivery destination. We offer free standard shipping on orders
            over $50. For orders under this amount, shipping fees will be
            displayed at checkout.
          </p>
        </section>

        <section className="underline">
          <h2>2.3 Tracking Your Order</h2>
          <p>
            Once your order has been shipped, you will receive a confirmation
            email with a tracking number. You can use this number to monitor the
            status of your delivery through our carrier's website.
          </p>
        </section>

        <section className="underline">
          <h2>2.4 Delivery Issues</h2>
          <p>
            If you experience any issues with your delivery, such as delays or
            damaged items, please contact our customer service team within 7
            days of receiving your order. We will work with you to resolve the
            issue promptly.
          </p>
        </section>

        <section className="underline">
          <h2>2.5 International Shipping</h2>
          <p>
            We offer international shipping to select countries. Please note
            that international orders may be subject to customs fees and import
            duties, which are the responsibility of the recipient.
          </p>
        </section>

        <section>
          <p>
            Thank you for choosing <strong>MyApp</strong>. We look forward to
            serving you!
          </p>
        </section>
      </div>
    </section>

            <section id="returnpolicy" className="policy-common mb-5">
                                    <div className="return-policy container my-5">
                                        <h1 className="text-center ">III. Return Policy</h1>
                                        <section className="mb-4 underline">
                                            <h2>3.1 Transaction cancellation policy.</h2>
                                            <p>
                                                You can cancel your order within 24 hours of placing it without any
                                                penalty. After this period, cancellations may be subject to a fee.
                                            </p>

                                        </section>
                                        <section className="mb-4 underline">
                                            <h2>3.2 Return and refund policy.</h2>
                                            <p>
                                                If you are not satisfied with your purchase, you can return the item
                                                within 30 days for a full refund, provided it is in its original
                                                condition and packaging. Refunds will be processed within 7-10
                                                business days after we receive the returned item.
                                            </p>
                                        </section>
                                        <section className="mb-4">
                                            <h2>3.3 Non-returnable items.</h2>
                                            <p>
                                                Certain items are non-returnable, including personalized products,
                                                perishable goods, and items marked as final sale. Please check the
                                                product description for return eligibility before making a purchase.
                                            </p>
                                        </section>
                                        <section className="mb-4">
                                            <h2>3.1.1 Return and exchange policy</h2>
                                            <p>
                                                To initiate a return or exchange, please contact our customer service
                                                team with your order details. We will provide you with a return
                                                authorization and instructions on how to send the item back to us.
                                            </p>

                                        </section>
                                        <section>
                                            <h2>3.1.2 Return time</h2>
                                            <p>
                                                Returns must be initiated within 30 days of receiving the product.
                                                After this period, we may not be able to process your return or
                                                exchange request.
                                            </p>
                                        </section>
                                        <section>
                                            <h2>3.1.3 Instructions for returning a product</h2>
                                            <p>
                                                Please ensure the item is securely packaged to prevent damage during
                                                transit. Include all original accessories, manuals, and packaging.
                                                Use the provided return label and ship the item to the address
                                                specified in the return authorization.
                                            </p>

                                        </section>
                                        <section>
                                            <h2>3.2 Refund</h2>
                                            <p><b><i>For order cancellation cases, the refund time is as follows:</i></b>   
                                                <br />
                                                1. For cash transactions: Immediate refund at the store.
                                                <br />
                                                2. For bank transfer transactions: Within 2 working days.
                                                <br />
                                                3. For ATM card transactions: Within 7 - 10 working days.
                                                <br />
                                                4. For Visa/MasterCard/JCB transactions: Within 7 - 15 working days.
                                                <br />
                                                5. For payments through MPOS/ALEPAY: Within 7 - 14 working days.
                                                <br />
                                                6. For payments through VNPAY: Within 3 - 8 working days.
                                                <br />
                                                7. For payments through MOCA wallet: Within 3 - 5 working days.
                                            </p>
                                        </section>


                                    </div>
                                </section>

            <section id="personal" className="policy-common mb-5">
            <div className=" container my-5">
                <h1 className="text-center ">IV. Personal Information Privacy Policy</h1>
                <section className="mb-4 underline">
                    <h2>4.1 Approval </h2>
                    <p>
                        By using our services, you agree to the collection, use, and disclosure of
                        your personal information as described in this Privacy Policy.
                    </p>
                </section>
                <section className="mb-4 underline">
                    <h2>4.2 Scope of collection </h2>
                    <p>
                        We may collect personal information such as your name, contact details,
                        payment information, and any other information necessary to provide our
                        services.
                    </p>
                </section>
                <section className="mb-4 underline">
                    <h2>4.3 The purpose of collecting and using information. </h2>
                    <p>
                        We collect and use your personal information for the following purposes:
                        To provide and improve our services, process transactions, communicate with
                        you, and comply with legal obligations.
                    </p>
                </section>
                <section className="mb-4 underline">
                    <h2>4.4 Information sharing and disclosure </h2>
                    <p>
                        We do not sell or rent your personal information to third parties. However,
                        we may share your information with trusted service providers who assist us
                        in delivering our services, as well as when required by law.
                    </p>
                </section>

            </div>
        </section>

            <section id="warrantypolicy" className="policy-common mb-5">
                                    <div className="warranty-policy container my-5">
                                        <h1 className="text-center ">V. Warranty Policy</h1>

                                        <section className="mb-4 underline">
                                            <h2>5.1  Warranty Coverage</h2>
                                            <p>
                                                Our products come with a standard one-year warranty that covers
                                                manufacturing defects and hardware malfunctions under normal use.
                                                This warranty does not cover damage caused by accidents, misuse,
                                                unauthorized repairs, or modifications.
                                            </p>
                                        </section>

                                        <section className="mb-4 underline">
                                            <h2>5.2 Claim Process</h2>
                                            <p>
                                                To make a warranty claim, please contact our customer service team
                                                with your proof of purchase and a detailed description of the issue.
                                                We may require you to send the product to an authorized service center
                                                for evaluation.
                                            </p>
                                        </section>

                                        <section className="mb-4 underline">
                                            <h2>5.3 Repair or Replacement</h2>
                                            <p>
                                                If your claim is approved, we will either repair the product at no cost
                                                to you or provide a replacement unit, depending on the nature of the
                                                defect and availability of parts.
                                            </p>
                                        </section>

                                        <section className="mb-4 underline">
                                            <h2>5,4 Exclusions</h2>
                                            <p>
                                                The warranty does not cover consumable parts (such as batteries),
                                                cosmetic damage, or issues arising from software problems. Please
                                                refer to the full warranty terms and conditions for more details.
                                            </p>
                                        </section>

                                        <section className="mb-4 underline ">
                                            <h2>5.5 Contact Information</h2>
                                            <p>
                                                If you have any questions about our warranty policy or need assistance
                                                with a claim, please contact our customer support team.
                                            </p>
                                        </section>
                                    </div>
                                </section>
          </main>
        </div>
      </div>
    </section>
  );
}

export default Policy;
