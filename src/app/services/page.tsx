import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services Page",
  description: "We offer services.",
};

export default function Services() {
  return (
    <section>
      <h1>Our services</h1>
      <p>Every engagement starts with a short audit, so we only build what moves a number you care about.</p>
      <div className="grid">
        <div className="card">
          <h3>Data audit</h3>
          <p>Two weeks. We map every data source, check quality and give you a ranked list of fixes.</p>
        </div>
        <div className="card">
          <h3>Dashboards</h3>
          <p>Sales pipeline, cash flow, marketing return and operations dashboards in Power BI or Looker Studio.</p>
        </div>
        <div className="card">
          <h3>Data warehouse</h3>
          <p>One place for your CRM, accounting and ad platform data, on BigQuery or Snowflake.</p>
        </div>
        <div className="card">
          <h3>Forecasting</h3>
          <p>Monthly revenue and demand forecasts with clear ranges, not a single guess.</p>
        </div>
        <div className="card">
          <h3>Analytics support</h3>
          <p>A named analyst for a fixed number of hours each month to answer questions and keep reports healthy.</p>
        </div>
        <div className="card">
          <h3>Training</h3>
          <p>Half-day workshops that teach your team to read and build their own reports.</p>
        </div>
      </div>
      <img src="/images/services-diagram.svg" alt="" width={900} height={300} />
    </section>
  );
}
