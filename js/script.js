function login(event) {
  event.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  if (email && password) {
    localStorage.setItem('user', JSON.stringify({ email, loggedIn: true }));
    window.location.href = '../html/dashboard.html';
  }
}

function signup(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }
  
  if (name && email && password) {
    localStorage.setItem('user', JSON.stringify({ name, email, loggedIn: true }));
    window.location.href = '../html/dashboard.html';
  }
}

function logout() {
  localStorage.removeItem('user');
  window.location.href = '../html/index.html';
}

function checkAuth() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user || !user.loggedIn) {
    window.location.href = '../html/login.html';
  }
  return user;
}

function enrollCourse(courseName) {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user || !user.loggedIn) {
    window.location.href = '../html/login.html';
    return;
  }
  let enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || [];
  if (!enrolledCourses.includes(courseName)) {
    enrolledCourses.push(courseName);
    localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
    alert(`Successfully enrolled in ${courseName}!`);
    window.location.reload();
  } else {
    alert('Already enrolled in this course!');
  }
}

function getEnrolledCourses() {
  return JSON.parse(localStorage.getItem('enrolledCourses')) || [];
}
