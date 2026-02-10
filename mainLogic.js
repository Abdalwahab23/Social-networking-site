function setpull() {
  let token = localStorage.getItem("token");
  let login = document.getElementById("login");
  let register = document.getElementById("loginregester");
  let logout = document.getElementById("logout");
  let addPost = document.getElementById("button");
  let nav = document.getElementById("nav-user-data");
  // let addcommentbtn = document.getElementById("add-comment-btn");

  if (token == null) {
    // addcommentbtn.style.setProperty("display", "none", "important");

    nav.style.setProperty("display", "none", "important");

    addPost.style.setProperty("display", "none", "important");

    login.style.setProperty("display", "block", "important");
    register.style.setProperty("display", "block", "important");

    logout.style.setProperty("display", "none", "important");
  } else {
    // addcommentbtn.style.setProperty("display", "block", "important");

    nav.style.setProperty("display", "block", "important");

    addPost.style.setProperty("display", "block", "important");
    login.style.setProperty("display", "none", "important");
    register.style.setProperty("display", "none", "important");
    logout.style.setProperty("display", "block", "important");
    const user = getUser();
    document.getElementById("nav-user-name").innerHTML = user.username;
    document.getElementById("nav-user-image").src = user.profile_image;
  }
}
function rigsterbtnclick() {
  let password = document.getElementById("registerpasswordinput").value;
  let username = document.getElementById("registerUserNameinput").value;
  let name = document.getElementById("registerNameInput").value;
  let image = document.getElementById("registerImageInput").files[0];
  let formData = new FormData();

  formData.append("password", password);
  formData.append("username", username);
  formData.append("image", image);
  formData.append("name", name);

  headers = {
    "Content-Type": "multipart/form-data",
  };
  Toggleloader(true);
  axios
    .post(baseurl + "/register", formData, {
      headers: headers,
    })
    .then((Response) => {
      Toggleloader(false);
      console.log(Response.data);
      localStorage.setItem("token", Response.data.token);
      localStorage.setItem("user", JSON.stringify(Response.data.user));
      console.log(Response.data.user);
      let modal = document.getElementById("register");
      let modalInstance = bootstrap.Modal.getOrCreateInstance(modal);
      modalInstance.hide();

      showsucces("new user register successefly", "success");
      setpull();
    })
    .catch((error) => {
      Toggleloader(false);
      const erroralert = error.response.data.message;
      showsucces(erroralert, "danger");
    });
}
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setpull();
  showsucces("logout successfly");
}
function loginbtn() {
  let password = document.getElementById("passwordinput").value;
  let userName = document.getElementById("usernameinput").value;
  let params = {
    username: userName,
    password: password,
  };
  Toggleloader(true);
  axios
    .post(baseurl + "/login", params)
    .then((Response) => {
      Toggleloader(false);
      localStorage.setItem("token", Response.data.token);
      localStorage.setItem("user", JSON.stringify(Response.data.user));
      let modal = document.getElementById("exampleModal");
      let modalInstance = bootstrap.Modal.getOrCreateInstance(modal);
      modalInstance.hide();

      showsucces("login successefly");
      setpull();
      console.log(Response.data);
    })
    .catch((error) => {
      Toggleloader(false);

      const messege = error.response.data.message;
      showsucces(messege, "danger");
    });
}
function showsucces(custemmessage, type = "success") {
  const alertPlaceholder = document.getElementById("liveAlertPlaceholder");
  const appendAlert = (message, type) => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = [
      `<div style="border-radius:20px;" class="alert alert-${type} alert-dismissible" role="alert">`,
      `   <div>${message}</div>`,
      '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
      "</div>",
    ].join("");

    alertPlaceholder.append(wrapper);
  };

  appendAlert(custemmessage, type);
  // todo
  // setTimeout(() => {
  //   const alerthide = bootstrap.getOrCreateInstance(
  //     "#liveAlertPlaceholder"
  //   );
  //   alerthide.close();
  // }, 1000);
}
function getUser() {
  let user = null;
  const storageUser = localStorage.getItem("user");

  if (storageUser != null) {
    user = JSON.parse(storageUser);
  }
  return user;
}
function clickProfile() {
  const user = getUser();
  const userId = user.id;
  if (userId == null) {
    alert("your not have acount Here ...");
    return;
  }
  window.location = `profile.html?userid=${userId}`;
}
function postclick(postID) {
  window.location = `postComment.html?postId=${postID}`;
}
function deletePost(postobject) {
  let post = JSON.parse(decodeURIComponent(postobject));
  // console.log(post)

  document.getElementById("delete-post-id").value = post.id;
  let postModel = new bootstrap.Modal(
    document.getElementById("delete-postt"),
    {}
  );
  postModel.toggle();
}
function editPost(postobject) {
  let post = JSON.parse(decodeURIComponent(postobject));
  document.getElementById("post-id-input").value = post.id;

  document.getElementById("title").value = post.title;
  document.getElementById("post-body-input").value = post.body;
  document.getElementById("model").innerHTML = "Edit post";
  let postModel = new bootstrap.Modal(
    document.getElementById("create-post"),
    {}
  );
  postModel.toggle();
}
function confirmpostdelete() {
  let token = localStorage.getItem("token");
  let id = document.getElementById("delete-post-id").value;
  let headers = {
    "Content-Type": "multipart/form-data",
    authorization: `Bearer ${token}`,
  };
  axios
    .delete(`https://tarmeezacademy.com/api/v1/posts/${id}`, {
      headers: headers,
    })
    .then((Response) => {
      console.log(Response);

      let modal = document.getElementById("delete-postt");
      let modalInstance = bootstrap.Modal.getOrCreateInstance(modal);
      modalInstance.hide();

      showsucces("login successefly");
      posrtsshow();
      console.log(Response.data);
    })
    .catch((error) => {
      const messege = error.response.data.message;
      showsucces(messege, "danger");
    });
}
function createNewPostClick() {
  let postId = document.getElementById("post-id-input").value;
  let isCreate = postId == null || postId == "";

  let title = document.getElementById("title").value;
  let body = document.getElementById("post-body-input").value;
  let image = document.getElementById("image").files[0];
  let token = localStorage.getItem("token");

  let formData = new FormData();

  formData.append("body", body);
  formData.append("title", title);
  formData.append("image", image);
  let url = "";

  if (isCreate) {
    url = "https://tarmeezacademy.com/api/v1/posts";
  } else {
    formData.append("_method", "put");
    url = `https://tarmeezacademy.com/api/v1/posts/${post.id}`;
  }
  axios
    .post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        authorization: `Bearer ${token}`,
      },
    })
    .then((Response) => {
      let modal = document.getElementById("create-post");
      let modalInstance = bootstrap.Modal.getOrCreateInstance(modal);
      modalInstance.hide();

      showsucces("New post been created");
      posrtsshow();
      setpull();
    })
    .catch((error) => {
      const erroralert = error.Response.data.message;
      showsucces(erroralert, "danger");
    });
}
function Toggleloader(show = true) {
  if (show) {
    document.getElementById("loader").style.visibility = "visible";
  } else {
    document.getElementById("loader").style.visibility = "hidden";
  }
}
