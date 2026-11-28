const $ = id => document.getElementById(id);

$("resumeForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = ["name","title","email","phone","education","skills","projects","experience"]
    .reduce((o,id)=>{o[id]=$(id).value.trim();return o},{});
  const esc = s => s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
  const section=(title,text)=> text ? `<h3>${title}</h3><p>${esc(text).replace(/\n/g,"<br>")}</p>` : "";
  $("resumePreview").innerHTML = `
    <h2>${esc(data.name)||"Your Name"}</h2>
    <strong>${esc(data.title)||"Professional Title"}</strong>
    <p class="contact">${esc(data.email)} ${data.email&&data.phone?" • ":""} ${esc(data.phone)}</p>
    ${section("Education",data.education)}
    ${section("Skills",data.skills)}
    ${section("Projects",data.projects)}
    ${section("Experience",data.experience)}
  `;
});

const roles = [
 {name:"Frontend Developer",skills:["html","css","javascript","git","react"]},
 {name:"C++ Developer / Software Trainee",skills:["c++","oop","dsa","stl","git"]},
 {name:"Backend Developer",skills:["node.js","javascript","sql","api","git"]},
 {name:"Data Analyst",skills:["python","sql","excel","power bi","statistics"]},
 {name:"Web Developer Intern",skills:["html","css","javascript","git"]},
 {name:"Python Developer",skills:["python","sql","git","oop","api"]}
];

function normalize(s){return s.toLowerCase().trim().replace(/\s+/g," ")}

function matchSkills(){
  const raw = $("skillInput").value;
  const user = raw.split(",").map(normalize).filter(Boolean);
  if(!user.length){$("results").innerHTML="<p>Please enter at least one skill.</p>";return}
  const cards = roles.map(r=>{
    const matched=r.skills.filter(x=>user.some(u=>u===x || u.includes(x) || x.includes(u)));
    const pct=Math.round(matched.length/r.skills.length*100);
    const missing=r.skills.filter(x=>!matched.includes(x));
    return {r,pct,matched,missing}
  }).sort((a,b)=>b.pct-a.pct);
  $("results").innerHTML=cards.map(({r,pct,matched,missing})=>`
    <article class="role-card">
      <h3>${r.name}</h3>
      <div class="score">${pct}% match</div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <p><b>Matched:</b> ${matched.length?matched.join(", "):"None yet"}</p>
      <p class="missing"><b>Learn next:</b> ${missing.length?missing.join(", "):"You have all listed skills!"}</p>
    </article>
  `).join("");
}
