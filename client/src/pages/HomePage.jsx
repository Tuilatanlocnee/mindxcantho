import { useEffect, useState } from 'react';
import { apiRequest } from '../utils/api.js';
import { applySeoMetadata, captureUtmParams, initAnalytics } from '../utils/tracking.js';
import { Header } from '../components/Header.jsx';
import { HeroBanner } from '../components/HeroBanner.jsx';
import { IntroSection } from '../components/IntroSection.jsx';
import { ProgramsSection } from '../components/ProgramsSection.jsx';
import { ProjectsSection } from '../components/ProjectsSection.jsx';
import { WhyChooseSection } from '../components/WhyChooseSection.jsx';
import { ActivitiesSection } from '../components/ActivitiesSection.jsx';
import { LeadFormSection } from '../components/LeadFormSection.jsx';
import { FaqSection } from '../components/FaqSection.jsx';
import { Footer } from '../components/Footer.jsx';
import { QuickContactBar } from '../components/QuickContactBar.jsx';

export function HomePage() {
  const [siteData, setSiteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeProgramTab, setActiveProgramTab] = useState('all');
  const [selectedProgram, setSelectedProgram] = useState('');
  const [selectedNeed, setSelectedNeed] = useState('');

  useEffect(() => {
    captureUtmParams();
    let mounted = true;
    apiRequest('/api/public/site-data')
      .then((data) => {
        if (!mounted) return;
        setSiteData(data);
        applySeoMetadata(data?.config?.seo);
        initAnalytics(data?.config?.tracking);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message || 'Không thể tải dữ liệu trang.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const scrollToForm = (programValue = '', needValue = '') => {
    if (programValue) setSelectedProgram(programValue);
    if (needValue) setSelectedNeed(needValue);
    const el = document.getElementById('dang-ky');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPrograms = (tab = 'all') => {
    setActiveProgramTab(tab);
    const el = document.getElementById('chuong-trinh');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-mindx-gray border-t-mindx-red" />
          <p className="text-sm font-semibold text-neutral-600">Đang tải MindX Cần Thơ...</p>
        </div>
      </div>
    );
  }

  if (error || !siteData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-mindx-gray px-4 text-center">
        <h1 className="text-xl font-extrabold text-mindx-dark">Không thể kết nối máy chủ</h1>
        <p className="mt-2 max-w-md text-sm text-neutral-600">
          {error || 'Vui lòng kiểm tra kết nối API hoặc MongoDB rồi thử tải lại trang.'}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn-primary mt-5"
        >
          Tải lại trang
        </button>
      </div>
    );
  }

  const { config, programs, projects, activities, faqs, formOptions } = siteData;

  return (
    <div className="min-h-screen bg-white text-mindx-dark">
      <Header
        onNavigateProgram={(tab) => setActiveProgramTab(tab)}
        onClickRegister={() => scrollToForm('', 'Đăng ký học thử miễn phí')}
      />

      <main>
        <HeroBanner
          hero={config?.hero}
          brand={config?.brand}
          onClickTrial={() => scrollToForm('', 'Đăng ký học thử miễn phí')}
          onExplorePrograms={() => scrollToPrograms('all')}
        />

        <IntroSection intro={config?.intro} brand={config?.brand} />

        <ProgramsSection
          programs={programs || []}
          activeTab={activeProgramTab}
          onTabChange={setActiveProgramTab}
          onSelectProgram={(programValue) =>
            scrollToForm(programValue, 'Đăng ký học thử miễn phí')
          }
        />

        <ProjectsSection projects={projects || []} />

        <WhyChooseSection whyChoose={config?.whyChoose} />

        <ActivitiesSection activities={activities || []} />

        <LeadFormSection
          leadFormConfig={config?.leadForm}
          formOptions={formOptions}
          selectedProgram={selectedProgram}
          selectedNeed={selectedNeed}
          onClearPreselect={() => {
            setSelectedProgram('');
            setSelectedNeed('');
          }}
        />

        <FaqSection
          faqs={faqs || []}
          onClickRegister={() => scrollToForm('Chưa xác định, cần tư vấn', 'Tư vấn lộ trình học')}
        />
      </main>

      <Footer contact={config?.contact} />

      <QuickContactBar
        contact={config?.contact}
        onClickRegister={() => scrollToForm('', 'Đăng ký học thử miễn phí')}
      />
    </div>
  );
}
