import { motion } from 'framer-motion';
import styled from 'styled-components';
import logoImage from '../assets/logo.png';

const LogoContainer = styled(motion.div)`
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0rem;
`;

const MainLogoContent = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: -0.3rem;
  
  @media (max-width: 768px) {
    gap: 0.5rem;
    margin-bottom: -0.25rem;
  }
`;

const LogoIcon = styled(motion.img)`
  width: 40px;
  height: 40px;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  
  @media (max-width: 768px) {
    width: 32px;
    height: 32px;
  }
`;

const LogoText = styled.h1`
  color: #010412;
  font-size: 2.25rem;
  margin: 0;
  font-weight: bold;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  line-height: 1;
  
  @media (max-width: 768px) {
    font-size: 1.75rem;
  }
`;

const SubTextContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding-right: 0.2rem;
`;

const SubText = styled.span`
  color: rgba(0, 0, 0, 0.7);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1;
  
  @media (max-width: 768px) {
    font-size: 0.65rem;
  }
`;

const Logo = () => {
  return (
    <LogoContainer
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <MainLogoContent>
        <LogoIcon
          src={logoImage}
          alt="Bookify Logo"
          whileHover={{ rotate: 3 }}
          transition={{ type: "spring", stiffness: 400 }}
        />
        <LogoText>BOOKIFY</LogoText>
      </MainLogoContent>
      <SubTextContainer>
        <SubText>group</SubText>
      </SubTextContainer>
    </LogoContainer>
  );
};

export default Logo; 