import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import DynamicBackground from '../components/DynamicBackground';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: 2rem;
  position: relative;
  z-index: 1;
`;

const ContentContainer = styled.div`
  max-width: 800px;
  margin: 4rem auto;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #010412;
  text-align: center;
  margin-bottom: 2rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: rgba(0, 0, 0, 0.7);
  text-align: center;
  margin-bottom: 3rem;
  line-height: 1.6;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  color: #010412;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  margin-bottom: 2rem;
  
  &:hover {
    color: #ff6b35;
  }
`;

const CalendarContainer = styled.div`
  width: 100%;
  height: 700px;
  border-radius: 12px;
  overflow: hidden;
`;

const BookMeeting = () => {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <DynamicBackground />
      <ContentContainer>
        <BackButton onClick={() => navigate('/')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Tilbake til forsiden
        </BackButton>
        
        <Title>Book et møte med oss</Title>
        <Subtitle>
          Velg et tidspunkt som passer deg best, og vi ser frem til en
          uforpliktende samtale om hvordan vi kan hjelpe din bedrift.
        </Subtitle>

        <CalendarContainer>
          {/* Here we'll embed the calendar booking system */}
          <iframe
            src="YOUR_CALENDAR_EMBED_URL"
            width="100%"
            height="100%"
            frameBorder="0"
            title="Book a meeting"
          />
        </CalendarContainer>
      </ContentContainer>
    </PageContainer>
  );
};

export default BookMeeting; 