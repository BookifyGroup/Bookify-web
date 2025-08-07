import { useEffect, useState, useCallback, useRef } from 'react';
import styled from 'styled-components';
import stickmanImage from '../assets/stickman.png';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  word?: string;
  size: number;
  homeX: number;
  homeY: number;
  homeRadius: number;
  angle: number;
  speed: number;
  connectionCount: number;
  isExploding: boolean;
  explosionProgress: number;
  dragDistance: number;
  wiggleOffset: number;
  wiggleSpeed: number;
  rotationAngle: number;
  rotationSpeed: number;
  timeOffset: number;
  isStickman: boolean;
  imageSize?: number;
}

const Background = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100%;
  min-height: 100vh;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
`;

const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const WORDS = [
  'Koble',
  'Forbinde',
  'Møtepunkt',
  'Dialog',
  'Samspill',
  'Tillit',
  'Relasjoner',
  'Nettverk',
  'Kontakt',
  'Kommunikasjon',
  'Samtale',
  'Partnerskap',
  'Relasjonsbygging',
  'Avtale',
  'Kalender',
  'Struktur',
  'Effektivitet',
  'Flyt',
  'Samarbeid',
  'Mulighet',
  'Lead',
  'Oppfølging',
  'Pitch',
  'Presentasjon',
  'Innsikt',
  'Verdiskaping',
  'Konvertering',
  'Lukking',
  'Prospekt',
  'Profesjonalitet',
  'Resultater',
  'Tidsbruk',
  'Fremdrift',
  'Kapasitet',
  'Koordinering',
  'Kvalitet',
  'Presisjon',
  'Opplevelse',
  'Lydhørhet',
  'Behov',
  'Match',
  'Timing',
  'Målretting',
  'Optimalisering',
  'Gjennomslag',
  'Respons',
  'Responsiv',
  'Systematikk',
  'Engasjement',
  'Troverdighet',
  'Relasjonell',
  'Kjernebudskap',
  'Effekt',
  'Pålitelighet',
  'Forretningssans',
  'Avkastning',
  'Strategi',
  'Fokus',
  'Menneskelig',
  'Kundeopplevelse',
  'Fasilitering',
  'Tilstedeværelse',
  'Service',
  'Profesjon',
  'Ambisjon',
  'Støtte',
  'Effektiv kommunikasjon',
  'Overblikk',
  'Resultatorientert',
  'Tillitsbasert',
  'Bærekraftig',
  'Fleksibilitet',
  'Relevans',
  'Verdi',
  'Behovsavklaring',
  'Inntrykk',
  'Kvalifisering',
  'Salgsklar',
  'Booket',
  'Sømløst',
  'Enkelt',
  'Friksjonsfritt',
  'Engasjerende',
  'Tilgjengelig',
  'Skreddersydd',
  'Oppdragsforståelse',
  'Salgsdialog',
  'Forberedelse',
  'Planlegging',
  'Gjennomføring',
  'Oppstart',
  'Oppfølging',
  'Konsistens',
  'Presist',
  'Avklart',
  'Løsningsorientert',
  'Nøyaktighet',
  'Formidling',
  'Resultatfokus',
  'Kundeforståelse'
];

const DynamicBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef<number | undefined>(undefined);
  const timeRef = useRef(0);
  const stickmanImageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    // Load stickman image
    const img = new Image();
    img.src = stickmanImage;
    img.onload = () => {
      stickmanImageRef.current = img;
      initParticles(); // Reinitialize particles once image is loaded
    };
  }, []);

  const initParticles = useCallback(() => {
    const particles: Particle[] = [];
    const totalCount = Math.min(WORDS.length, 45);
    const wordCount = Math.floor(totalCount * 0.55); // 55% words
    const stickmanCount = Math.floor(totalCount * 0.45); // 45% stickmen
    
    const shuffledWords = [...WORDS].sort(() => Math.random() - 0.5);
    const padding = 100;
    
    // Add words
    for (let i = 0; i < wordCount; i++) {
      const homeX = padding + Math.random() * (window.innerWidth - 2 * padding);
      const homeY = padding + Math.random() * (window.innerHeight - 2 * padding);
      const word = shuffledWords[i];
      
      particles.push({
        x: homeX + (Math.random() - 0.5) * 200,
        y: homeY + (Math.random() - 0.5) * 200,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        word,
        size: Math.random() * 0.3 + 0.8,
        homeX,
        homeY,
        homeRadius: 200 + Math.random() * 100,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.25 + 0.15,
        connectionCount: 0,
        isExploding: false,
        explosionProgress: 0,
        dragDistance: 0,
        wiggleOffset: Math.random() * Math.PI * 2,
        wiggleSpeed: 0.0002 + Math.random() * 0.0003,
        rotationAngle: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.0003,
        timeOffset: Math.random() * 1000,
        isStickman: false
      });
    }

    // Add stickmen
    for (let i = 0; i < stickmanCount; i++) {
      const homeX = padding + Math.random() * (window.innerWidth - 2 * padding);
      const homeY = padding + Math.random() * (window.innerHeight - 2 * padding);
      
      particles.push({
        x: homeX + (Math.random() - 0.5) * 200,
        y: homeY + (Math.random() - 0.5) * 200,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: Math.random() * 0.3 + 0.8,
        homeX,
        homeY,
        homeRadius: 200 + Math.random() * 100,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.25 + 0.15,
        connectionCount: 0,
        isExploding: false,
        explosionProgress: 0,
        dragDistance: 0,
        wiggleOffset: Math.random() * Math.PI * 2,
        wiggleSpeed: 0.0002 + Math.random() * 0.0003,
        rotationAngle: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.0003,
        timeOffset: Math.random() * 1000,
        isStickman: true,
        imageSize: 15 + Math.random() * 5
      });
    }
    
    particlesRef.current = particles;
  }, []);

  const drawParticles = useCallback((ctx: CanvasRenderingContext2D, time: number) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    const particles = particlesRef.current;
    const mouse = mouseRef.current;

    particles.forEach(p => p.connectionCount = 0);

    // First pass: Update positions and states
    particles.forEach(p => {
      // Update wiggle and rotation
      p.rotationAngle += p.rotationSpeed;
      const wiggle = Math.sin(time * p.wiggleSpeed + p.wiggleOffset) * 1;

      if (!p.isExploding) {
        // More random movement pattern
        const t = time * 0.0005 + p.timeOffset;
        
        // Combine multiple sine waves for more chaotic motion
        const angleChange = 
          Math.sin(t * 0.3) * 0.005 +
          Math.cos(t * 0.7) * 0.004 +
          Math.sin(t * 1.1) * 0.003;
        
        p.angle += angleChange;
        
        // Add some random variation to the speed
        const speedVariation = 1 + Math.sin(t * 0.5) * 0.15;
        p.x += Math.cos(p.angle) * p.speed * speedVariation;
        p.y += Math.sin(p.angle) * p.speed * speedVariation;

        // Add small random movements
        p.x += (Math.random() - 0.5) * 0.15;
        p.y += (Math.random() - 0.5) * 0.15;

        // Calculate distance from home
        const dxHome = p.homeX - p.x;
        const dyHome = p.homeY - p.y;
        const distanceHome = Math.sqrt(dxHome * dxHome + dyHome * dyHome);
        p.dragDistance = distanceHome;

        // Mouse interaction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 300) {
          const force = Math.pow((300 - distance) / 300, 1.5) * 0.32;
          const attraction = 0.06;
          p.vx += (dx / distance) * force * attraction;
          p.vy += (dy / distance) * force * attraction;
        }

        // Very gentle return force that varies with distance
        const homeForce = 0.0002 + (distanceHome / p.homeRadius) * 0.0003;
        p.vx += dxHome * homeForce;
        p.vy += dyHome * homeForce;

        // Apply velocity with variable damping
        const damping = 0.985 + Math.sin(t * 0.3) * 0.002;
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx;
        p.y += p.vy;
      }
    });

    // Second pass: Draw connections
    particles.forEach((p, i) => {
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p2.x - p.x;
        const dy = p2.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const baseDistance = 150;
        const maxStretch = 200;
        const maxDistance = baseDistance + Math.min(p.dragDistance + p2.dragDistance, maxStretch);
        
        if (distance < maxDistance && p.connectionCount < 3 && p2.connectionCount < 3) {
          const baseOpacity = 0.15; // Match the base opacity of text and stickmen
          let opacity = (1 - distance / maxDistance) * baseOpacity;

          if (p.dragDistance > p.homeRadius || p2.dragDistance > p2.homeRadius) {
            opacity *= 1.5;
          }

          // Draw connection
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 0, 0, ${opacity * 0.3})`; // Adjust for visual balance
          ctx.lineWidth = 0.5;
          ctx.stroke();

          // Add subtle glow
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 0, 0, ${opacity * 0.1})`; // Reduced glow effect
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();

          p.connectionCount++;
          p2.connectionCount++;
        }
      }

      // Draw particle (word or stickman)
      let alpha = 0.15; // Base opacity reduced to 15%
      if (p.isExploding) {
        alpha = 0.15 * (1 - p.explosionProgress);
      } else {
        const distToMouse = Math.sqrt(
          Math.pow(mouse.x - p.x, 2) + Math.pow(mouse.y - p.y, 2)
        );
        if (distToMouse < 250) {
          alpha += (250 - distToMouse) / 250 * 0.1; // Small opacity increase on hover
        }
      }

      ctx.save();
      if (p.isStickman && stickmanImageRef.current && p.imageSize) {
        // Draw stickman
        const size = p.imageSize;
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotationAngle);
        const wiggle = Math.sin(time * p.wiggleSpeed + p.wiggleOffset) * 1;
        ctx.translate(wiggle, 0);
        ctx.drawImage(stickmanImageRef.current, -size/2, -size/2, size, size);
      } else if (p.word) {
        // Draw word
        const fontSize = Math.floor(11 * p.size);
        ctx.font = `${fontSize}px Inter, sans-serif`;
        ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const wiggle = Math.sin(time * p.wiggleSpeed + p.wiggleOffset) * 1;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotationAngle);
        ctx.translate(wiggle, 0);
        ctx.fillText(p.word, 0, 0);
      }
      ctx.restore();
    });
  }, []);

  const animate = useCallback((timestamp: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    
    if (ctx) {
      timeRef.current = timestamp;
      drawParticles(ctx, timestamp);
    }
    
    animationFrameRef.current = requestAnimationFrame(animate);
  }, [drawParticles]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const pixelRatio = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * pixelRatio;
        canvasRef.current.height = window.innerHeight * pixelRatio;
        canvasRef.current.style.width = `${window.innerWidth}px`;
        canvasRef.current.style.height = `${window.innerHeight}px`;
        
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.scale(pixelRatio, pixelRatio);
        }
        
        initParticles();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    
    handleResize();
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [animate, initParticles]);

  return (
    <Background>
      <Canvas
        ref={canvasRef}
      />
    </Background>
  );
};

export default DynamicBackground; 