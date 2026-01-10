import React from 'react'

const homepage = () => {
  return (
    <div>
        <div className="font-inter bg-[#fafafa] text-[#333] leading-relaxed">

      {/* HEADER */}
      <div className="w-[90vw] mx-auto text-center pt-20">
        <div>
          <p className="text-[#7f56d9] font-semibold tracking-wide">Our blog</p>
          <h1 className="text-[42px] font-bold mt-2 mb-4 text-[#1e293b]">
            Stories and Interviews
          </h1>
        </div>

        <div className="max-w-[600px] mx-auto text-[#555] text-[16px]">
          Subscribe to learn about new product features, the latest in technology,
          solutions, and updates.
        </div>

        {/* EMAIL */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full max-w-[360px] px-4 py-3 border border-gray-300 rounded-xl text-[16px]
                       focus:outline-none focus:border-[#7f56d9]
                       focus:ring-4 focus:ring-[#7f56d9]/20 transition"
          />

          <button
            className="bg-[#7f56d9] px-6 py-3 rounded-xl text-white font-semibold
                       hover:bg-[#6b46c1] hover:-translate-y-[2px]
                       hover:shadow-lg transition"
          >
            Subscribe
          </button>

          <span className="text-[13px] text-gray-500">
            we care about your data in our{" "}
            <span className="underline cursor-pointer text-[#7f56d9]">
              privacy policy.
            </span>
          </span>
        </div>

        {/* BLOG SECTION */}
        <div className="mt-16 text-left">
          <h2 className="text-[28px] font-bold mb-6 text-[#1e293b]">
            Recent blog posts
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">

            {/* MAIN POST */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-lg transition">
              <img
                src="https://t4.ftcdn.net/jpg/03/84/55/29/360_F_384552930_zPoe9zgmCF7qgt8fqSedcyJ6C6Ye3dFs.jpg"
                alt=""
                className="w-full h-[240px] object-cover"
              />
              <div className="px-5 pt-4 text-[14px] font-semibold text-[#7f56d9]">
                Olivia Rhye • 20 Jan 2022
              </div>
              <h3 className="px-5 text-[22px] font-bold text-[#111827]">
                UX review presentation
              </h3>
              <p className="px-5 py-3 text-[15px] text-[#555]">
                How do you create compelling presentations that wow your colleagues
                and impress your managers?
              </p>

              <div className="flex flex-wrap gap-2 px-5 pb-5">
                <span className="px-3 py-1 text-xs rounded-full bg-[#f9f5ff] text-[#7a56cd]">
                  Design
                </span>
                <span className="px-3 py-1 text-xs rounded-full bg-[#dbeafe] text-[#1e40af]">
                  Research
                </span>
                <span className="px-3 py-1 text-xs rounded-full bg-[#fff1f3] text-[#cb3a8a]">
                  Presentation
                </span>
              </div>
            </div>

            {/* SIDE POSTS */}
            <div className="flex flex-col gap-8">

              {/* POST 1 */}
              <div className="grid md:grid-cols-[160px_1fr] bg-white rounded-xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition">
                <img
                  src="https://img.freepik.com/free-photo/attractive-young-woman-working-laptop-early-morning_169016-24935.jpg"
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="p-4">
                  <div className="text-sm font-semibold text-[#7f56d9]">
                    Phoenix Baker • 19 Jan 2022
                  </div>
                  <h4 className="text-[18px] font-semibold text-[#1e293b] mt-2">
                    Migrating to Linear 101
                  </h4>
                  <p className="text-sm text-[#555] mt-2">
                    Linear helps streamline software projects, sprints, tasks,
                    and bug tracking. Here’s how to get…
                  </p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    <span className="px-3 py-1 text-xs rounded-full bg-[#d2e6f3] text-[#5da1c5]">
                      Design
                    </span>
                    <span className="px-3 py-1 text-xs rounded-full bg-[#fff1f3] text-[#cb3a8a]">
                      Research
                    </span>
                  </div>
                </div>
              </div>

              {/* POST 2 */}
              <div className="grid md:grid-cols-[160px_1fr] bg-white rounded-xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition">
                <img
                  src="https://i.ytimg.com/vi/_YDS9IjuRc4/hq720.jpg"
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="p-4">
                  <div className="text-sm font-semibold text-[#7f56d9]">
                    Lana Steiner • 18 Jan 2022
                  </div>
                  <h4 className="text-[18px] font-semibold text-[#1e293b] mt-2">
                    Building your API Stack
                  </h4>
                  <p className="text-sm text-[#555] mt-2">
                    The rise of RESTful APIs has been met by a rise in tools for
                    creating, testing, and management blah blah bleeeh......
                  </p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    <span className="px-3 py-1 text-xs rounded-full bg-[#ecfdf3] text-[#1f8a5d]">
                      Design
                    </span>
                    <span className="px-3 py-1 text-xs rounded-full bg-[#fff1f3] text-[#cb3a8a]">
                      Research
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* SECOND PAGE */}
      <div className="max-w-[1280px] mx-auto mb-20">
        <h3 className="text-[24px] font-bold mb-8 text-[#1e293b]">
          All blog post
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* CARD TEMPLATE REUSED */}
          {[
            {
              img: "https://www.atlasandboots.com/wp-content/uploads/2019/05/ama-dablam2-most-beautiful-mountains-in-the-world.jpg",
              author: "Alec Whitten • 17 Jan 2022",
              title: "Bill Walsh leadership lessons",
              text: "Like to know the secrets of transforming a 2–14 team into a 3x Super Bowl winning Dynasty?",
              tags: ["Leadership", "Management"],
            },
            {
              img: "https://images.prismic.io/wildgoose/3a553239-8fde-489a-9ae2-cda33cee940b_team-meeting-games-for-the-office.webp",
              author: "Demi Wilkinson • 16 Jan 2022",
              title: "PM mental models",
              text: "Mental models are simple expressions of complex processes or relationships.",
              tags: ["Product", "Research", "Frameworks"],
            },
          ].map((post, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-lg transition"
            >
              <img src={post.img} alt="" className="w-full h-[200px] object-cover" />
              <div className="p-4">
                <div className="text-sm font-semibold text-[#7f56d9]">
                  {post.author}
                </div>
                <h3 className="text-[20px] font-bold text-[#111827] mt-2">
                  {post.title}
                </h3>
                <p className="text-[15px] text-[#555] mt-2">
                  {post.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  
   </div>
  )
}

export default homepage