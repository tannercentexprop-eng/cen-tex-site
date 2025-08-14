import React, { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Please provide your name, phone, and property address.");
      return;
    }
    if (!form.consent) {
      setError("You must agree to receive SMS messages to continue.");
      return;
    }

    setSubmitting(true);
    try {
      setTimeout(() => {
        setSubmitted(true);
        setSubmitting(false);
      }, 500);
    } catch (err) {
      console.error(err);
      setError("We ran into an error submitting. Try again.");
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="max-w-xl w-full bg-white rounded-2xl shadow p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Thanks — we got your request</h2>
          <p className="mb-4">A member of the CenTex Property Solutions team will reach out shortly with your no-obligation cash offer.</p>
          <p className="text-sm text-gray-500">Message & data rates may apply. Reply STOP to opt out and HELP for help.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">CT</div>
            <div>
              <div className="font-semibold">CenTex Property Solutions</div>
              <div className="text-sm text-gray-500">Central Texas — We buy houses for cash</div>
            </div>
          </div>
          <a href="tel:5125555555" className="text-indigo-600 font-medium">(512) 555-5555</a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight mb-4">Sell Your Property Fast in Central Texas</h1>
            <p className="text-lg text-gray-600 mb-6">Get a no-obligation cash offer from CenTex Property Solutions. We buy houses in any condition — avoid realtor fees and get a fast, fair offer.</p>

            <a href="#form" className="inline-block px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium">Get My Cash Offer</a>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow p-6" id="form">
              <h2 className="text-xl font-bold mb-2">Get your cash offer</h2>
              <p className="text-sm text-gray-500 mb-4">Fill out the form and we’ll text or call you to discuss. Msg & data rates may apply.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium">Full name</label>
                  <input required name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
                </div>

                <div>
                  <label className="block text-sm font-medium">Phone number</label>
                  <input required name="phone" value={form.phone} onChange={handleChange} placeholder="(512) 555-1234" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
                </div>

                <div>
                  <label className="block text-sm font-medium">Property address</label>
                  <input required name="address" value={form.address} onChange={handleChange} placeholder="123 Main St, Austin, TX" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
                </div>

                <div className="flex items-start gap-3">
                  <input required name="consent" checked={form.consent} onChange={handleChange} type="checkbox" className="mt-1" />
                  <div className="text-sm text-gray-700">
                    <label className="font-medium">Consent to receive SMS</label>
                    <div>By checking this box, you agree to receive SMS messages from CenTex Property Solutions regarding property solutions and related opportunities. Msg & data rates may apply. Reply STOP to opt out and HELP for help.</div>
                  </div>
                </div>

                {error && <div className="text-sm text-red-600">{error}</div>}

                <div className="flex gap-3">
                  <button type="submit" disabled={submitting} className="flex-1 px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium disabled:opacity-60">
                    {submitting ? "Submitting..." : "Get My Cash Offer"}
                  </button>
                  <a href="tel:5125555555" className="px-4 py-2 rounded-lg border border-gray-200 flex items-center">Call Now</a>
                </div>

              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
