import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Algora Analytics and Our Team in Leeds",
};

export default function About() {
  return (
    <section className="post">
      <h1>About us</h1>
      <p>
        Algora Analytics was founded in Leeds in 2019 by two analysts who were tired of dashboards nobody opened. We are
        a team of nine data engineers and analysts working with B2B firms across the UK.
      </p>
      <img src="/images/team.svg" alt="" width={720} height={320} />
      <h2>How we work</h2>
      <p>
        Small teams, fixed-price phases and plain English. Every project ends with your own people able to run what we
        built.
      </p>
    </section>
  );
}
