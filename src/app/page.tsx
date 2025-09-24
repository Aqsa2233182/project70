export default function Home() {
  return (
    <section className="relative">

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-400 via-pink-400 to-purple-500 text-white">
        <img
          src="malik.jpg"
          alt="Fitness Hero"
          className="w-normal h-50 object-cover brightness-50"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">Smart Health & Fitness Hub</h1>
          <p className="text-xl mb-6 drop-shadow-md">
            Track workouts, monitor health, and optimize your fitness journey.
          </p>
          <button className="bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
            Start Your Journey
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-10">Track Your Health</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-red-100 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105">
            <h3 className="text-2xl font-semibold mb-2 text-red-600">Steps</h3>
            <p className="text-gray-700">Monitor your daily steps and achieve your fitness goals.</p>
          </div>
          <div className="p-6 bg-pink-100 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105">
            <h3 className="text-2xl font-semibold mb-2 text-pink-600">Calories</h3>
            <p className="text-gray-700">Track your calorie intake and maintain a healthy diet.</p>
          </div>
          <div className="p-6 bg-purple-100 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105">
            <h3 className="text-2xl font-semibold mb-2 text-purple-600">Water Intake</h3>
            <p className="text-gray-700">Stay hydrated and maintain optimal body performance.</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">Contact Us</h2>
        <p className="text-gray-700 mb-6">
          Reach out for personalized fitness programs, nutrition guidance, and smart health tips.
        </p>
        <button className="bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
          Get Started
        </button>
      </div>

    </section>
  );
}
