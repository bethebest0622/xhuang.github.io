// 把示例文字换成你的资料。未填写的字符串可设为 ""，不用的列表可设为 []。
window.homepage = {
  name: "Xinyu Huang",
  role: "independent trader",
  affiliation: "",
  photo: "", // 上传照片后填写，例如 "assets/profile.jpg"。
  bio: [
    "在这里介绍你的当前身份、所在机构和研究方向。",
    "可以再用一小段补充你的背景、合作方向或正在开展的工作。",
  ],
  email: "",
  cv: "", // 上传简历后填写，例如 "assets/cv.pdf"。
  links: [
    { label: "Google Scholar", url: "" },
    { label: "GitHub", url: "" },
    { label: "LinkedIn", url: "" },
  ],

  research: {
    description: "用一两句话概括你关注的问题，以及你希望开展的研究。",
    topics: ["研究方向一", "研究方向二", "研究方向三"],
  },

  news: [
    { date: "YYYY.MM", text: "填写一条近期动态，例如论文录用、获奖或加入新团队。", url: "" },
  ],

  publications: [
    {
      title: "论文标题",
      authors: "作者姓名、合作者姓名",
      venue: "会议或期刊 · 年份",
      links: [
        { label: "论文", url: "" },
        { label: "代码", url: "" },
        { label: "项目主页", url: "" },
      ],
    },
  ],

  projects: [
    {
      title: "项目名称",
      description: "说明项目解决的问题、你的贡献或项目成果。",
      links: [{ label: "项目主页", url: "" }],
    },
  ],

  experience: [
    {
      date: "YYYY – YYYY",
      title: "职位或学位",
      organization: "机构或学校",
      description: "",
    },
  ],
};
