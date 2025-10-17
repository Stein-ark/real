  const hamburger = document.getElementById("hamburger");
    const nav = document.getElementById("nav");

    hamburger.addEventListener("click", () => {
      nav.classList.toggle("active");
      hamburger.classList.toggle("open");
    });



 const projects = document.querySelectorAll('.project');
  let currentIndex = 0;

  // Hide all projects initially
  projects.forEach((proj, i) => {
    proj.style.display = i === 0 ? 'flex' : 'none';
  });

  // Function to switch project
  function showNextProject() {
    projects[currentIndex].style.display = 'none';
    currentIndex = (currentIndex + 1) % projects.length;
    projects[currentIndex].style.display = 'flex';
  }

  // Change every 5 seconds
  setInterval(showNextProject, 5000);


  
  const texts = document.querySelectorAll('.tezt');
  let index = 0;

  function showNextText() {
    // hide all
    texts.forEach(t => t.classList.remove('active'));

    // show the next one
    texts[index].classList.add('active');

    // move to next
    index = (index + 1) % texts.length;
  }

  // show first text immediately
  showNextText();

  // change every 3 seconds
  setInterval(showNextText, 5200);




  const form = document.querySelector(".contact-form");
  const statusMsg = document.getElementById("form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      statusMsg.textContent = "Message sent successfully!";
      statusMsg.style.display = "block";
      form.reset();
    } else {
      statusMsg.textContent = "Oops! Something went wrong.";
      statusMsg.style.display = "block";
    }

    setTimeout(() => statusMsg.style.display = "none", 4000);
  });





