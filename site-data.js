/*
  EDIT THIS FILE ONLY.
  Change the values between quotes, save, then refresh index.html in your browser.
  For apostrophes, use double quotes (as shown) or escape the apostrophe.
  Add or remove items from research, publications, and talks as needed.
  This file is JavaScript rather than JSON so it works by double-clicking index.html.
*/
window.SITE_DATA = {
  name: "Hyerin Jang",
  role: "Postdoctoral Researcher · Astrophysics",
  institution: "Korea Astronomy & Space Science Institute (KASI)",
  location: "Daejeon, Republic of Korea",
  email: "hyerin.jang.astro@gmail.com",
  homepageTitle: "Hi, this is Hyerin Jang",
  shortBio: "I am a postdoctoral researcher at the Korea Astronomy and Space Science Institute (KASI). My research focuses on the physical and chemical evolution of protoplanetary disks and their role in planet formation. I combine numerical simulations and astronomical observations to investigate how gas and dust evolve and are distributed in planet-forming environments.",
  about: [
    "I am a postdoctoral researcher in astrophysics at Korea Astronomy & Space Science Institute (KASI). My work focuses on protoplanetary disks, combining observations and simulations to address planet formation processes.",
    "I received my Ph.D. from Radboud University in 2026, where I worked with Rens Waters and Inga Kamp on Unveiling Dust in Planet-forming Disks with JWST/MIRI.",
    "Beyond research, I enjoy collaborating across disciplines, sharing astronomy with broader audiences, and mentoring early-career scientists."
  ],
  links: {
    cv: "assets/CV2026.pdf", // Put your PDF in assets/, then change this to "assets/cv.pdf"
    ads: "https://scixplorer.org/search?p=1&q=orcid%3A0000-0002-6592-690X&sort=score+desc&sort=date+desc&d=astrophysics", // Replace with YOUR NASA ADS author search URL
    orcid: "https://orcid.org/0000-0002-6592-690X", // Replace with YOUR ORCID profile URL
  },
  research: [
    {
      category: "RESEARCH AREA ONE",
      title: "Evolution of Protoplanetary disks",
      description: "Protoplanetary disks provide the initial reservoirs of gas and solids for planet formation, so understanding how disks evolve and how materials are distributed is an important first step toward understanding planet formation.",
      method: "Simulation / Observation / Infrared Spectroscopy",
      image: "assets/DiskEvolution.png", // Optional: "assets/galaxy.jpg". Leave empty for the original illustration.
      credit: "Til Birnstiel / Miotello et al. 2023"
    },
    {
      category: "RESEARCH AREA TWO",
      title: "Dust and Gas Reservoirs for Planet Formation",
      description: "Dust and gas in protoplanetary disks serve as reservoirs for planet formation. Their physical and chemical properties can be studied through high-resolution, sensitive infrared spectroscopy.",
      method: "Infrared Spectroscopy / JWST-MIRI / Retrieval Modeling",
      image: "assets/PDS70spectrum.webp",
      credit: "Perotti et al. 2023"
    },
    {
      category: "RESEARCH AREA THREE",
      title: "Dynamics of Solids in Planet-Forming Regions",
      description: "Solid particles in protoplanetary disks undergo dynamical processes that influence their concentration and growth. Understanding these processes is important for explaining how small particles evolve into planets.",
      method: "Dust Dynamics / Streaming Instability / Numerical Simulations",
      image: "assets/Dynamics.png",
      credit: "Jang et al. 2022"
    }
  ],
  publications: [
    {
      year: "2025",
      title: "MINDS: The very low-mass star and brown dwarf sample II. Probing disk settling, dust properties, and dust-gas interplay with JWST/MIRI",
      authors: "Hyerin Jang, Aditya M. Arabhavi, Till Kaeufer et al.",
      journal: "A&A",
      DOI: "10.1051/0004-6361/202556193"
    },
    {
      year: "2024",
      title: "Dust mineralogy and variability of the inner PDS 70 disk: Insights from JWST/MIRI MRS and Spitzer IRS observations",
      authors: "Hyerin Jang, Rens Waters, Till Kaeufer et al.",
      journal: "A&A",
      DOI: "10.1051/0004-6361/202451589",
      url: "https://www.aanda.org/articles/aa/full_html/2024/11/aa51589-24/aa51589-24.html"
    },
    {
      year: "2024",
      title: "Spatial distribution of crystalline silicates in protoplanetary disks: How to interpret mid-infrared observations",
      authors: "Hyerin Jang, Rens Waters, Inga Kamp et al.",
      journal: "A&A",
      DOI: "10.1051/0004-6361/202348630"
    },
    {
      year: "2022",
      title: "Growth after the streaming instability: The radial distance dependence of the planetary growth",
      authors: "Hyerin Jang, Beibei Liu, Anders Johansen",
      journal: "A&A",
      DOI: "10.1051/0004-6361/202243368"
    }
  
  ],
  talks: [
    { year: "2026", month: "MAY", title: "Unveiling dust in planet-forming disks with JWST/MIRI", venue: "Korea Astronomy and Space Science Institute Colloquium, Daejeon, South Korea", url: "" },
    { year: "2025", month: "MAY", title: "Dust in planet-forming disks around very low mass stars", venue: "Netherlands Astronomers' Conference, Nijmegen, the Netherlands", url: "" },
    { year: "2025", month: "FEB", title: "Dust mineralogy and variability of the inner PDS 70 disk", venue: "Max Planck Institute for Astronomy,Schloss Ringberg, Germany", url: "" }
  ],
  showSampleWarnings: true, // Change to false after replacing ALL sample entries
  footerTagline: "MADE WITH CURIOSITY, FROM EARTH ✳"
};
