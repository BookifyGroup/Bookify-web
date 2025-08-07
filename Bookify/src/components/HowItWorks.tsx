import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto 8rem;
  padding: 0 2rem;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 4rem;
  color: #010412;
  
  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 3rem;
  }
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const StepCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const StepNumber = styled.div`
  color: #ff6b35;
  font-size: 1.5rem;
  font-weight: 600;
  font-style: italic;
`;

const StepTitle = styled.h3`
  font-size: 1.25rem;
  color: #010412;
  margin: 0;
`;

const StepDescription = styled.p`
  color: rgba(0, 0, 0, 0.7);
  line-height: 1.6;
  font-size: 1rem;
  margin: 0;
  white-space: pre-line;
`;

const IllustrationContainer = styled.div`
  width: 100%;
  height: 200px;
  margin-bottom: 0;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: scale(1.05);
    }
  }
`;

const StepContent = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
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

const HowItWorks = () => {
  const navigate = useNavigate();
  
  const steps = [
    {
      number: "Steg 1",
      title: "Kartlegging",
      description: "Vi får forståelse over hva du selger og hvem som faktisk kjøper.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop"
    },
    {
      number: "Steg 2",
      title: "Strategi",
      description: "Vi finner den raskeste veien til ja.\nVi ble selv skapt i selgerrollen, og kjenner hele løpet og hvordan det faktisk fungerer.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
    },
    {
      number: "Steg 3",
      title: "Resultat",
      description: "0 møter = 0 kostnad.\n1 møte = du betaler - og tjener.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const handleBooking = () => {
    window.open('https://calendly.com/marcel-bookify/30min', '_blank');
  };

  return (
    <Container>
      <Title>Slik fungerer det</Title>
      <StepsGrid>
        {steps.map((step, index) => (
          <StepCard
            key={index}
            custom={index}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "-50px" }}
            variants={cardVariants}
          >
            <IllustrationContainer>
              <img src={step.image} alt={step.title} />
            </IllustrationContainer>
            <StepContent>
              <StepNumber>{step.number}</StepNumber>
              <StepTitle>{step.title}</StepTitle>
              <StepDescription>{step.description}</StepDescription>
            </StepContent>
          </StepCard>
        ))}
      </StepsGrid>
      <CTAButton onClick={handleBooking}>
        Kom i gang
      </CTAButton>
    </Container>
  );
};

export default HowItWorks; 