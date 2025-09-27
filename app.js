


 

    
let userName = document.getElementById('Name');
let useremail = document.getElementById('useremail');
let userpassword = document.getElementById('userpassword');

let alluserDate = JSON.parse(localStorage.getItem('user')) || [];

function createAcc() {
  let flag = false;
  for (let i = 0; i < alluserDate.length; i++) {
    if (useremail.value == alluserDate[i].email) {
      flag = true;
      break;
    }
  }

  if (flag) {
    alert("your account is already created");
    window.location.href = 'index.html';
  } else {
    console.log("your account is created");

    let user = {
      name: userName.value,
      email: useremail.value,
      password: userpassword.value
    };
    alluserDate.push(user);

    userName.value = "";
    useremail.value = "";
    userpassword.value = "";
    console.log(alluserDate);

    localStorage.setItem('user', JSON.stringify(alluserDate));
    window.location.href = 'index.html';
  }
}

let index;

function login() {
  let email = useremail.value;
  let password = userpassword.value;

  let foundUser = null;

  for (let i = 0; i < alluserDate.length; i++) {
    console.log(alluserDate[i]);
    if (email == alluserDate[i].email && password == alluserDate[i].password) {
      foundUser = alluserDate[i];
      index = i;
      break;
    }
  }

  if (foundUser) {
    console.log("Your Details are matched");
    console.log("Index:", index);


    localStorage.setItem('login', true);

    
    localStorage.setItem('loggedUser', JSON.stringify(foundUser));

    window.location.href = 'dashboard.html';
  } else {
    console.log("User details not found");
    alert("Invalid Email or Password!");
  }
}

function logout() {
  localStorage.removeItem('login');
  localStorage.removeItem('loggedUser');
  window.location.href = 'index.html';
}

if (window.location.pathname.includes('dashboard.html')) {
  if (!localStorage.getItem('login')) {
    localStorage.setItem('loginError', 'Please login first!');
    window.location.href = 'index.html';
  } else {
   
    const loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
    if (loggedUser) {
      document.getElementById('user-details').innerHTML = `
        <p><b>Name:</b> ${loggedUser.name}</p>
        <p><b>Email:</b> ${loggedUser.email}</p>
      `;
    }
  }
}
