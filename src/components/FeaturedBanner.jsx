import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const FeaturedBanner = () => {
  const bannerItems = [
    {
      id: 1,
      type: "feature",
      title: "New AI Writing Assistant",
      description: "Experience our latest AI-powered writing tool that helps you create better content",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      badge: "New Feature",
      buttonText: "Try Now",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 2,
      type: "event",
      title: "Writers Workshop 2025",
      description: "Join our virtual workshop featuring industry experts and networking opportunities",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      badge: "Live Event",
      buttonText: "Register",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 3,
      type: "feature",
      title: "Premium Analytics Dashboard",
      description: "Track your content performance with detailed insights and engagement metrics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      badge: "Pro Feature",
      buttonText: "Upgrade",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 4,
      type: "event",
      title: "BlogHub Community Challenge",
      description: "Participate in our monthly writing challenge and win exciting prizes",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      badge: "Contest",
      buttonText: "Join Now",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 5,
      type: "feature",
      title: "Mobile App Launch",
      description: "Write and publish on the go with our new mobile application",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      badge: "Coming Soon",
      buttonText: "Pre-order",
      gradient: "from-orange-500 to-red-600"
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8 hover:shadow-md transition-shadow">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
      >
        {bannerItems.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative h-48 sm:h-64">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} bg-opacity-80`}></div>

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white bg-opacity-90 text-gray-800 text-sm font-medium rounded-full">
                  {banner.badge}
                </span>
              </div>

              {/* <div className="absolute top-4 right-4">
                <button className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all">
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div> */}

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-6">
                  <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                    {banner.title}
                  </h2>
                  <p className="text-lg mb-6 opacity-90 max-w-md">
                    {banner.description}
                  </p>
                  <button
                    className="px-6 py-3 bg-white text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
                  >
                    {banner.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeaturedBanner;
