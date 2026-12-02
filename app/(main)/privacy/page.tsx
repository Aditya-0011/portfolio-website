import Link from "next/link";
import { pageMetadata, SITE_HOST } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Aditya Punmiya's portfolio.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <div className="relative min-h-screen bg-neutral-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Privacy Policy
        </h1>

        <div className="prose prose-invert prose-lg max-w-none text-white/80">
          <p>
            At Aditya Punmiya&apos;s Portfolio ({SITE_HOST}), your privacy is
            important. This policy outlines how information is collected, used,
            and protected when you visit this website.
          </p>

          <h2>Data Collection and Usage</h2>
          <ul>
            <li>
              <strong>Analytics:</strong> We use Vercel Analytics, Google
              Analytics, and Microsoft Clarity to understand how visitors
              interact with the website. These services may collect anonymous
              usage data, including pages visited, browser type, and rough
              geographic location.
            </li>
            <li>
              <strong>Contact Form:</strong> If you use the contact form, the
              information you provide (name, email, message) is used solely to
              respond to your inquiry. We do not sell or share this information
              with third parties.
            </li>
            <li>
              <strong>Chat:</strong> Questions you ask on the chat page are sent
              to third-party AI model providers to generate answers, and those
              providers may keep or use them to train their models. We do not
              save your conversations. Please don&apos;t share personal
              information in the chat.
            </li>
            <li>
              <strong>Cookies:</strong> Our analytics providers and
              spam-protection services (like Cloudflare Turnstile) may use
              cookies or similar technologies to function properly.
            </li>
          </ul>

          <h2>Third-Party Services</h2>
          <p>
            We rely on third-party services which have their own privacy
            policies:
          </p>
          <ul>
            <li>Vercel (Hosting & Analytics)</li>
            <li>Google Analytics</li>
            <li>Microsoft Clarity</li>
            <li>Cloudflare Turnstile (Bot protection)</li>
            <li>Vercel AI Gateway and its AI model providers (Chat)</li>
          </ul>

          <h2>Contact</h2>
          <p>
            If you have any questions about this privacy policy, please contact
            me via the{" "}
            <Link href="/contact" className="text-emerald-400 hover:underline">
              Contact Page
            </Link>{" "}
            or by{" "}
            <a
              href="mailto:adityapunmiya@gmail.com"
              className="text-emerald-400 hover:underline"
            >
              Email
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
