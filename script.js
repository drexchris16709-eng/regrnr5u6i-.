const people = [
  { id: 1, name: "Christian Andrie Lumpod", grade: "87", age: 19, birthdate: "Nov 10 2006", image: null, password: "775631" },
  { id: 2, name: "Bob Smith", grade: "Grade 11", age: 17, birthdate: "2006-08-23", image: null, password: "pass2" },
  { id: 3, name: "Charlie Brown", grade: "Grade 12", age: 18, birthdate: "2005-11-10", image: null, password: "pass3" },
  { id: 4, name: "David Wilson", grade: "Grade 10", age: 16, birthdate: "2007-03-18", image: null, password: "pass4" },
  { id: 5, name: "Emma Davis", grade: "Grade 11", age: 17, birthdate: "2006-06-29", image: null, password: "pass5" },
  { id: 6, name: "Frank Miller", grade: "Grade 12", age: 18, birthdate: "2005-09-15", image: null, password: "pass6" },
  { id: 7, name: "Grace Lee", grade: "Grade 10", age: 16, birthdate: "2007-01-22", image: null, password: "pass7" },
  { id: 8, name: "Henry Taylor", grade: "Grade 11", age: 17, birthdate: "2006-04-03", image: null, password: "pass8" },
  { id: 9, name: "Isabella Martinez", grade: "Grade 12", age: 18, birthdate: "2005-07-19", image: null, password: "pass9" },
  { id: 10, name: "Jack Anderson", grade: "Grade 10", age: 16, birthdate: "2007-09-05", image: null, password: "pass10" },
  { id: 11, name: "Kylie Thomas", grade: "Grade 11", age: 17, birthdate: "2006-12-12", image: null, password: "pass11" },
  { id: 12, name: "Liam Jackson", grade: "Grade 12", age: 18, birthdate: "2005-02-27", image: null, password: "pass12" },
  { id: 13, name: "Mia White", grade: "Grade 10", age: 16, birthdate: "2007-11-03", image: null, password: "pass13" },
  { id: 14, name: "Noah Harris", grade: "Grade 11", age: 17, birthdate: "2006-01-16", image: null, password: "pass14" },
  { id: 15, name: "Olivia Clark", grade: "Grade 12", age: 18, birthdate: "2005-03-22", image: null, password: "pass15" },
  { id: 16, name: "Paul Lewis", grade: "Grade 10", age: 16, birthdate: "2007-07-11", image: null, password: "pass16" },
  { id: 17, name: "Quinn Walker", grade: "Grade 11", age: 17, birthdate: "2006-09-30", image: null, password: "pass17" },
  { id: 18, name: "Ruby Hall", grade: "Grade 12", age: 18, birthdate: "2005-12-07", image: null, password: "pass18" },
  { id: 19, name: "Samuel Allen", grade: "Grade 10", age: 16, birthdate: "2007-02-19", image: null, password: "pass19" },
  { id: 20, name: "Taylor Young", grade: "Grade 11", age: 17, birthdate: "2006-05-26", image: null, password: "pass20" },
  { id: 21, name: "Ursula King", grade: "Grade 12", age: 18, birthdate: "2005-08-14", image: null, password: "pass21" },
  { id: 22, name: "Victor Wright", grade: "Grade 10", age: 16, birthdate: "2007-10-09", image: null, password: "pass22" },
  { id: 23, name: "Wendy Scott", grade: "Grade 11", age: 17, birthdate: "2006-12-20", image: null, password: "pass23" },
  { id: 24, name: "Xavier Green", grade: "Grade 12", age: 18, birthdate: "2005-04-01", image: null, password: "pass24" },
  { id: 25, name: "Yara Baker", grade: "Grade 10", age: 16, birthdate: "2007-06-14", image: null, password: "pass25" },
  { id: 26, name: "Zachary Adams", grade: "Grade 11", age: 17, birthdate: "2006-09-07", image: null, password: "pass26" },
  { id: 27, name: "Abigail Nelson", grade: "Grade 12", age: 18, birthdate: "2005-11-23", image: null, password: "pass27" },
  { id: 28, name: "Benjamin Carter", grade: "Grade 10", age: 16, birthdate: "2007-01-28", image: null, password: "pass28" },
  { id: 29, name: "Chloe Mitchell", grade: "Grade 11", age: 17, birthdate: "2006-03-15", image: null, password: "pass29" },
  { id: 30, name: "Daniel Perez", grade: "Grade 12", age: 18, birthdate: "2005-05-20", image: null, password: "pass30" },
  { id: 31, name: "Ella Roberts", grade: "Grade 10", age: 16, birthdate: "2007-08-02", image: null, password: "pass31" },
  { id: 32, name: "Finn Turner", grade: "Grade 11", age: 17, birthdate: "2006-10-11", image: null, password: "pass32" },
  { id: 33, name: "Gabriella Phillips", grade: "Grade 12", age: 18, birthdate: "2005-12-25", image: null, password: "pass33" },
  { id: 34, name: "Harrison Campbell", grade: "Grade 10", age: 16, birthdate: "2007-02-08", image: null, password: "pass34" },
  { id: 35, name: "Isla Parker", grade: "Grade 11", age: 17, birthdate: "2006-04-17", image: null, password: "pass35" },
  { id: 36, name: "Jacob Evans", grade: "Grade 12", age: 18, birthdate: "2005-07-30", image: null, password: "pass36" },
  { id: 37, name: "Kayla Edwards", grade: "Grade 10", age: 16, birthdate: "2007-09-21", image: null, password: "pass37" },
  { id: 38, name: "Landon Collins", grade: "Grade 11", age: 17, birthdate: "2006-11-09", image: null, password: "pass38" },
  { id: 39, name: "Madeline Stewart", grade: "Grade 12", age: 18, birthdate: "2005-01-13", image: null, password: "pass39" },
  { id: 40, name: "Nathan Morris", grade: "Grade 10", age: 16, birthdate: "2007-03-05", image: null, password: "pass40" },
  { id: 41, name: "Olive Rogers", grade: "Grade 11", age: 17, birthdate: "2006-06-21", image: null, password: "pass41" },
  { id: 42, name: "Patrick Reed", grade: "Grade 12", age: 18, birthdate: "2005-09-12", image: null, password: "pass42" },
  { id: 43, name: "Quincy Cook", grade: "Grade 10", age: 16, birthdate: "2007-12-01", image: null, password: "pass43" },
  { id: 44, name: "Riley Morgan", grade: "Grade 11", age: 17, birthdate: "2006-02-14", image: null, password: "pass44" }
];

const mainBtn = document.getElementById("importantBtn");
const panel = document.getElementById("panel");
const overlay = document.getElementById("overlay");
const profileImg = document.getElementById("profileImg");

const passwordModalOverlay = document.getElementById("passwordModalOverlay");
const modalInput = document.getElementById("modalPasswordInput");
const modalSubmitBtn = document.getElementById("modalSubmitBtn");
const modalBackBtn = document.getElementById("modalBackBtn");

let currentPerson = null;

const request = indexedDB.open("AppDB", 1);

request.onerror = e => console.error(e);

request.onupgradeneeded = e => {
  db = e.target.result;

  if (!db.objectStoreNames.contains("people")) {
    db.createObjectStore("people", { keyPath: "id" });
  }

  if (!db.objectStoreNames.contains("media")) {
    db.createObjectStore("media", { keyPath: "name" });
  }
};

request.onsuccess = e => {
  db = e.target.result;
  loadPeopleImages();
  loadMedia();
};

function loadPeopleImages() {
  const tx = db.transaction(["people"], "readonly");
  const store = tx.objectStore("people");

  store.getAll().onsuccess = e => {
    const storedPeople = e.target.result;
    storedPeople.forEach(p => {
      const localIndex = people.findIndex(lp => lp.id === p.id);
      if (localIndex >= 0) {
        people[localIndex].image = p.image;
      }
    });
    renderButtons();
  };
}

function renderButtons() {
  panel.innerHTML = "";
  people.forEach((p, index) => {
    const btn = document.createElement("button");
    btn.className = "person-btn";
    btn.style.setProperty('--i', index);
    btn.textContent = p.name;

    btn.onclick = () => {
      btn.classList.add("glow");
      openUser(p, "open");
    };

    panel.appendChild(btn);
  });
}

document.addEventListener("click", e => {
  if (panel.classList.contains("show") && !panel.contains(e.target) && e.target !== importantBtn) {
    panel.classList.remove("show");
    importantBtn.style.display = "block";
  }
});

function loadMedia() {
  const tx = db.transaction("media", "readonly");
  const store = tx.objectStore("media");

  store.get("bgVideo").onsuccess = e => {
    const res = e.target.result;
    if (res) bgVideo.src = URL.createObjectURL(res.file);
  };

  store.get("bgMusic").onsuccess = e => {
    const res = e.target.result;
    if (res) {
      bgMusic.src = URL.createObjectURL(res.file);
      bgMusic.loop = true; // Keep looping
    }
  };
}

// Add event listeners for the buttons
document.getElementById("musicOnBtn").addEventListener("click", () => {
  if(bgMusic.src) {
    bgMusic.play().catch(err => console.warn("Music play failed:", err));
  } else alert("No music uploaded yet!");
});

document.getElementById("musicOffBtn").addEventListener("click", () => {
  bgMusic.pause();
});


function saveMedia() {
  const videoFile = document.getElementById("uploadVideo").files[0];
  const musicFile = document.getElementById("uploadMusic").files[0];
  const transaction = db.transaction("media", "readwrite");
  const store = transaction.objectStore("media");

  if (videoFile) {
    store.put({ name: "bgVideo", file: videoFile });
    bgVideo.src = URL.createObjectURL(videoFile);
  }
  if (musicFile) {
    store.put({ name: "bgMusic", file: musicFile });
    bgMusic.src = URL.createObjectURL(musicFile);
    bgMusic.play().catch(() => { });
  }
  alert("Video and music saved permanently!");
}

function resetMedia() {
  const transaction = db.transaction("media", "readwrite");
  const store = transaction.objectStore("media");
  store.delete("bgVideo");
  store.delete("bgMusic");

  bgVideo.src = "";
  bgMusic.src = "";
  alert("Background video and music have been reset!");
}

const bgVido = document.getElementById("bgVideo");
const bgMusic = document.getElementById("bgMusic");

  const backBtn = document.createElement("button");
  backBtn.className = "person-btn";
  backBtn.textContent = "Back";
  backBtn.style.background = "#38bdf8";
  backBtn.style.color = "black";
  backBtn.style.setProperty('--i', people.length);
  backBtn.onclick = () => {
    backBtn.classList.add("glow");
    setTimeout(() => backBtn.classList.remove("glow"), 500);
    panel.classList.remove("show");
    mainBtn.style.display = "block";
  };
  panel.appendChild(backBtn);

importantBtn.addEventListener("click", () => {
  panel.classList.toggle("show");
  if (panel.classList.contains("show")) {
    panel.scrollTop = 0;
    importantBtn.style.display = "none";
  } else importantBtn.style.display = "block";
});

function openUser(person, actionType) {
  currentPerson = person;
  if (person.password) {
    passwordAction = actionType;
    showPasswordModal();
  } else showPopup(person);
}

function showPopup(person) {
  document.getElementById("pName").textContent = person.name;
  document.getElementById("pGrade").textContent = person.grade;
  document.getElementById("pAge").textContent = person.age;
  document.getElementById("pBirth").textContent = person.birthdate;
  profileImg.src = person.image || "https://via.placeholder.com/100";
  overlay.style.display = "flex";
}

document.getElementById("uploadBtn").onclick = () => document.getElementById("fileInput").click();
document.getElementById("fileInput").onchange = e => {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    currentPerson.image = reader.result;
    profileImg.src = reader.result;
    const tx = db.transaction(["people"], "readwrite");
    tx.objectStore("people").put({ id: currentPerson.id, image: reader.result });
  };
  reader.readAsDataURL(file);
};

document.getElementById("resetBtn").onclick = () => {
  passwordAction = "reset";
  showPasswordModal();
};
function resetProfile() {
  currentPerson.image = null;
  profileImg.src = "https://via.placeholder.com/100";
  const tx = db.transaction(["people"], "readwrite");
  tx.objectStore("people").put({ id: currentPerson.id, image: null });
  alert("Profile reset!");
}

function showPasswordModal() {
  passwordModalOverlay.style.display = "flex";
  modalInput.value = "";
  modalInput.focus();
}
modalBackBtn.onclick = () => passwordModalOverlay.style.display = "none";
modalSubmitBtn.onclick = () => {
  const input = modalInput.value;
  if (input === currentPerson.password) {
    passwordModalOverlay.style.display = "none";
    if (passwordAction === "open") showPopup(currentPerson);
    if (passwordAction === "reset") resetProfile();
    if (passwordAction === "change") showNewPasswordModal();
  } else alert("Incorrect password!");
};

document.getElementById("closeBtn").onclick = () => {
  overlay.style.display = "none";
  const clickedBtn = [...panel.children].find(b => b.textContent === currentPerson.name);
  if (clickedBtn) clickedBtn.classList.remove("glow");
};

function login(){
  const u = user.value, p = pass.value;
  if(u==="admin" && p==="1234"){ alert("Login Successful!"); window.location.href="home.html"; }
  else alert("Incorrect username or password");
}

let drawerOpen=false;
function openDrawer(){ drawer.style.bottom="0px"; drawerOverlay.style.display="block"; drawerOpen=true; }
function closeDrawer(){ drawer.style.bottom="-400px"; drawerOverlay.style.display="none"; drawerOpen=false; }
function toggleDrawer(){ drawerOpen ? closeDrawer() : openDrawer(); }
function openServer(url){ window.open(url,"_blank"); closeDrawer(); }
document.addEventListener("keydown", e=>{ if(e.key==="Escape" && drawerOpen) closeDrawer(); });

  function toggleDropdown() {
    const dropdown = document.getElementById('socialDropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
  }

  function openSocial(url) {
    window.open(url, '_blank');
  }

  function toggleVersion() {
    const box = document.getElementById('versionBox');
    box.style.display = box.style.display === 'block' ? 'none' : 'block';
  }

function toggleMenu() {
  document.getElementById("menu").classList.toggle("open");
  document.getElementById("mainBtn").classList.toggle("active");
}

function closeMenu() {
  document.getElementById("menu").classList.remove("open");
  document.getElementById("mainBtn").classList.remove("active");
}

let settingsOpen = false;

function toggleSettings(){
  const menu = document.getElementById("settingsMenu");
  menu.style.display = settingsOpen ? "none" : "flex";
  settingsOpen = !settingsOpen;
}

function toggleSub(id){
  const panel = document.getElementById(id);
  panel.style.display = panel.style.display === "block" ? "none" : "block";
}

function toggleSub(id){
  const panel = document.getElementById(id);

  if(panel.classList.contains("show")){
    panel.classList.remove("show");
    setTimeout(()=> panel.style.display="none", 300);
  } else {
    panel.style.display = "block";
    requestAnimationFrame(()=> panel.classList.add("show"));
  }
}

const announcePopup_data = [
  { title: "Announcement 1", text: "Welcome to our platform!", img: "https://via.placeholder.com/500x250?text=New+Feature+1" },
  { title: "Announcement 2", text: "New features have been added.", img: "https://via.placeholder.com/500x250?text=Feature+2" },
  { title: "Announcement 3", text: "Maintenance scheduled tomorrow.", img: "https://via.placeholder.com/500x250?text=Maintenance" },
  { title: "Announcement 4", text: "Security update released.", img: "https://via.placeholder.com/500x250?text=Security+Update" },
  { title: "Announcement 5", text: "New profile options available.", img: "https://via.placeholder.com/500x250?text=Profile+Options" },
  { title: "Announcement 6", text: "Performance improvements applied.", img: "https://via.placeholder.com/500x250?text=Performance" },
  { title: "Announcement 7", text: "Thank you for being with us!", img: "https://via.placeholder.com/500x250?text=Thank+You" }
];

let announcePopup_current = 0;

const announcePopup_overlay = document.getElementById("announcePopup_overlay");
const announcePopup_title = document.getElementById("announcePopup_title");
const announcePopup_text = document.getElementById("announcePopup_text");
const announcePopup_pageIndicator = document.getElementById("announcePopup_pageIndicator");
const announcePopup_image = document.getElementById("announcePopup_image");

function announcePopup_render() {
  const ann = announcePopup_data[announcePopup_current];
  announcePopup_title.textContent = ann.title;
  announcePopup_text.textContent = ann.text;
  announcePopup_image.src = ann.img;
  announcePopup_pageIndicator.textContent = `Page ${announcePopup_current + 1} / ${announcePopup_data.length}`;
}

document.getElementById("announcePopup_openBtn").onclick = () => {
  announcePopup_overlay.style.display = "flex";
  announcePopup_render();
};

document.getElementById("announcePopup_next").onclick = () => {
  announcePopup_current = (announcePopup_current + 1) % announcePopup_data.length;
  announcePopup_render();
};

document.getElementById("announcePopup_prev").onclick = () => {
  announcePopup_current = (announcePopup_current - 1 + announcePopup_data.length) % announcePopup_data.length;
  announcePopup_render();
};

document.getElementById("announcePopup_closeBtn").onclick = () => {
  announcePopup_overlay.style.display = "none";
};

function schoolPageMenu_toggle() {
  document
    .getElementById("schoolPageMenu-links")
    .classList.toggle("schoolPageMenu-show");
}

function schoolPageMenu_openLink(url) {
  window.open(url, "_blank");
}

  const uniqueModal = document.getElementById("uniqueFeedbackModal");
  const uniqueBtn = document.getElementById("uniqueFeedbackBtn");
  const uniqueSpan = document.querySelector(".uniqueClose");
  const uniqueSendBtn = document.getElementById("uniqueSendFeedback");
  const uniqueFeedbackText = document.getElementById("uniqueFeedbackText");

  // Open modal
  uniqueBtn.onclick = () => { uniqueModal.style.display = "block"; }

  // Send feedback using mailto
  uniqueSendBtn.onclick = () => {
    const feedback = uniqueFeedbackText.value.trim();
    if(feedback === "") {
      alert("Please type your feedback before sending!");
      return;
    }

    const developerEmail = "drexchris16709@gmail.com";
    const subject = encodeURIComponent("User Feedback");
    const body = encodeURIComponent(feedback);

    window.location.href = `mailto:${developerEmail}?subject=${subject}&body=${body}`;

    uniqueFeedbackText.value = "";
    uniqueModal.style.display = "none";
  }
