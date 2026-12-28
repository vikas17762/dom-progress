var text1 = `        Gemini is Google's multimodal AI assistant and family of
        models (originally launched as Bard) for writing, coding, research,
        planning, and creating media across web, mobile, and Google devices`;

var text2 = `
<span style = "text-decoration: underline;">  Key points </span>

<br/><br/>• Models & tiers: Includes models such as Gemini Helium, Gemini 4 Argon, Gemini Neon, and Gemini Carbon, alongside specialized media tools.
<br/><br/>• Gemini Live: Real-time spoken conversations with camera/screen sharing and switching between voice and text.
<br/><br/>• Creative & research tools: Nano Banana 3 image editing, Gemini Omni video creation, Lyria 4 soundtracks, Deep Research, and NotebookLM workflows.
<br/><br/>• App & device integration: Connects with Gmail, Drive, Calendar, Maps, YouTube, and Android controls (including power-button activation and on-screen context)
 <br/><br/>• Models & tiers: Includes models such as Gemini Helium, Gemini 4 Argon, Gemini Neon, and Gemini Carbon, alongside specialized media tools.
<br/><br/>• Gemini Live: Real-time spoken conversations with camera/screen sharing and switching between voice and text.
<br/><br/>• Creative & research tools: Nano Banana 3 image editing, Gemini Omni video creation, Lyria 4 soundtracks, Deep Research, and NotebookLM workflows.
<br/><br/>• App & device integration: Connects with Gmail, Drive, Calendar, Maps, YouTube, and Android controls (including power-button activation and on-screen context)`;

var para = document.querySelector("#p");
var btn = document.querySelector("#btn");
function fun() {
  if (btn.innerHTML === "info") {
    para.innerHTML = text2;
    btn.innerHTML = "home";
  } else {
    para.innerHTML = text1;
    btn.innerHTML = "info";
  }
}
