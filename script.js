function updateStats() {
  document.getElementById('stat-total').textContent = jobs.length;

  let interviewedCount = jobs.filter(job =>  job.status === 'interview').length;
  document.getElementById('stat-interview').textContent = interviewedCount;

  let rejectedCount = jobs.filter(job => job.status === 'rejected').length;
  document.getElementById('stat-rejected').textContent = rejectedCount;
}

  function bobTheBuilder() {
    let filtered = jobs;

    

    if(currentFilter === 'interview') filtered = jobs.filter(job => job.status === 'interview');
    if(currentFilter === 'rejected') filtered = jobs.filter(job => job.status === 'rejected');

    document.getElementById('jobs-count-label').textContent = filtered.length + ' ' + (filtered.length === 1 ? 'Job' : 'Jobs'); //
    
    if(filtered.length === 0) {
      document.getElementById('job-list').innerHTML = ' ';
      document.getElementById('empty-state').style.display = 'block';
      return;
    }

    document.getElementById('empty-state').style.display = 'none';

    document.getElementById('job-list').innerHTML = filtered.map(job => `
      
    





    <div class="job-card ${job.status}">
      <div class="job-card-header">
        <div>
          <div class="job-company">${job.company}</div>
          <div class="job-role">${job.role}</div>
        </div>
        <div>
        <button class = "btn-delete" onclick = "deleteJob(${job.id})">
          <img>
        </button>
        </div>
      </div>
      <div class="job-meta">
        <span>${job.location}</span>
        <span class="sep">•</span>
        <span>${job.type}</span>
        <span class="sep">•</span>
        <span>${job.salary}</span>
      </div>

      <div class = "status-badge ${job.status}">
      ${job.status === 'not-applied' ? 'Not Applied' : job.status === 'interview' ? 'Interview' : 'Rejected'}
      </div>

      <div class="job-desc">${job.desc}</div>
    
   <div class = "action-btns">
    <button class = "btn-action btn-interview" onclick = "setStatus(${job.id},'interview' )">Interview</button>
    <button class = "btn-action btn-rejected" onclick = "setStatus(${job.id},'rejected' )">Rejected</button>
   </div>
    </div>
  `).join('');

  updateStats();
  }

  function setFilter(f) {
    currentFilter = f;
    document.querySelectorAll('.filter-tab').forEach(btn => {
       btn.classList.toggle('active', btn.dataset.filter === f)
    });

    bobTheBuilder();
  }

bobTheBuilder();

function setStatus(id, status) {
  let job = jobs.find(j => j.id === id);

  // if you click the same status twice, reset it
  if (job.status === status) {
    job.status = 'not-applied';
  } else {
    job.status = status;
  }

  bobTheBuilder();
}

  function deleteJob(id) {
  jobs = jobs.filter(job => job.id !== id);

  bobTheBuilder();
}