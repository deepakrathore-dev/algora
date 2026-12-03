import type { Metadata } from "next";
import Link from "next/link";
import { allPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Algora Analytics | Data and Analytics Consulting for Growing B2B Firms",
  description:
    "Algora Analytics helps growing B2B firms turn scattered data into clear dashboards, forecasts and decisions. Data audits, BI dashboards and analytics support.",
};

export default function Home() {
  const posts = allPosts().slice(0, 3);
  return (
    <>
      <div className="hero">
        <div>
          <h1>Data and Analytics Consulting for Growing B2B Firms</h1>
          <p>
            We connect your CRM, finance and marketing data, build the dashboards your team actually uses, and help you
            forecast with numbers you can trust.
          </p>
          <Link className="btn" href="/contact">Book a Data Audit</Link>
        </div>
        <img src="/images/dashboard-hero.svg" alt="" width={520} height={360} />
      </div>

      <section>
        <h2>What we do</h2>
        <div className="grid">
          <div className="card">
            <h3>Data audits</h3>
            <p>A two-week review of where your data lives, what is missing and what to fix first.</p>
          </div>
          <div className="card">
            <h3>BI dashboards</h3>
            <p>Power BI and Looker Studio dashboards for sales, finance and operations, built with your team.</p>
          </div>
          <div className="card">
            <h3>Forecasting</h3>
            <p>Revenue and demand forecasts your board can follow, updated every month.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>From the blog</h2>
        <ul>
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`}>{p.title}</Link> <span className="meta">{p.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
