export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400 mb-8">Last updated: May 16, 2026</p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Information We Collect</h2>
          <p className="text-gray-300 mb-4">
            Overlook is designed with your privacy in mind. We collect only the minimum information necessary:
          </p>
          <ul className="list-disc list-inside text-gray-300 mb-6">
            <li>Photos you capture or import for AI analysis (the image leaves your device only when you start an analysis, is processed immediately, and is not stored)</li>
            <li>Challenge completion data to track your progress (stored on your device)</li>
            <li>Anonymous usage analytics to improve the app (see below)</li>
            <li>Anonymous crash reports (see below)</li>
            <li>Basic device information (iOS version, device model, app version, locale)</li>
          </ul>
          <p className="text-gray-300 mb-6">
            No account or personal information is required to use Overlook. We do not collect your name, email, location, contacts, or any unique identifier that can be tied to your real-world identity.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Anonymous Usage Data</h2>
          <p className="text-gray-300 mb-4">
            Overlook collects anonymous usage data via Firebase Analytics to understand how the app is used and to improve the experience. <strong>This is enabled by default.</strong> You can disable it at any time in <strong>Settings → Analytics</strong>. When disabled, no events leave the device.
          </p>
          <p className="text-gray-300 mb-2">The following kinds of events are collected:</p>
          <ul className="list-disc list-inside text-gray-300 mb-4">
            <li>Screen views and time spent on each screen</li>
            <li>Taps on key actions (capture, analyze, share, paywall buttons)</li>
            <li>Photo capture metadata: filter, lens, flash mode (never the photo itself)</li>
            <li>Analysis completion, scores, and duration</li>
            <li>Learning challenge progress and completion</li>
            <li>Subscription lifecycle: paywall views, purchases, renewals, cancellations, refunds, and which product was selected</li>
            <li>Onboarding step progression and quiz answers</li>
            <li>Lifetime aggregates: install date, sessions count, total time in the app, lifetime analyses, lifetime photos, lifetime amount purchased and refunded</li>
            <li>App version and build number</li>
          </ul>
          <p className="text-gray-300 mb-6">
            This data is associated with a randomly generated identifier (Apple&apos;s <em>identifierForVendor</em> plus an internal install token), never with your real-world identity. It is not used for advertising and is not sold or shared with any party other than our analytics processor (Google Firebase) and — for refund decisions — Apple (see below). The iOS Advertising Identifier (IDFA) is never collected.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Crash Reports</h2>
          <p className="text-gray-300 mb-6">
            If the app crashes, Firebase Crashlytics collects a stack trace, the screen you were on, and breadcrumbs of recent in-app actions. This helps us reproduce and fix the bug. Crash reports never contain photos or personal content and respect the same Analytics opt-out toggle in Settings.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">How We Use Your Information</h2>
          <ul className="list-disc list-inside text-gray-300 mb-6">
            <li>Provide AI-powered photo analysis and feedback</li>
            <li>Track your progress through photography challenges</li>
            <li>Personalize learning recommendations</li>
            <li>Improve our analysis algorithms</li>
            <li>Understand which features are used so we can prioritize improvements</li>
            <li>Diagnose and fix crashes</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Subscription Refund Decisions</h2>
          <p className="text-gray-300 mb-6">
            When you request a refund for an Overlook subscription through Apple&apos;s &ldquo;Report a Problem&rdquo; flow, Apple may ask us to provide aggregated information about your use of the subscription. We respond with non-identifying summaries derived from the anonymous usage data described above (for example: bucket of total time in app, bucket of amount purchased, account age in days, indication of whether the subscription was actively used). We never send your photos, location, or any personal information. This mechanism is documented by Apple at{" "}
            <a
              href="https://developer.apple.com/documentation/appstoreserverapi/send-consumption-information"
              rel="noopener"
              className="text-gold-500 hover:underline"
            >
              Send Consumption Information
            </a>
            . You can turn off this contribution by disabling Analytics in <strong>Settings → Analytics</strong>; in that case Apple receives no usage data from us and decides on the refund without our input.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Photo Processing</h2>
          <p className="text-gray-300 mb-6">
            Photos are analyzed using on-device processing whenever possible. When server processing is required, photos are encrypted in transit to our analysis backend (hosted on Vercel, using OpenAI&apos;s API for the underlying vision model), analyzed immediately, and not stored on our servers. Photos are not used to train any AI models.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Data Security</h2>
          <ul className="list-disc list-inside text-gray-300 mb-6">
            <li>End-to-end encryption for photo uploads (HTTPS/TLS)</li>
            <li>Photos never persisted on the analysis backend</li>
            <li>Minimal data retention policies</li>
            <li>No third-party advertising or tracking SDKs</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Third-Party Services</h2>
          <ul className="list-disc list-inside text-gray-300 mb-6">
            <li>
              <strong>OpenAI API</strong> — for photo analysis. Photos are processed according to OpenAI&apos;s privacy policy and are not used for training their models.
            </li>
            <li>
              <strong>Vercel</strong> — for secure API hosting.
            </li>
            <li>
              <strong>Google Firebase (Analytics + Crashlytics)</strong> — for anonymous usage analytics and crash reporting. Data is processed according to{" "}
              <a href="https://firebase.google.com/support/privacy" rel="noopener" className="text-gold-500 hover:underline">
                Firebase&apos;s privacy policy
              </a>
              . Firebase advertising features are disabled.
            </li>
            <li>
              <strong>Apple App Store</strong> — subscriptions, purchases, restores, and refunds are processed by Apple under their own terms. When Apple asks us for context to decide on a refund, we may share the aggregated, non-identifying usage summaries described above.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Your Rights</h2>
          <ul className="list-disc list-inside text-gray-300 mb-6">
            <li>Delete any photo from the app at any time</li>
            <li>Disable AI analysis features</li>
            <li>Disable anonymous analytics and crash reporting in <strong>Settings → Analytics</strong>. When off, no events leave the device and we do not contribute usage data to Apple&apos;s refund decisions.</li>
            <li>All locally stored data can be removed by deleting the app</li>
            <li>No account or personal information is required to use the app</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Children&apos;s Privacy</h2>
          <p className="text-gray-300 mb-6">
            Overlook is not intended for children under 13. We do not knowingly collect personal information from children under 13.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Contact Us</h2>
          <p className="text-gray-300">
            For privacy-related questions or concerns, please contact us at{" "}
            <a href="mailto:mikitaserg08@gmail.com" className="text-gold-500 hover:underline">
              mikitaserg08@gmail.com
            </a>
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Changes to This Policy</h2>
          <p className="text-gray-300">
            We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the &ldquo;Last updated&rdquo; date.
          </p>
        </div>
      </div>
    </div>
  );
}
