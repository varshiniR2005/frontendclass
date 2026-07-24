function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("User Data");
    }, 2000);
  });
}

function fetchPosts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Posts Data");
    }, 1000);
  });
}

function fetchFriends() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Friends Data");
    }, 3000);
  });
}

Promise.all([
  fetchUser(),
  fetchPosts(),
  fetchFriends()
])
.then((result) => {
  console.log(result);
})
.catch((error) => {
  console.log(error);
});


// function fetchUser() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("User Data");
//     }, 2000);
//   });
// }

// function fetchPosts() {
//   return new Promise((_, reject) => {
//     setTimeout(() => {
//       reject("Posts API Failed");
//     }, 1000);
//   });
// }

// function fetchFriends() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Friends Data");
//     }, 3000);
//   });
// }

// Promise.allSettled([
//   fetchUser(),
//   fetchPosts(),
//   fetchFriends()
// ])
// .then((result) => {
//   console.log(result);
// });