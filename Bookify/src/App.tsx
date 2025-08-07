import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Logo from './components/Logo';
import Benefits from './components/Benefits';
import DynamicBackground from './components/DynamicBackground';
import useScrollOpacity from './hooks/useScrollOpacity';
import BookMeeting from './pages/BookMeeting';
import marcelImage from './assets/marcel.jpeg';
import elektroimportorenLogo from './assets/elektroimportoren.png';
import inspiroLogo from './assets/Inspiro-group-logo-white.png';
import volteLogo from './assets/0kMn_tPPC8.png';
import fortumLogo from './assets/fortum_newlogo.jpg';
import teliaLogo from './assets/Telia_logo_2022.svg.png';
import veniLogo from './assets/web-veni-energy-group.png';

const MainContainer = styled.div`
  width: 100%;
  position: relative;
  z-index: 1;
  background: transparent;
`;

const Header = styled.header<{ $visible: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  z-index: 100;
  display: flex;
  justify-content: center;
  transform: translateY(${props => props.$visible ? '0' : '-100%'});
  transition: transform 0.3s ease;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
`;

const HeaderContent = styled.div`
  width: 100%;
  max-width: 1400px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  
  @media (max-width: 576px) {
    padding: 0 1rem;
  }
`;

const MenuItems = styled.div`
  display: flex;
  gap: 2.5rem;
  
  @media (max-width: 576px) {
    gap: 1rem;
  }
`;

const MenuItem = styled.a`
  color: #010412;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #ff6b35;
  }
  
  @media (max-width: 576px) {
    font-size: 0.85rem;
  }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
  padding-top: 100px;
`;

const ContentWrapper = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rem;
  margin-top: 2rem;
  padding: 0 2rem;
  
  @media (max-width: 576px) {
    gap: 2.5rem;
    margin-top: 1rem;
    padding: 0 1rem;
  }
`;

const MainHeading = styled.h1`
  font-size: 2.5rem;
  text-align: center;
  color: #010412;
  max-width: 900px;
  line-height: 1.3;
  margin: 0;
  
  @media (max-width: 576px) {
    font-size: 1.8rem;
    padding: 0 1rem;
  }
`;

const BannerContainer = styled.div`
  width: 100%;
  height: 400px;
  padding: 0 2rem;
  
  @media (max-width: 768px) {
    height: 300px;
    padding: 0 1rem;
  }
`;

const BannerImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  filter: brightness(0.95) contrast(1.02);
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 800px;
  padding: 0 2rem;
`;

const HeroText = styled.h2`
  color: #010412;
  font-size: 1.75rem;
  line-height: 1.3;
  margin-bottom: 2rem;
  font-weight: normal;
  
  @media (max-width: 576px) {
    font-size: 1.4rem;
    margin-bottom: 1.5rem;
    padding: 0 1rem;
  }
`;

const CTAButton = styled.button`
  background: #ff6b35;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 1rem 3rem;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
  
  @media (max-width: 576px) {
    padding: 0.875rem 2.5rem;
    font-size: 1.1rem;
    width: calc(100% - 2rem);
    margin: 0 1rem;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.4);
    background: #ff7d4d;
  }
`;

const Section = styled.section`
  min-height: 100vh;
  padding: 6rem 2rem;
  color: #010412;
  position: relative;
  z-index: 1;
  
  @media (max-width: 768px) {
    padding: 4rem 1rem;
  }
`;

const SectionContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 4rem;
  text-align: center;
  color: #010412;
  
  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 3rem;
  }
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const TeamMember = styled(motion.div)`
  text-align: center;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2.5rem;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
`;

const TeamMemberImage = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    width: 180px;
    height: 180px;
  }
`;

const TeamMemberName = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #010412;
`;

const TeamMemberBio = styled.p`
  color: rgba(0, 0, 0, 0.7);
  line-height: 1.6;
  font-size: 1rem;
  max-width: 300px;
  margin: 0 auto;
`;

const CompanyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-top: 2rem;
  padding: 0 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    padding: 0 1rem;
    gap: 1.5rem;
  }
`;

const CompanyCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0, 0, 0, 0.1);
  height: 160px;
  width: 100%;
  
  @media (max-width: 576px) {
    height: 120px;
    padding: 1.5rem;
  }
`;

const CompanyLogo = styled.img<{ $needsOverlay?: boolean }>`
  max-width: 85%;
  max-height: 85%;
  width: auto;
  height: auto;
  object-fit: contain;
  transition: all 0.3s ease;
  filter: ${props => props.$needsOverlay ? 'invert(67%) sepia(62%) saturate(380%) hue-rotate(173deg) brightness(103%) contrast(96%)' : 'none'};
  
  ${CompanyCard}:hover & {
    transform: scale(1.05);
  }
`;

const Footer = styled.footer`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px);
  padding: 4rem 2rem;
  color: #010412;
  position: relative;
  z-index: 10;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3rem;
  padding: 0 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    padding: 0 1rem;
    gap: 2.5rem;
    text-align: center;
  }
`;

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  @media (max-width: 576px) {
    align-items: center;
  }
`;

const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  
  img {
    height: 40px;
  }
  
  span {
    font-size: 1.5rem;
    font-weight: 600;
    color: #010412;
  }
`;

const FooterTitle = styled.h3`
  font-size: 1.2rem;
  color: #010412;
  margin-bottom: 1rem;
`;

const FooterLink = styled.a`
  color: rgba(0, 0, 0, 0.7);
  text-decoration: none;
  transition: color 0.2s ease;
  
  &:hover {
    color: #ff6b35;
  }
`;

const FooterText = styled.p`
  color: rgba(0, 0, 0, 0.7);
  line-height: 1.6;
`;

const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 3rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  text-align: center;
  color: rgba(0, 0, 0, 0.6);
`;

const MapContainer = styled.div`
  margin-top: 1rem;
  width: 100%;
  height: 150px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.1);
  
  @media (max-width: 576px) {
    height: 200px;
  }
`;

const MapIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: 0;
`;

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
      ease: "easeOut"
    }
  }),
  hover: {
    y: -5,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

const HomePage = () => {
  const isVisible = useScrollOpacity();
  const navigate = useNavigate();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <MainContainer>
      <DynamicBackground />
      <Header $visible={isVisible}>
        <HeaderContent>
          <Logo />
          <MenuItems>
            <MenuItem onClick={() => scrollToSection('tjenester')}>Tjenester</MenuItem>
            <MenuItem onClick={() => scrollToSection('om-oss')}>Om oss</MenuItem>
            <MenuItem onClick={() => scrollToSection('partnere')}>Erfaring</MenuItem>
            <MenuItem onClick={() => scrollToSection('kontakt')}>Kontakt</MenuItem>
          </MenuItems>
        </HeaderContent>
      </Header>
      <HeroSection>
        <ContentWrapper>
          <MainHeading>
            Vi hjelper B2B-bedrifter med å få flere kvalifiserte møter – med riktige beslutningstakere.
          </MainHeading>
          <BannerContainer>
            <BannerImage 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
              alt="Profesjonell møteplanlegging med digital kalender" 
            />
          </BannerContainer>
          <HeroContent>
            <HeroText>
              Ønsker du å <strong>effektivisere</strong> hverdagen?
              <br />
              Book en <strong>uforpliktende</strong> kartleggingssamtale med oss
            </HeroText>
            <CTAButton onClick={() => window.open('https://calendly.com/marcel-bookify/30min', '_blank')}>
              Book her
            </CTAButton>
          </HeroContent>
        </ContentWrapper>
      </HeroSection>
      <Section id="tjenester">
        <Benefits />
      </Section>
      <Section id="om-oss">
        <SectionContainer>
          <SectionTitle>Om oss</SectionTitle>
          <p style={{ fontSize: '1.2rem', color: 'rgba(0, 0, 0, 0.7)', maxWidth: '800px', margin: '0 auto 3rem', textAlign: 'center', lineHeight: '1.6' }}>
            Vi er et dedikert team av møtebookere med lang erfaring i å skape verdifulle forbindelser mellom bedrifter. 
            Vår ekspertise ligger i å identifisere og kvalifisere potensielle kunder, slik at våre klienter kan fokusere på det de gjør best.
          </p>
          
          <TeamGrid>
            {[
              {
                image: marcelImage,
                name: "Marcel Nielsen",
                bio: "15 års erfaring innen B2B salg og ledelse. Ekspert på salgsprosesser og teamutvikling."
              }
            ].map((member, index) => (
              <TeamMember
                key={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true, margin: "-50px" }}
                custom={index}
                variants={cardVariants}
              >
                <TeamMemberImage src={member.image} alt={member.name} />
                <TeamMemberName>{member.name}</TeamMemberName>
                <TeamMemberBio>{member.bio}</TeamMemberBio>
              </TeamMember>
            ))}
          </TeamGrid>
          
          <div style={{ display: 'flex', justifyContent: 'center', width: '100%', marginTop: '4rem' }}>
            <CTAButton onClick={() => window.open('https://calendly.com/marcel-bookify/30min', '_blank')}>
              La oss bli kjent 👋
            </CTAButton>
          </div>
        </SectionContainer>
      </Section>

      <Section id="partnere" style={{ minHeight: 'auto', paddingTop: '2rem' }}>
        <SectionContainer>
          <SectionTitle>Erfaring</SectionTitle>
          <CompanyGrid>
            {[
              {
                name: "Elektroimportøren",
                logo: elektroimportorenLogo,
                needsOverlay: false
              },
              {
                name: "Inspiro Group",
                logo: inspiroLogo,
                needsOverlay: true
              },
              {
                name: "Volte",
                logo: volteLogo,
                needsOverlay: false
              },
              {
                name: "Fortum",
                logo: fortumLogo,
                needsOverlay: false
              },
              {
                name: "Telia",
                logo: teliaLogo,
                needsOverlay: false
              },
              {
                name: "Veni Energy Group",
                logo: veniLogo,
                needsOverlay: false
              }
            ].map((company, index) => (
              <CompanyCard
                key={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true, margin: "-50px" }}
                custom={index}
                variants={cardVariants}
              >
                <CompanyLogo 
                  src={company.logo} 
                  alt={company.name} 
                  $needsOverlay={company.needsOverlay}
                />
              </CompanyCard>
            ))}
          </CompanyGrid>
        </SectionContainer>
      </Section>

      <Footer id="kontakt">
        <FooterContent>
          <FooterColumn>
            <FooterLogo>
              <Logo />
            </FooterLogo>
            <FooterText>
              Vi hjelper bedrifter med å effektivisere deres salgsprosess gjennom profesjonell møtebooking.
            </FooterText>
          </FooterColumn>
          
          <FooterColumn>
            <FooterTitle>Kontakt</FooterTitle>
            <FooterLink href="mailto:marcel@bookify.group">marcel@bookify.group</FooterLink>
            <FooterLink href="tel:+4712345678">+47 123 45 678</FooterLink>
            <FooterText>Org.nr: 123 456 789</FooterText>
          </FooterColumn>
          
          <FooterColumn>
            <FooterTitle>Adresse</FooterTitle>
            <FooterText>
              Karl Johans gate 25
              <br />
              0159 Oslo
              <br />
              Norge
            </FooterText>
            <MapContainer>
              <MapIframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1999.9359588749437!2d10.745457677669905!3d59.91334997071297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46416e87fedd4a95%3A0x8e59d61c0a5b52a8!2sKarl%20Johans%20gate%2025%2C%200159%20Oslo!5e0!3m2!1sno!2sno!4v1710425106071!5m2!1sno!2sno"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bookify kontorlokasjon"
              />
            </MapContainer>
          </FooterColumn>
          
          <FooterColumn>
            <FooterTitle>Følg oss</FooterTitle>
            <FooterLink href="https://linkedin.com" target="_blank">LinkedIn</FooterLink>
            <FooterLink href="https://facebook.com" target="_blank">Facebook</FooterLink>
            <FooterLink href="https://instagram.com" target="_blank">Instagram</FooterLink>
          </FooterColumn>
        </FooterContent>
        
        <FooterBottom>
          <p>© {new Date().getFullYear()} Bookify Group. Alle rettigheter reservert.</p>
        </FooterBottom>
      </Footer>
    </MainContainer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/book" element={<BookMeeting />} />
      </Routes>
    </Router>
  );
};

export default App;
