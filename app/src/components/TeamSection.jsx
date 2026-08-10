import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import { ShapeDecorationsTeam } from './ShapeDecorations'
import 'swiper/css'
import 'swiper/css/navigation'

const team = [
  { image: '/images/team-image/team20.png', name: 'Irfan Zulfiqar', role: 'CEO & Founder' },
  { image: '/images/team-image/team21.png', name: 'Ehsan Ul Haq', role: 'Tech Team Lead' },
  { image: '/images/team-image/team22.png', name: 'Toaseen Aziz', role: 'SEO Expert' },
  { image: '/images/team-image/team23.png', name: 'Rehan Zulfiqar', role: 'Marketing Manager' },
  { image: '/images/team-image/team24.png', name: 'Adnan Zulfiqar', role: 'Sales Manager' },
  { image: '/images/team-image/team25.png', name: 'Shahzaib Nisar', role: 'Business Development Manager' },
  { image: '/images/team-image/team26.png', name: 'Anum Zulfiqar', role: 'Business Development Manager' },
]

function SocialLinks() {
  return (
    <div className="social">
      <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
      <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
      <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
      <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
    </div>
  )
}

export default function TeamSection() {
  return (
    <div className="team-area pt-100 pb-70">
      <div className="container">
        <div className="section-title">
          <span className="sub-title">Our Team</span>
          <h2>Our Expert Team</h2>
        </div>
        <div className="swiper team-slider">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            slidesPerView={1}
            spaceBetween={30}
            breakpoints={{
              576: { slidesPerView: 2 },
              992: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
          >
            {team.map((member) => (
              <SwiperSlide key={member.name}>
                <div className="single-team-box">
                  <div className="image">
                    <img alt={member.name} width="510" height="600" src={member.image} />
                    {/* <SocialLinks /> */}
                  </div>
                  <div className="content">
                    <h3>{member.name}</h3>
                    <span>{member.role}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <ShapeDecorationsTeam />
    </div>
  )
}
