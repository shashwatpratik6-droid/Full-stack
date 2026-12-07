const URL = "https://api.github.com/users/shashwatpratik6-droid"

async function main(){
    try {
        const res = await fetch(URL);

        if (!res.ok) {
            throw new Error(`GitHub API returned ${res.status}`);
        }

        const data = await res.json();
        renderUI(data);
    }
    catch(err){
        console.log("Something went wrong",err.message)
    }
}

function renderUI(data) {
    const parent = document.getElementById("root");

    parent.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${data.avatar_url}" height="50" alt="GitHub avatar">
        <p>location: ${data.location}</p>
    `;
}

main();