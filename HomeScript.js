   // =====بداية السكرول
    let currentPage = 1;
    let lastPage = 1;
    window.addEventListener("scroll", () => {
      const endofpage =
        window.innerHeight + window.pageYOffset >= document.body.offsetHeight;
      if (endofpage && currentPage < lastPage) {
        posrtsshow(false, currentPage + 1);
        currentPage++;
      }
      // =======نهابة السكرول
    });
    // ======نهاية السكرول
    setpull();
    const baseurl = "https://tarmeezacademy.com/api/v1";
    function posrtsshow(reload = true, page = 1) {
      axios.get(baseurl + `/posts?limit=22&page=${page}`).then((Response) => {
        let posts = Response.data.data;
        lastPage = Response.data.meta.last_page;
        if (reload) {
          document.getElementById("posts").innerHTML = "";
        }
        for (post of posts) {
          let urlimage = post.image;
          let title = "";
          if (post.title != null) {
            title = post.title;
          }
          let content = `
                       <div style="curser:pointer"  class="card shadow">
                         <div class="card-header">
                           <img
                             id="imguser"
                             class="border border1 rounded-circle"
                             style="width: 40px; height: 40px"
                             src=${post.profile_image}
                             alt=""
                           />
                           <b id="userName">${post.author.username}</b>
                               <button style="float:right; " class="btn btn-secondary" onclick= "editPost('${encodeURIComponent(JSON.stringify(post))}')" id="update-post">Edit</button>

                           </div>
                         <div onclick="postclick(${post.id})" style="cursor: pointer;" class="card-body">
                           <img
                             id="imgpost"
                             class="w-100"
                             src=${urlimage}
                             alt=""
                           />
                           <h6 class="mt-2" style="color: rgba(128, 128, 128, 0.753)">
                           ${post.created_at}
                           </h6>
                           <h5>${title}</h5>
                           <p id="bodypost">${post.body} </p>
                           <hr />
                           <div>
                             <i class="bi bi-pen"> </i>
                             <span>(${post.comments_count}) Comment</span>
                           </div>
                         </div>
                       </div>
                     `;

          document.getElementById("posts").innerHTML += `${content}`;
        }
        console.log(posts);
      });
    }
    function editPost(postobject) {
      let post = JSON.parse(decodeURIComponent(postobject))
      console.log(post)
      document.getElementById("title").value = post.title
      document.getElementById("post-body-input").value = post.body
      document.getElementById("model").innerHTML = "Edit post";
      let postModel = new bootstrap.Modal(
        document.getElementById("create-post"),
        {}
      )
      postModel.toggle();
    }
    function postclick(postID) {
      alert(postID);
      window.location = `postComment.html?postId=${postID}`;
    }
    posrtsshow();
    function createNewPostClick() {
      let title = document.getElementById("title").value;
      let body = document.getElementById("post-body-input").value;
      let image = document.getElementById("image").files[0];
      let token = localStorage.getItem("token");

      let formData = new FormData();

      formData.append("body", body);
      formData.append("title", title);
      formData.append("image", image);

      const url = "https://tarmeezacademy.com/api/v1/posts";
      axios
        .post(url, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            authorization: `Bearer ${token}`,
          },
        })
        .then((Response) => {
          console.log(Response);
          let modal = document.getElementById("post-model");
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