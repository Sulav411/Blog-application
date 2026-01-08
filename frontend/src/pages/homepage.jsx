import React from "react";

const Homepage = () => {
  return (
    <div>
      <div className="font-sans bg-[#fafafa] text-[#333] leading-relaxed">
        <div className="w-[90vw] mx-auto text-center pt-20">
          {/* Header Section */}
          <div className="semi-container">
            <div className="head">
              <p className="text-[#7f56d9] font-semibold tracking-wider">
                Our blog
              </p>
              <h1 className="text-[42px] font-bold my-2.5 text-[#1e293b]">
                Stories and Interviews
              </h1>
            </div>

            <div className="txt max-w-150 mx-auto text-[#555] text-base">
              Subscribe to learn about new product features, the latest in
              technology, solutions, and updates.
            </div>

            <div className="email my-10 mx-auto flex flex-col items-center gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="p-3.5 rounded-[10px] w-full max-w-90 border border-[#d1d5db] text-base transition-all duration-300"
              />
              <button className="bg-[#7f56d9] py-3 px-6 rounded-[10px] text-base font-semibold text-white transition-all duration-300 ease-in-out hover:bg-[#6941c6]">
                Subscribe
              </button>
              <span className="text-[13px] text-[#6b7280]">
                we care about your data in our{" "}
                <span className="underline cursor-pointer text-[#7f56d9]">
                  privacy policy.
                </span>
              </span>
            </div>
          </div>

          {/* Recent Blog Posts */}
          <div className="blogcontainer mt-15">
            <h2 className="text-[28px] font-bold mb-6 text-[#1e293b]">
              Recent blog posts
            </h2>

            <div className="blog-container grid grid-cols-2 gap-8 mb-20">
              {/* Main Post */}
              <div className="main-post bg-white rounded-2xl overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                <img
                  src="https://t4.ftcdn.net/jpg/03/84/55/29/360_F_384552930_zPoe9zgmCF7qgt8fqSedcyJ6C6Ye3dFs.jpg"
                  alt="Main post"
                  className="w-full h-60 object-cover"
                />
                <div className="text-sm font-semibold text-[#7f56d9] mt-4 mx-5 mb-1">
                  Olivia Rhye • 20 Jan 2022
                </div>
                <h3 className="mx-5 text-[22px] font-bold text-[#111827]">
                  UX review presentation
                </h3>
                <p className="my-3 mx-5 text-[15px] text-[#555]">
                  How do you create compelling presentations that wow your
                  colleagues and impress your managers?
                </p>

                <div className="flex gap-2 flex-wrap mt-4 mx-5 mb-5">
                  <span className="py-1.5 px-3 text-xs rounded-full font-medium bg-[#f9f5ff] text-[#7a56cd]">
                    Design
                  </span>
                  <span className="py-1.5 px-3 text-xs rounded-full font-medium bg-[#dbeafe] text-[#1e40af]">
                    Research
                  </span>
                  <span className="py-1.5 px-3 text-xs rounded-full font-medium bg-[#fff1f3] text-[#cb3a8a]">
                    Presentation
                  </span>
                </div>
              </div>

              {/* Side Posts */}
              <div className="side-posts flex flex-col gap-10">
                <div className="side-post grid grid-cols-[160px_1fr] gap-5 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                  <img
                    src="https://img.freepik.com/free-photo/attractive-young-woman-working-laptop-early-morning_169016-24935.jpg"
                    alt="Post"
                    className="w-full h-full object-cover"
                  />
                  <div className="flex flex-col justify-center">
                    <div className="text-sm font-semibold text-[#7f56d9] mt-4 mx-5 mb-1">
                      Phoenix Baker • 19 Jan 2022
                    </div>
                    <h4 className="text-lg font-semibold text-[#1e293b] mt-2 mr-3">
                      Migrating to Linear 101
                    </h4>
                    <p className="text-sm text-[#555] mt-2 mb-8 pr-8">
                      Linear helps streamline software projects, sprints, tasks,
                      and bug tracking.
                    </p>
                  </div>
                </div>

                <div className="side-post grid grid-cols-[160px_1fr] gap-5 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                  <img
                    src="https://i.ytimg.com/vi/_YDS9IjuRc4/hq720.jpg"
                    alt="Post"
                    className="w-full h-full object-cover"
                  />
                  <div className="flex flex-col justify-center">
                    <div className="text-sm font-semibold text-[#7f56d9] mt-4 mx-5 mb-1">
                      Lana Steiner • 18 Jan 2022
                    </div>
                    <h4 className="text-lg font-semibold text-[#1e293b] mt-2 mr-3">
                      Building your API Stack
                    </h4>
                    <p className="text-sm text-[#555] mt-2 pr-8 pb-8">
                      The rise of RESTful APIs has been met by a rise in tools
                      for creating and managing them.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
