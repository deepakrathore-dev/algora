import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Algora Analytics in Leeds for a Data Audit or a Dashboard Project Quote Today",
  description:
    "Contact Algora Analytics, the Leeds data and analytics consultancy, to book a data audit, ask about Power BI or Looker Studio dashboards, data warehouses, forecasting or monthly analytics support for your growing B2B company.",
};

export default function Contact() {
  return (
    <section className="post">
      <h2>Get in touch</h2>
      <p>Tell us what you want to measure. We reply within one working day.</p>
      <form action="#" method="post">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} />
        <p><button className="btn" type="submit">Send</button></p>
      </form>
    </section>
  );
}
