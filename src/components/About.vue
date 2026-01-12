<template>
  <Navbar />
  <section class="about-hero">
    <div class="container text-center">
      <h1>About Our Company</h1>
      <p>
        We are passionate about creating quality content and building amazing
        applications for our users.
      </p>
    </div>
  </section>

  <section class="about-who">
    <div class="container">
      <div class="section-header text-center mb-5">
        <h2>Who We Are</h2>
        <p>
          We are a team of developers, designers, and strategists dedicated to
          delivering innovative solutions for the web. Our focus is on quality,
          usability, and impact.
        </p>
      </div>
    </div>
  </section>

  <section class="about-mission">
    <div class="container">
      <div class="row g-4">
        <div class="col-md-6">
          <div class="mission-card text-center p-4 shadow rounded pb-5">
            <h3>Our Mission</h3>
            <p>
              To provide high-quality, user-friendly applications that empower
              people to share their ideas and achieve their goals.
            </p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="mission-card text-center p-4 shadow rounded">
            <h3>Our Vision</h3>
            <p>
              To be a global leader in web and application development,
              inspiring innovation and making technology accessible to everyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="about-team">
    <div class="container">
      <div class="section-header text-center mb-5">
        <h2>Meet Our Team</h2>
        <p>
          Our talented team combines creativity, skill, and experience to bring
          projects to life.
        </p>
      </div>
      <div class="row g-4">
        <div class="col-md-3 col-sm-6">
          <div class="team-member text-center shadow rounded p-4">
            <h4>Yogesh Devaliya</h4>
            <p>CEO & Founder</p>
          </div>
        </div>
        <div class="col-md-3 col-sm-6">
          <div class="team-member text-center shadow rounded p-4">
            <h4>Mit Patel</h4>
            <p>Lead Developer</p>
          </div>
        </div>
        <div class="col-md-3 col-sm-6">
          <div class="team-member text-center shadow rounded p-4">
            <h4>Jaina Shah</h4>
            <p>Design Head</p>
          </div>
        </div>
        <div class="col-md-3 col-sm-6">
          <div class="team-member text-center shadow rounded p-4">
            <h4>Bhagyesh Shah</h4>
            <p>Marketing Manager</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="about-cta text-center">
    <div class="container">
      <h2>Join Us in Our Journey</h2>
      <p>
        Discover more about our projects, services, and how we can collaborate
        to create amazing experiences.
      </p>
      <a href="{{ route('contact') }}" class="btn btn-primary mt-3"
        >Contact Us</a
      >
    </div>
  </section>
  <Footer />
</template>

<script setup>
import Footer from "./Footer.vue";
import Navbar from "./Navbar.vue";
</script>

<style src="@/assets/app.css"></style>
