// PASSWORD TOGGLE
function togglePassword(id) {
  let input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// SWITCH
function showRegister() {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
}
function showLogin() {
  registerForm.style.display = "none";
  loginForm.style.display = "block";
}

// REGISTER
function register() {
  let name = regName.value.trim();
  let email = regEmail.value.trim();
  let pass = regPassword.value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find((u) => u.email === email)) {
    alert("User exists");
    return;
  }

  let newUser = { name, email, pass };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(newUser));

  window.location = "home.html";
}

// LOGIN
function login() {
  let email = loginEmail.value.trim();
  let pass = loginPassword.value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find((u) => u.email === email && u.pass === pass);

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location = "home.html";
}

// LOGOUT
function logout() {
  localStorage.removeItem("currentUser");
  window.location = "index.html";
}

// USER SHOW
if (document.getElementById("userName")) {
  let user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) window.location = "index.html";

  userName.innerHTML = `👋 ${user.name}`;
}

// ADD POST
function addPost() {
  let titleInput = document.getElementById("title");
  let contentInput = document.getElementById("content");

  let title = titleInput.value.trim();
  let content = contentInput.value.trim();
  let user = JSON.parse(localStorage.getItem("currentUser"));

  if (!title || !content) {
    alert("Fill all fields");
    return;
  }

  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  posts.unshift({
    title,
    content,
    user: user.name,
    date: new Date().toLocaleString(),
    img: `https://picsum.photos/400/250?random=${Math.random()}`,
  });

  localStorage.setItem("posts", JSON.stringify(posts));

  loadPosts();

  // INPUT CLEAR
  titleInput.value = "";
  contentInput.value = "";
  titleInput.focus();
}

// DELETE POST
function deletePost(index) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}

// 🔥 READ MORE FUNCTION
function applyReadMore() {
  document.querySelectorAll(".post").forEach((card) => {
    const text = card.querySelector(".blog-text");
    const btn = card.querySelector(".read-btn");

    if (!text || !btn) return;

    let fullText = text.getAttribute("data-full");

    if (fullText.length > 120) {
      let shortText = fullText.substring(0, 120) + "...";
      text.innerText = shortText;

      btn.onclick = () => {
        if (btn.innerText === "Read More") {
          text.innerText = fullText;
          btn.innerText = "Read Less";
        } else {
          text.innerText = shortText;
          btn.innerText = "Read More";
        }
      };
    } else {
      btn.style.display = "none";
    }
  });
}

// LOAD POSTS
function loadPosts() {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  let div = document.getElementById("posts");

  if (!div) return;

  div.innerHTML = "";

  posts.forEach((p, i) => {
    div.innerHTML += `
        <div class="post">
            <img src="${
              p.img
            }" onerror="this.src='https://via.placeholder.com/400x250'">

            <div class="post-content">
                <h3>${p.title}</h3>

                <p class="blog-text" data-full="${p.content}">
                    ${p.content}
                </p>

                <button class="read-btn">Read More</button>

                <small>👤 ${p.user}</small><br>
                <small>📅 ${p.date || "Now"}</small>

                <button class="delete-btn" onclick="deletePost(${i})">🗑 Delete</button>
            </div>
        </div>
        `;
  });

  applyReadMore(); // 🔥 important
}

loadPosts();
