
export default function DataDeletionPage() {
  return (
    <main className="min-h-screen bg-[#111111] text-white px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-400 mb-3">
          User Data Deletion
        </h1>

        <p className="text-gray-400 mb-8">
          FUN2 Steamboat and Grill
        </p>

        <section className="space-y-6 text-gray-300">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Request Your Data Deletion
            </h2>
            <p>
              Customers may request the deletion of personal
              information collected through FUN2 website,
              WhatsApp communication, feedback and reservation
              services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              How to Submit a Request
            </h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                Visit the official FUN2 website.
              </li>
              <li>
                Open the Contact page.
              </li>
              <li>
                Contact our team and state that you wish to
                request deletion of your personal data.
              </li>
              <li>
                Provide sufficient information for us to identify
                the relevant customer records.
              </li>
            </ol>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Processing Your Request
            </h2>
            <p>
              FUN2 will review the request and take appropriate
              action. We may need to verify your identity before
              processing it. Certain information may need to be
              retained where required by applicable law.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Contact
            </h2>
            <p>
              FUN2 Steamboat and Grill
            </p>
            <p>
              Website: https://fun2steamboatandgrill.com
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
