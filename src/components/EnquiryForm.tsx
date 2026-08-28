
// src/components/EnquiryForm.tsx

import React, { useState } from "react";
import "../styles/enquiry.css";
import type { EnquiryFormData } from "../types";


const EnquiryForm: React.FC = () => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    phone: "",
    businessType: "",
    service: "",
    message: "",
    existingBusiness: "",
    ongoingSupport: "",
    consultation: "",
    contactMethod: "",
    agree: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.agree) {
      alert("Please accept the privacy policy.");
      return;
    }

    console.log(formData);

    setSubmitted(true);

    setFormData({
      firstName: "",
      lastName: "",
      company: "",
      email: "",
      phone: "",
      businessType: "",
      service: "",
      message: "",
      existingBusiness: "",
      ongoingSupport: "",
      consultation: "",
      contactMethod: "",
      agree: false,
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="container py-5 enquiry-container">
      <div className="row justify-content-center">
        <div className="col-lg-9">
          <div className="card shadow-lg border-0 enquiry-card">
            <div className="card-header text-center enquiry-header">
              <h2 className="fw-bold mb-1">Business Enquiry Form</h2>
              <p className="mb-0">
                We'd love to hear about your project.
              </p>
            </div>

            <div className="card-body p-4">

              {submitted && (
                <div className="success-alert-wrapper">
                  <div className="alert alert-success text-center">
                    Thank you! Your enquiry has been submitted successfully.
                  </div>
                </div>
              )}

              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label htmlFor="firstName" className="form-label">
                        First Name <span className="text-danger">*</span>
                      </label>

                      <input
                        id="firstName"
                        type="text"
                        className="form-control"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="lastName" className="form-label">
                        Last Name <span className="text-danger">*</span>
                      </label>

                      <input
                        id="lastName"
                        type="text"
                        className="form-control"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Company Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="email" className="form-label">
                        Email <span className="text-danger">*</span>
                      </label>

                      <input
                        id="email"
                        type="email"
                        className="form-control"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="phone" className="form-label">
                        Phone Number <span className="text-danger">*</span>
                      </label>

                      <input
                        id="phone"
                        type="tel"
                        className="form-control"
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Business Type
                      </label>

                      <select
                        className="form-select"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                      >
                        <option value="">Select Business</option>
                        <option>Startup</option>
                        <option>Small Business</option>
                        <option>Enterprise</option>
                        <option>Non-Profit</option>
                        <option>Personal</option>
                      </select>
                    </div>

                    <div className="col-12 mb-3">
                      <label className="form-label">
                        Service Interested In
                      </label>

                      <select
                        className="form-select"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        <option value="">Select Service</option>
                        <option>Website Development</option>
                        <option>Mobile App Development</option>
                        <option>Software Development</option>
                        <option>IT Support</option>
                        <option>UI / UX Design</option>
                        <option>Cloud Solutions</option>
                      </select>
                    </div>

                    <div className="col-12 mb-4">
                      <label className="form-label">
                        Tell us about your enquiry
                      </label>

                      <textarea
                        rows={5}
                        className="form-control"
                        placeholder="Describe your project or enquiry..."
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>

                  </div>

                  <hr />

                  <div className="row mt-4">

                    <div className="col-md-4 mb-4">

                      <h6 className="fw-bold">
                        Existing Business?
                      </h6>

                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          name="existingBusiness"
                          value="Yes"
                          checked={
                            formData.existingBusiness === "Yes"
                          }
                          onClick={() => {
                            if (formData.existingBusiness === "Yes") {
                              setFormData({
                                ...formData,
                                existingBusiness: "",
                              });
                            }
                          }}
                          onChange={handleChange}
                        />

                        <label className="form-check-label">
                          Yes
                        </label>
                      </div>

                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          name="existingBusiness"
                          value="No"
                          checked={
                            formData.existingBusiness === "No"
                          }
                          onClick={() => {
                            if (formData.existingBusiness === "No") {
                              setFormData({
                                ...formData,
                                existingBusiness: "",
                              });
                            }
                          }}
                          onChange={handleChange}
                        />

                        <label className="form-check-label">
                          No
                        </label>
                      </div>

                    </div>

                    <div className="col-md-4 mb-4">

                      <h6 className="fw-bold">
                        Ongoing Support?
                      </h6>

                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          name="ongoingSupport"
                          value="Yes"
                          checked={
                            formData.ongoingSupport === "Yes"
                          }
                          onClick={() => {
                            if (formData.ongoingSupport === "Yes") {
                              setFormData({
                                ...formData,
                                ongoingSupport: "",
                              });
                            }
                          }}
                          onChange={handleChange}
                        />

                        <label className="form-check-label">
                          Yes
                        </label>
                      </div>

                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          name="ongoingSupport"
                          value="No"
                          checked={
                            formData.ongoingSupport === "No"
                          }
                          onClick={() => {
                            if (formData.ongoingSupport === "No") {
                              setFormData({
                                ...formData,
                                ongoingSupport: "",
                              });
                            }
                          }}
                          onChange={handleChange}
                        />

                        <label className="form-check-label">
                          No
                        </label>
                      </div>

                    </div>

                    <div className="col-md-4 mb-4">

                      <h6 className="fw-bold">
                        Free Consultation?
                      </h6>

                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          name="consultation"
                          value="Yes"
                          checked={
                            formData.consultation === "Yes"
                          }
                          onClick={() => {
                            if (formData.consultation === "Yes") {
                              setFormData({
                                ...formData,
                                consultation: "",
                              });
                            }
                          }}
                          onChange={handleChange}
                        />

                        <label className="form-check-label">
                          Yes
                        </label>
                      </div>

                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          name="consultation"
                          value="No"
                          checked={
                            formData.consultation === "No"
                          }
                          onClick={() => {
                            if (formData.consultation === "No") {
                              setFormData({
                                ...formData,
                                consultation: "",
                              });
                            }
                          }}
                          onChange={handleChange}
                        />

                        <label className="form-check-label">
                          No
                        </label>
                      </div>

                    </div>

                  </div>

                  <hr />

                  <div className="mb-4">

                    <h6 className="fw-bold mb-3">
                      Preferred Contact Method
                    </h6>

                    <div className="form-check form-check-inline">

                      <input
                        type="radio"
                        className="form-check-input"
                        name="contactMethod"
                        value="Email"
                        checked={formData.contactMethod === "Email"}
                        onClick={() => {
                          if (formData.contactMethod === "Email") {
                            setFormData({
                              ...formData,
                              contactMethod: "",
                            });
                          }
                        }}
                        onChange={handleChange}
                      />

                      <label className="form-check-label">
                        Email
                      </label>

                    </div>

                    <div className="form-check form-check-inline">

                      <input
                        type="radio"
                        className="form-check-input"
                        name="contactMethod"
                        value="Phone"
                        checked={formData.contactMethod === "Phone"}
                        onClick={() => {
                          if (formData.contactMethod === "Phone") {
                            setFormData({
                              ...formData,
                              contactMethod: "",
                            });
                          }
                        }}
                        onChange={handleChange}
                      />

                      <label className="form-check-label">
                        Phone
                      </label>

                    </div>

                  </div>

                  <div className="form-check mb-4">

                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="agree"
                      checked={formData.agree}
                      onChange={handleChange}
                    />

                    <label className="form-check-label">
                      I agree to the Privacy Policy.
                    </label>

                  </div>

                  <div className="text-center">

                    <button
                      className="btn btn-primary btn-sm"
                      type="submit"
                    >
                      Submit Enquiry
                    </button>

                  </div>

                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryForm;

