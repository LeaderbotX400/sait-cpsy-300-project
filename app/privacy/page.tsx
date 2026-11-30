// CPSY 300 Team Project, Phase 3 — the privacy page, completed by the team (brief, step 10).
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is run by Eric Singer (a one-person team: Eric Singer) as a student project at SAIT. Run as a business in Alberta, it would be subject to
        Alberta&apos;s Personal Information Protection Act (PIPA) and Canada&apos;s PIPEDA. PIPA would apply because a private business in Alberta collects,
        uses and discloses personal information about the people who sign in and review. PIPEDA would also apply because that information crosses provincial
        and national borders: the reviews are stored in a United States Azure region and the sign-in is handled by GitHub in the United States.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>Only when you sign in and send a review. Browsing the dashboard and searching recipes collects nothing about you.</p>
        <ul className="list-disc pl-6">
          <li>In the database, for each review: your GitHub user name, the rating, your comment, the recipe (its id, name and diet), the time it was sent, and the sentiment (positive, negative, neutral or mixed, with its scores) and up to five key phrases worked out from your comment.</li>
          <li>In the app&apos;s logs: a line for each stored review with your GitHub user name, the recipe id, the rating, the sentiment and the number of key phrases (not the comment).</li>
          <li>In your browser: a sign-in cookie set by the site&apos;s sign-in service, so you stay signed in until you sign out or it expires.</li>
        </ul>
        <p>Nothing more: no email address, no password (GitHub checks it, we never see it), no location and no tracking or advertising cookies.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <ul className="list-disc pl-6">
          <li>GitHub user name: to show who wrote each review, and to make sure only signed-in people can review.</li>
          <li>Rating, comment and recipe: to show the review on the dashboard next to the right recipe.</li>
          <li>Time: to list the latest reviews first.</li>
          <li>Sentiment and key phrases: to show at a glance whether a comment is positive or negative and what it is about.</li>
          <li>Log line: to check that each review was stored and to find out what went wrong when one was not.</li>
          <li>Sign-in cookie: to remember that you are signed in while you write your review.</li>
        </ul>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <ul className="list-disc pl-6">
          <li>Anyone who opens the dashboard sees your GitHub user name, rating, comment, sentiment and key phrases. The logs are seen only by the team.</li>
          <li>On its way, each review waits for a few seconds in an Azure Service Bus queue in the Canada Central region.</li>
          <li>The reviews are stored in Azure Cosmos DB (Microsoft) in the West US 3 region, in the United States.</li>
          <li>Each comment is sent to Azure AI Language (Microsoft) in the Canada Central region to work out its mood and key phrases.</li>
          <li>The sign-in is handled by GitHub, a United States company; GitHub tells this site only your user name.</li>
          <li>The logs are kept in Azure Application Insights, in a log workspace in the Canada Central region.</li>
        </ul>
        <p>So your reviews, and your sign-in with GitHub, leave Canada: they are stored and processed in the United States.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>
          The reviews: until the project is taken down at the end of the term, when the whole database is deleted. The log lines with your GitHub
          user name: until the log workspace&apos;s retention period ends, 30 days after each line was written; taking the project down does not delete
          them sooner. The sign-in cookie: until you sign out or it expires.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>
          You can browse without signing in, and a comment is optional. To get a copy of what we hold about you, or to have one of your reviews
          corrected or deleted, email the contact below with your GitHub user name and the recipe; we answer within 30 days. Privacy contact:
          Eric Singer, <a className="underline" href="mailto:Eric.Singer@edu.sait.ca">Eric.Singer@edu.sait.ca</a>.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>
          If review data leaked, we would first stop the leak (turn off the review form and change any exposed access), then find out whose
          information was affected. We would tell our instructor at once, and email or post a notice to the affected reviewers as soon as possible.
          Where there is a real risk of significant harm, we would notify the Office of the Information and Privacy Commissioner of Alberta
          without unreasonable delay, as PIPA requires, and keep a record of the breach.
        </p>
      </section>
    </main>
  );
}
