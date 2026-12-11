/**
 * Bilingual Website Content (English & Traditional Chinese)
 * Edit this file to update your bio, research projects, publications, awards, or contact info.
 */
window.SITE_DATA = {
  en: {
    brand: "Yu-Hung Johnson Sun",
    nav: {
      about: "About",
      research: "Research",
      publications: "Publications",
      awards: "Awards",
      contact: "Contact",
      cv: "CV",
      langLabel: "中文"
    },
    hero: {
      badge: "PhD Student · Political Science & Public Policy",
      name: "Yu-Hung Johnson Sun",
      affiliation: "University of Toronto",
      bio: "Hi there! I am a PhD student specializing in political science and public policy. My research areas include parliamentary studies, data governance, and human resource management in government sectors. I am proficient in statistical software and programming languages such as Stata, R, and Python. I also have experience utilizing machine learning and natural language processing techniques for various research projects.",
      interests: [
        "Parliamentary Studies",
        "Data Governance",
        "Public Sector HRM",
        "NLP & LLMs",
        "Quantitative Methods"
      ],
      exploreResearch: "Explore Research",
      cvDrive: "View CV"
    },
    skills: [
      {
        title: "Quantitative & Econometrics",
        items: ["Stata", "R", "OLS Regression", "Logistic / Ordinal Logistic", "Negative Binomial Regression"]
      },
      {
        title: "Programming & NLP / ML",
        items: ["Python", "PyTorch", "Hugging Face", "LLMs", "BERTopic", "RAG"]
      },
      {
        title: "Spatial & Data Processing",
        items: ["GIS (R)", "Topic Segmentation", "Multi-label Classification", "Sentiment Analysis"]
      }
    ],
    sections: {
      research: {
        title: "Research",
        subtitle: "Independent and collaborative projects in computational social science and public administration."
      },
      publications: {
        title: "Publications",
        subtitle: "Conference papers and presentations."
      },
      awards: {
        title: "Awards & Honors",
        subtitle: "Scholarships, fellowships, and academic distinctions."
      },
      contact: {
        title: "Contact",
        subtitle: "Feel free to reach out for research collaboration or academic inquiries."
      }
    },
    researchItems: [
      {
        title: "Legislative Hostility: A Sentiment Analysis of Taiwan’s Parliamentary Conflicts",
        role: "Independent Research",
        period: "2024",
        summary: "Investigating the factors driving uncivil and aggressive questioning behavior among legislators in Taiwan’s Legislative Yuan.",
        bullets: [
          "Employed topic segmentation to dissect legislative transcripts into distinct questions based on topics raised.",
          "Utilized zero-shot classification through large language models (LLMs) for sentiment analysis."
        ],
        tech: ["Python", "PyTorch", "Hugging Face", "Sentiment Analysis", "Stata (Negative Binomial Regression)"],
        note: "Awarded the Lin Jih-wen Scholarship from the Institute of Political Science, Academia Sinica."
      },
      {
        title: "From Human-Labeled to Auto-Labeled: Automating the Data Processing of Legislative Transcripts",
        role: "Independent Research",
        period: "2023 – Ongoing",
        summary: "Automating the data processing and labeling of legislative transcripts, structured into three phases:",
        bullets: [
          "Phase 1: Segmenting transcripts into distinct questions based on topics raised by legislators (topic segmentation).",
          "Phase 2: Classifying each question into four mutually inclusive labels according to its phrasing (multi-label classification).",
          "Phase 3: Categorizing each question to one of 204 policy areas, as defined by the Comparative Agendas Project (multi-class classification).",
          "Applied various NLP tools and techniques, including BERT-based pre-trained language models, LLaMA-based large language models, and Retrieval-augmented generation (RAG)."
        ],
        tech: ["Python", "PyTorch", "Hugging Face", "BERT", "LLaMA", "RAG"],
        note: "Supported by Prof. Hong-Wung Wang (National Taiwan University). Phase 2 results were presented at the 16th International Conference on Parliamentary Studies, Soochow University."
      },
      {
        title: "Assessing the Impact of Location and Request Type on Non-Emergency Call Efficiency",
        role: "Independent Research",
        period: "2023 – 2024",
        summary: "Evaluate the efficiency of processing non-emergency calls in Taipei City, analyzing how geographic location and request types affect processing performance.",
        bullets: [
          "Request Categorization: Used topic modeling techniques (BERTopic) to classify requests into distinct categories.",
          "Geographic Mapping: Applied GIS techniques to identify and map request locations.",
          "Processing Time Analysis: Employed OLS regression to examine the impact of request types and locations on processing times."
        ],
        tech: ["Python (BERTopic)", "R (GIS)", "Stata (OLS Regression)"],
        note: "Supported by Prof. Hong-Wung Wang (NTU) and funded by the Research, Development, and Evaluation Commission of the Taipei City Government. Presented at the 2024 TASPAA Annual Conference."
      },
      {
        title: "Examining Oversight Intensity and Sentiment in the Oral Questions of Taiwan’s Local Legislators",
        role: "Advisor: Prof. Hong-Wung Wang (NTU)",
        period: "2022 – 2024",
        summary: "Analyzing the factors influencing varying oversight intensity and sentiment in the questioning behavior of Kaohsiung City Councilors.",
        bullets: [
          "For sentiment analysis, employed both a lexicon-based approach and zero-shot classification using LLMs."
        ],
        tech: ["Python (Sentiment Analysis)", "LLMs", "Stata (Negative Binomial Regression)"],
        note: "Presented at the 15th International Conference on Parliamentary Studies hosted by Soochow University, Taiwan."
      },
      {
        title: "Analyzing Turnover Causes in Newly Recruited Taiwanese Civil Servants",
        role: "Advisor: Prof. Shun-Wen Wu (NTU)",
        period: "2022 – 2024",
        summary: "Investigate the factors contributing to turnover among newly recruited civil servants in Taiwan.",
        bullets: [
          "Sub-study of the Taiwanese Government Bureaucrat Survey (TGBS) VII, a panel survey focusing on newly recruited civil servants hosted by Prof. Don-yun Chen at National Chengchi University."
        ],
        tech: ["Stata", "Logistic Regression", "Ordinal Logistic Regression"],
        note: "Presented at the 2024 Public Management Research Conference (PMRC) and the 2022 Taiwanese Political Science Association (TPSA) Annual Conference."
      }
    ],
    publications: [
      {
        year: "2024",
        authors: "Wu, S.W., Sun, Y.H., Chen, D.Y.",
        title: "Should I Stay or Should I Go? Factors Affecting the Turnover of New Civil Servants in Taiwan.",
        venue: "2024 Public Management Research Conference, University of Washington, Seattle, Washington, United States.",
        lang: "English"
      },
      {
        year: "2024",
        authors: "Sun, Y.H., Kuo, P.T., Tsui, C.M., Wang, H.W.",
        title: "From Human-Labeled to Auto-Labeled: An Automatic Classification Model for Legislators’ Oral Questions.",
        venue: "The 16th International Conference on Parliamentary Studies, Soochow University, Taipei, Taiwan.",
        lang: "English"
      },
      {
        year: "2024",
        authors: "Sun, Y.H.",
        title: "The Impact of Petition Channels on the Closure Speed of Petition Cases in Taipei City.",
        venue: "2024 Taiwan Association for Schools of Public Administration and Affairs Annual Conference, National Chung Cheng University, Chiayi, Taiwan.",
        lang: "Chinese"
      },
      {
        year: "2023",
        authors: "Sun, Y.H., Tsui, C.M., Wang, H.W.",
        title: "Oral Question Intensity and Sentiment Analysis on City Councilors: A Case Study of the 3rd Kaohsiung City Councilors.",
        venue: "The 15th International Conference on Parliamentary Studies, Soochow University, Taipei, Taiwan.",
        lang: "Chinese"
      },
      {
        year: "2022",
        authors: "Wu, S.W., Sun, Y.H.",
        title: "Analysis on Factors Affecting the Turnover of New Civil Servants.",
        venue: "2022 Taiwanese Political Science Association Annual Conference, Tunghai University, Taichung, Taiwan.",
        lang: "Chinese"
      }
    ],
    awards: [
      {
        title: "Lin Jih-wen Scholarship",
        org: "Institute of Political Science, Academia Sinica",
        desc: "Awarded for outstanding research presented at the Institute for Social Science Methodology hosted by Academia Sinica."
      },
      {
        title: "Phi Tau Phi Honourary Member",
        org: "The Phi Tau Phi Scholastic Honour Society",
        desc: "Awarded to the top three percent of master’s graduates in Taiwan for exceptional academic performance."
      },
      {
        title: "Outstanding Overseas Chinese Graduate Student Scholarships",
        org: "National Taiwan University",
        desc: "Awarded to overseas Chinese graduate students at NTU for exceptional academic performance."
      },
      {
        title: "Go Global International Learning Programs Award",
        org: "University of British Columbia",
        desc: "Awarded to students participating in exchange programs who demonstrate excellent academic performance."
      },
      {
        title: "Commerce Students Tuition Bursary Fund",
        org: "University of British Columbia",
        desc: "Awarded to students with excellent academic performance and financial need."
      },
      {
        title: "Dean’s Honour Roll",
        org: "Kwantlen Polytechnic University",
        desc: "Awarded to students with excellent academic performance."
      }
    ],
    contact: {
      emailTitle: "Email",
      addressTitle: "Mailing Address",
      addressValue: "Department of Political Science, Sidney Smith Hall, Room 3018, 100 St. George Street, Toronto, ON M5S 3G3",
      emails: ["yuhung.sun@mail.utoronto.ca", "yuhungsun11@gmail.com"],
      copy: "Copy",
      copied: "Copied!"
    },
    footer: {
      copy: "© 2026 Yu-Hung Johnson Sun. All rights reserved.",
      top: "Back to top ↑"
    }
  },

  zh: {
    brand: "孫育弘",
    nav: {
      about: "關於我",
      research: "研究計畫",
      publications: "學術發表",
      awards: "獲獎紀錄",
      contact: "聯絡資訊",
      cv: "個人履歷",
      langLabel: "English"
    },
    hero: {
      badge: "政治學與公共行政博士研究生",
      name: "孫育弘",
      affiliation: "多倫多大學",
      bio: "你好！我是一名專攻政治學與公共行政的博士研究生，我的研究領域包括國會研究、資料治理、以及公部門人力資源管理。在研究方法上我主要是以量化研究為主。我擅長使用 Stata 和 R 等統計軟體，同時也精通 Python。此外，我也在多個研究中積累了使用機器學習和自然語言處理等技術的經驗。",
      interests: [
        "國會研究",
        "資料治理",
        "公部門人力資源管理",
        "自然語言處理與大型語言模型",
        "量化研究方法"
      ],
      exploreResearch: "瀏覽研究計畫",
      cvDrive: "線上履歷 (CV)"
    },
    skills: [
      {
        title: "量化分析與計量方法",
        items: ["Stata", "R", "OLS 迴歸", "羅吉斯 / 順序羅吉斯迴歸", "負二項迴歸"]
      },
      {
        title: "程式設計與 NLP / ML",
        items: ["Python", "PyTorch", "Hugging Face", "LLMs", "BERTopic", "RAG"]
      },
      {
        title: "空間分析與文本處理",
        items: ["GIS (R)", "主題分割", "多標籤分類", "情緒分析"]
      }
    ],
    sections: {
      research: {
        title: "研究計畫",
        subtitle: "結合政治學、公共行政與計算社會科學方法的獨立與合作研究。"
      },
      publications: {
        title: "學術發表",
        subtitle: "研討會論文與發表紀錄。"
      },
      awards: {
        title: "獲獎紀錄",
        subtitle: "獎學金與學術榮譽。"
      },
      contact: {
        title: "聯絡資訊",
        subtitle: "歡迎透過電子郵件聯繫研究合作或學術交流。"
      }
    },
    researchItems: [
      {
        title: "國會衝突：臺灣立法委員口頭質詢的情緒分析",
        role: "獨立研究",
        period: "2024",
        summary: "探討臺灣立法院中立法委員不文明及具侵略性的質詢行為背後的驅動因素。",
        bullets: [
          "使用主題分割技術，將立法院的會議記錄按提出的議題拆解為不同的問題。",
          "利用大型語言模型（LLM）的零樣本分類進行情緒分析。"
        ],
        tech: ["Python", "PyTorch", "Hugging Face", "情緒分析", "Stata（負二項迴歸）"],
        note: "此研究榮獲中央研究院社會科學計量方法研習營的林繼文獎學金。"
      },
      {
        title: "從人工標記到自動標記：議會文本處理和標記的自動化",
        role: "獨立研究",
        period: "2023 – 進行中",
        summary: "本研究旨在將過去處理議會文本的過程自動化（包含數據前處理和標記），並分為 3 個階段：",
        bullets: [
          "階段 1：根據立法委員提出的議題進行主題分割，將會議記錄劃分為不同的問題。",
          "階段 2：根據問題的措辭進行多標籤分類，將每個問題標記為四個相互包容的標籤之一。",
          "階段 3：根據比較議程計畫（Comparative Agendas Project）的定義，將每個問題歸類為 204 個政策領域之一（多類別分類）。",
          "應用了多種自然語言處理工具和技術，包括基於 BERT 的預訓練語言模型、基於 LLaMA 的大型語言模型以及檢索增強生成（RAG）。"
        ],
        tech: ["Python", "PyTorch", "Hugging Face", "BERT", "LLaMA", "RAG"],
        note: "此研究由國立臺灣大學王宏文教授支持，目前正在進行中。第 2 階段的研究結果已於東吳大學舉辦的第 16 屆國際議會研究會議中發表。"
      },
      {
        title: "臺北市 1999 陳情系統的效率分析",
        role: "獨立研究",
        period: "2023 – 2024",
        summary: "分析臺北市 1999 陳情系統案件的處理效率，並分析案件地理位置和陳情類型是如何影響處理效率。",
        bullets: [
          "陳情分類：使用主題模型技術（BERTopic）將陳情案件分類為不同的類別。",
          "地理資訊：應用 GIS 技術識別並繪製請求位置。",
          "處理時間分析：採用 OLS 迴歸檢驗陳情類型和地點對處理時間的影響。"
        ],
        tech: ["Python (BERTopic)", "R (GIS)", "Stata（OLS 迴歸）"],
        note: "此研究由國立臺灣大學王宏文教授支持，並由臺北市政府研究發展考核委員會贊助。本研究結果已於 2024 年台灣公共行政與公共事務系所聯合會年會中發表。"
      },
      {
        title: "臺灣地方議員口頭質詢的監督強度與情緒分析",
        role: "指導教授：國立臺灣大學 王宏文教授",
        period: "2022 – 2024",
        summary: "分析影響高雄市議員質詢時不同監督強度與情緒的因素。",
        bullets: [
          "情緒分析採用了字典法和大型語言模型（LLM）的零樣本分類。"
        ],
        tech: ["Python（情緒分析）", "LLM", "Stata（負二項迴歸）"],
        note: "本研究結果已於東吳大學舉辦的第 15 屆國際議會研究會議中發表。"
      },
      {
        title: "臺灣新進公務人員離職原因分析",
        role: "指導教授：國立臺灣大學 吳舜文教授",
        period: "2022 – 2024",
        summary: "探討影響臺灣新進公務人員離職的因素。",
        bullets: [
          "此研究為臺灣政府文官調查（TGBS）VII 的子研究，該調查研究由國立政治大學陳敦源教授主持，並主要針對臺灣新進公務人員做長期追蹤調查。"
        ],
        tech: ["Stata", "羅吉斯迴歸", "順序羅吉斯迴歸"],
        note: "本研究結果已於 2024 年公共管理研究年會（PMRC）和 2022 年臺灣政治學會年會中發表。"
      }
    ],
    publications: [
      {
        year: "2024",
        authors: "Wu, S.W., Sun, Y.H., Chen, D.Y.",
        title: "Should I stay or should I go? Factors affecting the turnover of new civil servants in Taiwan.",
        venue: "2024 Public Management Research Conference, University of Washington, Seattle, Washington, United States.",
        lang: "英文"
      },
      {
        year: "2024",
        authors: "Sun, Y.H., Kuo, P.T., Tsui, C.M., Wang, H.W.",
        title: "From Human-Labeled to Auto-Labeled: An Automatic Classification Model for Legislators’ Oral Questions.",
        venue: "The 16th International Conference on Parliamentary Studies, Soochow University, Taipei, Taiwan.",
        lang: "英文"
      },
      {
        year: "2024",
        authors: "孫育弘",
        title: "陳情管道對陳情案件結案速度的影響－以臺北市單一陳情系統為例。",
        venue: "2024 年台灣公共行政與公共事務系所聯合會國際學術研討會，嘉義：中正大學。",
        lang: "中文"
      },
      {
        year: "2023",
        authors: "孫育弘、徐俊明、王宏文",
        title: "市議員口頭質詢監督強度與情感分析：以高雄市第三屆市議會為例。",
        venue: "第十五屆國會國際學術研討會，臺北：東吳大學。",
        lang: "中文"
      },
      {
        year: "2022",
        authors: "吳舜文、孫育弘",
        title: "新進公務人員離職因素分析。",
        venue: "2022 年台灣政治學會年會，臺中：東海大學。",
        lang: "中文"
      }
    ],
    awards: [
      {
        title: "中研院社會科學計量方法研習營林繼文紀念基金獎學金",
        org: "中央研究院政治學研究所",
        desc: "表彰於中央研究院社會科學計量方法研習營發表之傑出研究成果。"
      },
      {
        title: "斐陶斐榮譽學會會員",
        org: "中華民國斐陶斐榮譽學會",
        desc: "頒授予臺灣碩士班畢業生中學業表現名列前百分之三之優秀畢業生。"
      },
      {
        title: "國立臺灣大學研究所優秀僑生獎學金",
        org: "國立臺灣大學",
        desc: "獎勵於國立臺灣大學就讀期間學業表現優異之僑生研究生。"
      },
      {
        title: "英屬哥倫比亞大學交換學生獎學金",
        org: "University of British Columbia (Go Global)",
        desc: "獎勵參與交換計畫且學業表現優異之學生。"
      },
      {
        title: "英屬哥倫比亞大學商學院獎助學金",
        org: "University of British Columbia (Sauder School of Business)",
        desc: "頒發予學業表現優異且具財務需求之學生。"
      },
      {
        title: "昆特侖理工大學商學院 Dean’s Honour Roll",
        org: "Kwantlen Polytechnic University",
        desc: "表彰商學院學業成績優異之學生。"
      }
    ],
    contact: {
      emailTitle: "電子信箱",
      addressTitle: "郵寄地址",
      addressValue: "Department of Political Science, Sidney Smith Hall, Room 3018, 100 St. George Street, Toronto, ON M5S 3G3",
      emails: ["yuhung.sun@mail.utoronto.ca", "yuhungsun11@gmail.com"],
      copy: "複製",
      copied: "已複製！"
    },
    footer: {
      copy: "© 2026 孫育弘 (Yu-Hung Johnson Sun). All rights reserved.",
      top: "回到頂部 ↑"
    }
  }
};
