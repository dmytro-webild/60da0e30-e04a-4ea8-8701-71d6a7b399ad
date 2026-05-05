"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="medium"
        background="noise"
        cardStyle="gradient-bordered"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Join Server",
          id: "contact",
        },
      ]}
      brandName="Nova State"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Nova State Roleplay"
      description="Experience the ultimate roleplay simulation. Reopened by Marcus and Rocky with a dedicated staff team for an improved experience."
      buttons={[
        {
          text: "Join Discord",
          href: "https://discord.gg/UrTNJD8366",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-cityscape-with-neon-lights-geometric-road_23-2151966365.jpg?_wi=1",
          imageAlt: "Nova City Night",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/thunderstorm-city_23-2151750345.jpg",
          imageAlt: "Nova City Street",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-sci-fi-techno-lights-perfect-futuristic-backgrounds-wallpapers_181624-20143.jpg",
          imageAlt: "Nova City Sunset",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-with-colorful-glowing-neon-lights-3d-rendering_181624-21209.jpg",
          imageAlt: "Nova City Skyline",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/empty-dark-room-modern-futuristic-sci-fi-background-3d-illustration_35913-2390.jpg",
          imageAlt: "Nova City Police",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-futuristic-city-with-neon-lights_23-2151966338.jpg",
          imageAlt: "Nova City Interior",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="About Nova State"
      description={[
        "Nova State Roleplay was established to bring high-quality roleplay back to the community. After a temporary shutdown in September 2025, our leadership team led by Marcus and Rocky has reopened the doors to ensure a better environment for every player.",
      ]}
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      members={[
        {
          id: "m1",
          name: "Marcus",
          role: "Server Owner",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-gamer-wins-competition_482257-76746.jpg?_wi=1",
        },
        {
          id: "m2",
          name: "Rocky",
          role: "Deputy Director",
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-hero-funny-expression_1194-4118.jpg",
        },
        {
          id: "m3",
          name: "Support Staff",
          role: "Moderator Team",
          imageSrc: "http://img.b2bpic.net/free-photo/white-boy-black-girl-teens-headsets-playing-video-games-video-game-club-with-blue-red-illumination-keyboard-mouse-with-illumination_1268-24590.jpg",
        },
      ]}
      title="Our Staff Team"
      description="Our dedicated staff team is here to ensure the best roleplay experience."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Advanced Law Enforcement",
          description: "High fidelity police roleplay systems.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-soldiers-futuristic-city_23-2152000909.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/army-officers-review-data-hologram-create-brief-new-mission_482257-94388.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-cityscape-with-neon-lights-geometric-road_23-2151966365.jpg?_wi=2",
          imageAlt: "police roleplay cruiser",
        },
        {
          title: "Optimized Server",
          description: "Smooth gameplay with high performance.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-chroma-key-tablet-server-room-data-scientists_482257-125030.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/economic-analyst-uses-white-screen-layout-tablet-office_482257-92264.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/executive-joking-meeting_1098-1814.jpg",
          imageAlt: "police roleplay cruiser",
        },
        {
          title: "Dynamic Map",
          description: "Immersive city environments.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/abstract-bokeh-background-with-star-shaped-lights_23-2147815123.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/high-tech-futuristic-urban-travel-people_23-2151160615.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-gamer-wins-competition_482257-76746.jpg?_wi=2",
          imageAlt: "police roleplay cruiser",
        },
      ]}
      showStepNumbers={false}
      title="Server Features"
      description="Explore the unique features that make Nova State the best roleplay server."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "stat1",
          value: "172",
          description: "Active Community Members",
        },
        {
          id: "stat2",
          value: "76",
          description: "Current Online Players",
        },
        {
          id: "stat3",
          value: "24/7",
          description: "Active Server Uptime",
        },
      ]}
      title="Server Statistics"
      description="Join our growing community today."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Player 1",
          role: "Civilian",
          company: "Nova State",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/scene-professional-esports-gamer-profile-colored-with-red-blue-light-generative-ai_191095-1961.jpg",
        },
        {
          id: "2",
          name: "Player 2",
          role: "Police",
          company: "Nova State",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/black-teen-smiling-girl-headset-playing-video-games-video-game-club_1268-25918.jpg",
        },
        {
          id: "3",
          name: "Player 3",
          role: "Admin",
          company: "Nova State",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/face-black-young-man-with-basketball_23-2148203609.jpg",
        },
        {
          id: "4",
          name: "Player 4",
          role: "EMS",
          company: "Nova State",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-man-portrait_23-2150964650.jpg",
        },
        {
          id: "5",
          name: "Player 5",
          role: "Civ",
          company: "Nova State",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cartoon-man-wearing-glasses_23-2151136783.jpg",
        },
      ]}
      title="Player Testimonials"
      description="What our players have to say about Nova State Roleplay."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "animated-grid",
      }}
      text="Ready to roleplay? Join our Discord server now."
      buttons={[
        {
          text: "Join Discord",
          href: "https://discord.gg/UrTNJD8366",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Nova State Roleplay"
      leftLink={{
        text: "Terms of Service",
        href: "#",
      }}
      rightLink={{
        text: "Privacy Policy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
