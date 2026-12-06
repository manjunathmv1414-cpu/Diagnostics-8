import React, { useEffect } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingQuickActions } from './components/FloatingQuickActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { HealthPackagesPage } from './pages/HealthPackagesPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import {
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalAndErrorPages';

function resolveTitle(pathname: string): string {
  if (pathname === '/') return 'Serenity Diagnostics — Better Diagnostics. Clearer Health Decisions.';
  if (pathname === '/about') return 'About Us — Serenity Diagnostics';
  if (pathname === '/services/blood-labs') return 'Blood Lab Services — Serenity Diagnostics';
  if (pathname === '/services/ultrasound') return 'Ultrasound Services — Serenity Diagnostics';
  if (pathname === '/services/x-ray') return 'Digital X-Ray Services — Serenity Diagnostics';
  if (pathname === '/services/ecg') return 'ECG Cardiac Testing — Serenity Diagnostics';
  if (pathname === '/services/tmt') return 'TMT Treadmill Stress Test — Serenity Diagnostics';
  if (pathname === '/health-packages') return 'Preventive Health Packages — Serenity Diagnostics';
  if (pathname === '/departments') return 'Departments & Specialities — Serenity Diagnostics';
  if (pathname.startsWith('/doctors')) return 'Doctor Consultation — Serenity Diagnostics';
  if (pathname === '/facilities') return 'Facilities & Gallery — Serenity Diagnostics';
  if (pathname === '/book-appointment') return 'Book an Appointment — Serenity Diagnostics';
  if (pathname === '/contact') return 'Contact Us — Serenity Diagnostics';
  if (pathname.startsWith('/blog')) return 'Health Resources & Guides — Serenity Diagnostics';
  if (pathname === '/privacy-policy') return 'Privacy Policy — Serenity Diagnostics';
  if (pathname === '/terms') return 'Terms & Conditions — Serenity Diagnostics';
  return 'Page Not Found — Serenity Diagnostics';
}

const PageRouter: React.FC = () => {
  const { pathname } = useRouter();

  useEffect(() => {
    document.title = resolveTitle(pathname);
  }, [pathname]);

  const renderPage = () => {
    if (pathname === '/' || pathname === '/index.html') return <HomePage />;
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/services/blood-labs') return <ServiceDetailPage serviceId="blood-labs" />;
    if (pathname === '/services/ultrasound') return <ServiceDetailPage serviceId="ultrasound" />;
    if (pathname === '/services/x-ray') return <ServiceDetailPage serviceId="x-ray" />;
    if (pathname === '/services/ecg') return <ServiceDetailPage serviceId="ecg" />;
    if (pathname === '/services/tmt') return <ServiceDetailPage serviceId="tmt" />;
    if (pathname === '/health-packages') return <HealthPackagesPage />;
    if (pathname === '/departments') return <DepartmentsPage />;
    if (pathname === '/doctors') return <DoctorsPage />;
    if (pathname.startsWith('/doctors/')) {
      return <DoctorsPage slug={pathname.replace('/doctors/', '')} />;
    }
    if (pathname === '/facilities') return <FacilitiesPage />;
    if (pathname === '/book-appointment') return <AppointmentPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/blog') return <BlogPage />;
    if (pathname.startsWith('/blog/')) {
      return <BlogPage slug={pathname.replace('/blog/', '')} />;
    }
    if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;
    if (pathname === '/terms') return <TermsPage />;
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#1D1519]">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingQuickActions />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <PageRouter />
    </RouterProvider>
  );
}
