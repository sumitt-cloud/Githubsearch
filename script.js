async function fetchuserinfo(username){
    var response = fetch(`https://api.github.com/users/${username}`)
    var result = await response;
    var data = await result.json()
    console.log(data)
    document.getElementById("overview").innerHTML = `
                <div>
                    <img width ="200px" height = "200px"
                    src="${data.avatar_url}" alt = "${data.avatar_url}"
                    <h2>${data.login}</h2>
                    <p>Followers: ${data.followers}</p>
                    <p>Following: ${data.following}</p>
                    <p> Public Repositories : ${data.public_repos}</p>
                </div>
                `
}
    fetchuserinfo("adfar-136")// github username_id
//     fetch(`https://api.github.com/users/${username}`)
//     .then(response => response.json())
//     .then((data)=>{

//     })