// ==== Job Listings ====

const jobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TechNova',
    location: 'Bangalore',
    description: 'We are looking for a Frontend Developer to build user-friendly, responsive websites and web applications. You’ll work closely with designers and backend developers to bring visual designs to life using HTML, CSS, and JavaScript.<p> SKILLS:</p> <p>HTML, CSS, JavaScript,React, Angular, or Vue.js,Responsive design,Browser compatibility.</p>'
  },

  {
    id: 2,
    title: 'Backend Developer',
    company: 'InnoTech',
    location: 'Chennai',
    description: 'We are seeking a Backend Developer to develop and maintain the server-side logic, databases, and APIs of our applications. You will work closely with frontend developers to ensure smooth data flow and secure functionality <P>SKILLS:</p> <P>Node.js, Python, Java, or PHPDatabase management (MySQL, MongoDB),RESTful APIs.</p>'
  },

  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'Creative Studio',
    location: 'Remote',
    description: 'We’re hiring a UI/UX Designer to design attractive, intuitive, and user-friendly interfaces. You will conduct user research, create wireframes and prototypes, and ensure a smooth and engaging user experience.<p> SKILLS:</p> <P>Adobe XD, Figma, or Sketch,Wireframing and prototyping,User research and testing.</p>'
  }
];

function renderJobs() {
  const jobList = document.getElementById('job-list');
  jobList.innerHTML = '';
  jobs.forEach(job => {
    const jobCard = document.createElement('div');
    jobCard.className = 'bg-white p-4 rounded shadow';
    jobCard.innerHTML = `
      <h3 class="text-xl font-semibold">${job.title}</h3>
      <p class="text-gray-600">${job.company} - ${job.location}</p>
      <p class="mt-2">${job.description}</p>
      <button class="mt-4 bg-blue-600 text-white px-4 py-2 rounded" onclick="openModal(${job.id})">Apply</button>
    `;
    jobList.appendChild(jobCard);
  });
}

// ==== Modal Functions ====

function openModal(jobId) {
  const job = jobs.find(j => j.id === jobId);
  document.getElementById('job-title').textContent = `Apply for: ${job.title}`;
  document.getElementById('job-id').value = job.id;
  document.getElementById('apply-modal').classList.remove('hidden');
  document.getElementById('apply-modal').classList.add('flex');
}

function closeModal() {
  document.getElementById('apply-modal').classList.add('hidden');
  document.getElementById('apply-modal').classList.remove('flex');
  document.getElementById('application-form').reset();
}

// ==== Form Submission ====

document.getElementById('application-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const application = {
    jobId: document.getElementById('job-id').value,
    name: document.getElementById('applicant-name').value,
    email: document.getElementById('applicant-email').value,
    resume: document.getElementById('resume').files[0]?.name || '',

  };

  const storedApplications = JSON.parse(localStorage.getItem('applications') || '[]');
  storedApplications.push(application);
  localStorage.setItem('applications', JSON.stringify(storedApplications));

  alert('Application submitted successfully!');
  closeModal();
});

// ==== Navbar Toggle ====

document.getElementById('menu-toggle').addEventListener('click', () => {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
});

// ==== Initial Render ====
renderJobs();
