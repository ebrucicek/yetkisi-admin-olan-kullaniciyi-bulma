// Yetkisi Admin Olan Kullanıcıyı Bulma

let users = {
  ali: "user",
  ayse: "editor",
  veli: "admin",
  mehmet: "user"
};

let userInformations = Object.entries(users);

for (let [userName, role] of userInformations){
  if(role === "admin"){
    console.log(userName);
  }
  
}