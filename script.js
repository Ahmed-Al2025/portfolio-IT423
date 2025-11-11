// year
document.getElementById('year').textContent = new Date().getFullYear();

// load skills from skills.json
fetch('skills.json')
  .then(r => r.json())
  .then(data => {
    const ul = document.getElementById('skills-list');
    (data.skills || []).forEach(s => {
      const li = document.createElement('li');
      li.textContent = s;
      ul.appendChild(li);
    });
  })
  .catch(() => {
    const ul = document.getElementById('skills-list');
    ['Python','Networking','Malware Analysis','Risk Management','Software Testing','Git & GitHub']
      .forEach(s=>{ const li=document.createElement('li'); li.textContent=s; ul.appendChild(li); });
  });
