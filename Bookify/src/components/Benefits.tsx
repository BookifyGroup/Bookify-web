import { motion } from 'framer-motion';
import styled from 'styled-components';
import HowItWorks from './HowItWorks';
import { useNavigate } from 'react-router-dom';

const BenefitsSection = styled.section`
  min-height: 80vh;
  padding: 4rem 2rem;
  color: #010412;
  
  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const MainTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 4rem;
  text-align: center;
  color: #010412;
  
  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 3rem;
  }
`;

const BenefitsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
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
  margin-top: 3rem;
  transition: all 0.3s ease;
  display: block;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.4);
    background: #ff7d4d;
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(255, 107, 53, 0.2);
  }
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

const BenefitCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 3rem;
  display: flex;
  align-items: flex-start;
  gap: 3rem;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 2rem;
    gap: 1.5rem;
  }
`;

const IconContainer = styled(motion.div)`
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  color: #ff6b35;
  
  svg {
    width: 100%;
    height: 100%;
  }
  
  @media (max-width: 768px) {
    width: 48px;
    height: 48px;
  }
`;

const ContentContainer = styled.div`
  flex-grow: 1;
`;

const BenefitTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #010412;
`;

const BenefitDescription = styled.p`
  color: rgba(0, 0, 0, 0.7);
  line-height: 1.6;
  font-size: 1.1rem;
  margin: 0;
`;

const Benefits = () => {
  const navigate = useNavigate();
  
  const benefits = [
    {
      title: "Fokuser på kjernekompetansen",
      description: "La ditt salgsteam gjøre det de er best på – å selge. Vi tar oss av den tidkrevende prosessen med research, ringing og oppfølging, slik at dere kan fokusere på å lukke avtaler med kvalifiserte leads.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 004.561 21h14.878a2 2 0 001.94-1.515L22 17"/>
        </svg>
      )
    },
    {
      title: "Kvalifiserte leads og bedre konvertering",
      description: "Våre møtebookere er spesialister på å nå beslutningstakere og sikre relevante møter. Med ferdig kvalifiserte prospekter blir salgsprosessen mer effektiv, med kortere salgssykluser og høyere konverteringsrate.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
        </svg>
      )
    },
    {
      title: "Fleksibel og kostnadseffektiv løsning",
      description: "Spar kostnader ved å unngå faste utgifter til internt team. Vår tjeneste kan skaleres opp eller ned etter behov, perfekt for både vekstambisjoner og sesongbaserte kampanjer. Du betaler for resultater, ofte basert på antall kvalifiserte møter.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      )
    }
  ];

  const handleBooking = () => {
    window.open('https://calendly.com/marcel-bookify/30min', '_blank');
  };

  return (
    <BenefitsSection>
      <Container>
        <HowItWorks />
        
        <MainTitle>
          Hvorfor bruke eksterne møtebookere?
        </MainTitle>
        
        <BenefitsGrid>
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
            >
              <IconContainer
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {benefit.icon}
              </IconContainer>
              <ContentContainer>
                <BenefitTitle>{benefit.title}</BenefitTitle>
                <BenefitDescription>{benefit.description}</BenefitDescription>
              </ContentContainer>
            </BenefitCard>
          ))}
        </BenefitsGrid>
        
        <CTAButton onClick={handleBooking}>
          Bruk oss
        </CTAButton>
      </Container>
    </BenefitsSection>
  );
};

export default Benefits; 