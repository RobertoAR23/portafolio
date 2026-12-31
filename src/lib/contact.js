export const contact = {
  email: "robertoarregui23@gmail.com",
  github: "https://github.com/RobertoAR23",
  githubHandle: "@RobertoAR23",
  linkedin: "https://www.linkedin.com/in/roberto-arregui-rosas-7a7803206",
};

const cvs = {
  es: { href: "/cv/Roberto-Arregui-CV.pdf", fileName: "CV_Roberto_Arregui_FullStack.pdf" },
  en: { href: "/cv/Roberto-Arregui-CV-EN.pdf", fileName: "CV_Roberto_Arregui_FullStack_EN.pdf" },
};

export function getCv(lang) {
  return cvs[lang] || cvs.es;
}
