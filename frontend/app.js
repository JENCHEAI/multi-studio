const app=document.getElementById('app');
const studios=[
 {id:'text',icon:'✦',name:'AI Text',desc:'Generate, improve and work with intelligent text.',tools:['AI Chat','Text Generation','Summarisation','Brainstorming','Rewrite & Improve','Text Translation']},
 {id:'image',icon:'▧',name:'AI Image Creation',desc:'Create and transform images, portraits and fashion visuals.',tools:['Text-to-image','Image-to-image','Photo enhancement','Background removal','Portrait creation','Fashion creation']},
 {id:'video',icon:'▶',name:'AI Video Creation',desc:'Build cinematic videos, adverts, avatars and music videos.',tools:['Text-to-video','Image-to-video','Cinematic storytelling','Product adverts','Talking photos','AI avatars','Video editing','Music videos']},
 {id:'graphics',icon:'◈',name:'Graphic Design Studio',desc:'Develop polished visual assets for brands and campaigns.',tools:['Flyers','Posters','Logos','Brand identity','Business cards','Social media designs','Product adverts','Thumbnails','Banners']},
 {id:'music',icon:'♫',name:'AI Music & Audio',desc:'Create music concepts, voice, speech and sound assets.',tools:['Song creation','Instrumentals','Voiceovers','Text-to-speech','Sound effects','Audio enhancement']},
 {id:'writing',icon:'✎',name:'AI Writing & Content',desc:'Create persuasive, useful and engaging written content.',tools:['Scripts','Storytelling','Social media captions','Business proposals','Marketing copy','YouTube descriptions','Prompt engineering assistant']},
 {id:'document',icon:'▤',name:'Document & Presentation Studio',desc:'Prepare professional documents and presentation content.',tools:['Certificates','E-books','Business documents','Presentations','CVs','Portfolios']}
];
const descriptions={
 'Text-to-image':'Describe the scene, subject, composition, lighting, visual style and aspect ratio.',
 'Image-to-image':'Upload a reference image and describe the changes while preserving the details you want to keep.',
 'Photo enhancement':'Describe desired restoration, sharpness, lighting, colour and resolution improvements.',
 'Background removal':'Prepare an image for clean subject isolation and transparent-background export.',
 'Portrait creation':'Describe the portrait, pose, wardrobe, background, camera and lighting.',
 'Fashion creation':'Describe garments, styling, model pose, setting, fabric details and campaign mood.',
 'Text-to-video':'Describe the action, setting, subject, camera movement, duration and visual style.',
 'Image-to-video':'Upload a starting image and describe natural movement, camera motion and scene continuity.',
 'Cinematic storytelling':'Build a story with scenes, dialogue, shot direction, sound and character continuity.',
 'Product adverts':'Describe the product, audience, key selling points, scenes and call to action.',
 'Talking photos':'Upload a portrait and provide the spoken script and desired delivery.',
 'AI avatars':'Describe avatar appearance, voice, language, presentation style and script.',
 'Video editing':'Describe the footage, cuts, transitions, captions, pacing, sound and output format.',
 'Music videos':'Describe the song mood, performance scenes, story scenes, artist appearance and visual continuity.',
 'Flyers':'Specify event or offer, headline, details, contact information, size and brand style.',
 'Posters':'Specify the main message, audience, visual hierarchy, imagery and print dimensions.',
 'Logos':'Describe the brand, industry, symbolism, typography, colour and intended usage.',
 'Brand identity':'Define brand personality, colours, typography, logo direction and visual applications.',
 'Business cards':'Provide name, role, contact details, business name and preferred layout.',
 'Social media designs':'Specify platform, post type, message, dimensions and campaign style.',
 'Product adverts':'Describe product benefits, audience, offer, brand identity and call to action.',
 'Thumbnails':'Provide video topic, short headline, focal subject, emotion and visual contrast.',
 'Banners':'Specify placement, dimensions, headline, brand elements and call to action.',
 'Song creation':'Describe theme, genre, tempo, mood, vocal type, language and song structure.',
 'Instrumentals':'Describe genre, instruments, tempo, key mood, energy and arrangement.',
 'Voiceovers':'Provide script, voice character, accent, language, pacing and emotion.',
 'Text-to-speech':'Paste text and specify voice, language, accent, speed and tone.',
 'Sound effects':'Describe the sound, duration, environment, texture and intended use.',
 'Audio enhancement':'Describe noise removal, clarity, loudness, EQ and restoration goals.',
 'Scripts':'Specify topic, audience, platform, duration, characters and desired ending.',
 'Storytelling':'Describe the premise, characters, setting, conflict, dialogue and emotional arc.',
 'Social media captions':'Provide the post topic, platform, audience, tone and desired action.',
 'Business proposals':'Provide the business, client, problem, proposed solution, deliverables and terms.',
 'Marketing copy':'Describe the product, target customer, benefits, offer and call to action.',
 'YouTube descriptions':'Provide video topic, key points, channel voice, links and relevant keywords.',
 'Prompt engineering assistant':'Describe the result you want and the AI tool or medium you will use.',
 'Certificates':'Provide recipient, award title, organiser, date, signatories and certificate style.',
 'E-books':'Provide topic, target reader, chapter outline, tone and approximate length.',
 'Business documents':'Specify document type, organisation, purpose, facts and required sections.',
 'Presentations':'Provide topic, audience, objective, slide count and key points.',
 'CVs':'Provide career history, education, skills, achievements and target role.',
 'Portfolios':'Provide professional identity, services, projects, experience and contact details.'
};
const templates={
 'image':'Create a detailed, production-ready image prompt from the brief. Include subject, composition, setting, lighting, lens/camera feel, colour palette, materials, style, aspect ratio and a negative prompt. Preserve any explicitly requested identity or reference-image details.',
 'video':'Create a production-ready video plan. Include a strong hook, scene-by-scene action, exact dialogue where relevant, shot sizes, camera movement, lighting, sound design, transitions, duration and continuity notes. End with a clear call to action when appropriate.',
 'graphics':'Create a precise design brief with hierarchy, headline, supporting copy, layout, typography direction, colour palette, imagery, dimensions, brand placement and a pre-export proofreading checklist.',
 'music':'Create a detailed music/audio production brief covering genre, mood, tempo, instrumentation, vocal delivery, structure, dynamics, mix direction and ending. For lyrics, provide original lyrics based on the brief.',
 'writing':'Create polished, original content tailored to the stated audience and platform. Use the requested tone, clear structure, a compelling opening and a strong conclusion or call to action.',
 'document':'Create a professionally structured document with a title, logical sections, accurate placeholders for missing facts and a clean, ready-to-format layout. Do not invent credentials, dates, signatures or official approvals.'
};
const state={active:'dashboard',files:{}};
function nav(){document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.module===state.active));}
function dashboard(){state.active='dashboard';nav();app.innerHTML=`<section class="hero"><div class="eyebrow">JENCHE SKILLS ACADEMY & ENTERPRISES</div><h1>One studio.<br><span class="gold">Every creative possibility.</span></h1><p>Welcome to JENCHE AI MULTI STUDIO — your all-in-one workspace for visual creation, video production, music, design, writing and professional documents.</p><span class="tag">FREE PLATFORM PREVIEW</span></section><div class="stats"><div class="stat"><strong>6</strong><span>Creative studios</span></div><div class="stat"><strong>44+</strong><span>Specialised creation tools</span></div><div class="stat"><strong>1</strong><span>Unified workspace</span></div></div><div class="section-head"><h2>Choose a creative studio</h2></div><div class="grid">${studios.map(s=>`<article class="tool-card" data-open="${s.id}"><div class="tool-icon">${s.icon}</div><h3>${s.name}</h3><p>${s.desc}</p><div class="card-foot">${s.tools.length} tools <span>Explore →</span></div></article>`).join('')}</div><div class="section-head"><h2>How the platform works</h2></div><div class="panel"><p class="muted">Choose a studio, select a specialised tool, describe your idea, add reference files where supported, and prepare your creation. The current build includes the complete tool catalogue and local prompt/brief workflows. Live generation requires secure provider API connections on a backend.</p></div>`;
app.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>studio(el.dataset.open));}
function studio(id){state.active=id;nav();const s=studios.find(x=>x.id===id);app.innerHTML=`<div class="workspace"><div class="eyebrow">Creative studio</div><h1>${s.name}</h1><p class="intro">${s.desc}</p><div class="section-head"><h2>Select a creation tool</h2><span class="tag">${s.tools.length} TOOLS</span></div><div class="tool-picker">${s.tools.map((t,i)=>`<button class="tool-choice ${i===0?'selected':''}" data-tool="${t}"><span>${t}</span><small>Open tool →</small></button>`).join('')}</div><div id="tool-workspace"></div></div>`;
app.querySelectorAll('[data-tool]').forEach(el=>el.onclick=()=>{app.querySelectorAll('[data-tool]').forEach(x=>x.classList.remove('selected'));el.classList.add('selected');toolForm(id,el.dataset.tool);});toolForm(id,s.tools[0]);}
function toolForm(id,tool){const host=document.getElementById('tool-workspace');const upload=['Image-to-image','Photo enhancement','Background removal','Portrait creation','Fashion creation','Image-to-video','Talking photos','AI avatars','Video editing','Music videos','Audio enhancement'].includes(tool);const promptLabel=tool==='Text-to-speech'?'Text to speak':tool==='Voiceovers'?'Voiceover script':tool==='Certificates'?'Certificate details':tool==='CVs'?'Career information':'Describe what you want to create';host.innerHTML=`<div class="section-head"><h2>${tool}</h2></div><div class="panel"><p class="muted">${descriptions[tool]||'Describe your requirements and desired result.'}</p>${upload?`<div class="field"><label>Reference file (optional)</label><input type="file" id="asset" accept="${id==='video'?'image/*,video/*':id==='music'?'audio/*':'image/*'}"><div class="note">A file can be selected in this preview. Upload processing and AI editing are enabled after backend integration.</div></div>`:''}<div class="field"><label for="brief">${promptLabel}</label><textarea id="brief" placeholder="${descriptions[tool]||'Describe your requirements...'}"></textarea></div><div class="row-fields"><div class="field"><label>Style / tone</label><select id="tone"><option>Professional</option><option>Cinematic</option><option>Premium and elegant</option><option>Creative and engaging</option><option>Warm and conversational</option><option>Photorealistic</option><option>Minimalist</option></select></div><div class="field"><label>Output format / length</label><select id="format"><option>Standard</option><option>Short</option><option>Detailed</option><option>Square 1:1</option><option>Portrait 3:4</option><option>Vertical 9:16</option><option>Landscape 16:9</option><option>A4 document</option></select></div></div><button class="btn" id="make">Prepare ${tool} →</button><button class="btn secondary" id="reset">Clear</button><div class="section-head"><h2>Creation output</h2><button class="btn secondary" id="copy">Copy</button></div><div class="result" id="result">Your prepared creation brief will appear here.</div><div class="note">Local preview tool. Live AI generation, file transformation and export will activate when the relevant AI provider is connected securely.</div></div>`;
document.getElementById('make').onclick=()=>makeOutput(id,tool);document.getElementById('reset').onclick=()=>{document.getElementById('brief').value='';document.getElementById('result').textContent='Your prepared creation brief will appear here.'};document.getElementById('copy').onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById('result').textContent);alert('Copied.')}catch(e){alert('Select and copy the output text.')}};}
async function makeOutput(id, tool) {
 const brief = document.getElementById('brief').value.trim();
 const tone = document.getElementById('tone').value;
 const format = document.getElementById('format').value;
 const result = document.getElementById('result');
 const button = document.getElementById('make');
 
 if (!brief) {
  result.textContent = 'Please enter a description or content first.';
  return;
 }
 
 button.disabled = true;
 button.textContent = 'Creating...';
 result.textContent = 'JENCHE AI is working on your creation. Please wait...';
 
 try {
  const data = await jencheCreateGeneration({
   studio: id,
   tool: tool,
   prompt: brief,
   style: tone,
   output_format: format
  });
  
  if ((id === 'graphics' || id === 'image') && data.image_data) {
   result.textContent = '';
   
   const img = document.createElement('img');
   img.src = data.image_data;
   img.alt = 'JENCHE AI generated image';
   img.style.maxWidth = '100%';
   img.style.height = 'auto';
   img.style.borderRadius = '12px';
   img.style.display = 'block';
   
   result.appendChild(img);
  } else {
   result.textContent = data.message || 'No output returned.';
  }
  
 } catch (error) {
  result.textContent = 'Creation failed: ' + error.message;
 } finally {
  button.disabled = false;
  button.textContent = 'Generate';
 }
}
document.getElementById('nav').addEventListener('click',e=>{const b=e.target.closest('[data-module]');if(!b)return;if(b.dataset.module==='dashboard')dashboard();else studio(b.dataset.module);});dashboard();
