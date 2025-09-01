// src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center bg-white text-center px-4 pt-[160px]">
      {/* Features Section */}
      <div
        className="w-full max-w-5xl mb-16"
        data-aos="fade-up"
      >
        <h3 className="text-xl font-semibold mb-8 text-slate-800">Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="flex flex-col items-center p-6 bg-slate-50 rounded-lg shadow hover:shadow-md transition">
            {/* Icon */}
            <svg className="mb-4 text-blue-600" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4"></path>
              <circle cx="12" cy="12" r="10"></circle>
            </svg>
            <h4 className="font-bold text-lg mb-2">Easy Task Management</h4>
            <p className="text-gray-600">Create, organize, and prioritize your tasks with a simple and intuitive interface.</p>
          </div>
          {/* Feature 2 */}
          <div className="flex flex-col items-center p-6 bg-slate-50 rounded-lg shadow hover:shadow-md transition">
            <svg className="mb-4 text-blue-600" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <h4 className="font-bold text-lg mb-2">Team Collaboration</h4>
            <p className="text-gray-600">Work together with your team, assign tasks, and track progress in real-time.</p>
          </div>
          {/* Feature 3 */}
          <div className="flex flex-col items-center p-6 bg-slate-50 rounded-lg shadow hover:shadow-md transition">
            <svg className="mb-4 text-blue-600" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 3v18h18"></path>
              <path d="M9 9h6v6H9z"></path>
            </svg>
            <h4 className="font-bold text-lg mb-2">Productivity Insights</h4>
            <p className="text-gray-600">Get detailed analytics and reports to boost your productivity and efficiency.</p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div
        className="w-full max-w-4xl mb-16"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        <h3 className="text-xl font-semibold mb-8 text-slate-800">What Our Users Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 rounded-lg p-6 shadow">
            <p className="italic text-gray-700 mb-4">"TaskFlow has completely changed the way I organize my work. Highly recommended!"</p>
            <div className="font-bold text-blue-600">— Ayesha K.</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-6 shadow">
            <p className="italic text-gray-700 mb-4">"Collaboration with my team is now so much easier and more fun."</p>
            <div className="font-bold text-blue-600">— Bilal S.</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-6 shadow">
            <p className="italic text-gray-700 mb-4">"The productivity insights help me stay on track and achieve my goals."</p>
            <div className="font-bold text-blue-600">— Sana R.</div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div
        className="w-full max-w-5xl mb-8"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <h3 className="text-xl font-semibold mb-8 text-slate-800">Pricing</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <div className="border border-blue-200 rounded-lg p-8 bg-white shadow flex flex-col items-center">
            <h4 className="font-bold text-lg mb-2">Free</h4>
            <div className="text-3xl font-bold mb-4">Rs 0</div>
            <ul className="text-gray-600 mb-6">
              <li>✔️ Unlimited Tasks</li>
              <li>✔️ Basic Analytics</li>
              <li>✔️ Single User</li>
            </ul>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition">Start Free</button>
          </div>
          {/* Pro Plan */}
          <div className="border-2 border-blue-600 rounded-lg p-8 bg-blue-50 shadow-lg flex flex-col items-center scale-105">
            <h4 className="font-bold text-lg mb-2 text-blue-700">Pro</h4>
            <div className="text-3xl font-bold mb-4 text-blue-700">Rs 499/mo</div>
            <ul className="text-gray-700 mb-6">
              <li>✔️ All Free Features</li>
              <li>✔️ Team Collaboration</li>
              <li>✔️ Advanced Analytics</li>
            </ul>
            <button className="bg-blue-700 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-800 transition">Go Pro</button>
          </div>
          {/* Team Plan */}
          <div className="border border-blue-200 rounded-lg p-8 bg-white shadow flex flex-col items-center">
            <h4 className="font-bold text-lg mb-2">Team</h4>
            <div className="text-3xl font-bold mb-4">Rs 999/mo</div>
            <ul className="text-gray-600 mb-6">
              <li>✔️ All Pro Features</li>
              <li>✔️ Unlimited Members</li>
              <li>✔️ Priority Support</li>
            </ul>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition">Start Team</button>
          </div>
        </div>
      </div>
    </section>
  );
}
