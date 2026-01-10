import React,{useState} from "react";

const Homepage = () => {
  
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed:', email);
    // Add subscription logic here
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 pt-20 text-center">
        <div className="mb-16">
          <p className="text-purple-600 font-semibold tracking-wide mb-3">Our blog</p>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Stories and Interviews</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
            Subscribe to learn about new product features, the latest in technology, solutions, and updates.
          </p>
          
          {/* Email Subscribe */}
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-80 px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-600 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              Subscribe
            </button>
          </form>
          <p className="text-sm text-gray-500 mt-4">
            We care about your data in our{' '}
            <span className="text-purple-600 underline cursor-pointer hover:text-purple-700">privacy policy</span>.
          </p>
        </div>

        {/* Recent Blog Posts */}
        <div className="mt-16 text-left">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent blog posts</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            {/* Main Post */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <img
                src="https://t4.ftcdn.net/jpg/03/84/55/29/360_F_384552930_zPoe9zgmCF7qgt8fqSedcyJ6C6Ye3dFs.jpg"
                alt="UX review presentation"
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <p className="text-sm font-semibold text-purple-600 mb-2">Olivia Rhye • 20 Jan 2022</p>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">UX review presentation</h3>
                <p className="text-gray-600 mb-4">
                  How do you create compelling presentations that wow your colleagues and impress your managers?
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">Design</span>
                  <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">Research</span>
                  <span className="px-3 py-1.5 bg-pink-50 text-pink-700 text-xs font-medium rounded-full">Presentation</span>
                </div>
              </div>
            </div>

            {/* Side Posts */}
            <div className="flex flex-col gap-8">
              {/* Side Post 1 */}
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 grid grid-cols-1 sm:grid-cols-5 gap-4">
                <img
                  src="https://img.freepik.com/free-photo/attractive-young-woman-working-laptop-early-morning_169016-24935.jpg"
                  alt="Migrating to Linear"
                  className="w-full sm:col-span-2 h-48 sm:h-full object-cover"
                />
                <div className="p-4 sm:col-span-3">
                  <p className="text-sm font-semibold text-purple-600 mb-2">Phoenix Baker • 19 Jan 2022</p>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Migrating to Linear 101</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Linear helps streamline software projects, sprints, tasks, and bug tracking. Here's how to get…
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-sky-50 text-sky-600 text-xs font-medium rounded-full">Design</span>
                    <span className="px-3 py-1 bg-pink-50 text-pink-700 text-xs font-medium rounded-full">Research</span>
                  </div>
                </div>
              </div>

              {/* Side Post 2 */}
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 grid grid-cols-1 sm:grid-cols-5 gap-4">
                <img
                  src="https://i.ytimg.com/vi/_YDS9IjuRc4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCg7Ca6kcj469qfAGzsMbuevjeXGw"
                  alt="Building API Stack"
                  className="w-full sm:col-span-2 h-48 sm:h-full object-cover"
                />
                <div className="p-4 sm:col-span-3">
                  <p className="text-sm font-semibold text-purple-600 mb-2">Lana Steiner • 18 Jan 2022</p>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Building your API Stack</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    The rise of RESTful APIs has been met by a rise in tools for creating, testing, and management blah blah bleeeh......
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-medium rounded-full">Design</span>
                    <span className="px-3 py-1 bg-pink-50 text-pink-700 text-xs font-medium rounded-full">Research</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All Blog Posts */}
        <div className="mt-16 text-left">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">All blog posts</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog Post 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <img
                src="https://www.atlasandboots.com/wp-content/uploads/2019/05/ama-dablam2-most-beautiful-mountains-in-the-world.jpg"
                alt="Leadership lessons"
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-purple-600 mb-2">Alec Whitten • 17 Jan 2022</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Bill Walsh leadership lessons</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Like to know the secrets of transforming a 2–14 team into a 3x Super Bowl winning Dynasty?
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">Leadership</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">Management</span>
                </div>
              </div>
            </div>

            {/* Blog Post 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <img
                src="https://images.prismic.io/wildgoose/3a553239-8fde-489a-9ae2-cda33cee940b_team-meeting-games-for-the-office.webp?auto=compress,format"
                alt="PM mental models"
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-purple-600 mb-2">Demi Wilkinson • 16 Jan 2022</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">PM mental models</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Mental models are simple expressions of complex processes or relationships.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-sky-100 text-sky-700 text-xs font-medium rounded-full">Product</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">Research</span>
                  <span className="px-3 py-1 bg-orange-50 text-orange-600 text-xs font-medium rounded-full">Frameworks</span>
                </div>
              </div>
            </div>

            {/* Blog Post 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <img
                src="https://www.makerstations.io/content/images/2023/12/jb-bardoles-desk-setup-02.jpg"
                alt="Wireframing"
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-purple-600 mb-2">Candice Wu • 15 Jan 2022</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">What is Wireframing?</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Introduction to Wireframing and its Principles. Learn from the best in the industry.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">Design</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">Research</span>
                </div>
              </div>
            </div>

            {/* Blog Post 4 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <img
                src="https://freerangestock.com/sample/157506/man-arranging-photos-on-a-white-wall.jpg"
                alt="Collaboration"
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-purple-600 mb-2">Natali Craig • 14 Jan 2022</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">How collaboration makes us better designers</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Collaboration can make our teams stronger, and our individual designs better.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">Design</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">Research</span>
                </div>
              </div>
            </div>

            {/* Blog Post 5 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <img
                src="https://t3.ftcdn.net/jpg/06/21/25/64/360_F_621256469_pD1JsmhALfxUrHY4zAuN64hCupv8Y6TU.jpg"
                alt="JavaScript frameworks"
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-purple-600 mb-2">Drew Cano • 13 Jan 2022</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Our top 10 Javascript frameworks to use</h3>
                <p className="text-gray-600 text-sm mb-4">
                  JavaScript frameworks make development easy with extensive features and functionalities.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-medium rounded-full">Software Development</span>
                  <span className="px-3 py-1 bg-pink-50 text-pink-700 text-xs font-medium rounded-full">Tools</span>
                  <span className="px-3 py-1 bg-rose-50 text-rose-600 text-xs font-medium rounded-full">SaaS</span>
                </div>
              </div>
            </div>

            {/* Blog Post 6 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <img
                src="https://images.isb.edu/is/image/isbprod/The-Rise-of-Podcasting-India-directory-thumb-jan23-1"
                alt="Podcast"
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-purple-600 mb-2">Orlando Diggs • 12 Jan 2022</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Podcast: Creating a better CX Community</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Starting a community doesn't need to be complicated, but how do you get started?
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">Podcasts</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">Customer Success</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination Footer */}
        <div className="flex justify-between items-center mt-12 mb-16 text-gray-600 font-semibold">
          <button className="px-4 py-2 hover:text-purple-600 transition-colors cursor-pointer">
            ← Previous
          </button>
          <ul className="flex gap-2">
            {[1, 2, 3, '...', 8, 9].map((num, idx) => (
              <li
                key={idx}
                className="px-3 py-1.5 rounded-lg hover:bg-purple-600 hover:text-white transition-all cursor-pointer"
              >
                {num}
              </li>
            ))}
          </ul>
          <button className="px-4 py-2 hover:text-purple-600 transition-colors cursor-pointer">
            Next →
          </button>
        </div>
      </div>

    </div>
  );
}
  
   


export default Homepage;
