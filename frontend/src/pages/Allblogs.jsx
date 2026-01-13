import React from 'react'

const Allblogs = () => {
  return (
    <>
      <div className="mt-16 text-left w-[80%] mx-auto">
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
      
    </>
  )
}

export default Allblogs