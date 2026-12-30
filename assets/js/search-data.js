// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-joined-the-lab-for-measurement-technology-saarland-university-as-a-student-research-assistant-hiwi",
          title: 'I joined the Lab for Measurement Technology, Saarland University as a student research...',
          description: "",
          section: "News",},{id: "news-i-joined-cispa-as-a-student-research-assistant-hiwi",
          title: 'I joined CISPA as a student research assistant(HiWi)!',
          description: "",
          section: "News",},{id: "news-i-contributed-to-the-development-of-a-new-dataset-in-collaboration-with-the-lab-for-measurement-technology-saarland-university-the-dataset-titled-a-machine-learning-dataset-of-artificial-inner-ring-damages-on-cylindrical-roller-bearings-measured-under-varying-cross-influences-is-now-available-on-zenodo-this-work-was-made-possible-through-support-from-the-german-federal-government-funded-by-the-efre-programm-saarland-within-the-framework-of-the-vprosaar-initiative",
          title: 'I contributed to the development of a new dataset in collaboration with the...',
          description: "",
          section: "News",},{id: "news-my-work-cutting-the-root-of-hallucination-structural-trimming-for-vulnerability-mitigation-in-code-llms-has-been-accepted-to-colm-2025-see-you-in-montréal",
          title: 'My work Cutting the Root of Hallucination: Structural Trimming for Vulnerability Mitigation in...',
          description: "",
          section: "News",},{id: "news-i-m-excited-to-share-that-i-officially-joined-cispa-as-a-phd-student-looking-forward-to-the-journey-ahead-in-security-amp-amp-privacy-research",
          title: 'I’m excited to share that I officially joined CISPA as a PhD student!...',
          description: "",
          section: "News",},{id: "news-our-work-de-clip-few-shot-anomaly-detection-via-difference-guided-embedding-editing-has-been-accepted-to-acl-2026-see-you-in-san-diego",
          title: 'Our work DE-CLIP: Few-Shot Anomaly Detection via Difference-Guided Embedding Editing has been accepted...',
          description: "",
          section: "News",},{id: "news-our-work-sparse-models-sparse-safety-unsafe-routes-in-mixture-of-experts-llms-has-been-accepted-to-icml-2026-see-you-in-seoul",
          title: 'Our work Sparse Models, Sparse Safety: Unsafe Routes in Mixture-of-Experts LLMs has been...',
          description: "",
          section: "News",},{id: "news-two-of-our-works-on-otome-game-communities-and-shadow-apis-have-been-accepted-to-ccs-2026-see-you-in-hague",
          title: 'Two of our works (on Otome Game Communities and Shadow APIs) have been...',
          description: "",
          section: "News",},{id: "news-our-work-harmfulskillbench-how-do-harmful-skills-weaponize-your-agents-has-been-accepted-by-usenix-security-2027-https-www-usenix-org-conference-usenixsecurity27-see-you-in-denver",
          title: 'Our work **HarmfulSkillBench: How Do Harmful Skills Weaponize Your Agents?** has been accepted...',
          description: "",
          section: "News",},{id: "service-service",
          title: 'Service',
          description: "",
          section: "Service",handler: () => {
              window.location.href = "/service/reviewing/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%61%67%65.%7A%68%61%6E%67@%63%69%73%70%61.%64%65", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yage-zhang-396ba02a7", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=pv-wG0cAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/YageZhang9830", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
