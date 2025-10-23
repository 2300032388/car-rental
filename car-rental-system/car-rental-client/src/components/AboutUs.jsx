import { useState } from 'react';

const AboutUs = () => {
  const [selectedTeamMember, setSelectedTeamMember] = useState(null);

  const teamMembers = [
    {
      name: 'SAI LOKESH',
      role: 'BACKEND DEVELOPER',
      bio: 'John leads the company with over 15 years of experience in the automotive industry.',
      image: 'sai.jpg',
    },
    {
      name: 'VARUN RAM TEJ',
      role: 'UX DESIGNER',
      bio: 'Varun does daily operations ensuring smooth customer experiences.',
      image: 'varun.jpg',
    },
    {
      name: 'UDAY RAHUL',
      role: 'FRONTEND DEVELOPER',
      bio: 'Mike drives our tech innovations with expertise in software and fleet management.',
      image: 'uday.jpg',
    },
  ];

  return (
    <div className="container about-us" id="about">
      <h2>About Us</h2>

      {/* Mission Statement */}
      <div className="mission-section">
        <h3>Our Mission</h3>
        <p>
          At Car Rental, our mission is to revolutionize the car rental experience by providing
          exceptional service, a diverse fleet, and innovative technology. We strive to deliver
          convenience, affordability, and reliability to every customer, making every journey
          memorable.
        </p>
        <div className="mission-highlight">
          <p>"Driving Your Dreams, One Ride at a Time."</p>
        </div>
        <p><strong>Contact Us:</strong> +91 9347454902</p>
      </div>

      {/* Team Section */}
      <div className="team-section">
        <h3>Our Team</h3>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="team-member"
              onMouseEnter={() => setSelectedTeamMember(index)}
              onMouseLeave={() => setSelectedTeamMember(null)}
            >
              <img src={member.image} alt={member.name} />
              <h4>{member.name}</h4>
              <p className="role">{member.role}</p>
              {selectedTeamMember === index && (
                <div className="bio-overlay">
                  <p>{member.bio}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
{/* Map Section */}
<div className="map-section">
        <h3>Our Locations</h3>
        <p>Visit us at our main office or explore our rental locations.</p>
        <iframe
          title="Car Rental Locations"
          src="https://www.google.com/maps/place/Krishnalanka,+Vijayawada,+Andhra+Pradesh/@16.505802,80.5972694,14z/data=!3m1!4b1!4m6!3m5!1s0x3a35f004bdaffbef:0x498f0cb4129f510d!8m2!3d16.5061945!4d80.622483!16s%2Fg%2F1vvdsms6!5m1!1e4?entry=ttu&g_ep=EgoyMDI1MDQyMy4wIKXMDSoASAFQAw%3D%3D"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default AboutUs;