import { useState } from 'react'
import { X, Calendar, Users, Sparkles } from 'lucide-react'

// Import all images properly
import img1 from '../assets/Youth Festival - Faith in Business/1.jpeg'
import img2 from '../assets/Youth Festival - Faith in Business/2.jpeg'
import img3 from '../assets/Youth Festival - Faith in Business/3.jpg'
import img4 from '../assets/Youth Festival - Faith in Business/4.jpg'
import img5 from '../assets/Youth Festival - Faith in Business/5.jpg'
import img6 from '../assets/Youth Festival - Faith in Business/6.jpg'
import img7 from '../assets/Youth Festival - Faith in Business/7.jpg'
import img8 from '../assets/Youth Festival - Faith in Business/8.jpg'
import img9 from '../assets/Youth Festival - Faith in Business/9.jpg'
import img10 from '../assets/Youth Festival - Faith in Business/10.jpg'
import img11 from '../assets/Youth Festival - Faith in Business/11.jpg'
import img12 from '../assets/Youth Festival - Faith in Business/12.jpg'
import img13 from '../assets/Youth Festival - Faith in Business/13.jpg'
import img14 from '../assets/Youth Festival - Faith in Business/14.jpg'
import img15 from '../assets/Youth Festival - Faith in Business/15.jpg'
import img16 from '../assets/Youth Festival - Faith in Business/16.jpg'
import img17 from '../assets/Youth Festival - Faith in Business/17.jpg'
import img18 from '../assets/Youth Festival - Faith in Business/18.jpg'
import img19 from '../assets/Youth Festival - Faith in Business/19.jpg'
import img20 from '../assets/Youth Festival - Faith in Business/20.jpg'
import img21 from '../assets/Youth Festival - Faith in Business/21.jpg'
import img22 from '../assets/Youth Festival - Faith in Business/22.jpg'
import img23 from '../assets/Youth Festival - Faith in Business/23.jpg'
import img24 from '../assets/Youth Festival - Faith in Business/24.jpg'
import img25 from '../assets/Youth Festival - Faith in Business/25.jpg'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  // Use imported images
  const images = [
    { src: img1, alt: 'Youth Festival - Faith in Business 1' },
    { src: img2, alt: 'Youth Festival - Faith in Business 2' },
    { src: img3, alt: 'Youth Festival - Faith in Business 3' },
    { src: img4, alt: 'Youth Festival - Faith in Business 4' },
    { src: img5, alt: 'Youth Festival - Faith in Business 5' },
    { src: img6, alt: 'Youth Festival - Faith in Business 6' },
    { src: img7, alt: 'Youth Festival - Faith in Business 7' },
    { src: img8, alt: 'Youth Festival - Faith in Business 8' },
    { src: img9, alt: 'Youth Festival - Faith in Business 9' },
    { src: img10, alt: 'Youth Festival - Faith in Business 10' },
    { src: img11, alt: 'Youth Festival - Faith in Business 11' },
    { src: img12, alt: 'Youth Festival - Faith in Business 12' },
    { src: img13, alt: 'Youth Festival - Faith in Business 13' },
    { src: img14, alt: 'Youth Festival - Faith in Business 14' },
    { src: img15, alt: 'Youth Festival - Faith in Business 15' },
    { src: img16, alt: 'Youth Festival - Faith in Business 16' },
    { src: img17, alt: 'Youth Festival - Faith in Business 17' },
    { src: img18, alt: 'Youth Festival - Faith in Business 18' },
    { src: img19, alt: 'Youth Festival - Faith in Business 19' },
    { src: img20, alt: 'Youth Festival - Faith in Business 20' },
    { src: img21, alt: 'Youth Festival - Faith in Business 21' },
    { src: img22, alt: 'Youth Festival - Faith in Business 22' },
    { src: img23, alt: 'Youth Festival - Faith in Business 23' },
    { src: img24, alt: 'Youth Festival - Faith in Business 24' },
    { src: img25, alt: 'Youth Festival - Faith in Business 25' }
  ]

  const speakers = [
    {
      name: "Tommy Deuschle",
      title: "Pastor & Media Entrepreneur",
      company: "Founder of CMedia Africa",
      image: "https://www.educate.co.zw/img/tommy.jpg",
      website: "https://www.linkedin.com/in/tommydeuschle/"
    },
    {
      name: "Ryan Cairns",
      title: "Professional Golfer",
      company: "Sunshine Tour Winner & Co-owner of The Pro Shop",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT02hiZYIkM6HlEVTidZFLqqdMRO2mbxw6yJ6NKRE0IfPEbCaNCSbzUa45ldxl6KT7ir3s2WGiBQdXjWxK1atpLlyC1079N7nDT_Vhk6YY&s=10",
      website: "https://www.linkedin.com/in/ryan-michael-cairns-2b1a35131/"
    },
    {
      name: "Gary Thompson",
      title: "Marketing Expert",
      company: "Founder of Gary Thompson and Associates",
      image: "https://media.licdn.com/dms/image/v2/C4D03AQHehOK93401qg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1517449053131?e=2147483647&v=beta&t=mhOOmdv4vhuvPOCz-8K0rEpLAML_aT9BVf1oCFAwHs0",
      website: "https://www.linkedin.com/in/gary-thompson-950017137/"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-white">
      {/* Hero Section with Enhanced Design */}
      <section className="relative bg-gradient-to-br from-teal-600 via-emerald-600 to-teal-700 text-white py-32 px-4 text-center overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-yellow-400 bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-5 w-5 text-yellow-300" />
            <span className="text-yellow-200 font-semibold text-sm tracking-wide">PHOTO GALLERY</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 drop-shadow-2xl">
            Our <span className="text-yellow-300 drop-shadow-2xl">Gallery</span>
          </h1>
          
          <p className="text-2xl max-w-3xl mx-auto mb-8 drop-shadow-lg font-light tracking-wide">
            A visual storybook of unforgettable moments
          </p>

          <div className="flex items-center justify-center gap-2 mb-8">
            <Calendar className="h-5 w-5 text-yellow-300" />
            <p className="text-xl text-yellow-200 drop-shadow-md font-semibold">
              Youth Festival - Faith in Business • November 15, 2025
            </p>
          </div>

          {/* Featured Speakers Card */}
          <div className="max-w-5xl mx-auto mt-12">
            <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white border-opacity-20">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Users className="h-6 w-6 text-yellow-300" />
                <h3 className="text-2xl font-bold text-yellow-300 drop-shadow-md">Featured Speakers</h3>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {speakers.map((speaker, idx) => (
                  <a 
                    key={idx}
                    href={speaker.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300 border border-white border-opacity-10 transform hover:scale-105 hover:shadow-2xl group"
                  >
                    <div className="mb-4 overflow-hidden rounded-full w-24 h-24 mx-auto border-4 border-yellow-300 group-hover:border-yellow-400 transition-colors">
                      <img 
                        src={speaker.image} 
                        alt={speaker.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h4 className="text-yellow-300 font-bold text-lg mb-2 drop-shadow-md text-center">
                      {speaker.name}
                    </h4>
                    <p className="text-white text-sm mb-1 drop-shadow-md font-medium text-center">
                      {speaker.title}
                    </p>
                    <p className="text-yellow-100 text-xs drop-shadow-md text-center">
                      {speaker.company}
                    </p>
                    <p className="text-yellow-300 text-xs mt-3 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                      View LinkedIn →
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Grid with Enhanced Design */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-teal-700 mb-4">
              Captured Moments
            </h2>
            <p className="text-gray-600 text-lg">
              Relive the inspiration, energy, and community of this remarkable event
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((image, i) => (
              <div
                key={i}
                className="group relative bg-white aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900 via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-sm font-semibold drop-shadow-lg">Click to view full size</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="bg-gradient-to-br from-teal-700 to-emerald-700 text-white py-12 px-4 text-center">
        <p className="text-lg font-light mb-2">Thank you for being part of this journey</p>
        <p className="text-yellow-300 text-2xl font-bold drop-shadow-lg">Faith in Business</p>
      </section>

      {/* Enhanced Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-yellow-300 transition-colors duration-300 bg-white bg-opacity-10 backdrop-blur-md rounded-full p-3 hover:bg-opacity-20"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div className="max-w-6xl max-h-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery