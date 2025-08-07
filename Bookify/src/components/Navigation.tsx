import styled from 'styled-components';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 100;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
`;

const LogoContainer = styled.div`
  height: 50px;
  display: flex;
  align-items: center;
  
  img {
    height: 100%;
    width: auto;
  }
`;

const MenuItems = styled.div`
  display: flex;
  gap: 2.5rem;
`;

const MenuItem = styled.a`
  color: #010412;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #ff6b35;
  }
`;

const Navigation = () => {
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
    <Nav>
      <LogoContainer>
        <img src="/logo.png" alt="Bookify Logo" />
      </LogoContainer>
      <MenuItems>
        <MenuItem onClick={() => scrollToSection('tjenester')}>Tjenester</MenuItem>
        <MenuItem onClick={() => scrollToSection('om-oss')}>Om oss</MenuItem>
        <MenuItem onClick={() => scrollToSection('referanser')}>Referanser</MenuItem>
        <MenuItem onClick={() => scrollToSection('kontakt')}>Kontakt</MenuItem>
      </MenuItems>
    </Nav>
  );
};

export default Navigation; 