// pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ServicesPreview from '../components/ServicesPreview';
import ProjectsPreview from '../components/ProjectsPreview';
import Stats from '../components/Stats';
import ContactPreview from '../components/ContactPreview';
import { servicesData, projectsData, statsData } from '../data/data';

const Home = () => {
  return (
    <>
      <Hero />
      <ServicesPreview services={servicesData.slice(0, 4)} />
      <ProjectsPreview projects={projectsData.slice(0, 2)} />
      <Stats stats={statsData} />
      <ContactPreview />
    </>
  );
};

export default Home;