<template>
  <Navbar />

  <section class="contact-hero">
    <div class="container text-center">
      <h1>Get in Touch</h1>
      <p>Have questions or want a demo? Our team is here to help.</p>
    </div>
  </section>

  <section class="contact-section py-5">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-6">
          <div class="contact-info-card">
            <h4>Let's Talk</h4>

            <p>
              Whether you're interested in learning more about Workable, need
              help getting started, or have questions about our platform, we'd
              love to hear from you.
            </p>

            <div class="info-item">
              <div class="m-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  class="bi bi-envelope"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"
                  />
                </svg>
              </div>
              <div>
                <h6>Email</h6>
                <p>support@example.com</p>
              </div>
            </div>

            <div class="info-item">
              <div class="m-3">
                <a href="https://maps.app.goo.gl/ELJ8fEPPbyyFyTP26">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    class="bi bi-geo-alt"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"
                    />
                    <path
                      d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"
                    />
                  </svg>
                </a>
              </div>
              <div>
                <h6>Address</h6>
                <p>
                  607, RK World Tower Near Sheetal Park BRTS Stop, 150 Feet Ring
                  Road, Rajkot - 360007
                </p>
              </div>
            </div>
            <div class="contact-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.9486374805647!2d70.76423897529308!3d22.317782179673983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959ca04860c9371%3A0xd4d3f9119c5ce1f4!2sTechmate%20Softtech%20LLP!5e0!3m2!1sen!2sin!4v1767264222089!5m2!1sen!2sin"
                width="100%"
                height="350"
                style="border: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <div class="col-lg-6">
          <div class="contact-form-card">
            <h2 class="text-center contact-title">Send Us a Message</h2>
            <div v-if="success" class="alert alert-success">
              Message sent successfully.
            </div>
            <form @submit.prevent="handleSubmit">
              <div class="mb-3">
                <label for="name" class="form-label">Name</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="form.name"
                  id="name"
                  placeholder="Enter Your Name"
                  required
                />
              </div>
              <div class="mb-3">
                <label for="inquiry_type" class="form-label"
                  >Inquiry Type</label
                >
                <select
                  class="form-select"
                  v-model="form.inquiry_type"
                  required
                >
                  <option value="">Select an inquiry type</option>
                  <option value="Request Demo">Request Demo</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Sales Question">Sales Question</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Report a Bug">Report a Bug</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="Partnership Inquiry">
                    Partnership Inquiry
                  </option>
                  <option value="Billing Question">Billing Question</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input
                  type="email"
                  class="form-control"
                  v-model="form.email"
                  id="email"
                  placeholder="Enter Your Email"
                  required
                />
              </div>
              <div class="mb-3">
                <label for="phone" class="form-label">Phone Number</label>
                <input
                  type="tel"
                  class="form-control"
                  v-model="form.phone"
                  id="phone"
                  placeholder="Enter Your Phone Number"
                  required
                />
              </div>
              <div class="mb-3">
                <label for="organization_name" class="form-label"
                  >Organization Name</label
                >
                <input
                  type="text"
                  class="form-control"
                  v-model="form.organization_name"
                  id="org-name"
                  placeholder="Enter Organization Name"
                  required
                />
              </div>
              <div class="mb-3">
                <label for="message" class="form-label">Message</label>
                <textarea
                  class="form-control"
                  v-model="form.message"
                  id="message"
                  rows="5"
                  placeholder="Write Your Message Here..."
                  required
                ></textarea>
              </div>
              <div class="mb-3">
                <button type="submit" class="btn btn-contact w-100">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="contact-info">
    <div class="container text-center">
      <p>
        Our team typically responds within 24 hours. Whether you need a demo,
        support, or partnership information, we're here to help.
      </p>
    </div>
  </section>

  <Footer />
</template>

<script setup>
import Footer from "./Footer.vue";
import Navbar from "./Navbar.vue";
import { ref, watch, reactive } from "vue";

const form = reactive({
  name: "",
  inquiry_type: "",
  email: "",
  phone: "",
  organization_name: "",
  message: "",
});

const success = ref(false);

function handleSubmit() {
  success.value = true;
  setTimeout(() => (success.value = false), 3000);
  form.name = "";
  form.inquiry_type = "";
  form.email = "";
  form.phone = "";
  form.organization_name = "";
  form.message = "";
}
</script>

<style src="@/assets/app.css"></style>
